// Package estatisticas acumula os números das requisições e calcula o
// resumo final (percentis de latência, rankings, taxa de erro...).
//
// Um Acumulador NÃO é seguro para uso concorrente, de propósito: cada
// worker tem o seu, sem nenhum lock, e no fim os parciais são juntados
// com Juntar. É o padrão "map-reduce" (ou fan-out / fan-in).
package estatisticas

import (
	"cmp"
	"fmt"
	"math"
	"slices"
	"strconv"
	"time"

	"analisador/internal/registro"
)

// MaxExemplosInvalidas limita quantas linhas inválidas guardamos para mostrar.
const MaxExemplosInvalidas = 10

// LinhaInvalida aponta onde está o problema, como um compilador faz.
type LinhaInvalida struct {
	Arquivo string `json:"arquivo"`
	Linha   int    `json:"linha"`
	Motivo  string `json:"motivo"`
}

func (l LinhaInvalida) String() string {
	return fmt.Sprintf("%s:%d: %s", l.Arquivo, l.Linha, l.Motivo)
}

// ResumoArquivo diz o que foi lido de cada arquivo.
type ResumoArquivo struct {
	Nome      string `json:"nome"`
	Formato   string `json:"formato"`
	Validas   int    `json:"validas"`
	Invalidas int    `json:"invalidas"`
}

type endpoint struct {
	requisicoes int
	erros5xx    int
	duracoes    []time.Duration
}

// Acumulador junta os dados de muitas linhas.
type Acumulador struct {
	limiteLento time.Duration

	total     int
	invalidas int
	exemplos  []LinhaInvalida
	arquivos  []ResumoArquivo

	porStatus map[int]int
	porIP     map[string]int
	endpoints map[string]*endpoint
	porHora   [24]int
	hora5xx   [24]int

	duracoes []time.Duration
	bytes    int64
	lentas   int
	erros5xx int

	inicio, fim time.Time
}

// Novo cria um acumulador vazio. Requisições acima de limiteLento contam como lentas.
func Novo(limiteLento time.Duration) *Acumulador {
	return &Acumulador{
		limiteLento: limiteLento,
		porStatus:   map[int]int{},
		porIP:       map[string]int{},
		endpoints:   map[string]*endpoint{},
	}
}

// Adicionar conta uma requisição válida.
func (a *Acumulador) Adicionar(r registro.Registro) {
	a.total++
	a.porStatus[r.Status]++
	a.porIP[r.IP]++
	a.porHora[r.Momento.Hour()]++ // a hora no fuso do próprio log
	a.duracoes = append(a.duracoes, r.Duracao)
	a.bytes += r.Bytes

	if r.Duracao > a.limiteLento {
		a.lentas++
	}
	e5xx := r.Status >= 500
	if e5xx {
		a.erros5xx++
		a.hora5xx[r.Momento.Hour()]++
	}

	ep := a.endpoints[r.Endpoint()]
	if ep == nil {
		ep = &endpoint{}
		a.endpoints[r.Endpoint()] = ep
	}
	ep.requisicoes++
	ep.duracoes = append(ep.duracoes, r.Duracao)
	if e5xx {
		ep.erros5xx++
	}

	if a.inicio.IsZero() || r.Momento.Before(a.inicio) {
		a.inicio = r.Momento
	}
	if r.Momento.After(a.fim) {
		a.fim = r.Momento
	}
}

// AdicionarInvalida conta uma linha que não pôde ser lida.
func (a *Acumulador) AdicionarInvalida(arquivo string, linha int, motivo error) {
	a.invalidas++
	if len(a.exemplos) < MaxExemplosInvalidas {
		a.exemplos = append(a.exemplos, LinhaInvalida{arquivo, linha, motivo.Error()})
	}
}

// RegistrarArquivo anota o resultado da leitura de um arquivo.
func (a *Acumulador) RegistrarArquivo(r ResumoArquivo) {
	a.arquivos = append(a.arquivos, r)
}

// Total devolve quantas requisições válidas foram contadas.
func (a *Acumulador) Total() int { return a.total }

