# 2. Estrutura de um programa COBOL

## As quatro divisões

Todo programa COBOL é dividido em até **4 divisões**, sempre nesta ordem:

| Divisão | Para que serve | Pergunta que ela responde |
|---|---|---|
| `IDENTIFICATION DIVISION` | Nome do programa (obrigatório) e comentários de documentação | **Quem** sou eu? |
| `ENVIRONMENT DIVISION` | Configurações e **quais arquivos** o programa usa | **Onde** eu rodo e com o quê? |
| `DATA DIVISION` | **Todas as variáveis** e layouts de registros | **Quais dados** eu manipulo? |
| `PROCEDURE DIVISION` | A **lógica**: os comandos | **O que** eu faço? |

**Resposta direta:** em COBOL você **declara tudo antes** (na `DATA DIVISION`) e só depois escreve a lógica (na `PROCEDURE DIVISION`). Não existe declarar variável no meio do código.

### Hierarquia

```
DIVISÃO
 └── SEÇÃO              (ex.: WORKING-STORAGE SECTION, FILE SECTION)
      └── PARÁGRAFO     (ex.: 2000-CALCULAR-SALARIO.)
           └── SENTENÇA (um ou mais comandos terminados por ponto)
                └── COMANDO (ex.: MOVE, ADD, IF, PERFORM)
```

Na `PROCEDURE DIVISION`, **parágrafos** fazem o papel de funções: têm nome e são executados com `PERFORM`.

---

## Primeiro programa

Arquivo: [exemplos/ex01-hello.cbl](exemplos/ex01-hello.cbl)

```cobol
      ******************************************************************
      * PROGRAMA : HELLO
      * OBJETIVO : PRIMEIRO PROGRAMA COBOL - AS QUATRO DIVISOES
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. HELLO.

       ENVIRONMENT DIVISION.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-NOME              PIC X(20) VALUE "MUNDO".

       PROCEDURE DIVISION.
           DISPLAY "OLA, " WS-NOME "!"
           DISPLAY "OLA, " FUNCTION TRIM(WS-NOME) "!"
           STOP RUN.
```

Saída:

```
OLA, MUNDO               !
OLA, MUNDO!
```

Linha a linha:

| Linha | O que faz |
|---|---|
| `* ...` | Comentário (o `*` está na coluna 7) |
| `PROGRAM-ID. HELLO.` | Nome do programa. No mainframe, use **até 8 caracteres** |
| `ENVIRONMENT DIVISION.` | Vazia aqui, porque o programa não usa arquivos |
| `WORKING-STORAGE SECTION.` | Onde ficam as variáveis de trabalho |
| `01 WS-NOME PIC X(20) VALUE "MUNDO".` | Variável de **20 caracteres** com valor inicial "MUNDO" |
| `DISPLAY` | Escreve no console (no mainframe vai para o SYSOUT do job) |
| `FUNCTION TRIM(...)` | Remove os espaços em branco das pontas |
| `STOP RUN.` | Encerra o programa |

> 💡 Repare na primeira linha da saída: `WS-NOME` tem **sempre 20 posições**. "MUNDO" ocupa 5 e as outras 15 são espaços. **Em COBOL, todo campo tem tamanho fixo.** Isso é a coisa mais importante para entender a linguagem.

---

## Formato fixo: as colunas importam!

O COBOL tradicional (e quase todo código de mainframe) usa **formato fixo**, herdado dos cartões perfurados de 80 colunas:

```
Coluna: 1      7 8   12                                                    72 73    80
        |      | |   |                                                      | |      |
        000100 * COMENTARIO OCUPA A LINHA TODA
        000200   IDENTIFICATION DIVISION.
        000300   PROGRAM-ID. HELLO.
        000400   01 WS-NOME PIC X(20).
        000500       MOVE "ANA" TO WS-NOME
        000600       DISPLAY WS-NOME
        ^^^^^^ ^ ^^^^ ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ ^^^^^^^^
        seq.   │ Área A        Área B                                         ignorado
               └ indicador
```

