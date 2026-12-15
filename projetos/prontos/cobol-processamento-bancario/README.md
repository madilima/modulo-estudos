# Mini Projeto 2: Processamento Bancário (batch noturno)

Simula o coração do **batch noturno de um banco**: pegar todos os movimentos do dia (depósitos, saques, tarifas), aplicar no cadastro de contas e produzir:
- o **novo cadastro** com os saldos atualizados;
- o **extrato** de cada conta movimentada;
- o relatório de **movimentos rejeitados**, com o motivo.

É uma versão pequena do que roda todas as noites em qualquer banco, usando o algoritmo mais clássico do COBOL: o **balance line**.

## O que você pratica

| Conceito | Onde aparece | Capítulo |
|---|---|---|
| **SORT** com `USING` / `GIVING` | `1000-ORDENAR-MOVIMENTOS` | [8](../../../back-end/cobol/08-intermediario.md#3-sort) |
| **Balance line** (casamento cadastro × movimento) | `3000-BALANCE-LINE` | [8](../../../back-end/cobol/08-intermediario.md#5-balance-line-casamento-de-arquivos) |
| `HIGH-VALUES` como marcador de fim | `8100-LER-CONTA`, `8200-LER-MOVIMENTO` | [8](../../../back-end/cobol/08-intermediario.md) |
| **Subprograma** com `CALL ... USING` e `LINKAGE SECTION` | `VALIDMOV.cbl` | [8](../../../back-end/cobol/08-intermediario.md#2-subprogramas-call) |
| **Copybooks** e `COPY ... REPLACING` | `copybooks/*.cpy` | [8](../../../back-end/cobol/08-intermediario.md#1-copybooks-copy) |
| `READ ... INTO` / `WRITE ... FROM` com FD genérica | `ARQ-CONTAS`, `ARQ-CONTAS-NOVO` | [7](../../../back-end/cobol/07-arquivos.md) |
| Campo com sinal separado (`SIGN LEADING SEPARATE`) | `CONTA.cpy` | [3](../../../back-end/cobol/03-dados-e-pic.md) |
| Nível 88 e `EVALUATE` com `WHEN` empilhados | `MOVTO.cpy`, `3300-EFETIVAR-MOVIMENTO` | [5](../../../back-end/cobol/05-controle-de-fluxo.md) |
| `FUNCTION TEST-DATE-YYYYMMDD` | `VALIDMOV.cbl` | [4](../../../back-end/cobol/04-comandos-e-aritmetica.md) |
| Verificação de sequência do arquivo | `8100-LER-CONTA` | [8](../../../back-end/cobol/08-intermediario.md) |
| Campos editados com sinal flutuante (`---.---.--9,99`) | `EXT-SALDO` | [3](../../../back-end/cobol/03-dados-e-pic.md) |

## Como rodar

```bash
./executar.sh
```

O script compila os **dois** fontes num executável só (`BANCO` + o subprograma `VALIDMOV`), com os copybooks de `copybooks/`:

```bash
cobc -x -Wall -I copybooks -o build/banco src/BANCO.cbl src/VALIDMOV.cbl
```

## Estrutura

```
projeto-2-processamento-bancario/
├── executar.sh
├── src/
│   ├── BANCO.cbl          programa principal (SORT + balance line + relatórios)
│   └── VALIDMOV.cbl       subprograma de validação do movimento
├── copybooks/
│   ├── CONTA.cpy          layout do cadastro de contas
│   ├── MOVTO.cpy          layout do movimento (usado com REPLACING)
│   └── VALIDRET.cpy       área de retorno do VALIDMOV
├── dados/
│   ├── contas.dat         cadastro (ordenado por conta)
│   └── movimentos.dat     movimentos do dia (fora de ordem!)
└── saida/                 gerada ao rodar
    ├── movimentos-ordenados.dat
    ├── contas-atualizado.dat
    ├── extrato.rel
    └── rejeitados.rel
```

---

## Fluxo do processamento

```
 movimentos.dat ──▶ [ SORT por conta + data + hora ] ──▶ movimentos-ordenados.dat
 (fora de ordem)                                                │
                                                                ▼
 contas.dat ─────────────────────────────▶ [ BALANCE LINE ] ◀──┘
 (ordenado por conta)                           │
                                                │  para cada movimento:
                                                │   1. CALL "VALIDMOV" (tipo, valor, data, hora)
                                                │   2. conta bloqueada?
                                                │   3. saque sem saldo + limite?
                                                ▼
                    ┌───────────────────────────┼───────────────────────────┐
                    ▼                           ▼                           ▼
          contas-atualizado.dat           extrato.rel                rejeitados.rel
          (novo cadastro)                 (contas movimentadas)      (com o motivo)
```

---

## Layouts

### `contas.dat`: cadastro de contas (LRECL 53, copybook `CONTA`)

| Campo | Posições | Formato | Descrição |
|---|---|---|---|
| `CTA-NUMERO` | 1–6 | `9(6)` | Número da conta (**chave**; o arquivo vem ordenado por ela) |
| `CTA-TITULAR` | 7–31 | `X(25)` | Nome do titular |
| `CTA-STATUS` | 32 | `X` | `A` = ativa, `B` = bloqueada |
| `CTA-SALDO` | 33–44 | `S9(9)V99 SIGN LEADING SEPARATE` | Saldo, com sinal `+`/`-` na frente |
| `CTA-LIMITE` | 45–53 | `9(7)V99` | Limite do cheque especial |

```
100004PAULO RODRIGUES          A-00000015000000200000
```

= conta 100004, PAULO RODRIGUES, ativa, saldo **−150,00**, limite 2.000,00.

### `movimentos.dat`: movimentos do dia (LRECL 50, copybook `MOVTO`)

| Campo | Posições | Formato | Descrição |
|---|---|---|---|
| `xx-CONTA` | 1–6 | `9(6)` | Conta |
| `xx-DATA` | 7–14 | `9(8)` | Data AAAAMMDD |
| `xx-HORA` | 15–20 | `9(6)` | Hora HHMMSS |
| `xx-TIPO` | 21 | `X` | `D` depósito, `S` saque, `T` tarifa |
| `xx-VALOR` | 22–30 | `9(7)V99` | Valor |
| `xx-DESCRICAO` | 31–50 | `X(20)` | Histórico |

`xx` é o prefixo trocado pelo `REPLACING`: `MOV` (arquivo de entrada), `SRT` (arquivo do sort), `ORD` (arquivo ordenado) e `LK` (parâmetro do subprograma).

---

## Regras de negócio

| Tipo | Efeito | Regra |
|---|---|---|
| `D` Depósito | Crédito | Sempre aceito (se a conta estiver ativa) |
| `S` Saque | Débito | Só se `valor <= saldo + limite` |
| `T` Tarifa | Débito | **Sempre** cobrada, mesmo que o saldo fique abaixo do limite (bancos fazem assim) |

Um movimento é **rejeitado** se:

| Motivo | Quem verifica |
|---|---|
| Conta inexistente | Balance line (chave do cadastro > chave do movimento) |
| Tipo de movimento inválido | Subprograma `VALIDMOV` (código 10) |
| Valor não numérico / zerado | `VALIDMOV` (20 / 21) |
| Data inválida | `VALIDMOV` (30), com `FUNCTION TEST-DATE-YYYYMMDD` |
| Hora inválida | `VALIDMOV` (31) |
| Conta bloqueada | Programa principal |
| Saldo insuficiente | Programa principal |

Por que a validação fica dividida? O `VALIDMOV` só olha **o movimento em si** e pode ser reaproveitado por outros programas (uma tela online, por exemplo). As regras que dependem **da conta** ficam no programa que tem a conta na mão.

Os movimentos são ordenados por **conta + data + hora**, porque a **ordem importa**: a conta 100004 tem um saque de 2.500,00 às 11:00 e um depósito de 1.000,00 às 11:05. O saque vem primeiro e é rejeitado por saldo insuficiente (−150,00 + 2.000,00 de limite = 1.850,00 disponíveis). Se a ordem fosse outra, o resultado seria outro.

---

## Saídas (execução real)

### Console

```
==============================================
 BANCO - RESUMO DO PROCESSAMENTO
==============================================
 CONTAS PROCESSADAS .......          7
 MOVIMENTOS LIDOS .........         17
 MOVIMENTOS APLICADOS .....          9
 MOVIMENTOS REJEITADOS ....          8
 TOTAL DE CREDITOS ........      4.700,00
 TOTAL DE DEBITOS .........      2.259,80
==============================================

RETURN-CODE: 4   (0 = ok, 4 = houve rejeitados, 12 = erro grave)
```

### `saida/extrato.rel`

```
EXTRATO DE CONTA CORRENTE                          PROCESSAMENTO: 13/10/2026
================================================================================

CONTA: 100001  TITULAR: MARIA OLIVEIRA             LIMITE:     1.000,00
DATA        HISTORICO                     VALOR D/C           SALDO
--------------------------------------------------------------------------------
            SALDO ANTERIOR                                 1.500,00
01/10/2026  DEPOSITO SALARIO           3.200,00  C         4.700,00
02/10/2026  SAQUE CAIXA 24H              200,00  D         4.500,00
10/10/2026  TARIFA PACOTE                 29,90  D         4.470,10
            SALDO ATUAL                                    4.470,10

CONTA: 100002  TITULAR: JOSE FERREIRA              LIMITE:       500,00
DATA        HISTORICO                     VALOR D/C           SALDO
--------------------------------------------------------------------------------
            SALDO ANTERIOR                                   320,50
03/10/2026  SAQUE CAIXA 24H              500,00  D          -179,50
10/10/2026  TARIFA PACOTE                 29,90  D          -209,40
            SALDO ATUAL                                     -209,40

CONTA: 100004  TITULAR: PAULO RODRIGUES            LIMITE:     2.000,00
DATA        HISTORICO                     VALOR D/C           SALDO
--------------------------------------------------------------------------------
            SALDO ANTERIOR                                  -150,00
05/10/2026  DEPOSITO EM DINHEIRO       1.000,00  C           850,00
            SALDO ATUAL                                      850,00

CONTA: 100005  TITULAR: FRANCISCA ALMEIDA          LIMITE:         0,00
DATA        HISTORICO                     VALOR D/C           SALDO
--------------------------------------------------------------------------------
            SALDO ANTERIOR                                12.500,75
02/10/2026  SAQUE AGENCIA              1.000,00  D        11.500,75
04/10/2026  PIX RECEBIDO                 500,00  C        12.000,75
            SALDO ATUAL                                   12.000,75

CONTA: 100007  TITULAR: ADRIANA SILVA              LIMITE:         0,00
DATA        HISTORICO                     VALOR D/C           SALDO
--------------------------------------------------------------------------------
            SALDO ANTERIOR                                   899,90
06/10/2026  SAQUE CAIXA 24H              500,00  D           399,90
            SALDO ATUAL                                      399,90
```

Repare:
- **100002** usou o cheque especial no saque (320,50 − 500,00 = −179,50, dentro do limite de 500,00) e a **tarifa foi cobrada mesmo assim**.
- **100003** (bloqueada) e **100006** (sem movimentos) não aparecem no extrato, mas **estão** no novo cadastro.

### `saida/rejeitados.rel`

```
MOVIMENTOS REJEITADOS                              PROCESSAMENTO: 13/10/2026
================================================================================
CONTA   DATA        TIPO         VALOR  MOTIVO
--------------------------------------------------------------------------------
000500  01/10/2026    D          10,00  CONTA INEXISTENTE
100003  01/10/2026    D         100,00  CONTA BLOQUEADA
100004  05/10/2026    S       2.500,00  SALDO INSUFICIENTE
100005  03/10/2026    X          50,00  TIPO DE MOVIMENTO INVALIDO
100007  03/10/2026    S           0,00  VALOR ZERADO
100007  32/13/2026    D         120,00  DATA INVALIDA
100009  04/10/2026    D          50,00  CONTA INEXISTENTE
999999  08/10/2026    S          10,00  CONTA INEXISTENTE
```

Os três casos de "conta inexistente" testam os três caminhos do balance line: conta **antes** da primeira do cadastro (000500), **no meio** (100009) e **depois** da última (999999, quando o cadastro já está em `HIGH-VALUES`).

### `saida/contas-atualizado.dat` (antes → depois)

```
100001MARIA OLIVEIRA           A+00000150000000100000   →  A+00000447010000100000
100002JOSE FERREIRA            A+00000032050000050000   →  A-00000020940000050000
100003ANTONIA LIMA             B+00000500000000000000   →  (igual: bloqueada)
100004PAULO RODRIGUES          A-00000015000000200000   →  A+00000085000000200000
100005FRANCISCA ALMEIDA        A+00001250075000000000   →  A+00001200075000000000
100006CARLOS PEREIRA           A+00000000000000030000   →  (igual: sem movimentos)
100007ADRIANA SILVA            A+00000089990000000000   →  A+00000039990000000000
```

**Conferência:** soma dos saldos antes = 20.071,15; créditos 4.700,00; débitos 2.259,80; soma depois = 20.071,15 + 4.700,00 − 2.259,80 = **22.511,35**. Esse tipo de "prova" (antes + créditos − débitos = depois) é exatamente o que as equipes de produção conferem todo dia.

### Teste do caminho de erro

Se o cadastro vier **fora de ordem**, o balance line daria resultado errado. Por isso o programa confere a sequência e cancela:

```
BANCO: CADASTRO FORA DE ORDEM NA CONTA 100001
BANCO: PROCESSAMENTO CANCELADO
RC=12
```

---

## Mapa do programa

```
BANCO
0000-PRINCIPAL
├── 1000-ORDENAR-MOVIMENTOS ..... SORT USING / GIVING
├── 2000-INICIALIZAR ............ abre arquivos, cabeçalhos, 1ª leitura de cada arquivo
├── 3000-BALANCE-LINE ........... (repete até as duas chaves = HIGH-VALUES)
│   ├── conta < movto → 3100-GRAVAR-CONTA + 8100-LER-CONTA
│   ├── conta = movto → 3200-TRATAR-MOVIMENTO + 8200-LER-MOVIMENTO
│   │                    ├── CALL "VALIDMOV"
│   │                    ├── 3300-EFETIVAR-MOVIMENTO
│   │                    │   └── 3310-IMPRIMIR-CAB-CONTA (no 1º movimento da conta)
│   │                    └── 3900-REJEITAR-MOVIMENTO
│   └── conta > movto → 3900-REJEITAR-MOVIMENTO + 8200-LER-MOVIMENTO
└── 4000-FINALIZAR .............. fecha, resumo, RETURN-CODE
    8900-EDITAR-DATA ............ AAAAMMDD → DD/MM/AAAA
    9999-ABORTAR ................ RETURN-CODE 12

VALIDMOV (subprograma)
└── EVALUATE TRUE: tipo → valor → data → hora (para no primeiro erro)
```

No mainframe, este programa rodaria num job com um step de DFSORT antes. O JCL equivalente está no [capítulo 9](../../../back-end/cobol/09-mainframe-jcl-db2-cics.md#exemplo-como-o-projeto-2-rodaria-em-produção).

---

## Desafios para evoluir o projeto

1. **Abertura de conta (inclusão)**: crie o tipo `A` (abertura). Quando o balance line encontrar um movimento sem conta (`conta > movto`) do tipo `A`, em vez de rejeitar, **crie** a conta no novo cadastro. Esse é o terceiro caso clássico do balance line: inclusão, alteração e exclusão.
2. **Encerramento**: crie o tipo `E`, que só pode ser aplicado com saldo zero, e faça a conta **não ser gravada** no novo cadastro (exclusão).
3. **Juros do cheque especial**: no `3100-GRAVAR-CONTA`, se o saldo final for negativo, cobre juros (por exemplo, 8% ao mês × dias ÷ 30) e lance no extrato.
4. **PIX enviado**: crie o tipo `P` (débito com limite, como o saque) com um limite máximo por transação.
5. **Data futura**: rejeite movimentos com data maior que a data do processamento.
6. **Arquivo de reprocessamento**: além do relatório, grave os rejeitados num arquivo de dados com o mesmo layout do movimento + código do motivo, para serem corrigidos e reprocessados no dia seguinte.
7. **Prova de totais**: calcule no próprio programa a soma dos saldos antes e depois e confira se `antes + créditos − débitos = depois`. Se não bater, termine com RETURN-CODE 16.
8. **Versão com arquivo indexado**: reescreva o processamento com o cadastro num arquivo indexado (`READ` por chave + `REWRITE`) e compare as duas abordagens. Qual seria melhor para 10 milhões de contas e 2 milhões de movimentos?
