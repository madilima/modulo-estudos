# 8. Pacotes, módulos e testes

## Pacotes

Um **pacote** é uma **pasta** com arquivos `.go`. Todos os arquivos da pasta começam com o mesmo `package nome`, e enxergam tudo uns dos outros (mesmo o que é minúsculo).

```
exemplos/                      módulo "exemplos" (tem o go.mod)
└── ex08-pacotes-testes/
    ├── main.go                package main
    └── desconto/
        ├── desconto.go        package desconto
        ├── desconto_test.go   package desconto       (teste "de dentro")
        └── example_test.go    package desconto_test  (teste "de fora")
```

Para usar o pacote, importe pelo **caminho do módulo + pasta**:

```go
import "exemplos/ex08-pacotes-testes/desconto"

final, desc, err := desconto.Aplicar(25_000, "MENOS50") // nome do pacote + nome exportado
```

| Regra | Detalhe |
|---|---|
| Nome do pacote | Curto, minúsculo, sem `_` nem maiúsculas, normalmente igual ao último nome da pasta: `desconto`, `http`, `strconv`. Evite nomes genéricos como `util`, `common`, `helpers` |
| Visibilidade | **Maiúscula** = exportado (visível para quem importa); minúscula = só dentro do pacote |
| Ciclos | **Proibidos**: se `a` importa `b`, `b` não pode importar `a` (nem indiretamente). Isso força uma arquitetura em camadas |
| `init()` | Uma função `func init()` roda sozinha quando o pacote é carregado. Existe, mas evite: esconde efeitos colaterais |
| Apelido | `import str "strings"`, ou `_` para importar só pelos efeitos (`import _ "time/tzdata"` no Projeto 2) |

### A pasta `internal`

Um pacote dentro de uma pasta `internal/` só pode ser importado por código **do mesmo módulo** (da pasta "pai" do `internal` para baixo). É a forma de dizer "isto é detalhe meu; não use de fora". O Go **garante** isso na compilação.

---

## Layout de um projeto

Não existe uma estrutura obrigatória, e para um programa pequeno **um `main.go` só** é o certo. Quando o projeto cresce, este é o layout mais comum (é o que os dois mini projetos usam):

```
meu-projeto/
├── go.mod
├── cmd/                       um subdiretório por EXECUTÁVEL
│   ├── api/main.go            go run ./cmd/api
│   └── gerador/main.go        go run ./cmd/gerador
└── internal/                  o código de verdade, dividido por responsabilidade
    ├── biblioteca/            domínio: tipos e regras (não sabe de HTTP nem de banco)
    ├── memoria/               armazenamento
    └── api/                   HTTP
```

| Pasta | Para quê |
|---|---|
| `cmd/nome/` | Um `package main` por executável, **fino**: lê configuração, monta as peças e chama |
| `internal/` | Pacotes que só este módulo usa (quase tudo, num serviço) |
| `testdata/` | Arquivos usados pelos testes. O `go` ignora essa pasta na compilação |
| `pkg/` | Às vezes usado para pacotes "públicos". Não é convenção oficial: muita gente dispensa |

> 💡 **Divida por responsabilidade, não por "tipo de arquivo".** Pastas `models/`, `controllers/`, `services/` (no estilo de outros frameworks) costumam gerar ciclos de importação em Go. Prefira pacotes que façam **uma coisa** (`registro`, `estatisticas`, `relatorio` no Projeto 1).

---

## Módulos e dependências

O `go.mod` declara o módulo e suas dependências:

```
module github.com/maria/minha-api

go 1.26.0

require (
	github.com/go-chi/chi/v5 v5.2.1
	github.com/jackc/pgx/v5 v5.7.2
)
```

| Comando | O que faz |
|---|---|
| `go get github.com/go-chi/chi/v5` | Adiciona a última versão |
| `go get github.com/go-chi/chi/v5@v5.2.1` | Uma versão específica |
| `go get -u ./...` | Atualiza as dependências (versões menores e correções) |
| `go mod tidy` | Acrescenta o que falta e **remove** o que não é mais usado. Rode antes de cada commit |
| `go list -m all` | Lista todas as dependências (diretas e indiretas) |
| `go mod why pacote` | Por que esta dependência está aqui? |
| `go get -tool golang.org/x/tools/cmd/stringer` | (Go 1.24+) registra uma **ferramenta** no `go.mod`; rode com `go tool stringer` |

- O **`go.sum`** guarda o *hash* de cada dependência baixada. Vai para o Git, e garante que todo mundo compila **exatamente** o mesmo código.
- Versões seguem **versionamento semântico** (`v1.2.3`). A partir da v2, o caminho de import muda: `github.com/go-chi/chi/v5`.
- As dependências são baixadas para um cache (`~/go/pkg/mod`) por um proxy público (`proxy.golang.org`), com verificação no banco de checksums do Go.