// Juntar soma os dados de outro acumulador neste (o "reduce").
func (a *Acumulador) Juntar(b *Acumulador) {
	a.total += b.total
	a.invalidas += b.invalidas
	a.bytes += b.bytes
	a.lentas += b.lentas
	a.erros5xx += b.erros5xx
	a.duracoes = append(a.duracoes, b.duracoes...)
	a.arquivos = append(a.arquivos, b.arquivos...)

	for st, n := range b.porStatus {
		a.porStatus[st] += n
	}
	for ip, n := range b.porIP {
		a.porIP[ip] += n
	}
	for i := range 24 {
		a.porHora[i] += b.porHora[i]
		a.hora5xx[i] += b.hora5xx[i]
	}
	for nome, epB := range b.endpoints {
		ep := a.endpoints[nome]
		if ep == nil {
			ep = &endpoint{}
			a.endpoints[nome] = ep
		}
		ep.requisicoes += epB.requisicoes
		ep.erros5xx += epB.erros5xx
		ep.duracoes = append(ep.duracoes, epB.duracoes...)
	}

	if !b.inicio.IsZero() && (a.inicio.IsZero() || b.inicio.Before(a.inicio)) {
		a.inicio = b.inicio
	}
	if b.fim.After(a.fim) {
		a.fim = b.fim
	}

	// Ordena para o resultado não depender de qual worker terminou primeiro.
	a.exemplos = append(a.exemplos, b.exemplos...)
	slices.SortFunc(a.exemplos, func(x, y LinhaInvalida) int {
		return cmp.Or(cmp.Compare(x.Arquivo, y.Arquivo), cmp.Compare(x.Linha, y.Linha))
	})
	if len(a.exemplos) > MaxExemplosInvalidas {
		a.exemplos = a.exemplos[:MaxExemplosInvalidas]
	}
}

// ---------- Resumo final ----------

// Contagem é um item de ranking.
type Contagem struct {
	Chave      string  `json:"chave"`
	Quantidade int     `json:"quantidade"`
	Fracao     float64 `json:"fracao"` // de 0 a 1, sobre o total de requisições
}

// Latencia em milissegundos.
type Latencia struct {
	Media float64 `json:"media"`
	P50   float64 `json:"p50"`
	P90   float64 `json:"p90"`
	P95   float64 `json:"p95"`
	P99   float64 `json:"p99"`
	Max   float64 `json:"max"`
}

// ResumoEndpoint são os números de uma rota.
type ResumoEndpoint struct {
	Endpoint    string  `json:"endpoint"`
	Requisicoes int     `json:"requisicoes"`
	Fracao      float64 `json:"fracao"`
	TaxaErro5xx float64 `json:"taxa_erro_5xx"`
	MediaMs     float64 `json:"media_ms"`
	P95Ms       float64 `json:"p95_ms"`
}

// Resumo é o resultado da análise, pronto para virar texto ou JSON.
type Resumo struct {
	Arquivos          []ResumoArquivo  `json:"arquivos"`
	Inicio            time.Time        `json:"inicio,omitzero"`
	Fim               time.Time        `json:"fim,omitzero"`
	Requisicoes       int              `json:"requisicoes"`
	LinhasInvalidas   int              `json:"linhas_invalidas"`
	ExemplosInvalidas []LinhaInvalida  `json:"exemplos_invalidas,omitempty"`
	Bytes             int64            `json:"bytes"`
	TaxaErro5xx       float64          `json:"taxa_erro_5xx"`
	PorClasse         []Contagem       `json:"por_classe"`
	StatusDeErro      []Contagem       `json:"status_de_erro"`
	LatenciaMs        Latencia         `json:"latencia_ms"`
	LimiteLentoMs     float64          `json:"limite_lento_ms"`
	Lentas            int              `json:"lentas"`
	TopEndpoints      []ResumoEndpoint `json:"top_endpoints"`
	TopIPs            []Contagem       `json:"top_ips"`
	PorHora           [24]int          `json:"por_hora"`
	Erros5xxPorHora   [24]int          `json:"erros_5xx_por_hora"`
}

