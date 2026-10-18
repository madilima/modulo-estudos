# 10. Generics, arquivos, JSON e datas

Este capítulo junta o que você vai usar em quase todo programa real: código genérico, iteradores, leitura e escrita de arquivos, CSV, JSON e datas.

## Generics

Até o Go 1.18 (2022), para ter um "Filtrar" para `[]int` e outro para `[]string`, era preciso escrever duas funções (ou usar `any` e perder a checagem de tipos). Com **parâmetros de tipo**, uma função serve para todos:

```go
// T e U são parâmetros de TIPO; any = "qualquer tipo"
func Mapear[T, U any](itens []T, f func(T) U) []U {
	resultado := make([]U, 0, len(itens))
	for _, item := range itens {
		resultado = append(resultado, f(item))
	}
	return resultado
}

func Filtrar[T any](itens []T, manter func(T) bool) []T {
	var resultado []T
	for _, item := range itens {
		if manter(item) {
			resultado = append(resultado, item)
		}
	}
	return resultado
}

nomes := Mapear(produtos, func(p Produto) string { return p.Nome }) // o Go deduz T=Produto, U=string
baratos := Filtrar(produtos, func(p Produto) bool { return p.Preco < 20_000 })
```

### Restrições (*constraints*)

O parâmetro de tipo diz **o que** o tipo precisa saber fazer:

| Restrição | Aceita | Permite |
|---|---|---|
| `any` | Qualquer tipo | Só atribuir e passar adiante |
| `comparable` | Tipos com `==` (números, strings, ponteiros, structs comparáveis) | `==`, `!=`, ser chave de map |
| `cmp.Ordered` | Números e strings | `<`, `>`, `<=`, `>=` |
| Sua própria interface com união | O que você listar | As operações comuns a todos |

```go
// ~int = "int ou qualquer tipo cujo tipo de base é int" (como Centavos int64)
type Numero interface {
	~int | ~int64 | ~float64
}

func Somar[T Numero](valores ...T) T {
	var total T
	for _, v := range valores {
		total += v
	}
	return total
}

type Centavos int64
Somar(1, 2, 3)                          // 6
Somar(1.5, 2.25)                        // 3.75
Somar(Centavos(1_000), Centavos(250))   // 1250: só funciona por causa do ~
```

### Tipos genéricos

```go
type Pilha[T any] struct {
	itens []T
}

func (p *Pilha[T]) Empilhar(v T) { p.itens = append(p.itens, v) }

func (p *Pilha[T]) Desempilhar() (T, bool) {
	var zero T // o zero value de T, seja ele qual for
	if len(p.itens) == 0 {
		return zero, false
	}
	topo := p.itens[len(p.itens)-1]
	p.itens = p.itens[:len(p.itens)-1]
	return topo, true
}

var historico Pilha[string]
numeros := Pilha[int]{}
```

No Projeto 2, `Pagina[T]` representa uma página de resultados de qualquer tipo, e `converterPagina[D, J]` transforma uma página do domínio numa página do JSON.

### Quando usar (e quando não)

| ✅ Use generics | ❌ Prefira outra coisa |
|---|---|
| Funções sobre coleções (filtrar, agrupar, paginar) | Quando uma **interface** resolve (comportamento diferente por tipo → interface) |
| Estruturas de dados (pilha, fila, cache, conjunto) | "Por precaução", para algo que hoje só tem um tipo |
| Utilitários de teste (`decodificar[T]` no Projeto 2) | Quando deixa o código mais difícil de ler que duas funções simples |

> 💡 Antes de escrever o seu, confira os pacotes `slices`, `maps` e `cmp`: boa parte dos "utilitários genéricos" já está lá. E as funções nativas `min` e `max` aceitam qualquer `cmp.Ordered`.

> ⚠️ Métodos **não** podem ter parâmetros de tipo próprios: `func (p *Pilha[T]) Mapear[U any](...)` não compila. Faça uma função comum: `func MapearPilha[T, U any](p *Pilha[T], ...)`.

---

## Iteradores (Go 1.23+)

Um iterador é uma **função** que entrega valores um a um para um `for range`. Os tipos ficam no pacote `iter`:

```go
type Seq[V any] func(yield func(V) bool)         // um valor por volta
type Seq2[K, V any] func(yield func(K, V) bool)  // dois valores (ex.: índice e valor)
```

