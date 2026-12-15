# 1. O que é COBOL, onde e por que é usado

## O que é

**COBOL** = **CO**mmon **B**usiness-**O**riented **L**anguage (linguagem comum orientada a negócios).

É uma linguagem de programação criada em **1959** para resolver um problema bem específico: **processar grandes volumes de dados de negócio** (contas, salários, faturas, apólices) com **precisão decimal** e de um jeito que **até um gestor conseguisse ler o código**.

Por isso ela parece inglês escrito:

```cobol
           ADD SALARIO-BASE TO HORAS-EXTRAS GIVING SALARIO-BRUTO
           IF SALDO-CONTA < VALOR-SAQUE
               DISPLAY "SALDO INSUFICIENTE"
           END-IF
```

**Resposta direta:** COBOL é a linguagem que roda por trás de bancos, seguradoras, governo e grandes varejistas. Quando você passa o cartão, recebe o salário ou consulta o INSS, há uma boa chance de algum programa COBOL ter participado do processo.

---

## Um pouco de história

| Ano | Marco |
|---|---|
| 1959 | Comitê **CODASYL**, com apoio do Departamento de Defesa dos EUA, cria a linguagem. Forte influência da **FLOW-MATIC**, de **Grace Hopper** |
| 1960 | Primeira especificação (COBOL-60) |
| 1968 / 1974 | Primeiros padrões ANSI (COBOL-68, COBOL-74) |
| **1985** | **COBOL-85**: programação estruturada (`END-IF`, `EVALUATE`, `PERFORM` em linha). **É o "dialeto" que você mais vai ver no trabalho** |
| 1989 | Funções intrínsecas (`FUNCTION CURRENT-DATE`, `FUNCTION UPPER-CASE`...) |
| 2002 | Orientação a objetos, formato livre, novos tipos |
| 2014 / 2023 | Padrões ISO mais recentes (ISO/IEC 1989:2023) |

Principais compiladores hoje:

| Compilador | Onde roda | Observação |
|---|---|---|
| **IBM Enterprise COBOL for z/OS** | Mainframe IBM | O mais usado no mercado |
| Visual COBOL (antiga Micro Focus) | Windows, Linux, nuvem | Usado em migrações para fora do mainframe |
| **GnuCOBOL** | Linux, macOS, Windows | **Gratuito**. É o que usamos neste material |

---

## Por que uma linguagem de 1959 ainda é usada?

1. **Funciona, e muito bem.** Sistemas bancários escritos nos anos 80 e 90 processam bilhões de transações sem cair. Reescrever é caro e arriscado.
2. **Aritmética decimal exata.** COBOL trabalha com números decimais "de verdade" (`PIC 9(7)V99`), não com ponto flutuante. `0,10 + 0,20` dá **exatamente** `0,30`. Em sistemas financeiros, um centavo de erro multiplicado por milhões de contas é um problemão.
3. **Desempenho em lote (batch).** Ler, ordenar e gravar milhões de registros em arquivos sequenciais é o "habitat natural" do COBOL rodando em mainframe.
4. **Volume de código existente.** Estima-se (Reuters, 2017) que existam **mais de 200 bilhões de linhas** de COBOL em produção, e que ele participe da grande maioria das transações em caixas eletrônicos. Os números exatos são discutíveis, mas a ordem de grandeza não.
5. **Risco de migração.** Já houve migrações de sistemas bancários que deram muito errado e viraram notícia. Muitas empresas preferem **modernizar em volta** do COBOL (APIs, nuvem, DevOps) do que trocar o núcleo.

> 📌 Em 2020, durante a pandemia, vários estados americanos (como Nova Jersey) pediram publicamente programadores COBOL porque os sistemas de seguro-desemprego não davam conta da demanda e havia pouca gente para mexer neles.

---

## Onde o COBOL roda: o mainframe

A maior parte do COBOL em produção roda em **mainframes IBM Z**, com o sistema operacional **z/OS**. Um mainframe é um computador projetado para:
- altíssima disponibilidade (fica no ar por anos);
- processar volumes enormes de E/S (entrada e saída de dados);
- segurança e auditoria rigorosas.

