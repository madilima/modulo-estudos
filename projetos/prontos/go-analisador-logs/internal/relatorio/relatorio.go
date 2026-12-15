// Package relatorio transforma o Resumo em texto (para pessoas) ou JSON
// (para outros programas, como um painel ou um alerta).
//
// As funções escrevem num io.Writer: pode ser a tela (os.Stdout), um
// arquivo, um buffer de teste ou a resposta de um servidor HTTP.
package relatorio

import (
	"encoding/json"
	"fmt"
	"io"
	"strconv"
	"strings"

	"analisador/internal/estatisticas"
)

const larguraBarra = 30

// JSON escreve o resumo como JSON indentado.
func JSON(w io.Writer, r estatisticas.Resumo) error {
	enc := json.NewEncoder(w)
	enc.SetIndent("", "  ")
	return enc.Encode(r)
}

// Texto escreve o relatório legível. Os erros de escrita são acumulados
// no "escritor" e devolvidos no final, para não poluir cada Fprintf.
func Texto(w io.Writer, r estatisticas.Resumo) error {
	e := &escritor{w: w}

	e.linha("RELATÓRIO DE ACESSO")
	e.linha("%s", strings.Repeat("=", 72))
	e.linha("Arquivos    : %d (%s requisições, %s linhas inválidas)",
		len(r.Arquivos), Inteiro(r.Requisicoes), Inteiro(r.LinhasInvalidas))
	for _, a := range r.Arquivos {
		e.linha("  %-44s %-6s %7s válidas %4s inválidas", a.Nome, a.Formato, Inteiro(a.Validas), Inteiro(a.Invalidas))
	}
	if r.Requisicoes == 0 {
		e.linha("\nNenhuma requisição válida encontrada.")
		return e.err
	}
	e.linha("Período     : %s a %s", r.Inicio.Format("02/01/2006 15:04:05"), r.Fim.Format("02/01/2006 15:04:05"))
	e.linha("Tráfego     : %s", Bytes(r.Bytes))
	e.linha("Erros 5xx   : %s", Porcentagem(r.TaxaErro5xx))

	e.titulo("STATUS")
	maior := 0
	for _, c := range r.PorClasse {
		maior = max(maior, c.Quantidade)
	}
	for _, c := range r.PorClasse {
		e.linha("  %s  %7s  %6s  %s", c.Chave, Inteiro(c.Quantidade), Porcentagem(c.Fracao), Barra(c.Quantidade, maior, larguraBarra))
	}
	if len(r.StatusDeErro) > 0 {
		var partes []string
		for _, c := range r.StatusDeErro {
			partes = append(partes, fmt.Sprintf("%s: %s", c.Chave, Inteiro(c.Quantidade)))
		}
		e.linha("  status de erro mais comuns -> %s", strings.Join(partes, " | "))
	}

	l := r.LatenciaMs
	e.titulo("LATÊNCIA")
	e.linha("  média %s   p50 %s   p90 %s   p95 %s   p99 %s   máx %s",
		Ms(l.Media), Ms(l.P50), Ms(l.P90), Ms(l.P95), Ms(l.P99), Ms(l.Max))
	e.linha("  lentas (acima de %s): %s (%s)", Ms(r.LimiteLentoMs), Inteiro(r.Lentas),
		Porcentagem(float64(r.Lentas)/float64(r.Requisicoes)))

	e.titulo(fmt.Sprintf("TOP %d ENDPOINTS", len(r.TopEndpoints)))
	e.linha("  %-36s %7s %7s %9s %9s %9s", "ENDPOINT", "REQ", "%", "ERRO 5xx", "MÉDIA", "P95")
	for _, ep := range r.TopEndpoints {
		e.linha("  %-36s %7s %7s %9s %9s %9s", ep.Endpoint, Inteiro(ep.Requisicoes), Porcentagem(ep.Fracao),
			Porcentagem(ep.TaxaErro5xx), Ms(ep.MediaMs), Ms(ep.P95Ms))
	}

	e.titulo(fmt.Sprintf("TOP %d IPs", len(r.TopIPs)))
	for _, ip := range r.TopIPs {
		e.linha("  %-16s %7s  %6s", ip.Chave, Inteiro(ip.Quantidade), Porcentagem(ip.Fracao))
	}

	e.titulo("REQUISIÇÕES POR HORA")
	maior = 0
	for _, n := range r.PorHora {
		maior = max(maior, n)
	}
	for h, n := range r.PorHora {
		barra := Barra(n, maior, larguraBarra)
		if n5 := r.Erros5xxPorHora[h]; n5 > 0 {
			barra = fmt.Sprintf("%-*s  5xx: %s (%s)", larguraBarra, barra, Inteiro(n5), Porcentagem(float64(n5)/float64(n)))
		}
		e.linha("  %02dh %6s  %s", h, Inteiro(n), barra)
	}

	if len(r.ExemplosInvalidas) > 0 {
		e.titulo(fmt.Sprintf("LINHAS INVÁLIDAS (mostrando %d de %s)", len(r.ExemplosInvalidas), Inteiro(r.LinhasInvalidas)))
		for _, inv := range r.ExemplosInvalidas {
			e.linha("  %s", inv)
		}
	}
	return e.err
}