> 📌 Os exemplos e os dois mini projetos deste material **não têm nenhuma dependência externa**: tudo vem da biblioteca padrão. É um bom exercício de quanto ela já resolve.

---

## Testes

O Go tem testes **embutidos**: nada para instalar.

- Arquivos de teste terminam em **`_test.go`** (não entram no binário final).
- Cada teste é uma função `func TestNome(t *testing.T)`.
- Roda com **`go test ./...`**.

```go
package desconto

import "testing"

func TestNormalizar(t *testing.T) {
	got := normalizar("  black30\n")
	if got != "BLACK30" {
		t.Errorf("normalizar = %q, queria %q", got, "BLACK30")
	}
}
```

Não existe `assertEquals`: o teste é um `if` e uma mensagem. A convenção da mensagem é **"obtido, esperado"**: `Função(entrada) = obtido, queria esperado`.

| Método | Efeito |
|---|---|
| `t.Errorf(...)` / `t.Error(...)` | Marca como falho e **continua** (mostra todos os problemas de uma vez) |
| `t.Fatalf(...)` / `t.Fatal(...)` | Marca como falho e **para** este teste (quando continuar não faz sentido) |
| `t.Run(nome, func(t *testing.T))` | Subteste com nome (dá para rodar só ele) |
| `t.Helper()` | Numa função auxiliar: o erro aponta a linha de **quem chamou** |
| `t.TempDir()` | Pasta temporária, apagada no fim do teste |
| `t.Setenv(nome, valor)` | Muda uma variável de ambiente só durante o teste |
| `t.Context()` | (Go 1.24+) Um `context` cancelado quando o teste termina |
| `t.Cleanup(func())` | Roda no fim do teste (como um `defer` do teste) |
| `t.Parallel()` | Este teste pode rodar ao mesmo tempo que outros paralelos |
| `t.Skip(...)` | Pula o teste (ex.: precisa de banco e ele não está disponível) |

### Testes orientados a tabela (*table-driven*)

O padrão mais comum em Go: uma lista de casos e **um** laço.

```go
func TestAplicar(t *testing.T) {
	casos := []struct {
		nome         string
		valor        int64
		cupom        string
		wantFinal    int64
		wantDesconto int64
		wantErr      error
	}{
		{"10% de desconto", 10_000, "BEMVINDO10", 9_000, 1_000, nil},
		{"cupom em minúsculas e com espaços", 10_000, "  bemvindo10 ", 9_000, 1_000, nil},
		{"fixo abaixo do mínimo", 19_999, "MENOS50", 19_999, 0, ErrValorMinimo},
		{"percentual respeita o teto", 100_000, "BLACK30", 85_000, 15_000, nil},
		{"cupom inexistente", 10_000, "GRATIS", 10_000, 0, ErrCupomInexistente},
		// ... um caso novo = uma linha nova
	}

	for _, tc := range casos {
		t.Run(tc.nome, func(t *testing.T) {
			final, desconto, err := Aplicar(tc.valor, tc.cupom)
			if !errors.Is(err, tc.wantErr) {
				t.Fatalf("erro = %v, queria %v", err, tc.wantErr)
			}
			if final != tc.wantFinal || desconto != tc.wantDesconto {
				t.Errorf("Aplicar(%d, %q) = (%d, %d), queria (%d, %d)",
					tc.valor, tc.cupom, final, desconto, tc.wantFinal, tc.wantDesconto)
			}
		})
	}
}
```

Para comparar structs, slices e maps inteiros, use `reflect.DeepEqual(a, b)` (ou `slices.Equal`, `maps.Equal`). A biblioteca `github.com/google/go-cmp` mostra a **diferença** de forma legível, e a `testify` oferece `assert.Equal`; as duas são populares, mas opcionais.

### Teste "de dentro" ou "de fora"?

| `package desconto` | `package desconto_test` |
|---|---|
| Enxerga tudo, inclusive o que é minúsculo | Só enxerga o exportado, como quem importa o pacote |
| Bom para testar funções internas | Bom para testar a **API pública** e para os *Examples* |
| | **Resolve ciclos de importação**: no Projeto 2, os testes do `biblioteca` usam o `memoria`, que importa o `biblioteca`. De dentro, seria um ciclo; de fora, não |

### Comandos de teste

