# COBOL: do básico ao intermediário

Material de estudo de COBOL com teoria, exemplos que rodam, casos de uso reais, exercícios com gabarito e **dois mini projetos** no estilo do que se faz no mercado (batch de folha de pagamento e batch bancário).

Todos os programas foram compilados e executados com **GnuCOBOL 3.2**, e as saídas mostradas nos textos são as saídas reais.

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é COBOL, onde e por que é usado, casos de uso, mercado | [01-o-que-e-cobol.md](01-o-que-e-cobol.md) |
| 2 | Estrutura do programa, colunas, primeiro programa, compilação | [02-estrutura-do-programa.md](02-estrutura-do-programa.md) |
| 3 | Dados: `PIC`, níveis, campos editados, `COMP-3`, `REDEFINES`, nível 88 | [03-dados-e-pic.md](03-dados-e-pic.md) |
| 4 | Comandos e aritmética: `MOVE`, `COMPUTE`, `ROUNDED`, funções. Caso: Tabela Price | [04-comandos-e-aritmetica.md](04-comandos-e-aritmetica.md) |
| 5 | Controle de fluxo: `IF`, `EVALUATE`, `PERFORM`, estrutura de um programa batch | [05-controle-de-fluxo.md](05-controle-de-fluxo.md) |
| 6 | Textos e tabelas: `STRING`, `UNSTRING`, `INSPECT`, `OCCURS`, `SEARCH ALL`. Caso: validar CPF | [06-strings-e-tabelas.md](06-strings-e-tabelas.md) |
| 7 | **Arquivos**: sequencial, indexado, FILE STATUS, relatórios | [07-arquivos.md](07-arquivos.md) |
| 8 | Intermediário: copybooks, `CALL`, `SORT`, quebra de controle, **balance line**, ABENDs | [08-intermediario.md](08-intermediario.md) |
| 9 | Ambiente mainframe: JCL, datasets, VSAM, DB2, CICS | [09-mainframe-jcl-db2-cics.md](09-mainframe-jcl-db2-cics.md) |
| 10 | Glossário, perguntas de entrevista e próximos passos | [10-glossario-e-entrevista.md](10-glossario-e-entrevista.md) |
| 🛠️ | **Mini Projeto 1: Folha de Pagamento** | [projeto-1-folha-pagamento/](../../projetos/prontos/cobol-folha-pagamento/README.md) |
| 🛠️ | **Mini Projeto 2: Processamento Bancário** | [projeto-2-processamento-bancario/](../../projetos/prontos/cobol-processamento-bancario/README.md) |

Legenda usada nos arquivos:
- **Resposta direta:** o resumo do que importa
- ✅ certo / ❌ errado / ⚠️ cuidado / 💡 dica
- Os **gabaritos** ficam escondidos: clique em "Ver respostas" para abrir

---

## Preparando o ambiente

### 1. Instalar o GnuCOBOL (compilador gratuito)

macOS:

```bash
brew install gnucobol
```

Ubuntu / Debian (e Windows pelo WSL):

```bash
sudo apt install gnucobol
```

Confira:

```bash
cobc --version
```

### 2. Editor

No VS Code, instale uma extensão de COBOL (por exemplo, **IBM Z Open Editor** ou **COBOL Language Support**) e ative réguas nas colunas do formato fixo, nas configurações do workspace:

```json
"[cobol]": {
    "editor.rulers": [7, 11, 72]
}
```

### 3. Rodar os exemplos

De dentro da pasta `exemplos`:

```bash
./rodar.sh ex01-hello
```

Para rodar todos em sequência:

```bash
./rodar.sh todos
```

### 4. Rodar os mini projetos

```bash
./projeto-1-folha-pagamento/executar.sh
```

```bash
./projeto-2-processamento-bancario/executar.sh
```

---

## Exemplos

