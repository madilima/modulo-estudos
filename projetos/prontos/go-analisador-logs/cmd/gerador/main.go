// Comando gerador: cria logs de acesso FALSOS, mas realistas, para testar o
// analisador. Com a mesma semente, gera sempre o mesmo arquivo.
//
//	go run ./cmd/gerador -data 2026-10-14 -linhas 700 -saida dados/servidor-a/acesso-2026-10-14.log.gz
//	go run ./cmd/gerador -linhas 1000000 -saida /tmp/grande.log      (teste de desempenho)
//
// O formato vem da extensão de -saida: .log = Nginx, .jsonl = JSON lines.
// Um .gz no final compacta o arquivo.
//
// Os IPs são das faixas reservadas para documentação (RFC 5737): 192.0.2.x,
// 198.51.100.x e 203.0.113.x. Nenhum é de uma pessoa ou empresa real.
package main

import (
	"bufio"
	"compress/gzip"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"math"
	"math/rand/v2"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"time"
)

// perfil diz a chance de cada tipo de resposta "não 2xx" numa rota.
type perfil struct {
	p304, p400, p401, p404, p429, p5xx float64
}

type rota struct {
	metodo, caminho    string // {id} e {q} viram valores aleatórios
	peso               int
	latMin, latMax     int     // latência normal, em ms
	cauda              float64 // chance de a requisição ficar lenta
	perfil             perfil
	bytesMin, bytesMax int
}

var rotas = []rota{
	{"GET", "/api/produtos", 22, 15, 80, 0.01, perfil{p5xx: 0.004}, 2_000, 12_000},
	{"GET", "/api/produtos/{id}", 25, 8, 40, 0.005, perfil{p404: 0.06, p5xx: 0.003}, 800, 3_000},
	{"GET", "/api/busca?q={q}", 12, 40, 400, 0.06, perfil{p429: 0.02, p5xx: 0.008}, 1_000, 20_000},
	{"POST", "/api/carrinho", 9, 20, 90, 0.01, perfil{p400: 0.04, p5xx: 0.005}, 200, 600},
	{"POST", "/api/pedidos", 6, 120, 600, 0.08, perfil{p400: 0.03, p5xx: 0.02}, 300, 900},
	{"POST", "/login", 6, 60, 180, 0.01, perfil{p401: 0.15}, 150, 400},
	{"GET", "/api/usuarios/{id}/pedidos", 5, 30, 150, 0.03, perfil{p401: 0.02, p5xx: 0.004}, 500, 8_000},
	{"GET", "/health", 10, 0, 2, 0, perfil{}, 15, 15},
	{"GET", "/static/app.js", 5, 1, 10, 0, perfil{p304: 0.6}, 245_000, 245_000},
}

// Tráfego por hora do dia: madrugada calma, picos no almoço e à noite.
var pesoHora = [24]int{1, 1, 1, 1, 1, 1, 2, 4, 6, 8, 9, 10, 12, 11, 9, 8, 8, 9, 11, 13, 13, 10, 6, 3}

var buscas = []string{"notebook", "fone", "cadeira+gamer", "monitor", "teclado", "mouse", "celular", "cafeteira"}

const ipRobo = "203.0.113.66" // um robô que faz buscas sem parar (e leva 429)

var fuso = time.FixedZone("BRT", -3*60*60)

type gerador struct {
	rnd       *rand.Rand
	ips       []string
	incidente int // hora com problema no banco (-1 = nenhum)
}

func novoGerador(semente uint64, incidente int) *gerador {
	g := &gerador{rnd: rand.New(rand.NewPCG(semente, 0x5eed)), incidente: incidente}
	for _, faixa := range []string{"192.0.2", "198.51.100", "203.0.113"} {
		for i := range 14 {
			g.ips = append(g.ips, fmt.Sprintf("%s.%d", faixa, 10+i*7))
		}
	}
	return g
}

// sortearPeso devolve um índice com chance proporcional ao peso.
func (g *gerador) sortearPeso(pesos []int) int {
	total := 0
	for _, p := range pesos {
		total += p
	}
	n := g.rnd.IntN(total)
	for i, p := range pesos {
		if n < p {
			return i
		}
		n -= p
	}
	return len(pesos) - 1
}

// momentos sorteia n horários no dia e devolve em ordem (como num log de verdade).
func (g *gerador) momentos(dia time.Time, n int) []time.Time {
	ts := make([]time.Time, n)
	for i := range ts {
		h := g.sortearPeso(pesoHora[:])
		ts[i] = dia.Add(time.Duration(h)*time.Hour + time.Duration(g.rnd.IntN(3600_000))*time.Millisecond)
	}
	slices.SortFunc(ts, func(a, b time.Time) int { return a.Compare(b) })
	return ts
}