| Comando | O que faz |
|---|---|
| `go test ./...` | Todos os pacotes |
| `go test -v ./...` | Mostra cada teste e subteste |
| `go test -run TestAplicar ./...` | Só os testes cujo nome casa com a expressão (`-run 'TestAplicar/teto'` para um subteste) |
| `go test -count=1 ./...` | Ignora o cache (o Go guarda o resultado de testes que não mudaram) |
| `go test -race ./...` | Com o **detector de condição de corrida** ([cap. 9](09-concorrencia.md)). Use sempre em código concorrente |
| `go test -cover ./...` | Porcentagem do código executada pelos testes |
| `go test -coverprofile=c.out ./... && go tool cover -html=c.out` | Abre no navegador o código colorido: verde testado, vermelho não |
| `go test -bench . -benchmem` | Roda os benchmarks, com alocações de memória |
| `go test -fuzz FuzzAplicar -fuzztime 30s ./pacote` | Fuzzing por 30 segundos |
| `go test -shuffle on ./...` | Ordem aleatória (pega testes que dependem uns dos outros) |

### Benchmarks

```go
func BenchmarkAplicar(b *testing.B) {
	for b.Loop() { // Go 1.24+; antes: for i := 0; i < b.N; i++
		Aplicar(123_456, "black30")
	}
}
```

```
BenchmarkAplicar-10    	48485344	        24.64 ns/op
```

O Go repete o laço até ter uma medida estável: aqui, 48 milhões de vezes, 24,64 nanossegundos por chamada (o `-10` é o número de CPUs).

### Fuzzing

O fuzzer gera entradas aleatórias procurando quebrar uma **propriedade** que deve valer sempre:

```go
func FuzzAplicar(f *testing.F) {
	f.Add(int64(10_000), "BEMVINDO10") // sementes
	f.Fuzz(func(t *testing.T, valor int64, codigo string) {
		final, desconto, err := Aplicar(valor, codigo)
		if err != nil {
			return
		}
		if desconto < 0 || desconto > valor || final != valor-desconto {
			t.Fatalf("Aplicar(%d, %q) = (%d, %d): regra quebrada", valor, codigo, final, desconto)
		}
	})
}
```

Um `go test` comum roda só as sementes. Com `-fuzz`, ele explora: no nosso exemplo, rodou **mais de 500 mil entradas** em 6 segundos sem quebrar a regra. Quando acha uma falha, grava a entrada em `testdata/fuzz/` e ela vira um teste permanente.

### *Examples*: documentação que é testada

```go
func ExampleAplicar() {
	final, desc, err := desconto.Aplicar(25_000, "menos50")
	fmt.Println(final, desc, err)
	// Output:
	// 20000 5000 <nil>
}
```

O `go test` roda a função e **compara a saída** com o comentário `// Output:`. E o exemplo aparece na documentação do pacote (`go doc`, pkg.go.dev). A documentação nunca fica desatualizada, porque se ficar, o teste falha.

---

## Programa de exemplo

Pasta: [exemplos/ex08-pacotes-testes/](exemplos/ex08-pacotes-testes/)

**Caso de uso:** um pacote `desconto` que aplica cupons (percentual, valor fixo com mínimo, percentual com teto), usado por um `main` e coberto por testes de tabela, benchmark, fuzzing e um *Example*.

```bash
./rodar.sh ex08-pacotes-testes
```

```
R$ 159,90    BEMVINDO10  -> desconto R$ 15,99, paga R$ 143,91
R$ 320,00    menos50     -> desconto R$ 50,00, paga R$ 270,00
R$ 120,00    MENOS50     -> não atingiu o mínimo, paga R$ 120,00
R$ 899,00    BLACK30     -> desconto R$ 150,00, paga R$ 749,00
R$ 50,00     FRETEGRATIS -> cupom não existe, paga R$ 50,00
```

```bash
go test -v ./ex08-pacotes-testes/...
```

```
=== RUN   TestAplicar
=== RUN   TestAplicar/10%_de_desconto
...
--- PASS: TestAplicar (0.00s)
    --- PASS: TestAplicar/10%_de_desconto (0.00s)
    --- PASS: TestAplicar/cupom_em_minúsculas_e_com_espaços (0.00s)
    --- PASS: TestAplicar/fixo_acima_do_mínimo (0.00s)
    --- PASS: TestAplicar/fixo_exatamente_no_mínimo (0.00s)
    --- PASS: TestAplicar/fixo_abaixo_do_mínimo (0.00s)
    --- PASS: TestAplicar/percentual_respeita_o_teto (0.00s)
    --- PASS: TestAplicar/percentual_abaixo_do_teto (0.00s)
    --- PASS: TestAplicar/cupom_inexistente (0.00s)
    --- PASS: TestAplicar/valor_zero (0.00s)
    --- PASS: TestAplicar/valor_negativo (0.00s)
=== RUN   TestNormalizar
--- PASS: TestNormalizar (0.00s)
=== RUN   TestDescontoNuncaMaiorQueACompra
--- PASS: TestDescontoNuncaMaiorQueACompra (0.00s)
=== RUN   FuzzAplicar
--- PASS: FuzzAplicar (0.00s)
    --- PASS: FuzzAplicar/seed#0 (0.00s)
    --- PASS: FuzzAplicar/seed#1 (0.00s)
    --- PASS: FuzzAplicar/seed#2 (0.00s)
=== RUN   ExampleAplicar
--- PASS: ExampleAplicar (0.00s)
PASS
ok  	exemplos/ex08-pacotes-testes/desconto	0.316s
```