```go
// Todos devolve um iterador do topo para a base da pilha.
func (p *Pilha[T]) Todos() iter.Seq[T] {
	return func(yield func(T) bool) {
		for _, v := range slices.Backward(p.itens) { // de trás para frente
			if !yield(v) { // false = quem está no for deu break
				return
			}
		}
	}
}

for acao := range historico.Todos() {
	fmt.Println(acao)
}
```

Iteradores podem ser **infinitos**, porque só produzem o próximo valor quando o `for` pede:

```go
func Fibonacci() iter.Seq[int] {
	return func(yield func(int) bool) {
		a, b := 0, 1
		for {
			if !yield(a) {
				return
			}
			a, b = b, a+b
		}
	}
}

for f := range Fibonacci() {
	if f > 100 {
		break
	}
	fmt.Print(f, " ") // 0 1 1 2 3 5 8 13 21 34 55 89
}
```

### Iteradores da biblioteca padrão

| Função | Produz |
|---|---|
| `slices.Values(s)` / `slices.All(s)` / `slices.Backward(s)` | Valores / índice e valor / de trás para frente |
| `maps.Keys(m)` / `maps.Values(m)` / `maps.All(m)` | Chaves / valores / chave e valor |
| `slices.Collect(seq)` | Junta num slice |
| `slices.Sorted(seq)` | Junta num slice **ordenado** (`slices.Sorted(maps.Keys(m))` é o jeito de percorrer um map em ordem) |
| `strings.SplitSeq(s, sep)` / `strings.Lines(s)` / `strings.FieldsSeq(s)` | (Go 1.24+) As partes, sem criar um slice |

---

## Arquivos

### Ler e gravar tudo de uma vez

```go
dados, err := os.ReadFile("config.json") // []byte
if err != nil {
	return err
}

err = os.WriteFile("saida.txt", []byte("olá\n"), 0o644) // cria ou sobrescreve
```

Simples, mas carrega o arquivo inteiro na memória: ótimo para arquivos pequenos (configuração, JSON de algumas centenas de KB).

### Ler linha a linha (arquivos grandes)

```go
f, err := os.Open("acesso.log")
if err != nil {
	return err
}
defer f.Close()

scanner := bufio.NewScanner(f)
for scanner.Scan() {
	linha := scanner.Text()
	// ...
}
if err := scanner.Err(); err != nil { // erro de leitura (não o fim do arquivo)
	return err
}
```

> ⚠️ Por padrão, o `Scanner` aceita linhas de até **64 KB**; uma linha maior para a leitura com `bufio.Scanner: token too long`. Para logs JSON grandes, aumente: `scanner.Buffer(make([]byte, 64*1024), 1024*1024)` (o Projeto 1 faz isso).

### Gravar com buffer

```go
f, err := os.Create("relatorio.txt")
if err != nil {
	return err
}
defer f.Close()

w := bufio.NewWriter(f) // junta as escritas pequenas em blocos
defer w.Flush()         // ⚠️ sem Flush, o fim do arquivo fica no buffer e se perde

fmt.Fprintf(w, "TOTAL: %d\n", total)
```

> ⚠️ Num arquivo de **escrita**, o erro do `Close` importa: é nele que aparecem problemas como disco cheio. O `ex11` mostra o padrão com retorno nomeado: `defer func() { if e := f.Close(); err == nil { err = e } }()`.

### Caminhos, pastas e erros