| Colunas | Nome | Uso |
|---|---|---|
| 1–6 | Número de sequência | Antigamente numerava os cartões. Hoje costuma ficar em branco |
| **7** | **Indicador** | `*` = comentário, `-` = continuação de literal, `D` = linha de debug, `/` = comentário + salto de página na listagem |
| **8–11** | **Área A** | Começam aqui: divisões, seções, **parágrafos**, níveis `01` e `77`, `FD`/`SD` |
| **12–72** | **Área B** | Todo o resto: **comandos** (`MOVE`, `IF`...), níveis `05`, `10`... |
| 73–80 | Identificação | **Ignorado pelo compilador** |

Na prática, nos arquivos deste material:
- divisões, seções, parágrafos e níveis `01` começam na **coluna 8** (7 espaços antes);
- comandos começam na **coluna 12** (11 espaços antes).

### ⚠️ A armadilha da coluna 72

Tudo o que passa da coluna 72 é **ignorado em silêncio**. O erro aparece em outro lugar e confunde. Isto aconteceu de verdade enquanto este material era escrito. A linha abaixo tinha 73 caracteres:

```cobol
          05 FILLER            PIC X(18)      VALUE "TOTAL DE CLIENTES:".
```

O ponto final ficou na coluna 73 e foi descartado. O compilador acusou erro **na linha seguinte**:

```
ex08-arquivo-sequencial.cbl:70: error: syntax error, unexpected Identifier
```

**Dica:** configure o editor para mostrar uma régua na coluna 72. No VS Code: `"editor.rulers": [7, 11, 72]`.

Para ver se algum arquivo passa da coluna 72:

```bash
awk 'length > 72 {print FILENAME ":" FNR ": " length " colunas"}' *.cbl
```

### Formato livre

Desde o COBOL 2002 existe o **formato livre**, sem regras de coluna e com comentário `*>`. No GnuCOBOL ele é ligado com `cobc -free`:

```cobol
IDENTIFICATION DIVISION.
PROGRAM-ID. HELLO.
PROCEDURE DIVISION.
    DISPLAY "OLA" *> comentario no fim da linha
    STOP RUN.
```

É mais confortável, mas **no mercado você vai encontrar quase sempre formato fixo**. Por isso este material usa o fixo.

> 💡 Compiladores atuais (GnuCOBOL e IBM Enterprise COBOL 6) também aceitam o `*>` **no formato fixo**, para comentar no fim de uma linha. Alguns trechos deste material usam isso para explicar o código, como em `MOVE 0 TO WS-TOTAL  *> zera o total`.

---

## O ponto final e os terminadores de escopo

No COBOL antigo, o **ponto final** (`.`) encerrava **todos** os `IF` abertos. Isso gerava bugs difíceis de achar. O COBOL-85 trouxe os **terminadores explícitos**: `END-IF`, `END-PERFORM`, `END-READ`, `END-EVALUATE`, `END-COMPUTE` etc.

❌ Estilo antigo, com bug escondido:

```cobol
           IF SALDO < 0
               DISPLAY "CONTA NEGATIVA".
               MOVE "S" TO FLAG-ALERTA
```

O ponto depois de `DISPLAY` **fecha o IF**. O `MOVE` roda **sempre**, mesmo com saldo positivo.

✅ Estilo moderno:

```cobol
           IF SALDO < 0
               DISPLAY "CONTA NEGATIVA"
               MOVE "S" TO FLAG-ALERTA
           END-IF
```

**Regra prática usada neste material:** dentro de um parágrafo, **nenhum ponto**. Use terminadores `END-xxx` e coloque **um único ponto no fim do parágrafo**.

```cobol
       2000-PROCESSAR.
           IF CLI-SALDO >= WS-SALDO-MINIMO
               PERFORM 2200-GRAVAR-DETALHE
           END-IF
           PERFORM 2100-LER-CLIENTE.
```

---

## Regras para nomes

- Até **30 caracteres**: letras, dígitos e hífen (`-`).
- Não pode começar nem terminar com hífen.
- Precisa ter pelo menos uma letra (parágrafos podem ser só números, mas evite).
- Não pode ser palavra reservada (`DATE`, `TIME`, `COUNT`, `RECORD`...).
- Maiúsculas e minúsculas são iguais, mas por tradição **tudo é escrito em MAIÚSCULAS**.

### Convenções que você vai encontrar no mercado