```bash
./rodar.sh testes
```

```
	exemplos/ex08-pacotes-testes		coverage: 0.0% of statements
ok  	exemplos/ex08-pacotes-testes/desconto	0.313s	coverage: 100.0% of statements
```

O pacote `desconto` tem **100% de cobertura**. O `main` tem 0%, e tudo bem: ele só monta e imprime. É por isso que se deixa o `main` fino e a lógica nos pacotes.

> ⚠️ Uma pegadinha que apareceu escrevendo este exemplo: no `ExampleAplicar`, a primeira versão tinha `final, desconto, err := desconto.Aplicar(...)`. A **variável** `desconto` "escondeu" o **pacote** `desconto`, e a linha seguinte (`desconto.Aplicar`) deixou de compilar: `desconto.Aplicar undefined (type int64 has no field or method Aplicar)`. Não dê a variáveis o nome de pacotes importados.

---

## Exercícios

1. Qual a diferença entre um pacote em `internal/` e um fora dele?
2. Por que o Go proíbe ciclos de importação? O que fazer quando `pedido` precisa de `cliente` e `cliente` precisa de `pedido`?
3. Escreva um teste de tabela para a função `classificarIMC` do [capítulo 4](04-controle-de-fluxo-e-funcoes.md), cobrindo os limites exatos (18,5; 25; 30).
4. Quando usar `t.Fatal` em vez de `t.Error`?
5. Escreva um `ExampleFormatarCPF` para a função do `ex04`.
6. Escreva uma função de fuzzing para `ValidarCPF` (do `ex04`) com a propriedade: "se for válido, `FormatarCPF` do resultado tem 14 caracteres".
7. Rode `go test -coverprofile=c.out ./ex08-pacotes-testes/... && go tool cover -html=c.out`. O que aparece?

<details>
<summary>Ver respostas</summary>

1. Um pacote em `internal/` só pode ser importado por código do mesmo módulo (da pasta acima do `internal` para baixo). O compilador recusa o import vindo de fora. Fora de `internal/`, qualquer um pode importar.
2. Ciclos deixariam a compilação e a inicialização ambíguas, e quase sempre indicam um projeto mal dividido. Soluções: mover o que os dois usam para um terceiro pacote (ex.: os tipos para um pacote de domínio), ou fazer um deles depender de uma **interface** definida no próprio pacote em vez do tipo concreto do outro.
3. ```go
   func TestClassificarIMC(t *testing.T) {
   	casos := []struct {
   		imc  float64
   		want string
   	}{
   		{18.4, "abaixo do peso"},
   		{18.5, "normal"},
   		{24.9, "normal"},
   		{25, "sobrepeso"},
   		{29.9, "sobrepeso"},
   		{30, "obesidade"},
   	}
   	for _, tc := range casos {
   		if got := classificarIMC(tc.imc); got != tc.want {
   			t.Errorf("classificarIMC(%v) = %q, queria %q", tc.imc, got, tc.want)
   		}
   	}
   }
   ```
4. `t.Fatal` quando continuar o teste não faz sentido ou daria panic (ex.: a função devolveu erro e você ia usar o resultado; o slice veio vazio e você ia acessar `[0]`). `t.Error` quando os próximos checks ainda são úteis: o teste mostra todos os problemas de uma vez.
5. ```go
   func ExampleFormatarCPF() {
   	fmt.Println(FormatarCPF("52998224725"))
   	// Output: 529.982.247-25
   }
   ```
6. ```go
   func FuzzValidarCPF(f *testing.F) {
   	f.Add("529.982.247-25")
   	f.Add("abc")
   	f.Fuzz(func(t *testing.T, entrada string) {
   		cpf, err := ValidarCPF(entrada)
   		if err != nil {
   			return
   		}
   		if got := FormatarCPF(cpf); len(got) != 14 {
   			t.Fatalf("FormatarCPF(%q) = %q", cpf, got)
   		}
   	})
   }
   ```
7. O navegador abre o código do pacote com as linhas executadas pelos testes em verde e as não executadas em vermelho. No `desconto`, tudo verde (100%).

</details>

---

⬅️ Anterior: [7. Tratamento de erros](07-erros.md) · ➡️ Próximo: [9. Concorrência](09-concorrencia.md)
