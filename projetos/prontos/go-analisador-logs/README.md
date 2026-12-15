# Mini Projeto 1: Analisador de Logs (CLI)

Uma ferramenta de linha de comando que lê os **logs de acesso** de servidores web e responde às perguntas que todo time de plantão faz depois de um alerta:

- quantas requisições deram erro, e **quando**?
- qual rota está **lenta** (p95, p99)?
- quem está fazendo **requisições demais** (um robô)?
- o log tem **linhas quebradas**? Em que arquivo e linha?

É o tipo de programa que equipes de SRE, DevOps e backend escrevem em Go: um binário único, rápido, que lê arquivos grandes (inclusive compactados) **em paralelo** e funciona igual em Linux, macOS e Windows.

## O que você pratica

| Conceito | Onde aparece | Capítulo |
|---|---|---|
| **Interfaces** (dois formatos de log, um só código) | `registro.Parser`, `Nginx`, `JSONL` | [6](../../../back-end/go/06-structs-metodos-interfaces.md) |
| **Pool de workers**, fan-out / fan-in | `processador.Processar` | [9](../../../back-end/go/09-concorrencia.md#pool-de-workers) |
| Acumuladores **sem lock** + merge (map-reduce) | `estatisticas.Acumulador.Juntar` | [9](../../../back-end/go/09-concorrencia.md) |
| **context** e Ctrl+C (`signal.NotifyContext`) | `cmd/analisador/main.go`, `processarArquivo` | [9](../../../back-end/go/09-concorrencia.md#context-prazos-e-cancelamento) |
| Composição de **`io.Reader`** (gzip transparente) | `processador.abrir` | [10](../../../back-end/go/10-generics-arquivos-json.md) |
| `bufio.Scanner` com buffer maior, `filepath.WalkDir` | `processarArquivo`, `ListarArquivos` | [10](../../../back-end/go/10-generics-arquivos-json.md) |
| **regexp**, `time.Parse` com layout, `strconv` | `registro/nginx.go` | [3](../../../back-end/go/03-tipos-variaveis-constantes.md), [10](../../../back-end/go/10-generics-arquivos-json.md) |
| `encoding/json`: tags, ponteiros para "campo ausente", tipos de erro | `registro/jsonl.go` | [7](../../../back-end/go/07-erros.md), [10](../../../back-end/go/10-generics-arquivos-json.md) |
| **Erros**: `errors.Join`, `%w`, `errors.As`, sentinela | `processador`, `registro` | [7](../../../back-end/go/07-erros.md) |
| **Generics** (`ranking[K cmp.Ordered]`) | `estatisticas.go` | [10](../../../back-end/go/10-generics-arquivos-json.md) |
| `flag.FlagSet`, códigos de saída, **main testável** | `cmd/analisador` | [8](../../../back-end/go/08-pacotes-modulos-testes.md), [12](../../../back-end/go/12-coisas-uteis.md) |
| Pacotes `internal/`, layout `cmd/` | estrutura do projeto | [8](../../../back-end/go/08-pacotes-modulos-testes.md#layout-de-um-projeto) |
| **Testes** de tabela, `t.TempDir`, `t.Helper`, `io.Writer` falso, `-race` | todos os `*_test.go` | [8](../../../back-end/go/08-pacotes-modulos-testes.md) |
| `math/rand/v2` com semente (dados reproduzíveis) | `cmd/gerador` | [12](../../../back-end/go/12-coisas-uteis.md) |

## Como rodar

```bash
./executar.sh
```

O script roda `go run ./cmd/analisador dados`. Outras formas:

```bash
./executar.sh -formato json
```

```bash
./executar.sh -top 3 -lento 500ms
```

```bash
./executar.sh testes
```

```bash
./executar.sh gerar
```

O `gerar` recria os 4 arquivos de `dados/` (com a mesma semente, saem **idênticos**).

Para gerar um executável e usar fora do projeto:

```bash
go build -o analisador ./cmd/analisador
```

```bash
./analisador -h
```

```
uso: analisador [opções] arquivo-ou-pasta...

Lê logs .log (Nginx) e .jsonl (JSON lines), também compactados com .gz.

opções:
  -formato string
    	formato da saída: "texto" ou "json" (default "texto")
  -lento duration
    	a partir de quanto tempo a requisição é lenta (ex.: 500ms, 2s) (default 1s)
  -top int
    	tamanho dos rankings (endpoints, IPs e status) (default 5)
  -workers int
    	quantos arquivos processar ao mesmo tempo (default 10)
```

| Código de saída | Quando |
|---|---|
| `0` | Tudo certo (linhas inválidas são **avisadas**, mas não são erro) |
| `1` | Algum arquivo não pôde ser lido (os outros são processados mesmo assim) |
| `2` | Uso incorreto (flag desconhecida, sem arquivos, `-formato xml`...) |
| `130` | Interrompido com Ctrl+C |

---

## Estrutura

```
projeto-1-analisador-logs/
├── go.mod                         module analisador
├── executar.sh
├── cmd/
│   ├── analisador/
│   │   ├── main.go                flags, Ctrl+C, códigos de saída
│   │   └── main_test.go           testa a CLI inteira (sem abrir processo)
│   └── gerador/
│       └── main.go                gera logs falsos e realistas
├── internal/                      só este módulo pode importar
│   ├── registro/                  O QUE é uma linha de log
│   │   ├── registro.go            tipo Registro, interface Parser, ParserPara
│   │   ├── nginx.go               formato de texto (regexp)
│   │   ├── jsonl.go               formato JSON lines
│   │   ├── caminho.go             /produtos/17 -> /produtos/:id
│   │   └── registro_test.go
│   ├── estatisticas/              CONTAR e resumir
│   │   ├── estatisticas.go        Acumulador, Juntar, Resumir, Percentil
│   │   └── estatisticas_test.go
│   ├── processador/               LER os arquivos em paralelo
│   │   ├── processador.go         pool de workers, gzip, context
│   │   └── processador_test.go
│   └── relatorio/                 MOSTRAR (texto ou JSON)
│       ├── relatorio.go           formatação pt-BR, barras
│       └── relatorio_test.go
└── dados/
    ├── servidor-a/                Nginx (o dia 14 já foi "rotacionado" e compactado)
    │   ├── acesso-2026-10-14.log.gz
    │   └── acesso-2026-10-15.log
    └── servidor-b/                serviço novo, que loga em JSON
        ├── api-2026-10-14.jsonl
        └── api-2026-10-15.jsonl
```

Cada pacote tem **uma responsabilidade** e não sabe dos outros mais do que precisa: o `relatorio` não sabe ler arquivos, o `registro` não sabe contar, a `estatisticas` não sabe de formatos.

---

## Fluxo do processamento

```
 argumentos ──▶ ListarArquivos (expande pastas, filtra extensões, ordena)
                      │
                      ▼
              canal "trabalhos" ──────┬──────────────┬──────────────┐
                                      ▼              ▼              ▼
                                 [worker 1]     [worker 2]  ... [worker N]
                                 abrir (gzip?)  abrir          abrir
                                 Scanner        Scanner        Scanner
                                 Parser.Parse   Parser.Parse   Parser.Parse
                                 Acumulador     Acumulador     Acumulador   ◀── cada um tem o SEU
                                      │              │              │           (sem lock!)
                                      └──────────────┴──────┬───────┘
                                                            ▼
                                              canal "resultados" (fan-in)
                                                            │
                                                            ▼
                                            total.Juntar(parcial)  ◀── só 1 goroutine
                                                            │
                                                            ▼
                                     Resumir (percentis, rankings) ──▶ Texto ou JSON
```

Por que **um worker por arquivo** e não por linha? Interpretar uma linha leva menos de 1 microssegundo; mandar cada linha por um canal custaria mais que o próprio trabalho. Dividir por arquivo deixa cada worker trabalhando sozinho por bastante tempo, e o único ponto de sincronização é o envio do resultado no final. (Para um único arquivo gigante, veja o desafio 6.)

---

## Formatos de entrada

### Nginx (`.log`, `.txt`)

O formato `combined` sem referer e user-agent, mais o tempo de resposta (`$request_time`, em segundos):

```
192.0.2.10 - - [14/Oct/2026:09:21:09 -0300] "GET /api/produtos/262 HTTP/1.1" 200 1750 0.032
└── IP ──┘     └──────── data e hora ──────┘ └──────── requisição ─────────┘ └┬┘ └┬─┘ └─┬─┘
                                                                          status bytes segundos
```

Configuração equivalente no `nginx.conf`:

```nginx
log_format analisador '$remote_addr - $remote_user [$time_local] "$request" $status $body_bytes_sent $request_time';
```

### JSON lines (`.jsonl`, `.ndjson`)

Um objeto por linha, no estilo do `log/slog` com `JSONHandler` (os campos extras, como `level` e `msg`, são ignorados):

```json
{"time":"2026-10-14T09:21:09.587-03:00","level":"INFO","msg":"requisição","metodo":"POST","caminho":"/api/pedidos","status":201,"bytes":607,"duracao_ms":129.9,"ip":"192.0.2.17"}
```

Qualquer um dos dois pode estar compactado com gzip (`acesso.log.gz`): o programa descompacta enquanto lê, sem criar arquivo temporário.

### Normalização dos caminhos

Para que `/api/produtos/17` e `/api/produtos/942` contem como a mesma rota, números e UUIDs viram `:id` e a query string é descartada:

| Caminho no log | Endpoint no relatório |
|---|---|
| `/api/produtos/52?ref=home` | `GET /api/produtos/:id` |
| `/api/usuarios/8/pedidos` | `GET /api/usuarios/:id/pedidos` |
| `/api/busca?q=monitor` | `GET /api/busca` |

---

## Saída esperada

```bash
./executar.sh
```

```
RELATÓRIO DE ACESSO
========================================================================
Arquivos    : 4 (2.388 requisições, 12 linhas inválidas)
  dados/servidor-a/acesso-2026-10-14.log.gz    nginx      697 válidas    3 inválidas
  dados/servidor-a/acesso-2026-10-15.log       nginx      697 válidas    3 inválidas
  dados/servidor-b/api-2026-10-14.jsonl        jsonl      497 válidas    3 inválidas
  dados/servidor-b/api-2026-10-15.jsonl        jsonl      497 válidas    3 inválidas
Período     : 14/10/2026 00:01:23 a 15/10/2026 23:54:41
Tráfego     : 18,7 MB
Erros 5xx   : 1,2%

STATUS
  2xx    2.125   89,0%  ██████████████████████████████
  3xx       85    3,6%  █
  4xx      150    6,3%  ██
  5xx       28    1,2%  █
  status de erro mais comuns -> 429: 76 | 404: 36 | 401: 23 | 400: 15 | 503: 12

LATÊNCIA
  média 132ms   p50 39ms   p90 299ms   p95 388ms   p99 1,91s   máx 16,29s
  lentas (acima de 1s): 37 (1,5%)

TOP 5 ENDPOINTS
  ENDPOINT                                 REQ       %  ERRO 5xx     MÉDIA       P95
  GET /api/produtos/:id                    568   23,8%      1,2%      40ms      40ms
  GET /api/produtos                        469   19,6%      1,5%      70ms      80ms
  GET /api/busca                           417   17,5%      1,2%     287ms     947ms
  GET /health                              233    9,8%      0,0%       1ms       2ms
  POST /api/carrinho                       205    8,6%      1,0%      72ms      90ms

TOP 5 IPs
  192.0.2.10           431   18,1%
  203.0.113.66         173    7,2%
  192.0.2.17           145    6,1%
  192.0.2.24           115    4,8%
  192.0.2.31            89    3,7%

REQUISIÇÕES POR HORA
  00h     18  ██
  01h     14  ██
  ...
  18h    147  █████████████████████           5xx: 2 (1,4%)
  19h    181  █████████████████████████       5xx: 1 (0,6%)
  20h    209  ██████████████████████████████  5xx: 19 (9,1%)
  21h    148  █████████████████████
  22h     90  ████████████
  23h     47  ██████

LINHAS INVÁLIDAS (mostrando 10 de 12)
  dados/servidor-a/acesso-2026-10-14.log.gz:218: status "2OO" inválido
  dados/servidor-a/acesso-2026-10-14.log.gz:303: linha fora do formato do Nginx
  ...
  dados/servidor-b/api-2026-10-14.jsonl:62: JSON inválido na posição 89
  dados/servidor-b/api-2026-10-14.jsonl:200: campo "status" com tipo errado
  dados/servidor-b/api-2026-10-14.jsonl:433: campo "duracao_ms" ausente
  dados/servidor-b/api-2026-10-15.jsonl:64: campo "duracao_ms" ausente

4 arquivo(s) processado(s) em 3ms com até 4 worker(s)
código de saída: 0   (0 = ok, 1 = arquivo com problema, 2 = uso incorreto)
```

### Lendo o relatório como alguém de plantão

1. **O incidente das 20h.** Em média, 1,2% de erros 5xx parece aceitável, mas o gráfico por hora mostra que às **20h** a taxa foi para **9,1%**. Os dados do dia 15 foram gerados com `-incidente 20` (a `/api` ficou lenta e falhando por uma hora). A média esconde picos: por isso se olha a distribuição.
2. **O robô.** O IP `203.0.113.66` é o 2º que mais acessa e só faz busca. O status de erro mais comum é o **429** (*Too Many Requests*): o limitador de taxa está segurando o robô.
3. **A busca é a rota lenta.** `GET /api/busca` tem p95 de quase 1 segundo, contra 40ms das outras. Média baixa com p95 alto = poucos usuários sofrendo muito. É aqui que vale investigar (índice no banco? cache?).
4. **Linhas quebradas** são avisadas com `arquivo:linha: motivo`, como um compilador faz, e **não** param o processamento.

Para usar a saída em outro programa (um painel, um alerta no Slack):

```bash
go run ./cmd/analisador -formato json dados 2>/dev/null > resumo.json
```

```json
{
  "arquivos": [ ... ],
  "inicio": "2026-10-14T00:01:23-03:00",
  "requisicoes": 2388,
  "linhas_invalidas": 12,
  "taxa_erro_5xx": 0.0117,
  "latencia_ms": { "media": 131.6, "p50": 39, "p90": 299, "p95": 388, "p99": 1914, "max": 16287 },
  "top_endpoints": [ { "endpoint": "GET /api/produtos/:id", "requisicoes": 568, ... } ],
  "erros_5xx_por_hora": [ 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 1, 2, 1, 19, 0, 0, 0 ]
}
```

O relatório vai para o **stdout** e as mensagens (avisos, tempo de execução) para o **stderr**, por isso o `2>/dev/null` deixa o JSON limpo.

---

## Decisões que valem a pena entender

| Decisão | Por quê |
|---|---|
| `executar(ctx, args, stdout, stderr) int` em vez de tudo no `main` | O `main` fica com 4 linhas e a CLI inteira é testável sem abrir processo (`main_test.go`) |
| Um `Acumulador` por worker, juntados no final | Nenhum lock no caminho quente. O teste `TestJuntarEquivaleAProcessarTudo` garante que juntar parciais dá o mesmo que processar tudo junto |
| Exemplos de linhas inválidas **ordenados** no `Juntar` | Sem isso, o relatório mudaria conforme o worker que terminasse primeiro. O teste `TestMesmoResultadoComQualquerNumeroDeWorkers` cobre isso |
| `ParserPara` escolhe a implementação pela extensão | Para aceitar um formato novo basta criar um tipo com `Parse` e `Nome` (desafio 1) |
| Ponteiros em `linhaJSON` (`*int`, `*time.Time`) | Diferencia "campo ausente" (`nil`) de "campo com valor zero" (`0`) |
| `abrir` devolve `io.ReadCloser` | Quem lê não sabe se o arquivo era `.gz`. É a força das interfaces pequenas do Go |
| Erro de arquivo **não** para os outros | Um arquivo corrompido às 3h da manhã não deveria esconder os dados dos outros 99 |
| Ctrl+C cancela o `context` | Os workers conferem `ctx.Err()` a cada 1.000 linhas e param; o programa sai com 130 (o padrão do shell para SIGINT) |
| IPs de documentação (RFC 5737) no gerador | Dados falsos não devem usar IPs de pessoas ou empresas reais |

---

## Testes

```bash
./executar.sh testes
```

```
ok  	analisador/cmd/analisador	1.423s	coverage: 84.5% of statements
	analisador/cmd/gerador		coverage: 0.0% of statements
ok  	analisador/internal/estatisticas	1.822s	coverage: 96.4% of statements
ok  	analisador/internal/processador	2.448s	coverage: 93.3% of statements
ok  	analisador/internal/registro	2.107s	coverage: 89.2% of statements
ok  	analisador/internal/relatorio	2.716s	coverage: 98.8% of statements
```

São 30 funções de teste (54 contando os subtestes), todas rodando com o **detector de corrida** (`-race`):

| Pacote | O que é testado |
|---|---|
| `registro` | Linhas válidas e 13 tipos de linha quebrada nos dois formatos, normalização de caminhos, escolha do parser pela extensão |
| `estatisticas` | Percentil (casos de borda), resumo completo, **juntar = processar tudo junto**, ordenação dos exemplos, resumo vazio |
| `processador` | Varredura de pastas, gzip, linha vazia na numeração, **mesmo resultado com 1, 2, 3 e 16 workers**, arquivo sumido + gzip falso sem parar os outros, cancelamento |
| `relatorio` | Formatação brasileira (milhar, vírgula, ms/s, KB/MB), trechos do relatório, **writer que falha** ("disco cheio"), JSON válido |
| `cmd/analisador` | Códigos de saída 0, 1, 2 e 130, `-h`, stdout com JSON válido |

---

## Desempenho

Com o gerador dá para testar com volume de produção. Quatro arquivos de 250 mil linhas (1 milhão de requisições, 91 MB), num Apple M5:

```bash
for i in 1 2 3 4; do go run ./cmd/gerador -linhas 250000 -semente $i -saida /tmp/perf/dia$i.log; done
```

```bash
go build -o analisador ./cmd/analisador
```

```bash
./analisador -workers 1 /tmp/perf > /dev/null
```

| `-workers` | Tempo |
|---|---|
| 1 | 952ms |
| 2 | 519ms |
| 4 | 332ms |

Com 4 workers, ≈ 2,9× mais rápido, e cerca de **3 milhões de linhas por segundo**. Não chega a 4× porque parte do trabalho (o `Juntar` e o `Resumir`, que ordena 1 milhão de durações) é sequencial: é a [Lei de Amdahl](https://pt.wikipedia.org/wiki/Lei_de_Amdahl) na prática.

---

## Desafios para evoluir o projeto

1. **Um terceiro formato**: crie um parser para o formato de log do Apache ou para *logfmt* (`time=... method=GET path=/ status=200 dur=35ms`). Só o `registro.ParserPara` precisa saber que ele existe.
2. **Filtros**: acrescente `-desde 2026-10-15T19:00` e `-ate ...` para analisar só a janela do incidente, e `-rota /api/` para filtrar por prefixo.
3. **Memória constante**: hoje guardamos todas as durações para calcular percentis (1 milhão de linhas = 8 MB por cópia). Troque por um **histograma com faixas fixas** (como o Prometheus faz: 5ms, 10ms, 25ms, 50ms, 100ms...) e compare a precisão do p95.
4. **Ler da entrada padrão**: aceite `-` como arquivo, para usar em pipelines (`zcat *.gz | analisador -`, `kubectl logs ... | analisador -`).
5. **Modo "tail"**: com `-seguir`, continue lendo o arquivo conforme ele cresce e reimprima o resumo a cada 10 segundos (dica: `time.Ticker` + `select`).
6. **Um arquivo gigante**: com um único arquivo, só um worker trabalha. Divida o arquivo em blocos por posição em bytes (`os.File.Seek` / `io.NewSectionReader`), ajustando cada bloco para começar no próximo `\n`.
7. **Alerta**: com `-alerta-5xx 5%`, termine com código 3 se alguma hora passar do limite. Assim o analisador pode rodar no cron ou no CI e "falhar" quando houver incidente.
8. **Saída HTML**: gere um relatório com `html/template` e um gráfico de barras em CSS. Repare que só o pacote `relatorio` muda.
9. **Benchmark**: escreva `BenchmarkNginxParse` e tente deixar o parser mais rápido trocando a regexp por `strings.Cut` e índices. Meça com `go test -bench . -benchmem` antes e depois.