| Arquivo | Assunto | Capítulo |
|---|---|---|
| [ex01-hello.cbl](exemplos/ex01-hello.cbl) | Primeiro programa, as 4 divisões | 2 |
| [ex02-tipos-dados.cbl](exemplos/ex02-tipos-dados.cbl) | `PIC`, truncamento, campos editados, grupos, `REDEFINES`, nível 88 | 3 |
| [ex03-aritmetica.cbl](exemplos/ex03-aritmetica.cbl) | Verbos aritméticos, `ROUNDED`, `ON SIZE ERROR`, decimal exato, funções | 4 |
| [ex04-financiamento.cbl](exemplos/ex04-financiamento.cbl) | **Caso de uso:** simulador de financiamento (Tabela Price) | 4 |
| [ex05-controle-fluxo.cbl](exemplos/ex05-controle-fluxo.cbl) | `IF`, `EVALUATE`, todas as formas de `PERFORM` | 5 |
| [ex06-textos.cbl](exemplos/ex06-textos.cbl) | `UNSTRING` (CSV), `STRING`, `INSPECT`, **validação de CPF** | 6 |
| [ex07-tabelas.cbl](exemplos/ex07-tabelas.cbl) | `OCCURS`, 2 dimensões, `SEARCH`, `SEARCH ALL` (tabela de UFs) | 6 |
| [ex08-arquivo-sequencial.cbl](exemplos/ex08-arquivo-sequencial.cbl) | Ler arquivo, filtrar, gravar relatório, FILE STATUS | 7 |
| [ex09-arquivo-indexado.cbl](exemplos/ex09-arquivo-indexado.cbl) | CRUD em arquivo indexado (VSAM KSDS) | 7 |
| [ex10-principal.cbl](exemplos/ex10-principal.cbl) + [ex10-calcjuro.cbl](exemplos/ex10-calcjuro.cbl) | Subprograma com `CALL` + copybook | 8 |
| [ex11-sort.cbl](exemplos/ex11-sort.cbl) | `SORT` com `INPUT`/`OUTPUT PROCEDURE` | 8 |

Dados de entrada: [exemplos/dados/clientes.dat](exemplos/dados/clientes.dat). Copybook: [exemplos/copybooks/JUROSPAR.cpy](exemplos/copybooks/JUROSPAR.cpy).

---

## Os dois mini projetos

| | Projeto 1: Folha de Pagamento | Projeto 2: Processamento Bancário |
|---|---|---|
| O que faz | Calcula hora extra, INSS e IRRF; relatório por departamento; arquivo de remessa para o banco | Ordena os movimentos do dia, atualiza o cadastro de contas, gera extratos e rejeitados |
| Técnica principal | **Quebra de controle** | **Balance line** |
| Outros conceitos | Tabela com `REDEFINES`, `EVALUATE` por faixas, validação contra S0C7, paginação, header/detalhe/trailer | `SORT`, subprograma (`CALL`), `COPY ... REPLACING`, `HIGH-VALUES`, sinal separado, verificação de sequência |
| Por que é útil | Folha de pagamento e arquivos de remessa são rotina em RH, governo e bancos | É o padrão do batch noturno de bancos e o algoritmo mais cobrado em entrevistas |

Cada projeto tem um README com layouts dos arquivos, regras de negócio, saída esperada, mapa do programa e **desafios** para continuar evoluindo o código.

---

## Estrutura da pasta

```
cobol/
├── README.md                      este índice
├── 01 ... 10-*.md                 teoria
├── exemplos/
│   ├── rodar.sh                   compila e executa um exemplo
│   ├── ex01 ... ex11-*.cbl        programas de exemplo
│   ├── copybooks/                 copybook do ex10
│   └── dados/clientes.dat         arquivo de entrada dos exemplos 8, 9 e 11
├── projeto-1-folha-pagamento/
└── projeto-2-processamento-bancario/
```

As pastas `build/` (executáveis) e `saida/` (arquivos gerados) são criadas ao rodar e ficam fora do Git.
