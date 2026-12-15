# Mini Projeto 2: API REST de Biblioteca

Uma API HTTP com JSON para uma biblioteca: cadastro de **livros** e **leitores**, **empréstimos** com prazo, **renovação**, **devolução com multa** por atraso e as regras que impedem o que não pode (pegar o último exemplar que já saiu, pegar livro com outro atrasado...).

É o tipo de serviço que mais se escreve em Go no mercado: um **backend** pequeno, rápido, sem framework, com testes, logs estruturados, configuração por variáveis de ambiente e desligamento gracioso, pronto para rodar num container.

> Só a **biblioteca padrão** do Go: `net/http`, `encoding/json`, `log/slog`, `context`, `sync`. Nenhuma dependência externa (o `go.mod` não tem `require`).

## O que você pratica

| Conceito | Onde aparece | Capítulo |
|---|---|---|
| Roteador do Go 1.22+ (`"GET /livros/{id}"`, `r.PathValue`) | `api/api.go` | [11](../../../back-end/go/11-web-e-apis.md#o-roteador-do-go-122) |
| **Middlewares** (request ID, log, panic → 500, chave de API) | `api/middleware.go` | [11](../../../back-end/go/11-web-e-apis.md#middlewares) |
| `log/slog` (texto ou JSON), `r.Pattern` | `cmd/api/main.go`, `registrar` | [11](../../../back-end/go/11-web-e-apis.md) |
| Arquitetura em camadas: **domínio** × **HTTP** × **armazenamento** | `internal/biblioteca`, `internal/api`, `internal/memoria` | [8](../../../back-end/go/08-pacotes-modulos-testes.md#layout-de-um-projeto) |
| **Interface definida por quem usa** (`Repositorio`) | `biblioteca/repositorio.go` | [6](../../../back-end/go/06-structs-metodos-interfaces.md) |
| **Injeção de dependência** (repositório e relógio) | `NovoServico(repo, agora, cfg)` | [6](../../../back-end/go/06-structs-metodos-interfaces.md), [12](../../../back-end/go/12-coisas-uteis.md) |
| Erros de domínio → status HTTP num lugar só | `api/respostas.go` (`responderErro`) | [7](../../../back-end/go/07-erros.md) |
| `ErroValidacao` com **todos** os campos de uma vez | `biblioteca/erros.go` | [7](../../../back-end/go/07-erros.md) |
| `sync.Mutex` contra corrida no "último exemplar", `sync.RWMutex` no repositório | `servico.go`, `memoria.go` | [9](../../../back-end/go/09-concorrencia.md) |
| `context.Context` em todo o caminho; `signal.NotifyContext` + `Shutdown` | `cmd/api/main.go` | [9](../../../back-end/go/09-concorrencia.md), [11](../../../back-end/go/11-web-e-apis.md#desligamento-gracioso) |
| **Generics**: `Pagina[T]`, `Paginar[T]`, `converterPagina[D, J]`, `decodificar[T]` nos testes | `dominio.go`, `dto.go`, `api_test.go` | [10](../../../back-end/go/10-generics-arquivos-json.md) |
| Datas: dias de calendário num **fuso**, `time/tzdata`, `time.DateOnly` | `servico.go`, `cmd/api/main.go` | [10](../../../back-end/go/10-generics-arquivos-json.md) |
| Leitura **segura** de JSON (tamanho, campos desconhecidos, tipo) | `lerJSON` | [11](../../../back-end/go/11-web-e-apis.md#lendo-json-com-segurança) |
| `crypto/subtle`, `crypto/rand`, `net/mail` | middleware, serviço | [12](../../../back-end/go/12-coisas-uteis.md) |
| **Testes**: `httptest`, relógio falso, dublê com embedding, `t.Setenv`, `t.Context`, `-race` | todos os `*_test.go` | [8](../../../back-end/go/08-pacotes-modulos-testes.md) |

## Como rodar

```bash
./executar.sh
```

A API sobe em `http://localhost:8080` já com 10 livros, 3 leitores e 3 empréstimos (um deles **atrasado**). Teste no navegador: [http://localhost:8080/livros](http://localhost:8080/livros).

Para ver os fluxos principais sem digitar nada:

```bash
./executar.sh demo
```

O `demo.sh` compila a API, sobe numa porta de teste (8090), faz 13 requisições com `curl`, desliga com `SIGTERM` e mostra o log.

Para rodar os testes:

```bash
./executar.sh testes
```

### Configuração

| Variável | Padrão | O que faz |
|---|---|---|
| `PORTA` | `8080` | Porta HTTP |
| `API_CHAVE` | (vazia) | Se preenchida, `POST`, `PUT` e `DELETE` exigem o cabeçalho `X-API-Key` com esse valor. Vazia = sem proteção (só para desenvolvimento; a API avisa no log) |
| `LOG_FORMATO` | `texto` | `texto` para ler no terminal; `json` para ferramentas de log (Loki, Datadog, CloudWatch...) |
| `DADOS_EXEMPLO` | `true` | Carrega o acervo de exemplo |

```bash
API_CHAVE=segredo LOG_FORMATO=json ./executar.sh
```

No VS Code, com a extensão **REST Client**, o arquivo [requisicoes.http](requisicoes.http) tem todas as requisições prontas para clicar (use `API_CHAVE=segredo`).

---

## Estrutura

```
projeto-2-api-biblioteca/
├── go.mod                       module biblioteca (sem dependências)
├── executar.sh                  sobe a API / demo / testes
├── demo.sh                      roteiro de requisições com curl
├── requisicoes.http             para a extensão REST Client
├── cmd/api/
│   ├── main.go                  config, slog, fuso, servidor, desligamento gracioso
│   ├── exemplos.go              dados de exemplo (com o "truque do relógio")
│   └── main_test.go
└── internal/
    ├── biblioteca/              DOMÍNIO: não sabe nada de HTTP nem de banco
    │   ├── dominio.go           Livro, Leitor, Emprestimo, Situacao, Pagina[T]
    │   ├── erros.go             ErrNaoEncontrado, ErroRegra, ErroValidacao
    │   ├── isbn.go              validação de ISBN-13
    │   ├── repositorio.go       a interface que o serviço precisa
    │   ├── servico.go           TODAS as regras de negócio
    │   ├── servico_test.go      regras, datas, multa, concorrência
    │   └── isbn_test.go
    ├── memoria/                 ARMAZENAMENTO: implementa o Repositorio com maps
    │   ├── memoria.go
    │   └── memoria_test.go
    └── api/                     HTTP: traduz requisição -> serviço -> resposta
        ├── api.go               rotas e handlers
        ├── dto.go               o formato do JSON (separado do domínio)
        ├── respostas.go         JSON de entrada e saída, erro -> status
        ├── middleware.go        request ID, log, recover, chave de API
        └── api_test.go          testes com httptest
```

As setas de dependência apontam **para dentro**: `api` → `biblioteca` ← `memoria`. O domínio não importa ninguém. Para trocar a memória por PostgreSQL, você cria um pacote `postgres` com os mesmos métodos do `Repositorio` e muda **uma linha** no `main.go`.

```
  cmd/api (monta tudo)
     │
     ├──▶ internal/api ─────────▶ internal/biblioteca ◀───────── internal/memoria
     │    (HTTP, JSON)              (regras, tipos,                (maps + RWMutex)
     │                               interface Repositorio)
     └──────────────────────────────────────────────────────────────────┘
```

---

## Regras de negócio

| Regra | Valor padrão | Erro (409 Conflict) |
|---|---|---|
| Prazo do empréstimo | 14 dias de calendário (vale até o fim do dia) | |
| Livros ao mesmo tempo por leitor | 3 | `limite_emprestimos` |
| Leitor com empréstimo atrasado não pega outro | | `leitor_com_atraso` |
| Precisa ter exemplar disponível | | `livro_indisponivel` |
| Um exemplar do mesmo livro por leitor | | `ja_emprestado` |
| Renovação: +7 dias, até 2 vezes, só se não estiver atrasado | | `limite_renovacoes`, `renovacao_atrasado` |
| Multa: R$ 2,00 por dia de atraso, no máximo R$ 50,00 | | |
| Não dá para devolver duas vezes | | `emprestimo_encerrado` |
| Não dá para remover livro com exemplar emprestado | | `livro_com_emprestimos` |
| Não dá para reduzir os exemplares abaixo dos emprestados | | `dados_invalidos` (422) |
| ISBN-13 válido e único; e-mail válido e único | | `isbn_duplicado`, `email_duplicado` |

Todas ficam em `ConfigPadrao()` e no `servico.go`: **um só lugar** para ler e mudar.

> 💡 **Dinheiro em centavos** (`multa_centavos: 1200` = R$ 12,00), nunca em `float64`. Veja o [capítulo 3](../../../back-end/go/03-tipos-variaveis-constantes.md).

---

## Endpoints

| Método e caminho | O que faz | Sucesso |
|---|---|---|
| `GET /` | Os principais links da API (rota `"GET /{$}"`: casa só com `/`) | 200 |
| `GET /saude` | Verificação de saúde (para o balanceador / Kubernetes) | 200 |
| `GET /livros?q=&disponiveis=&pagina=&por_pagina=` | Lista com busca por título/autor e paginação | 200 |
| `POST /livros` | Cadastra | 201 + `Location` |
| `GET /livros/{id}` | Um livro | 200 |
| `PUT /livros/{id}` | Atualiza | 200 |
| `DELETE /livros/{id}` | Remove | 204 |
| `POST /leitores` | Cadastra | 201 + `Location` |
| `GET /leitores/{id}` | Leitor + empréstimos ativos + se **pode emprestar** e por quê | 200 |
| `GET /leitores/{id}/emprestimos?situacao=` | Histórico do leitor | 200 |
| `GET /emprestimos?situacao=&leitor_id=` | `situacao`: `ativo`, `no_prazo`, `atrasado`, `devolvido` | 200 |
| `POST /emprestimos` | `{"livro_id": 1, "leitor_id": 2}` | 201 + `Location` |
| `GET /emprestimos/{id}` | Um empréstimo | 200 |
| `POST /emprestimos/{id}/devolucao` | Devolve e calcula a multa | 200 |
| `POST /emprestimos/{id}/renovacao` | Renova | 200 |

### Formato dos erros

Todo erro tem o mesmo formato, com um `codigo` estável (para programas) e uma `mensagem` (para pessoas):

```json
{"erro": {"codigo": "livro_indisponivel", "mensagem": "não há exemplar disponível deste livro", "id_requisicao": "RVMJICDZWXSV3NID"}}
```

| Status | Quando | `codigo` |
|---|---|---|
| 400 | JSON malformado, campo desconhecido, tipo errado, ID que não é número | `json_invalido`, `id_invalido` |
| 401 | Escrita sem a `X-API-Key` certa | `nao_autorizado` |
| 404 | ID ou rota que não existe | `nao_encontrado`, `rota_inexistente` |
| 405 | Método errado (com o cabeçalho `Allow`) | `metodo_nao_permitido` |
| 409 | Uma regra de negócio impediu | veja a tabela de regras |
| 413 | Corpo maior que 64 KB | `corpo_grande_demais` |
| 415 | `Content-Type` que não é JSON | `tipo_nao_suportado` |
| 422 | Campos inválidos, com o detalhe de **cada um** em `campos` | `dados_invalidos` |
| 500 | Erro inesperado: o detalhe vai **só para o log**, nunca para o cliente | `erro_interno` |

O `id_requisicao` também volta no cabeçalho `X-Request-ID` e aparece no log. Quando alguém reclamar de um erro, é com ele que se acha a linha certa no log.

---

## Saída do demo

```bash
./executar.sh demo
```

(As datas serão as do dia em que você rodar; aqui, 18/10/2026.)

```
### Situação do Bruno (pegou um livro há 20 dias)
> GET /leitores/2
{"id":2,"nome":"Bruno Costa","email":"bruno@exemplo.com","criado_em":"2026-09-28T16:33:08.451783-03:00","emprestimos_ativos":[{"id":1,"livro_id":1,"leitor_id":2,"retirado_em":"2026-09-28T16:33:08.451783-03:00","devolver_ate":"2026-10-12","renovacoes":0,"situacao":"atrasado","dias_atraso":6,"multa_centavos":0}],"atrasados":1,"pode_emprestar":false,"motivo":"o leitor tem empréstimo atrasado e precisa devolver antes","multas_cobradas_centavos":0,"multa_pendente_centavos":1200}
< 200

### Bruno tenta pegar outro livro
> POST /emprestimos {"livro_id": 2, "leitor_id": 2}
{"erro":{"codigo":"leitor_com_atraso","mensagem":"o leitor tem empréstimo atrasado e precisa devolver antes","id_requisicao":"GM7F5QBGIWGLACI4"}}
< 409

### Bruno devolve (com multa)
> POST /emprestimos/1/devolucao
{"id":1,"livro_id":1,"leitor_id":2,"retirado_em":"2026-09-28T16:33:08.451783-03:00","devolver_ate":"2026-10-12","devolvido_em":"2026-10-18T16:33:08.502678-03:00","renovacoes":0,"situacao":"devolvido","dias_atraso":6,"multa_centavos":1200}
< 200

### Agora o Bruno consegue
> POST /emprestimos {"livro_id": 2, "leitor_id": 2}
{"id":4,"livro_id":2,"leitor_id":2,"retirado_em":"2026-10-18T16:33:08.508082-03:00","devolver_ate":"2026-11-01","renovacoes":0,"situacao":"no_prazo","dias_atraso":0,"multa_centavos":0}
< 201

### Cadastrar livro com dados inválidos
> POST /livros {"isbn": "123", "titulo": "", "ano": 3000}
{"erro":{"codigo":"dados_invalidos","mensagem":"há campos inválidos","campos":{"ano":"deve estar entre 1450 e 2026","autor":"obrigatório","exemplares":"deve estar entre 1 e 100","isbn":"ISBN-13 inválido","titulo":"obrigatório"},"id_requisicao":"E6I3PKKIHZHSLBOG"}}
< 422

### Erro de digitação no JSON
> POST /leitores {"nome": "Davi", "emial": "davi@exemplo.com"}
{"erro":{"codigo":"json_invalido","mensagem":"json: unknown field \"emial\"","id_requisicao":"CMWZDHNN2HLM77XU"}}
< 400

### Método errado
> PATCH /livros
{"erro":{"codigo":"metodo_nao_permitido","mensagem":"o método PATCH não é aceito em /livros (use GET, HEAD, POST)","id_requisicao":"JOGMUXHWQJ525FDQ"}}
< 405

### Desligando com SIGTERM (desligamento gracioso)

### Últimas linhas do log (JSON, uma por linha)
{"time":"2026-10-18T16:33:08.537326-03:00","level":"WARN","msg":"requisição","id":"JOGMUXHWQJ525FDQ","metodo":"PATCH","caminho":"/livros","rota":"","status":405,"bytes":155,"duracao_ms":0.012}
{"time":"2026-10-18T16:33:08.54189-03:00","level":"WARN","msg":"requisição","id":"OKQW6J4WIRF4PSCS","metodo":"GET","caminho":"/livros/abc","rota":"GET /livros/{id}","status":400,"bytes":122,"duracao_ms":0.008}
{"time":"2026-10-18T16:33:08.544495-03:00","level":"INFO","msg":"desligando: esperando as requisições em andamento"}
{"time":"2026-10-18T16:33:08.544531-03:00","level":"INFO","msg":"servidor desligado"}
```

Repare no log: o campo `rota` mostra o **padrão** que casou (`GET /livros/{id}`), não o caminho (`/livros/abc`). Num painel, isso agrupa todas as consultas de livro numa linha só, em vez de uma por ID.

---

## Decisões que valem a pena entender

| Decisão | Por quê |
|---|---|
| A interface `Repositorio` fica no pacote **`biblioteca`** (quem usa), e não no `memoria` (quem implementa) | É o jeito Go: "aceite interfaces, devolva structs". O `memoria` nem cita a interface; só tem os métodos |
| O relógio é **injetado** (`agora func() time.Time`) | Testar "20 dias de atraso" sem esperar 20 dias. E, nos dados de exemplo, criar empréstimos "no passado" |
| `sync.Mutex` no serviço, em volta de **ler → conferir → gravar** | Sem ele, 50 pedidos simultâneos pelo último exemplar fazem vários "levarem" o livro. Tiramos o mutex de propósito para conferir: o teste acusou **6** e depois **15** empréstimos do mesmo exemplar. Com banco de dados, isso vira uma transação |
| DTOs (`livroJSON`) separados do domínio (`Livro`) | O JSON pode ter campos calculados (`disponiveis`, `situacao`, `dias_atraso`) e nomes em `snake_case` sem sujar o domínio |
| `ErroRegra` com `Codigo` + `Mensagem`, e `responderErro` como **único** tradutor erro → HTTP | Handlers ficam curtos e iguais; um erro novo do domínio já sai com o status certo |
| `ErroValidacao` acumula **todos** os campos | Quem preenche um formulário corrige tudo de uma vez, não um erro por tentativa |
| `DisallowUnknownFields` + `MaxBytesReader` + checagem de `Content-Type` | Pega erro de digitação (`"emial"`), corpo gigante e formulário enviado sem querer |
| Erro 500 com mensagem genérica; detalhe **só no log** | Erro de banco pode ter senha, nome de tabela, IP interno. O teste `TestErroInternoNaoVazaDetalhes` garante |
| Sem rota `"/"` "pega-tudo"; os 404/405 do roteador são convertidos para JSON | Com um `"/"`, `PATCH /livros` cairia nele e viraria 404, em vez do 405 correto. Descobrimos isso nos testes |
| Prazo em **dias de calendário** no fuso `America/Sao_Paulo` | "Devolver até dia 15" vale até 23h59 do dia 15 no horário de Brasília, mesmo com o servidor em UTC. O `time/tzdata` embute o banco de fusos no binário |
| Timeouts no `http.Server` | Sem `ReadHeaderTimeout`, um cliente lento (ou malicioso) prende conexões para sempre (ataque *Slowloris*) |
| `signal.NotifyContext` + `srv.Shutdown` | No deploy, o Kubernetes manda `SIGTERM`: a API para de aceitar conexões e termina as que estão em andamento |

---

## Testes

```bash
./executar.sh testes
```

```
ok  	biblioteca/cmd/api	1.365s	coverage: 39.5% of statements
ok  	biblioteca/internal/api	1.616s	coverage: 86.4% of statements
ok  	biblioteca/internal/biblioteca	1.895s	coverage: 90.3% of statements
ok  	biblioteca/internal/memoria	2.177s	coverage: 76.9% of statements
```

São 35 funções de teste (66 contando os subtestes), todas com o **detector de corrida**:

| Pacote | O que é testado |
|---|---|
| `biblioteca` | Validação (todos os campos de uma vez), ISBN, prazo em dias de calendário (inclusive 23h59 e a virada de fuso UTC × Brasília), multa com teto, as 5 regras que impedem empréstimo, renovação, situação do leitor, filtros, paginação e **50 goroutines disputando o último exemplar** |
| `api` | Rota inicial (`{$}`), fluxo completo, atraso com relógio falso, 422 com campos, 8 tipos de corpo inválido (400/413/415), 404/405/307, busca e paginação, chave de API, `X-Request-ID` no corpo e no log, **panic vira 500**, erro interno sem vazar detalhes |
| `memoria` | "Não encontrado" em todas as buscas, cópias (mexer no que voltou não altera o guardado), IDs e filtro |
| `cmd/api` | Variáveis de ambiente com `t.Setenv` (válidas, padrões e inválidas), dados de exemplo |

---

## Desafios para evoluir o projeto

1. **Persistência com SQLite ou PostgreSQL**: crie `internal/sqlite` (com `database/sql` e um driver) implementando o `Repositorio`. Troque o `sync.Mutex` do serviço por transações. Os testes do serviço devem passar sem mudança.
2. **Reservas**: quando o livro estiver indisponível, deixe o leitor entrar numa fila (`POST /livros/{id}/reservas`). Renovação fica proibida se houver reserva, e a devolução avisa o primeiro da fila.
3. **Busca sem acento**: "memorias postumas" deveria achar "Memórias Póstumas". Use `golang.org/x/text/unicode/norm` para remover os acentos antes de comparar.
4. **Ordenação**: aceite `?ordem=titulo` e `?ordem=-ano`. Cuidado: ordenar strings com acento byte a byte põe "Árvore" depois de "Zebra" (veja `golang.org/x/text/collate`).
5. **Limite de requisições**: um middleware que permita, por exemplo, 10 requisições por segundo por IP e responda **429** acima disso (dica: `golang.org/x/time/rate`).
6. **Autenticação de verdade**: troque a chave única por usuários com papéis (bibliotecário pode cadastrar livros; leitor só vê os próprios empréstimos), com tokens JWT ou sessões.
7. **OpenAPI**: escreva o `openapi.yaml` da API e gere uma página de documentação. Ou gere o código a partir do YAML com `oapi-codegen`.
8. **Docker**: escreva um `Dockerfile` *multi-stage* (compila numa imagem `golang`, copia só o binário para uma `scratch` ou `distroless`). O binário estático do Go deixa a imagem com menos de 15 MB.
9. **Métricas**: exponha `GET /metricas` no formato do Prometheus com o total de requisições por rota e status e um histograma de latência.
10. **Juntar os dois projetos**: os logs JSON desta API (`LOG_FORMATO=json ./executar.sh > api.jsonl`) já podem ser lidos pelo analisador do [Projeto 1](../go-analisador-logs/README.md), porque usam os mesmos campos (`time`, `metodo`, `caminho`, `status`, `bytes`, `duracao_ms`, `ip`). As linhas que não são de requisição ("servidor no ar", "desligando") aparecem lá como inválidas: ensine o parser JSONL do analisador a ignorar as linhas cujo `msg` não seja `"requisição"`.