func (g *gerador) ip() string {
	// Poucos IPs fazem muitas requisições (distribuição "de cauda longa").
	return g.ips[int(math.Pow(g.rnd.Float64(), 2.2)*float64(len(g.ips)))]
}

type requisicao struct {
	momento time.Time
	ip      string
	metodo  string
	caminho string
	status  int
	bytes   int
	duracao time.Duration
}

func (g *gerador) requisicao(momento time.Time) requisicao {
	var rt rota
	ip := g.ip()
	if g.rnd.Float64() < 0.06 {
		ip, rt = ipRobo, rotas[2] // o robô só faz busca
		rt.perfil.p429 = 0.45
	} else {
		pesos := make([]int, len(rotas))
		for i, r := range rotas {
			pesos[i] = r.peso
		}
		rt = rotas[g.sortearPeso(pesos)]
	}

	// No incidente (ex.: o banco de dados ficou lento), toda a /api sofre.
	if momento.Hour() == g.incidente && strings.HasPrefix(rt.caminho, "/api") {
		rt.perfil.p5xx = 0.25
		rt.latMin, rt.latMax = rt.latMin*3, rt.latMax*4
	}

	caminho := strings.ReplaceAll(rt.caminho, "{id}", fmt.Sprint(1+g.rnd.IntN(900)))
	caminho = strings.ReplaceAll(caminho, "{q}", buscas[g.rnd.IntN(len(buscas))])
	if rt.metodo == "GET" && !strings.Contains(caminho, "?") && g.rnd.Float64() < 0.1 {
		caminho += "?ref=home"
	}

	status := g.status(rt)
	lat := float64(rt.latMin) + g.rnd.Float64()*float64(rt.latMax-rt.latMin)
	if g.rnd.Float64() < rt.cauda {
		lat *= 3 + g.rnd.Float64()*9 // a "cauda" lenta: 3x a 12x
	}
	switch status {
	case 504:
		lat = 3000 + g.rnd.Float64()*2000 // o proxy desistiu de esperar
	case 429, 401:
		lat = 1 + g.rnd.Float64()*5 // recusado logo na entrada
	}

	bytes := rt.bytesMin + g.rnd.IntN(rt.bytesMax-rt.bytesMin+1)
	switch {
	case status == 304:
		bytes = 0
	case status >= 400:
		bytes = 60 + g.rnd.IntN(200)
	}

	return requisicao{
		momento: momento, ip: ip, metodo: rt.metodo, caminho: caminho, status: status, bytes: bytes,
		duracao: time.Duration(lat * float64(time.Millisecond)).Round(100 * time.Microsecond),
	}
}

func (g *gerador) status(rt rota) int {
	u := g.rnd.Float64()
	p := rt.perfil
	for _, faixa := range []struct {
		chance float64
		status int
	}{{p.p304, 304}, {p.p400, 400}, {p.p401, 401}, {p.p404, 404}, {p.p429, 429}} {
		if u < faixa.chance {
			return faixa.status
		}
		u -= faixa.chance
	}
	if u < p.p5xx {
		return []int{500, 500, 502, 503, 504}[g.rnd.IntN(5)]
	}
	if rt.metodo == "POST" && rt.caminho != "/login" {
		return 201
	}
	return 200
}

// ---------- Formatos de saída ----------

func linhaNginx(r requisicao) string {
	bytes := fmt.Sprint(r.bytes)
	if r.bytes == 0 {
		bytes = "-"
	}
	return fmt.Sprintf(`%s - - [%s] "%s %s HTTP/1.1" %d %s %.3f`,
		r.ip, r.momento.Format("02/Jan/2006:15:04:05 -0700"), r.metodo, r.caminho,
		r.status, bytes, r.duracao.Seconds())
}

// A ordem dos campos da struct é a ordem no JSON.
type linhaJSON struct {
	Time      string  `json:"time"`
	Level     string  `json:"level"`
	Msg       string  `json:"msg"`
	Metodo    string  `json:"metodo"`
	Caminho   string  `json:"caminho"`
	Status    int     `json:"status"`
	Bytes     int     `json:"bytes"`
	DuracaoMs float64 `json:"duracao_ms"`
	IP        string  `json:"ip"`
}