| Função | Para quê |
|---|---|
| `filepath.Join("dados", "a.csv")` | Monta caminhos com o separador do sistema (`/` ou `\`) |
| `filepath.Ext`, `filepath.Base`, `filepath.Dir` | Extensão, nome do arquivo, pasta |
| `os.MkdirAll("saida/2026", 0o755)` | Cria a pasta e as que faltarem |
| `os.Stat(caminho)` | Informações (tamanho, se é pasta, data) |
| `filepath.WalkDir(raiz, func)` | Percorre uma árvore de pastas (o Projeto 1 usa) |
| `os.Remove`, `os.RemoveAll`, `os.Rename` | Apagar, apagar pasta inteira, mover |
| `errors.Is(err, fs.ErrNotExist)` | O arquivo não existe? |

Permissões em octal: `0o644` (dono lê e escreve, os outros só leem) para arquivos, `0o755` para pastas.

> 💡 Com `//go:embed`, arquivos (templates, SQL, páginas estáticas) vão **dentro do binário**: `//go:embed templates/*.html` acima de uma variável `embed.FS`. Continua sendo um arquivo só para fazer deploy.

### CSV

```go
leitor := csv.NewReader(arquivo)
cabecalho, err := leitor.Read() // uma linha: []string
for {
	registro, err := leitor.Read()
	if errors.Is(err, io.EOF) {
		break // fim do arquivo
	}
	if err != nil {
		return err
	}
	// registro[0], registro[1]...
}
```

O `encoding/csv` trata campos entre aspas, vírgulas e aspas dentro de campos (`"Biscoito ""recheado"" 140g"`). Para separador `;` (comum em planilhas brasileiras): `leitor.Comma = ';'`.

---

## JSON

```go
type Produto struct {
	Codigo    int       `json:"codigo"`
	Nome      string    `json:"nome"`
	Preco     int64     `json:"preco_centavos"`
	Validade  time.Time `json:"validade,omitzero"` // some se for a data zero (Go 1.24+)
	Alerta    string    `json:"alerta,omitempty"`  // some se for ""
	Interno   string    `json:"-"`                 // nunca vai para o JSON
	custo     int64     // minúsculo: o encoding/json IGNORA
}
```

| Função | De → para |
|---|---|
| `json.Marshal(v)` | Valor Go → `[]byte` JSON |
| `json.MarshalIndent(v, "", "  ")` | Idem, formatado |
| `json.Unmarshal(dados, &v)` | `[]byte` JSON → valor Go (passe um **ponteiro**!) |
| `json.NewEncoder(w).Encode(v)` | Escreve direto num `io.Writer` (resposta HTTP, arquivo) |
| `json.NewDecoder(r).Decode(&v)` | Lê direto de um `io.Reader` (corpo da requisição) |

### As *struct tags*

O texto entre crases depois do campo. A do JSON tem o formato `json:"nome,opções"`:

| Tag | Efeito |
|---|---|
| `json:"preco_centavos"` | Nome do campo no JSON (o padrão seria `"Preco"`) |
| `json:",omitempty"` | Omite se for zero value "vazio": `0`, `""`, `false`, `nil`, slice/map vazio |
| `json:",omitzero"` | (Go 1.24+) Omite se for o zero value, incluindo structs como `time.Time` (que o `omitempty` não omite) |
| `json:"-"` | Nunca serializa |
| `json:",string"` | Número como texto: `"42"` |

### Regras que pegam

| Regra | Consequência |
|---|---|
| Só campos **exportados** (maiúscula) entram no JSON | Campo `nome string` não aparece e não é lido, sem erro nenhum |
| Campos que vêm no JSON e não existem na struct são **ignorados** | Um erro de digitação (`"titlo"`) passa em silêncio. Use `dec.DisallowUnknownFields()` |
| Campo ausente no JSON = zero value | Não dá para distinguir "veio 0" de "não veio". Use ponteiro (`*int`): `nil` = não veio (o parser JSONL do Projeto 1 faz isso) |
| Em `map[string]any`, **todo número vira `float64`** | `generico["total"]` é `float64(3)`, não `int`. Use `dec.UseNumber()` ou uma struct |
| `time.Time` vira texto RFC 3339 | `"2027-03-15T00:00:00Z"` |
| Slice `nil` vira `null`; vazio vira `[]` | Em APIs, inicialize com `make([]T, 0)` |
| `[]byte` vira texto em **base64** | |

Para controlar o formato de um tipo, implemente `MarshalJSON() ([]byte, error)` e `UnmarshalJSON([]byte) error`.

---

## Datas e horas

### O formato de referência: 2006-01-02 15:04:05

Em vez de `dd/MM/yyyy`, o Go usa uma **data de exemplo**. Você escreve como **esta data específica** ficaria no formato desejado:

```
Mon Jan 2 15:04:05 MST 2006   =   01/02 03:04:05PM '06 -0700
                                   1  2  3  4  5      6   7
```

| Parte | Escreva | Exemplo |
|---|---|---|
| Ano | `2006` (ou `06`) | 2026 |
| Mês | `01` (ou `1`, `Jan`, `January`) | 10 |
| Dia | `02` (ou `2`) | 18 |
| Hora (24h) | `15` | 14 |
| Hora (12h) | `03` + `PM` | 02 PM |
| Minuto | `04` | 05 |
| Segundo | `05` | 09 |
| Fuso | `-0700`, `-07:00`, `MST` | -0300 |
| Dia da semana | `Mon`, `Monday` | Sun |

```go
t.Format("02/01/2006")          // "18/10/2026"   (padrão brasileiro)
t.Format("02/01/2006 15:04")    // "18/10/2026 14:05"
t.Format("dd/mm/yyyy")          // ❌ "dd/mm/yyyy" (literal: não é um formato!)
t.Format(time.DateOnly)         // "2026-10-18"   (constante = "2006-01-02")
t.Format(time.RFC3339)          // "2026-10-18T14:05:00-03:00" (o das APIs)
```

> ⚠️ Os nomes saem **em inglês** (`Sunday`, `Oct`): o pacote `time` não tem idiomas. Para português, use um array de nomes indexado por `t.Weekday()` ou `t.Month()` (o `ex11` mostra).

### Operações

| Para | Use |
|---|---|
| Agora | `time.Now()` |
| Uma data específica | `time.Date(2026, time.October, 18, 8, 30, 0, 0, time.UTC)` |
| Texto → data | `time.Parse("2006-01-02", "2026-10-18")` (sem fuso no texto = UTC) |
| Texto → data num fuso | `time.ParseInLocation(layout, texto, fuso)` |
| Somar duração | `t.Add(90 * time.Minute)` |
| Somar dias/meses/anos | `t.AddDate(0, 1, 0)` (+1 mês) |
| Diferença | `t2.Sub(t1)` → `time.Duration` |
| Tempo desde | `time.Since(inicio)` (medir quanto algo demorou) |
| Comparar | `t1.Before(t2)`, `t1.After(t2)`, `t1.Equal(t2)` |
| Zero value? | `t.IsZero()` |
| Fuso | `fuso, _ := time.LoadLocation("America/Sao_Paulo")`; `t.In(fuso)` |

> ⚠️ Compare datas com **`Equal`**, não com `==`. Duas datas iguais em fusos diferentes (ou uma com leitura do relógio monotônico) são diferentes para o `==`.

> 💡 `LoadLocation` precisa do banco de fusos do sistema, que não existe em containers mínimos (`scratch`). Um `import _ "time/tzdata"` embute o banco no binário (~450 KB). O Projeto 2 faz isso.

### `time.Duration`

```go
prazo := 90 * time.Minute
fmt.Println(prazo)           // 1h30m0s
prazo.Seconds()              // 5400
d, _ := time.ParseDuration("1h15m30s")
time.Sleep(500 * time.Millisecond)
```

Uma `Duration` é um `int64` de **nanossegundos**. Na hora de multiplicar por uma variável: `time.Duration(n) * time.Second` (não `n * time.Second`, que não compila com `n int`).

---

## Programas de exemplo

### Generics e iteradores

Arquivo: [exemplos/ex10-generics/main.go](exemplos/ex10-generics/main.go)

```bash
./rodar.sh ex10-generics
```

```
=== 1. MAPEAR, FILTRAR, REDUZIR ===
nomes: [Teclado Monitor Mouse Webcam Headset]
abaixo de R$ 200: [Teclado Mouse Headset]
total em centavos: 167770
iniciais: TMMWH

=== 2. RESTRIÇÕES ===
Somar ints    : 6
Somar floats  : 3.75
Somar Centavos: 1250
mais caro     : Monitor
nome mais longo: Teclado
max nativo    : 9 uva
  periféricos  [Teclado Mouse]
  vídeo        [Monitor Webcam]
  áudio        [Headset]

=== 3. TIPO GENÉRICO: Pilha[T] ===
  na pilha: colar
  na pilha: negrito
  na pilha: digitar
desfazer: colar | restam 2
Pilha[int]: 42 true | desempilhar vazia ok = false

=== 4. ITERADORES (range sobre funções) ===
Fibonacci até 100: 0 1 1 2 3 5 8 13 21 34 55 89
chaves ordenadas: [café leite pão]
2=três 1=dois 0=um
[2026] [10] [18]
Collect: [negrito digitar]
```

> ⚠️ Repare na ordem das categorias: **"áudio" ficou depois de "vídeo"**. Strings são ordenadas **byte a byte**, e o `á` (bytes `0xC3 0xA1`) vem depois de qualquer letra sem acento. Para ordenar como num dicionário, use `golang.org/x/text/collate`.

### Arquivos, CSV, JSON e datas

Arquivo: [exemplos/ex11-arquivos-json/main.go](exemplos/ex11-arquivos-json/main.go) · Entrada: [exemplos/dados/produtos.csv](exemplos/dados/produtos.csv)

**Caso de uso:** ler o cadastro de produtos de um CSV (com uma linha ruim), converter preços para centavos **sem passar por float**, marcar alertas de estoque e validade, gerar um JSON e um relatório em texto.

```bash
./rodar.sh ex11-arquivos-json
```

```
⚠️  linha 7 ignorada: preço "dezenove" inválido
=== 1. CSV: 7 produtos válidos ===
  1001 Café torrado 500g          mercearia    R$ 18,90  estoque  40  vence 15/03/2027 (148 dias)
  1002 Leite integral 1L          laticínios    R$ 6,49  estoque 120  vence 02/11/2026 (15 dias)
  1003 Iogurte natural            laticínios    R$ 3,99  estoque  60  vence 25/10/2026 (7 dias)
  1004 Fone de ouvido             eletrônicos  R$ 89,90  estoque  15  sem validade
  1005 Biscoito "recheado" 140g   mercearia     R$ 4,50  estoque 200  vence 10/01/2027 (84 dias)
  1007 Carregador USB-C           eletrônicos  R$ 59,00  estoque   0  sem validade
  1008 Pão de forma               padaria       R$ 8,99  estoque  25  vence 21/10/2026 (3 dias)

=== 2. JSON: gravar e ler de volta ===
[
  {
    "codigo": 1001,
    "nome": "Café torrado 500g",
    "categoria": "mercearia",
    "preco_centavos": 1890,
    "estoque": 40,
    "validade": "2027-03-15T00:00:00Z"
  },
  ...
lidos do JSON: 7 produtos; o 4º (Fone de ouvido) tem validade zero? true

=== 3. JSON sem struct (map[string]any) ===
total = 3 (tipo float64) | itens = [a b]
extra.pagina = 1
campo desconhecido: json: unknown field "cor"

=== 4. RELATÓRIO EM TEXTO (bufio) ===
 1 | RELATÓRIO DE ESTOQUE - 18/10/2026
 2 | ============================================
 3 | mercearia                         R$ 1656,00
 4 | laticínios                        R$ 1018,20
 5 | eletrônicos                       R$ 1348,50
 6 | padaria                            R$ 224,75
 7 | --------------------------------------------
 8 | TOTAL EM ESTOQUE                  R$ 4247,45
 9 |
10 | ALERTAS
11 | - Iogurte natural: vence em até 7 dias
12 | - Carregador USB-C: sem estoque
13 | - Pão de forma: vence em até 7 dias

=== 5. DATAS E DURAÇÕES ===
hoje             : 18/10/2026 Sunday -> domingo
daqui a um mês   : 18/11/2026
diferença        : 744h0m0s = 31 dias
90 minutos       : 1h30m0s | em segundos: 5400
8h30 + 90min     : 10:00
formato completo : 18/10/2026 08:30:00 (Sun)
data inválida    : parsing time "2026-02-30": day out of range
```

Detalhes para observar no código:
- o produto **1006** tem o preço `dezenove`: a linha é ignorada, o erro é guardado com o número da linha e todos são devolvidos juntos com `errors.Join`;
- o **Fone de ouvido** não tem validade: no JSON, o campo `validade` some (por causa do `omitzero`);
- a "data de hoje" é **fixa** no código (`18/10/2026`), para que os "dias até vencer" não mudem a cada execução. Em produção seria `time.Now()`, de preferência **injetado** (veja o relógio do Projeto 2);
- `paraCentavos("18.90")` faz a conversão com `strings.Cut` e `strconv.ParseInt`, sem `float64`.

---

## Exercícios

1. Escreva `Contem[T comparable](s []T, v T) bool`. Por que `any` não serviria?
2. Escreva `AgruparPor[T any, K comparable](itens []T, chave func(T) K) map[K][]T` e use-o para agrupar produtos por categoria.
3. Crie um tipo genérico `Fila[T]` (o primeiro a entrar é o primeiro a sair) com `Entrar`, `Sair` e `Vazia`.
4. Escreva um iterador `Pares(n int) iter.Seq[int]` que produza os pares de 0 a n.
5. Leia um arquivo de texto e imprima as 5 palavras mais frequentes (junte com o [capítulo 5](05-arrays-slices-maps.md)).
6. Dado o JSON `{"nome":"Ana","idade":30,"emails":["a@x.com","ana@y.com"]}`, crie a struct com as tags e faça o `Unmarshal`. Depois, gere o JSON de volta sem o campo `idade` quando ele for 0.
7. Formate `time.Date(2026, 12, 25, 18, 30, 0, 0, time.UTC)` como `25/12/2026 às 18h30`.
8. Calcule quantos dias faltam do dia de hoje até o Natal deste ano.

<details>
<summary>Ver respostas</summary>

1. ```go
   func Contem[T comparable](s []T, v T) bool {
   	for _, x := range s {
   		if x == v {
   			return true
   		}
   	}
   	return false
   }
   ```
   Com `any`, o `==` não compila: nem todo tipo é comparável (slices e maps não são). (Na prática, use `slices.Contains`.)
2. ```go
   func AgruparPor[T any, K comparable](itens []T, chave func(T) K) map[K][]T {
   	grupos := make(map[K][]T)
   	for _, item := range itens {
   		k := chave(item)
   		grupos[k] = append(grupos[k], item)
   	}
   	return grupos
   }

   porCategoria := AgruparPor(produtos, func(p Produto) string { return p.Categoria })
   ```
3. ```go
   type Fila[T any] struct{ itens []T }

   func (f *Fila[T]) Entrar(v T)  { f.itens = append(f.itens, v) }
   func (f *Fila[T]) Vazia() bool { return len(f.itens) == 0 }

   func (f *Fila[T]) Sair() (T, bool) {
   	var zero T
   	if f.Vazia() {
   		return zero, false
   	}
   	v := f.itens[0]
   	f.itens = f.itens[1:]
   	return v, true
   }
   ```
4. ```go
   func Pares(n int) iter.Seq[int] {
   	return func(yield func(int) bool) {
   		for i := 0; i <= n; i += 2 {
   			if !yield(i) {
   				return
   			}
   		}
   	}
   }
   ```
5. ```go
   dados, err := os.ReadFile("texto.txt")
   if err != nil {
   	log.Fatal(err)
   }
   contagem := map[string]int{}
   for _, p := range strings.Fields(strings.ToLower(string(dados))) {
   	contagem[strings.Trim(p, ".,;:!?\"()")]++
   }
   palavras := slices.Collect(maps.Keys(contagem))
   slices.SortFunc(palavras, func(a, b string) int {
   	return cmp.Or(cmp.Compare(contagem[b], contagem[a]), strings.Compare(a, b))
   })
   for _, p := range palavras[:min(5, len(palavras))] {
   	fmt.Println(p, contagem[p])
   }
   ```
6. ```go
   type Pessoa struct {
   	Nome   string   `json:"nome"`
   	Idade  int      `json:"idade,omitempty"`
   	Emails []string `json:"emails"`
   }

   var p Pessoa
   err := json.Unmarshal([]byte(entrada), &p)
   p.Idade = 0
   saida, _ := json.Marshal(p) // {"nome":"Ana","emails":["a@x.com","ana@y.com"]}
   ```
7. `t.Format("02/01/2006 às 15h04")`. (O "às" e o "h" não são partes do layout, então saem como estão.)
8. ```go
   fuso, _ := time.LoadLocation("America/Sao_Paulo")
   agora := time.Now().In(fuso)
   hoje := time.Date(agora.Year(), agora.Month(), agora.Day(), 0, 0, 0, 0, fuso)
   natal := time.Date(agora.Year(), time.December, 25, 0, 0, 0, 0, fuso)
   dias := int(natal.Sub(hoje).Hours() / 24)
   ```
   Comparar meia-noite com meia-noite evita que a hora atual "coma" um dia da conta.

</details>

---

⬅️ Anterior: [9. Concorrência](09-concorrencia.md) · ➡️ Próximo: [11. Web e APIs com net/http](11-web-e-apis.md)