// Resumir calcula o resumo. top limita o tamanho dos rankings.
func (a *Acumulador) Resumir(top int) Resumo {
	r := Resumo{
		Arquivos:          slices.Clone(a.arquivos),
		Inicio:            a.inicio,
		Fim:               a.fim,
		Requisicoes:       a.total,
		LinhasInvalidas:   a.invalidas,
		ExemplosInvalidas: slices.Clone(a.exemplos),
		Bytes:             a.bytes,
		TaxaErro5xx:       fracao(a.erros5xx, a.total),
		LimiteLentoMs:     ms(a.limiteLento),
		Lentas:            a.lentas,
		PorHora:           a.porHora,
		Erros5xxPorHora:   a.hora5xx,
		LatenciaMs:        calcularLatencia(a.duracoes),
	}
	slices.SortFunc(r.Arquivos, func(x, y ResumoArquivo) int { return cmp.Compare(x.Nome, y.Nome) })

	// Status agrupados por classe (2xx, 3xx...) e os de erro (>= 400) um a um.
	classes := map[string]int{}
	erros := map[string]int{}
	for st, n := range a.porStatus {
		classes[fmt.Sprintf("%dxx", st/100)] += n
		if st >= 400 {
			erros[strconv.Itoa(st)] += n
		}
	}
	for _, c := range []string{"1xx", "2xx", "3xx", "4xx", "5xx"} {
		if n := classes[c]; n > 0 {
			r.PorClasse = append(r.PorClasse, Contagem{c, n, fracao(n, a.total)})
		}
	}
	r.StatusDeErro = ranking(erros, a.total, top)
	r.TopIPs = ranking(a.porIP, a.total, top)

	for nome, ep := range a.endpoints {
		slices.Sort(ep.duracoes)
		r.TopEndpoints = append(r.TopEndpoints, ResumoEndpoint{
			Endpoint:    nome,
			Requisicoes: ep.requisicoes,
			Fracao:      fracao(ep.requisicoes, a.total),
			TaxaErro5xx: fracao(ep.erros5xx, ep.requisicoes),
			MediaMs:     ms(media(ep.duracoes)),
			P95Ms:       ms(Percentil(ep.duracoes, 95)),
		})
	}
	slices.SortFunc(r.TopEndpoints, func(x, y ResumoEndpoint) int {
		return cmp.Or(cmp.Compare(y.Requisicoes, x.Requisicoes), cmp.Compare(x.Endpoint, y.Endpoint))
	})
	r.TopEndpoints = r.TopEndpoints[:min(top, len(r.TopEndpoints))]
	return r
}

// ranking ordena um map de contagens (maior primeiro; empate pela chave).
func ranking[K cmp.Ordered](m map[K]int, total, top int) []Contagem {
	lista := make([]Contagem, 0, len(m))
	for k, n := range m {
		lista = append(lista, Contagem{fmt.Sprint(k), n, fracao(n, total)})
	}
	slices.SortFunc(lista, func(x, y Contagem) int {
		return cmp.Or(cmp.Compare(y.Quantidade, x.Quantidade), cmp.Compare(x.Chave, y.Chave))
	})
	return lista[:min(top, len(lista))]
}

func calcularLatencia(duracoes []time.Duration) Latencia {
	ordenadas := slices.Sorted(slices.Values(duracoes)) // não mexe no original
	if len(ordenadas) == 0 {
		return Latencia{}
	}
	return Latencia{
		Media: ms(media(ordenadas)),
		P50:   ms(Percentil(ordenadas, 50)),
		P90:   ms(Percentil(ordenadas, 90)),
		P95:   ms(Percentil(ordenadas, 95)),
		P99:   ms(Percentil(ordenadas, 99)),
		Max:   ms(ordenadas[len(ordenadas)-1]),
	}
}

// Percentil usa o método "nearest rank" numa lista JÁ ORDENADA:
// o p95 é o menor valor que é maior ou igual a 95% dos valores.
func Percentil(ordenadas []time.Duration, p float64) time.Duration {
	if len(ordenadas) == 0 {
		return 0
	}
	posicao := int(math.Ceil(p / 100 * float64(len(ordenadas))))
	posicao = max(1, min(posicao, len(ordenadas)))
	return ordenadas[posicao-1]
}

func media(d []time.Duration) time.Duration {
	if len(d) == 0 {
		return 0
	}
	var soma time.Duration
	for _, v := range d {
		soma += v
	}
	return soma / time.Duration(len(d))
}

func fracao(parte, total int) float64 {
	if total == 0 {
		return 0
	}
	return arredondar(float64(parte)/float64(total), 4)
}

func ms(d time.Duration) float64 {
	return arredondar(float64(d)/float64(time.Millisecond), 1)
}

func arredondar(x float64, casas int) float64 {
	f := math.Pow(10, float64(casas))
	return math.Round(x*f) / f
}