O "ecossistema" em volta do programa COBOL:

```
┌──────────────────────────── MAINFRAME (z/OS) ────────────────────────────┐
│                                                                          │
│   BATCH (lote, normalmente à noite)        ONLINE (tempo real)           │
│   ┌───────────┐                            ┌───────────┐                 │
│   │    JCL    │  descreve o "job":         │   CICS    │  gerencia as    │
│   │ (roteiro) │  quais programas rodar,    │           │  transações de  │
│   └─────┬─────┘  com quais arquivos        └─────┬─────┘  tela/API       │
│         ▼                                        ▼                       │
│   ┌───────────┐                            ┌───────────┐                 │
│   │ Programa  │                            │ Programa  │                 │
│   │  COBOL    │                            │  COBOL    │                 │
│   └─────┬─────┘                            └─────┬─────┘                 │
│         ▼                                        ▼                       │
│   Arquivos sequenciais, VSAM, DB2 (banco relacional), IMS (hierárquico)  │
└──────────────────────────────────────────────────────────────────────────┘
```

| Peça | O que é | Analogia moderna |
|---|---|---|
| **z/OS** | Sistema operacional do mainframe | Linux do servidor |
| **JCL** | Linguagem que descreve um job batch | Um script shell / pipeline de CI |
| **TSO/ISPF** | Ambiente de terminal e editor | Terminal + editor de texto |
| **VSAM** | Arquivos indexados por chave | Uma tabela chave-valor |
| **DB2** | Banco de dados relacional (SQL) | PostgreSQL |
| **CICS** | Monitor de transações online | Um servidor de aplicação (tipo um backend web) |
| **SDSF** | Tela para ver jobs e suas saídas | Logs do CI |

Tudo isso é detalhado no capítulo [09 — Mainframe: JCL, VSAM, DB2 e CICS](09-mainframe-jcl-db2-cics.md).

---

## Batch x Online

| | **Batch (lote)** | **Online (transacional)** |
|---|---|---|
| Quando roda | Agendado, geralmente de madrugada | Na hora, quando alguém pede |
| Volume | Milhões de registros de uma vez | Uma transação por vez (milhares por segundo) |
| Quem dispara | Agendador (Control-M, TWS) via JCL | Usuário, caixa eletrônico, app, API |
| Exemplo | Calcular juros de todas as contas | Consultar saldo no app |
| Em COBOL usa | Arquivos sequenciais, SORT, relatórios | CICS + DB2 |

**Os dois mini projetos deste material são batch**, porque é onde a maioria dos iniciantes começa a trabalhar.

---

## Casos de uso reais

| Setor | Exemplos de programas COBOL |
|---|---|
| **Bancos** | Atualização de saldos, cálculo de juros e tarifas, fechamento de fatura do cartão, extratos, compensação, conciliação, remessa/retorno de boletos (arquivos CNAB) |
| **Seguradoras** | Emissão e renovação de apólices, cálculo de prêmio, sinistros |
| **Governo / previdência** | Folha de pagamento de servidores, benefícios previdenciários, arrecadação de impostos |
| **Varejo** | Estoque, faturamento, integração com fornecedores |
| **Companhias aéreas** | Reservas, emissão de bilhetes, programas de milhagem |
| **RH de grandes empresas** | Folha de pagamento, férias, 13º, encargos |

No Brasil, bancos grandes, bancos públicos, seguradoras e empresas públicas de tecnologia mantêm sistemas COBOL críticos e contratam (diretamente ou via consultorias) programadores para mantê-los.

---

## Como é "um dia" no batch noturno de um banco

```
 22:00  Fecha o movimento do dia (ninguém mais altera os dados do dia)
   │
   ▼
 Job 1  SORT dos movimentos por agência/conta             (ordenar)
   │
   ▼
 Job 2  Programa COBOL de ATUALIZAÇÃO                    (balance line)
   │    lê cadastro de contas + movimentos ordenados
   │    grava NOVO cadastro, rejeitados e log
   ▼
 Job 3  Cálculo de juros do cheque especial e tarifas
   │
   ▼
 Job 4  Geração de extratos e arquivos para outros bancos (remessa)
   │
   ▼
 Job 5  Relatórios gerenciais e de auditoria
   │
 06:00  Sistemas online liberados com os saldos atualizados
```