| Prefixo | Significado | Exemplo |
|---|---|---|
| `WS-` | Variável da WORKING-STORAGE | `WS-TOTAL-GERAL` |
| `LK-` | Parâmetro recebido (LINKAGE SECTION) | `LK-VALOR` |
| `FD-`, `REG-` | Registro de arquivo | `REG-CLIENTE` |
| Prefixo do arquivo | Campos de um layout | `CLI-NOME`, `CTA-SALDO` |
| `88` com nome de condição | Flags | `FIM-ARQUIVO`, `CONTA-ATIVA` |
| Número no parágrafo | Ordem e hierarquia | `1000-INICIALIZAR`, `2100-LER-CLIENTE`, `9999-ABORTAR` |

A numeração dos parágrafos é uma convenção muito comum: `0000` = principal, `1000` = início, `2000` = processamento, `3000` = fim, `8000` = leituras/rotinas de apoio, `9000` = erros. Quem já conhece a convenção acha qualquer parágrafo rápido, mesmo num programa de 10 mil linhas.

---

## Constantes figurativas

Palavras que representam valores especiais:

| Constante | Valor | Uso típico |
|---|---|---|
| `ZERO`, `ZEROS`, `ZEROES` | 0 (ou "0" repetido) | `MOVE ZEROS TO WS-TOTAL` |
| `SPACE`, `SPACES` | Espaços em branco | `MOVE SPACES TO WS-NOME` |
| `HIGH-VALUES` | O maior valor possível de um byte (hex FF) | Marcar fim de arquivo em balance line |
| `LOW-VALUES` | O menor valor possível (hex 00) | Inicializar chaves |
| `QUOTE`, `QUOTES` | O caractere aspas (`"`) | Montar textos com aspas |
| `ALL "x"` | O literal repetido até encher o campo | `MOVE ALL "-" TO WS-LINHA` |

---

## Compilando e rodando com GnuCOBOL

```bash
cobc -x ex01-hello.cbl
```

```bash
./ex01-hello
```

| Opção do `cobc` | Para que serve |
|---|---|
| `-x` | Gera um **executável** (sem ela, gera um módulo para ser chamado por outro programa) |
| `-o nome` | Nome do executável gerado |
| `-free` | Formato livre (sem regras de coluna) |
| `-Wall` | Mostra todos os avisos. **Use sempre** |
| `-I pasta` | Onde procurar copybooks |
| `-debug` | Liga verificações em tempo de execução (índice fora da tabela, etc.) |
| `-std=ibm` | Aproxima o comportamento do compilador IBM do mainframe |
| `-fsyntax-only` | Só verifica a sintaxe, sem gerar executável |

Neste material você pode simplesmente usar o script `rodar.sh`, de dentro da pasta `exemplos`:

```bash
./rodar.sh ex01-hello
```

No mainframe, o mesmo programa é compilado e executado por um **job JCL** (veja o [capítulo 9](09-mainframe-jcl-db2-cics.md)).

---

## Exercícios

1. Em qual divisão ficam as variáveis? E os comandos?
2. Em que coluna começa um parágrafo? E um comando `MOVE`?
3. O que acontece com um texto que vai da coluna 65 até a 78?
4. Qual o bug no código abaixo?

```cobol
           IF IDADE >= 18
               DISPLAY "MAIOR DE IDADE".
               ADD 1 TO QTD-ADULTOS
```

5. Altere o `ex01-hello.cbl` para exibir o seu nome **sem** os espaços extras e rode com `./rodar.sh ex01-hello`.

<details>
<summary>Ver respostas</summary>

1. Variáveis na `DATA DIVISION` (normalmente na `WORKING-STORAGE SECTION`); comandos na `PROCEDURE DIVISION`.
2. Parágrafo na Área A (coluna 8); comando na Área B (coluna 12 em diante).
3. As colunas 73 a 78 são ignoradas. O texto fica cortado, o que pode gerar erro de sintaxe ou, pior, um comportamento diferente sem nenhum aviso.
4. O ponto depois de `"MAIOR DE IDADE"` fecha o `IF`, então o `ADD` roda **sempre**, para qualquer idade. O certo é tirar o ponto e fechar com `END-IF`.
5. Exemplo:

```cobol
       01 WS-NOME              PIC X(20) VALUE "MARIA".
      ...
           DISPLAY "OLA, " FUNCTION TRIM(WS-NOME) "!"
```

</details>

---

⬅️ Anterior: [1. O que é COBOL](01-o-que-e-cobol.md) · ➡️ Próximo: [3. Dados: PIC, níveis e tipos](03-dados-e-pic.md)