// escritor guarda o primeiro erro e ignora as escritas depois dele.
type escritor struct {
	w   io.Writer
	err error
}

func (e *escritor) linha(formato string, args ...any) {
	if e.err != nil {
		return
	}
	linha := strings.TrimRight(fmt.Sprintf(formato, args...), " ") // sem espaços sobrando no fim
	_, e.err = fmt.Fprintln(e.w, linha)
}

func (e *escritor) titulo(t string) {
	e.linha("\n%s", t)
}

// ---------- Formatação no padrão brasileiro ----------

// Inteiro formata com ponto de milhar: 1234567 -> "1.234.567".
func Inteiro(n int) string {
	s := strconv.Itoa(n)
	sinal := ""
	if n < 0 {
		sinal, s = "-", s[1:]
	}
	var b strings.Builder
	for i, r := range s {
		if i > 0 && (len(s)-i)%3 == 0 {
			b.WriteByte('.')
		}
		b.WriteRune(r)
	}
	return sinal + b.String()
}

// Decimal formata com vírgula: 3.14159, 1 casa -> "3,1".
func Decimal(x float64, casas int) string {
	return strings.Replace(strconv.FormatFloat(x, 'f', casas, 64), ".", ",", 1)
}

// Porcentagem recebe uma fração (0,1234) e devolve "12,3%".
func Porcentagem(fracao float64) string {
	return Decimal(fracao*100, 1) + "%"
}

// Ms formata milissegundos de forma legível: 0,8ms, 35ms, 1,52s.
func Ms(ms float64) string {
	switch {
	case ms >= 1000:
		s := strings.TrimRight(Decimal(ms/1000, 2), "0") // "1,50" -> "1,5"
		return strings.TrimSuffix(s, ",") + "s"          // "1,"   -> "1"
	case ms < 10 && ms != float64(int(ms)):
		return Decimal(ms, 1) + "ms"
	default:
		return Inteiro(int(ms+0.5)) + "ms"
	}
}

// Bytes formata em B, KB, MB ou GB (base 1024).
func Bytes(n int64) string {
	const unidade = 1024
	if n < unidade {
		return fmt.Sprintf("%d B", n)
	}
	valor := float64(n)
	for _, sufixo := range []string{"KB", "MB", "GB"} {
		valor /= unidade
		if valor < unidade || sufixo == "GB" {
			return Decimal(valor, 1) + " " + sufixo
		}
	}
	return "" // nunca chega aqui
}

// Barra desenha uma barra proporcional: o maior valor ocupa a largura toda.
func Barra(valor, maior, largura int) string {
	if maior <= 0 || valor <= 0 {
		return ""
	}
	n := max(1, valor*largura/maior) // valores pequenos ainda aparecem
	return strings.Repeat("█", n)
}
