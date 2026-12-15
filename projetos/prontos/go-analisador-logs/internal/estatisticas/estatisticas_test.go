package estatisticas

import (
	"errors"
	"reflect"
	"testing"
	"time"

	"analisador/internal/registro"
)

var base = time.Date(2026, 10, 14, 0, 0, 0, 0, time.UTC)

// req é um "construtor de teste": deixa cada caso com uma linha só.
func req(hora int, metodo, caminho string, status int, ms int, ip string) registro.Registro {
	return registro.Registro{
		Momento: base.Add(time.Duration(hora) * time.Hour),
		IP:      ip, Metodo: metodo, Caminho: caminho, Status: status,
		Bytes: 100, Duracao: time.Duration(ms) * time.Millisecond,
	}
}

func amostra() []registro.Registro {
	return []registro.Registro{
		req(8, "GET", "/a", 200, 10, "1.1.1.1"),
		req(8, "GET", "/a", 200, 20, "1.1.1.1"),
		req(9, "GET", "/a", 500, 30, "2.2.2.2"),
		req(9, "POST", "/b", 201, 40, "1.1.1.1"),
		req(12, "POST", "/b", 404, 50, "3.3.3.3"),
		req(12, "GET", "/c", 304, 2000, "2.2.2.2"),
	}
}

func TestPercentil(t *testing.T) {
	d := func(ms ...int) []time.Duration {
		var r []time.Duration
		for _, m := range ms {
			r = append(r, time.Duration(m)*time.Millisecond)
		}
		return r
	}
	casos := []struct {
		nome    string
		valores []time.Duration
		p       float64
		want    time.Duration
	}{
		{"vazio", nil, 95, 0},
		{"um valor", d(7), 99, 7 * time.Millisecond},
		{"p50 de 4", d(1, 2, 3, 4), 50, 2 * time.Millisecond},
		{"p95 de 20", d(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20), 95, 19 * time.Millisecond},
		{"p100 = máximo", d(1, 5, 9), 100, 9 * time.Millisecond},
		{"p0 = mínimo", d(1, 5, 9), 0, 1 * time.Millisecond},
	}
	for _, tc := range casos {
		t.Run(tc.nome, func(t *testing.T) {
			if got := Percentil(tc.valores, tc.p); got != tc.want {
				t.Errorf("Percentil(p%.0f) = %v, queria %v", tc.p, got, tc.want)
			}
		})
	}
}

func TestResumir(t *testing.T) {
	a := Novo(time.Second)
	for _, r := range amostra() {
		a.Adicionar(r)
	}
	a.AdicionarInvalida("x.log", 3, errors.New("linha fora do formato"))
	r := a.Resumir(2)

	if r.Requisicoes != 6 || r.LinhasInvalidas != 1 {
		t.Fatalf("requisições = %d, inválidas = %d", r.Requisicoes, r.LinhasInvalidas)
	}
	if r.Lentas != 1 {
		t.Errorf("lentas = %d, queria 1", r.Lentas)
	}
	if r.TaxaErro5xx != 0.1667 {
		t.Errorf("taxa 5xx = %v, queria 0.1667", r.TaxaErro5xx)
	}
	wantClasses := []Contagem{{"2xx", 3, 0.5}, {"3xx", 1, 0.1667}, {"4xx", 1, 0.1667}, {"5xx", 1, 0.1667}}
	if !reflect.DeepEqual(r.PorClasse, wantClasses) {
		t.Errorf("PorClasse = %v\nqueria     %v", r.PorClasse, wantClasses)
	}
	// "GET /a" tem 3 requisições e "POST /b" tem 2; "GET /c" fica fora do top 2.
	if len(r.TopEndpoints) != 2 || r.TopEndpoints[0].Endpoint != "GET /a" || r.TopEndpoints[1].Endpoint != "POST /b" {
		t.Fatalf("TopEndpoints = %+v", r.TopEndpoints)
	}
	a1 := r.TopEndpoints[0]
	if a1.Requisicoes != 3 || a1.MediaMs != 20 || a1.P95Ms != 30 || a1.TaxaErro5xx != 0.3333 {
		t.Errorf("GET /a = %+v", a1)
	}
	wantIPs := []Contagem{{"1.1.1.1", 3, 0.5}, {"2.2.2.2", 2, 0.3333}}
	if !reflect.DeepEqual(r.TopIPs, wantIPs) {
		t.Errorf("TopIPs = %v", r.TopIPs)
	}
	if r.PorHora[8] != 2 || r.PorHora[9] != 2 || r.PorHora[12] != 2 {
		t.Errorf("PorHora = %v", r.PorHora)
	}
	if r.Erros5xxPorHora[9] != 1 || r.Erros5xxPorHora[8] != 0 {
		t.Errorf("Erros5xxPorHora = %v", r.Erros5xxPorHora)
	}
	if r.LatenciaMs.Max != 2000 || r.LatenciaMs.P50 != 30 {
		t.Errorf("latência = %+v", r.LatenciaMs)
	}
	if !r.Inicio.Equal(base.Add(8*time.Hour)) || !r.Fim.Equal(base.Add(12*time.Hour)) {
		t.Errorf("período = %v a %v", r.Inicio, r.Fim)
	}
}

// Juntar parciais tem que dar exatamente o mesmo resultado que processar tudo junto.
func TestJuntarEquivaleAProcessarTudo(t *testing.T) {
	todos := amostra()

	unico := Novo(time.Second)
	for _, r := range todos {
		unico.Adicionar(r)
	}

	p1, p2, p3 := Novo(time.Second), Novo(time.Second), Novo(time.Second)
	for i, r := range todos {
		[]*Acumulador{p1, p2, p3}[i%3].Adicionar(r)
	}
	juntado := Novo(time.Second)
	for _, p := range []*Acumulador{p3, p1, p2} { // ordem qualquer
		juntado.Juntar(p)
	}

	if got, want := juntado.Resumir(10), unico.Resumir(10); !reflect.DeepEqual(got, want) {
		t.Errorf("resumo juntado difere:\n%+v\n%+v", got, want)
	}
}

func TestExemplosInvalidasOrdenadosELimitados(t *testing.T) {
	a, b := Novo(time.Second), Novo(time.Second)
	for i := range 8 {
		b.AdicionarInvalida("b.log", i+1, errors.New("ruim"))
		a.AdicionarInvalida("a.log", i+1, errors.New("ruim"))
	}
	total := Novo(time.Second)
	total.Juntar(b) // b primeiro, de propósito
	total.Juntar(a)
	r := total.Resumir(5)

	if r.LinhasInvalidas != 16 || len(r.ExemplosInvalidas) != MaxExemplosInvalidas {
		t.Fatalf("inválidas = %d, exemplos = %d", r.LinhasInvalidas, len(r.ExemplosInvalidas))
	}
	if r.ExemplosInvalidas[0].String() != "a.log:1: ruim" || r.ExemplosInvalidas[9].String() != "b.log:2: ruim" {
		t.Errorf("exemplos = %v", r.ExemplosInvalidas)
	}
}

func TestResumoVazio(t *testing.T) {
	r := Novo(time.Second).Resumir(5)
	if r.Requisicoes != 0 || r.TaxaErro5xx != 0 || len(r.TopEndpoints) != 0 || r.LatenciaMs != (Latencia{}) {
		t.Errorf("resumo vazio = %+v", r)
	}
}