func linhaJSONL(r requisicao) string {
	nivel := "INFO"
	switch {
	case r.status >= 500:
		nivel = "ERROR"
	case r.status >= 400:
		nivel = "WARN"
	}
	b, _ := json.Marshal(linhaJSON{
		Time: r.momento.Format("2006-01-02T15:04:05.000Z07:00"), Level: nivel, Msg: "requisição",
		Metodo: r.metodo, Caminho: r.caminho, Status: r.status, Bytes: r.bytes,
		DuracaoMs: math.Round(float64(r.duracao)/float64(time.Millisecond)*10) / 10, IP: r.ip,
	})
	return string(b)
}

var (
	reStatusNginx = regexp.MustCompile(`(HTTP/1\.1") \d{3}`)
	reStatusJSON  = regexp.MustCompile(`"status":(\d+)`)
)

// Linhas quebradas de propósito, como as que aparecem em logs reais.
func linhaInvalida(formato string, variante int, valida string) string {
	if formato == "nginx" {
		switch variante % 3 {
		case 0:
			return valida[:len(valida)*6/10] // gravação interrompida no meio
		case 1:
			return reStatusNginx.ReplaceAllString(valida, `$1 2OO`) // status com a letra O
		default:
			return "upstream timed out (110: Connection timed out) while reading response header from upstream"
		}
	}
	switch variante % 3 {
	case 0:
		return valida[:len(valida)/2]
	case 1:
		return reStatusJSON.ReplaceAllString(valida, `"status":"$1"`) // status como texto
	default:
		antes, _, _ := strings.Cut(valida, `,"duracao_ms"`)
		return antes + "}" // sem duração
	}
}

func main() {
	data := flag.String("data", "2026-10-14", "dia dos logs (AAAA-MM-DD)")
	linhas := flag.Int("linhas", 1000, "quantidade de linhas")
	saida := flag.String("saida", "", "arquivo de saída (.log ou .jsonl, com ou sem .gz)")
	semente := flag.Uint64("semente", 1, "semente do sorteio (mesma semente = mesmo arquivo)")
	invalidas := flag.Int("invalidas", 3, "quantas linhas quebradas inserir")
	incidente := flag.Int("incidente", -1, "hora (0-23) em que a /api fica lenta e falha muito; -1 = nenhuma")
	flag.Parse()

	if err := gerar(*data, *linhas, *saida, *semente, *invalidas, *incidente); err != nil {
		fmt.Fprintln(os.Stderr, "gerador:", err)
		os.Exit(1)
	}
}

func gerar(data string, linhas int, saida string, semente uint64, invalidas, incidente int) (err error) {
	if saida == "" {
		return errors.New("informe -saida")
	}
	dia, err := time.ParseInLocation("2006-01-02", data, fuso)
	if err != nil {
		return fmt.Errorf("data inválida: %w", err)
	}
	nome := strings.TrimSuffix(saida, ".gz")
	formato := map[string]string{".log": "nginx", ".jsonl": "jsonl"}[filepath.Ext(nome)]
	if formato == "" {
		return fmt.Errorf("extensão de %q não suportada (use .log ou .jsonl)", saida)
	}

	if err := os.MkdirAll(filepath.Dir(saida), 0o755); err != nil {
		return err
	}
	f, err := os.Create(saida)
	if err != nil {
		return err
	}
	// Fecha na ordem inversa da abertura: bufio -> gzip -> arquivo.
	var destino io.Writer = f
	var gz *gzip.Writer
	if strings.HasSuffix(saida, ".gz") {
		gz = gzip.NewWriter(f)
		destino = gz
	}
	w := bufio.NewWriter(destino)
	defer func() {
		errs := []error{err, w.Flush()}
		if gz != nil {
			errs = append(errs, gz.Close())
		}
		err = errors.Join(append(errs, f.Close())...)
	}()

	g := novoGerador(semente, incidente)
	posicoesRuins := map[int]int{} // linha -> variante
	for i := range invalidas {
		posicoesRuins[g.rnd.IntN(linhas)] = i
	}

	for i, momento := range g.momentos(dia, linhas) {
		r := g.requisicao(momento)
		var l string
		if formato == "nginx" {
			l = linhaNginx(r)
		} else {
			l = linhaJSONL(r)
		}
		if v, ruim := posicoesRuins[i]; ruim {
			l = linhaInvalida(formato, v, l)
		}
		if _, err := fmt.Fprintln(w, l); err != nil {
			return err
		}
	}
	fmt.Fprintf(os.Stderr, "gerado: %s (%d linhas, %s, %d inválidas)\n", saida, linhas, formato, len(posicoesRuins))
	return nil
}