O **Projeto 2** deste material ([processamento bancário](../../projetos/prontos/cobol-processamento-bancario/README.md)) é uma versão pequena dos jobs 1 e 2.

---

## COBOL x linguagens que você já conhece

| Conceito | JavaScript / Python / Java | COBOL |
|---|---|---|
| Declarar variável | `let total = 0` | `01 WS-TOTAL PIC 9(7)V99 VALUE 0.` |
| Tipo | Dinâmico ou por classe | Pelo **formato** (`PIC`): quantos dígitos/caracteres |
| Tamanho | Cresce sozinho | **Fixo**, definido na declaração |
| Função | `function calcular() {}` | Parágrafo: `2000-CALCULAR.` chamado com `PERFORM` |
| Laço | `for (i = 1; i <= 10; i++)` | `PERFORM VARYING I FROM 1 BY 1 UNTIL I > 10` |
| Switch | `switch / match` | `EVALUATE` |
| Struct / objeto | `{ nome, idade }` | Item de grupo (níveis 01, 05, 10...) |
| Array | `[1, 2, 3]` | `OCCURS 3 TIMES` |
| Import | `import` | `COPY` (copybook) |
| Chamar outro módulo | Chamar função de outro arquivo | `CALL "PROGRAMA" USING ...` |
| Banco de dados | ORM / driver | `EXEC SQL ... END-EXEC` |
| Decimal | `0.1 + 0.2 = 0.30000000000000004` | `0,10 + 0,20 = 0,30` |

---

## Mitos e verdades

| Afirmação | |
|---|---|
| "COBOL está morto" | ❌ Está velho, não morto. Processa uma parte enorme das transações financeiras do mundo |
| "Ninguém mais contrata COBOL" | ❌ Há falta de profissionais, porque muita gente experiente está se aposentando |
| "É difícil" | ⚠️ A sintaxe é simples e verbosa. O difícil é o **ambiente** (mainframe, JCL, DB2, CICS) e entender **regras de negócio** de sistemas grandes e antigos |
| "Só roda em mainframe" | ❌ Roda em Linux, Windows e macOS (GnuCOBOL, Visual COBOL) |
| "Não dá para usar Git, VS Code, CI/CD" | ❌ Hoje existe Zowe, extensões de VS Code, Git e pipelines para mainframe |
| "Todo sistema COBOL vai ser migrado logo" | ⚠️ Muitos estão sendo modernizados, mas migrações completas são lentas e caras. O mais comum é **conviver** |

---

## Revisão rápida

1. O que significa a sigla COBOL e qual problema ela foi criada para resolver?
2. Cite dois motivos para bancos ainda usarem COBOL.
3. Qual a diferença entre processamento batch e online?
4. Para que serve o JCL? E o CICS?
5. Por que aritmética decimal é importante em sistemas financeiros?

<details>
<summary>Ver respostas</summary>

1. *Common Business-Oriented Language*. Foi criada para processar grandes volumes de dados de negócio (contas, salários, faturas) com precisão decimal e código legível.
2. Confiabilidade comprovada; aritmética decimal exata; desempenho em batch; volume enorme de código existente; risco e custo altos de reescrever.
3. Batch processa grandes volumes de uma vez, agendado (ex.: juros de todas as contas à noite). Online processa uma transação por vez, na hora (ex.: consulta de saldo no app).
4. JCL descreve um job batch: quais programas rodar, em que ordem e com quais arquivos. CICS gerencia transações online (telas, APIs) em tempo real.
5. Porque números de ponto flutuante não representam exatamente valores como 0,10. Um erro de centavo, repetido em milhões de contas, vira um erro grande, e ainda por cima difícil de auditar.

</details>

---

➡️ Próximo: [2. Estrutura de um programa COBOL](02-estrutura-do-programa.md)
