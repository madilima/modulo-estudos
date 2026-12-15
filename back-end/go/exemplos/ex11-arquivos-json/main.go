// Exemplo 11: arquivos, CSV, JSON e datas.
//
// Caso de uso: ler o cadastro de produtos de um CSV, validar, gerar um
// JSON (como o de uma API) e um relatório de estoque em texto.
//
// Rode de dentro da pasta exemplos (os caminhos são relativos a ela):
//
//	go run ./ex11-arquivos-json
//
// Entrada: dados/produtos.csv   Saídas: saida/produtos.json e saida/relatorio.txt
package main

import (
	"bufio"
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

// As "struct tags" (entre crases) dizem ao encoding/json o nome de cada campo.
type Produto struct {
	Codigo    int       `json:"codigo"`
	Nome      string    `json:"nome"`
	Categoria string    `json:"categoria"`
	Preco     int64     `json:"preco_centavos"`
	Estoque   int       `json:"estoque"`
	Validade  time.Time `json:"validade,omitzero"` // omitzero: some do JSON se for a data zero
	Alerta    string    `json:"alerta,omitempty"`  // omitempty: some se for ""
	custo     int64     // minúsculo: o JSON ignora (não é exportado)
}

// O Go usa uma data de REFERÊNCIA para formatos: 2 de janeiro de 2006, 15:04:05.
const (
	formatoISO = "2006-01-02"
	formatoBR  = "02/01/2006"
)

// O pacote time não traduz nomes: Weekday() devolve "Sunday".
var diasDaSemana = [...]string{"domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"}

// Data fixa para o resultado do exemplo não mudar a cada dia.
var hoje = time.Date(2026, time.October, 18, 0, 0, 0, 0, time.UTC)

func main() {
	produtos, err := lerCSV(filepath.Join("dados", "produtos.csv"))
	if err != nil {
		fmt.Println("⚠️ ", err) // erros de linha não impedem de usar as linhas boas
	}
	fmt.Printf("=== 1. CSV: %d produtos válidos ===\n", len(produtos))
	for _, p := range produtos {
		fmt.Printf("  %d %-26s %-12s %8s  estoque %3d  %s\n",
			p.Codigo, p.Nome, p.Categoria, reais(p.Preco), p.Estoque, validadeTexto(p.Validade))
	}

	marcarAlertas(produtos)

	if err := os.MkdirAll("saida", 0o755); err != nil {
		fmt.Println("erro:", err)
		return
	}

	fmt.Println("\n=== 2. JSON: gravar e ler de volta ===")
	if err := gravarJSON(filepath.Join("saida", "produtos.json"), produtos); err != nil {
		fmt.Println("erro:", err)
		return
	}
	dados, _ := os.ReadFile(filepath.Join("saida", "produtos.json"))
	trecho, _, _ := strings.Cut(string(dados), "},") // só o primeiro objeto
	fmt.Println(trecho + "},")
	fmt.Println("  ...")

	var lidos []Produto
	if err := json.Unmarshal(dados, &lidos); err != nil {
		fmt.Println("erro:", err)
		return
	}
	fmt.Printf("lidos do JSON: %d produtos; o 4º (%s) tem validade zero? %t\n",
		len(lidos), lidos[3].Nome, lidos[3].Validade.IsZero())

	fmt.Println("\n=== 3. JSON sem struct (map[string]any) ===")
	resposta := `{"status":"ok","total":3,"itens":["a","b"],"extra":{"pagina":1}}`
	var generico map[string]any
	json.Unmarshal([]byte(resposta), &generico)
	fmt.Printf("total = %v (tipo %T) | itens = %v\n", generico["total"], generico["total"], generico["itens"])
	if extra, ok := generico["extra"].(map[string]any); ok {
		fmt.Println("extra.pagina =", extra["pagina"])
	}

	// Validar campos desconhecidos: útil em APIs.
	dec := json.NewDecoder(strings.NewReader(`{"codigo":1,"nome":"X","cor":"azul"}`))
	dec.DisallowUnknownFields()
	var p Produto
	fmt.Println("campo desconhecido:", dec.Decode(&p))

	fmt.Println("\n=== 4. RELATÓRIO EM TEXTO (bufio) ===")
	caminho := filepath.Join("saida", "relatorio.txt")
	if err := gravarRelatorio(caminho, produtos); err != nil {
		fmt.Println("erro:", err)
		return
	}
	if err := mostrarArquivo(caminho); err != nil {
		fmt.Println("erro:", err)
	}

	fmt.Println("\n=== 5. DATAS E DURAÇÕES ===")
	vencimento := hoje.AddDate(0, 1, 0) // +1 mês
	fmt.Println("hoje             :", hoje.Format(formatoBR), hoje.Weekday(), "->", diasDaSemana[hoje.Weekday()])
	fmt.Println("daqui a um mês   :", vencimento.Format(formatoBR))
	fmt.Println("diferença        :", vencimento.Sub(hoje), "=", vencimento.Sub(hoje).Hours()/24, "dias")
	prazo := 90 * time.Minute
	fmt.Println("90 minutos       :", prazo, "| em segundos:", prazo.Seconds())
	inicio := time.Date(2026, 10, 18, 8, 30, 0, 0, time.UTC)
	fmt.Println("8h30 + 90min     :", inicio.Add(prazo).Format("15:04"))
	fmt.Println("formato completo :", inicio.Format("02/01/2006 15:04:05 (Mon)"))
	if _, err := time.Parse(formatoISO, "2026-02-30"); err != nil {
		fmt.Println("data inválida    :", err)
	}
}

// lerCSV devolve os produtos válidos e um erro que junta todas as linhas ruins.
func lerCSV(caminho string) ([]Produto, error) {
	arquivo, err := os.Open(caminho)
	if err != nil {
		return nil, fmt.Errorf("abrir cadastro: %w", err)
	}
	defer arquivo.Close() // fecha ao sair da função, aconteça o que acontecer

	leitor := csv.NewReader(arquivo)
	if _, err := leitor.Read(); err != nil { // pula o cabeçalho
		return nil, fmt.Errorf("ler cabeçalho: %w", err)
	}

	var produtos []Produto
	var erros []error
	for linha := 2; ; linha++ {
		registro, err := leitor.Read()
		if errors.Is(err, io.EOF) {
			break
		}
		if err != nil {
			return produtos, fmt.Errorf("linha %d: %w", linha, err)
		}
		p, err := converter(registro)
		if err != nil {
			erros = append(erros, fmt.Errorf("linha %d ignorada: %w", linha, err))
			continue
		}
		produtos = append(produtos, p)
	}
	return produtos, errors.Join(erros...)
}

func converter(r []string) (Produto, error) {
	codigo, err := strconv.Atoi(r[0])
	if err != nil {
		return Produto{}, fmt.Errorf("código %q inválido", r[0])
	}
	preco, err := paraCentavos(r[3])
	if err != nil {
		return Produto{}, err
	}
	estoque, err := strconv.Atoi(r[4])
	if err != nil {
		return Produto{}, fmt.Errorf("estoque %q inválido", r[4])
	}
	var validade time.Time // zero value = sem validade
	if r[5] != "" {
		validade, err = time.Parse(formatoISO, r[5])
		if err != nil {
			return Produto{}, fmt.Errorf("validade %q inválida", r[5])
		}
	}
	return Produto{
		Codigo: codigo, Nome: r[1], Categoria: r[2],
		Preco: preco, Estoque: estoque, Validade: validade,
		custo: preco * 6 / 10,
	}, nil
}

// paraCentavos converte "18.90" em 1890 sem passar por float (exato).
func paraCentavos(s string) (int64, error) {
	reais, centavos, temPonto := strings.Cut(s, ".")
	switch {
	case !temPonto:
		centavos = "00"
	case len(centavos) == 1:
		centavos += "0"
	case len(centavos) != 2:
		return 0, fmt.Errorf("preço %q: use até 2 casas decimais", s)
	}
	r, err1 := strconv.ParseInt(reais, 10, 64)
	c, err2 := strconv.ParseInt(centavos, 10, 64)
	if err1 != nil || err2 != nil || r < 0 || c < 0 {
		return 0, fmt.Errorf("preço %q inválido", s)
	}
	return r*100 + c, nil
}

func reais(c int64) string { return fmt.Sprintf("R$ %d,%02d", c/100, c%100) }

func diasAte(t time.Time) int { return int(t.Sub(hoje).Hours() / 24) }

func validadeTexto(t time.Time) string {
	if t.IsZero() {
		return "sem validade"
	}
	return fmt.Sprintf("vence %s (%d dias)", t.Format(formatoBR), diasAte(t))
}

func marcarAlertas(produtos []Produto) {
	for i := range produtos { // pelo índice, para alterar o item do slice
		p := &produtos[i]
		switch {
		case p.Estoque == 0:
			p.Alerta = "sem estoque"
		case !p.Validade.IsZero() && diasAte(p.Validade) <= 7:
			p.Alerta = "vence em até 7 dias"
		}
	}
}

func gravarJSON(caminho string, produtos []Produto) error {
	dados, err := json.MarshalIndent(produtos, "", "  ")
	if err != nil {
		return fmt.Errorf("gerar JSON: %w", err)
	}
	return os.WriteFile(caminho, dados, 0o644)
}

func gravarRelatorio(caminho string, produtos []Produto) (err error) {
	arquivo, err := os.Create(caminho) // cria ou apaga o conteúdo
	if err != nil {
		return err
	}
	// Num arquivo de ESCRITA, o erro do Close importa (pode ser o disco cheio).
	defer func() {
		if errClose := arquivo.Close(); err == nil {
			err = errClose
		}
	}()

	w := bufio.NewWriter(arquivo) // junta as escritas em blocos
	defer w.Flush()

	fmt.Fprintf(w, "RELATÓRIO DE ESTOQUE - %s\n", hoje.Format(formatoBR))
	fmt.Fprintln(w, strings.Repeat("=", 44))
	porCategoria := map[string]int64{}
	var categorias []string
	var totalGeral int64
	for _, p := range produtos {
		if _, existe := porCategoria[p.Categoria]; !existe {
			categorias = append(categorias, p.Categoria)
		}
		valor := p.Preco * int64(p.Estoque)
		porCategoria[p.Categoria] += valor
		totalGeral += valor
	}
	for _, c := range categorias {
		fmt.Fprintf(w, "%-20s %23s\n", c, reais(porCategoria[c]))
	}
	fmt.Fprintln(w, strings.Repeat("-", 44))
	fmt.Fprintf(w, "%-20s %23s\n", "TOTAL EM ESTOQUE", reais(totalGeral))
	fmt.Fprintln(w, "\nALERTAS")
	for _, p := range produtos {
		if p.Alerta != "" {
			fmt.Fprintf(w, "- %s: %s\n", p.Nome, p.Alerta)
		}
	}
	return nil
}

func mostrarArquivo(caminho string) error {
	arquivo, err := os.Open(caminho)
	if err != nil {
		return err
	}
	defer arquivo.Close()

	scanner := bufio.NewScanner(arquivo) // lê linha a linha
	n := 0
	for scanner.Scan() {
		n++
		fmt.Printf("%2d | %s\n", n, scanner.Text())
	}
	return scanner.Err()
}
