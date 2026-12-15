# 7. Arquivos

Ler um arquivo, processar e gravar outro: isso é **o coração** do COBOL batch. Este é o capítulo mais importante para o dia a dia.

## Tipos de organização

| Organização (COBOL) | Como os registros são acessados | No mainframe | Exemplo de uso |
|---|---|---|---|
| `SEQUENTIAL` | Um atrás do outro, do início ao fim | Dataset sequencial (QSAM) | Movimentos do dia, arquivos de remessa, relatórios |
| `LINE SEQUENTIAL` | Igual, mas cada registro é uma **linha de texto** | (não existe: é coisa de PC) | Arquivos `.txt`/`.dat` no GnuCOBOL. **Usado neste material** |
| `INDEXED` | Direto pela **chave** (ou sequencial em ordem de chave) | **VSAM KSDS** | Cadastro de clientes, contas |
| `RELATIVE` | Pelo **número do registro** (1º, 2º...) | VSAM RRDS | Raro |

## Os três lugares onde um arquivo aparece

```
ENVIRONMENT DIVISION   →  SELECT ... ASSIGN ...   "este arquivo existe e se liga a tal nome externo"
DATA DIVISION          →  FD + layout do registro  "o registro dele tem este formato"
PROCEDURE DIVISION     →  OPEN / READ / WRITE / CLOSE   "agora use"
```

### 1) SELECT (na ENVIRONMENT DIVISION)

```cobol
       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT ARQ-CLIENTES ASSIGN TO "dados/clientes.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-CLIENTES.
```

- `ARQ-CLIENTES`: nome **interno** (usado no programa).
- `ASSIGN TO`: nome **externo**. No GnuCOBOL é o caminho do arquivo.
- `FILE STATUS`: variável `PIC XX` que recebe o **código de retorno** de cada operação.

**No mainframe**, o `ASSIGN` aponta para um **DDNAME**, e quem diz qual arquivo real usar é o **JCL**:

```cobol
           SELECT ARQ-CLIENTES ASSIGN TO CLIENTES.
```

```jcl
//CLIENTES DD DSN=PROD.CADASTRO.CLIENTES,DISP=SHR
```

Assim o mesmo programa roda com o arquivo de teste ou de produção **sem recompilar**: só muda o JCL.

### 2) FD (na DATA DIVISION)

```cobol
       DATA DIVISION.
       FILE SECTION.
       FD  ARQ-CLIENTES.
       01  REG-CLIENTE.
           05 CLI-CODIGO       PIC 9(5).
           05 CLI-NOME         PIC X(25).
           05 CLI-UF           PIC X(2).
           05 CLI-SALDO        PIC 9(7)V99.
           05 CLI-DATA-CAD     PIC 9(8).
```

Este layout tem 5 + 25 + 2 + 9 + 8 = **49 bytes**: é o **LRECL** (*logical record length*, tamanho do registro). Veja uma linha do arquivo [dados/clientes.dat](exemplos/dados/clientes.dat):

```
00001ANA PAULA SOUZA          SP00152000020190315
```

| Campo | Posições | Tamanho | Na linha | Significa |
|---|---|---|---|---|
| `CLI-CODIGO` | 1–5 | 5 | `00001` | cliente 1 |
| `CLI-NOME` | 6–30 | 25 | `ANA PAULA SOUZA` + 10 espaços | |
| `CLI-UF` | 31–32 | 2 | `SP` | |
| `CLI-SALDO` | 33–41 | 9 | `001520000` | 15.200,00 (o `V` não é gravado) |
| `CLI-DATA-CAD` | 42–49 | 8 | `20190315` | 15/03/2019 |

Essa tabela é o que as empresas chamam de **layout** ou **book** do arquivo.

Não há separadores. **Cada campo está numa posição fixa.**

### 3) Os comandos (na PROCEDURE DIVISION)

| Comando | Para quê |
|---|---|
| `OPEN INPUT arq` | Abre para **leitura** |
| `OPEN OUTPUT arq` | Abre para **gravação**. ⚠️ **Apaga o conteúdo anterior** |
| `OPEN I-O arq` | Leitura **e** atualização (`REWRITE`, `DELETE`) |
| `OPEN EXTEND arq` | Grava **no final** (append) |
| `READ arq [INTO area] AT END ... NOT AT END ... END-READ` | Lê o próximo registro |
| `READ arq KEY IS chave INVALID KEY ...` | Lê pela chave (indexado) |
| `READ arq NEXT RECORD` | Próximo em ordem de chave (indexado, acesso dinâmico) |
| `WRITE registro [FROM area]` | Grava um registro novo |
| `REWRITE registro` | Regrava o registro que acabou de ser lido (atualização) |
| `DELETE arq` | Apaga o registro (indexado/relativo) |
| `START arq KEY IS >= chave` | Posiciona para começar a ler a partir de uma chave |
| `CLOSE arq` | Fecha |

> 💡 **Lembre:** você **lê um arquivo** (`READ ARQ-CLIENTES`), mas **grava um registro** (`WRITE REG-RELATORIO`).

`READ ... INTO` e `WRITE ... FROM` copiam o registro para/de uma área da WORKING-STORAGE. É muito usado: o registro da `FD` só é válido enquanto o arquivo está aberto e entre uma leitura e outra.

---

## FILE STATUS: os códigos que você vai ver no dia a dia

O primeiro dígito diz a categoria: `0` = ok, `1` = fim de arquivo, `2` = problema de chave, `3` = erro permanente, `4` = erro de lógica do programa, `9` = específico do fornecedor.

| Código | Significado | Causa comum |
|---|---|---|
| `00` | Sucesso | |
| `02` | Sucesso, com chave alternativa duplicada | Normal em índices alternativos com duplicatas |
| `04` | Tamanho do registro diferente do esperado | Layout do programa difere do arquivo |
| `10` | **Fim de arquivo** | Normal: é o `AT END` |
| `21` | Erro de sequência de chave | Gravação sequencial em indexado fora de ordem |
| `22` | **Chave duplicada** | `WRITE` de uma chave que já existe |
| `23` | **Registro não encontrado** | `READ` por chave inexistente |
| `24` | Fora dos limites / sem espaço | Arquivo cheio |
| `30` | Erro permanente de E/S | Problema de hardware/dataset |
| `35` | **Arquivo não encontrado** no `OPEN` | Caminho errado, DD faltando no JCL |
| `37` | Modo de abertura não permitido | Sem permissão de gravação |
| `39` | **Atributos conflitantes** | LRECL/organização do programa ≠ do arquivo |
| `41` | Arquivo já estava aberto | `OPEN` duas vezes |
| `42` | Arquivo já estava fechado | `CLOSE` duas vezes |
| `46` | Leitura depois do fim | `READ` depois de já ter dado `10` |
| `47` / `48` / `49` | Operação incompatível com o modo de abertura | `READ` num arquivo aberto como `OUTPUT`, etc. |

**Resposta direta:** confira o `FILE STATUS` **pelo menos depois de cada `OPEN`**. Um programa que não confere e segue em frente com o arquivo fechado gera erros confusos lá na frente.

---

## O padrão de leitura antecipada

Esse é **o** padrão de leitura sequencial em COBOL. Você lê o primeiro registro **antes** de entrar no laço, e o laço sempre termina lendo o próximo:

```cobol
       0000-PRINCIPAL.
           PERFORM 1000-INICIALIZAR          *> abre e LÊ O PRIMEIRO
           PERFORM 2000-PROCESSAR UNTIL FIM-ARQUIVO
           PERFORM 3000-FINALIZAR
           STOP RUN.

       2000-PROCESSAR.
           ... trata o registro atual ...
           PERFORM 2100-LER-CLIENTE.         *> e lê o próximo no fim
```

Por que assim?
- O `UNTIL` é testado **antes** de cada volta. Quando o `READ` encontra o fim, o laço para **na hora**, sem processar um registro "fantasma".
- Arquivo **vazio** funciona sem nenhum `IF` extra: a primeira leitura já liga `FIM-ARQUIVO` e o laço nem começa.
- O processamento sempre "tem um registro na mão", e isso é o que permite fazer **quebra de controle** e **balance line** (capítulo 8).

---

## Programa completo: filtrar clientes e gerar relatório

Arquivo: [exemplos/ex08-arquivo-sequencial.cbl](exemplos/ex08-arquivo-sequencial.cbl). Lê `dados/clientes.dat`, seleciona os clientes com saldo ≥ 10.000,00 e grava `saida/clientes-premium.txt`.

```cobol
       IDENTIFICATION DIVISION.
       PROGRAM-ID. ARQSEQ.

       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT ARQ-CLIENTES ASSIGN TO "dados/clientes.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-CLIENTES.
           SELECT ARQ-RELATORIO ASSIGN TO "saida/clientes-premium.txt"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-RELATORIO.

       DATA DIVISION.
       FILE SECTION.
       FD  ARQ-CLIENTES.
       01  REG-CLIENTE.
           05 CLI-CODIGO       PIC 9(5).
           05 CLI-NOME         PIC X(25).
           05 CLI-UF           PIC X(2).
           05 CLI-SALDO        PIC 9(7)V99.
           05 CLI-DATA-CAD     PIC 9(8).

       FD  ARQ-RELATORIO.
       01  REG-RELATORIO       PIC X(80).

       WORKING-STORAGE SECTION.
       01 WS-FS-CLIENTES       PIC XX.
       01 WS-FS-RELATORIO      PIC XX.

       01 WS-FIM-ARQUIVO       PIC X          VALUE "N".
          88 FIM-ARQUIVO                      VALUE "S".

       01 WS-SALDO-MINIMO      PIC 9(7)V99    VALUE 10000.00.
       01 WS-QTD-LIDOS         PIC 9(5)       VALUE 0.
       01 WS-QTD-PREMIUM       PIC 9(5)       VALUE 0.
       01 WS-TOTAL-PREMIUM     PIC 9(9)V99    VALUE 0.
      *    ... (LINHAS DO RELATORIO: CABECALHOS, DETALHE E RODAPE)

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           PERFORM 1000-INICIALIZAR
           PERFORM 2000-PROCESSAR UNTIL FIM-ARQUIVO
           PERFORM 3000-FINALIZAR
           STOP RUN.

       1000-INICIALIZAR.
           OPEN INPUT ARQ-CLIENTES
           IF WS-FS-CLIENTES NOT = "00"
               DISPLAY "ERRO AO ABRIR CLIENTES. FILE STATUS: "
                       WS-FS-CLIENTES
               STOP RUN
           END-IF
           OPEN OUTPUT ARQ-RELATORIO
           ...
           PERFORM 2100-LER-CLIENTE.

       2000-PROCESSAR.
           IF CLI-SALDO >= WS-SALDO-MINIMO
               PERFORM 2200-GRAVAR-DETALHE
           END-IF
           PERFORM 2100-LER-CLIENTE.

       2100-LER-CLIENTE.
           READ ARQ-CLIENTES
               AT END
                   SET FIM-ARQUIVO TO TRUE
               NOT AT END
                   ADD 1 TO WS-QTD-LIDOS
           END-READ.

       2200-GRAVAR-DETALHE.
           MOVE CLI-CODIGO        TO DET-CODIGO
           MOVE CLI-NOME          TO DET-NOME
           MOVE CLI-UF            TO DET-UF
           MOVE CLI-SALDO         TO DET-SALDO
           MOVE CLI-DATA-CAD(1:4) TO DET-ANO
           WRITE REG-RELATORIO FROM WS-DETALHE
           ADD 1 TO WS-QTD-PREMIUM
           ADD CLI-SALDO TO WS-TOTAL-PREMIUM.

       3000-FINALIZAR.
           ...
           CLOSE ARQ-CLIENTES ARQ-RELATORIO
           ...
```

```bash
./rodar.sh ex08-arquivo-sequencial
```

Console:

```
REGISTROS LIDOS   : 00012
CLIENTES PREMIUM  : 00006
RELATORIO GERADO  : saida/clientes-premium.txt
```

Arquivo `saida/clientes-premium.txt`:

```
RELATORIO DE CLIENTES PREMIUM
-----------------------------------------------------------------
CODIGO  NOME                       UF           SALDO  CLIENTE DE
-----------------------------------------------------------------
00001   ANA PAULA SOUZA            SP     15,200.00        2019
00003   CARLA MENDES RIBEIRO       MG     28,900.00        2018
00005   EDUARDA ALVES              SP     10,000.00        2021
00007   GABRIELA ROCHA             RS     54,300.80        2017
00009   ISABELA MARTINS            SC     19,999.99        2019
00011   KARINA DUARTE              CE     12,750.00        2020
-----------------------------------------------------------------
TOTAL CLIENTES:        6  SOMA SALDO:    141,150.79
```

---

## Arquivo indexado (VSAM KSDS)

Um arquivo indexado permite **ir direto** a um registro pela chave, como uma tabela de banco de dados com chave primária.

```cobol
           SELECT ARQ-INDEXADO ASSIGN TO "saida/clientes.idx"
               ORGANIZATION IS INDEXED
               ACCESS MODE IS DYNAMIC
               RECORD KEY IS IDX-CODIGO
               FILE STATUS IS WS-FS-IDX.
```

| `ACCESS MODE` | Permite |
|---|---|
| `SEQUENTIAL` | Ler/gravar em ordem de chave |
| `RANDOM` | Ir direto pela chave |
| `DYNAMIC` | Os dois (o mais flexível) |

Também é possível ter **chaves alternativas**: `ALTERNATE RECORD KEY IS IDX-CPF WITH DUPLICATES`.

O CRUD completo, do exemplo [ex09-arquivo-indexado.cbl](exemplos/ex09-arquivo-indexado.cbl):

```cobol
      *    CONSULTA (READ POR CHAVE)
           MOVE 7 TO IDX-CODIGO
           READ ARQ-INDEXADO
               KEY IS IDX-CODIGO
               INVALID KEY
                   DISPLAY "CLIENTE " IDX-CODIGO " NAO ENCONTRADO"
               NOT INVALID KEY
                   DISPLAY "CLIENTE " IDX-CODIGO ": " IDX-NOME
           END-READ

      *    ALTERACAO (LE, MUDA E REGRAVA)
           MOVE 2 TO IDX-CODIGO
           READ ARQ-INDEXADO
               NOT INVALID KEY
                   ADD 1000.00 TO IDX-SALDO
                   REWRITE REG-INDEXADO
           END-READ

      *    EXCLUSAO
           MOVE 4 TO IDX-CODIGO
           DELETE ARQ-INDEXADO
               INVALID KEY
                   DISPLAY "CLIENTE 4 NAO ENCONTRADO"
           END-DELETE

      *    LISTAGEM A PARTIR DE UMA CHAVE
           MOVE 3 TO IDX-CODIGO
           START ARQ-INDEXADO KEY IS >= IDX-CODIGO
           PERFORM UNTIL FIM-ARQUIVO
               READ ARQ-INDEXADO NEXT RECORD
                   AT END SET FIM-ARQUIVO TO TRUE
                   NOT AT END DISPLAY IDX-CODIGO " " IDX-NOME
               END-READ
           END-PERFORM
```

```bash
./rodar.sh ex09-arquivo-indexado
```

```
=== 1) CARGA DO ARQUIVO INDEXADO ===
REGISTROS CARREGADOS: 00012

=== 2) CONSULTA POR CHAVE ===
CLIENTE 00007: GABRIELA ROCHA            SALDO    54,300.80
CLIENTE 00099 NAO ENCONTRADO (FILE STATUS 23)

=== 3) ALTERACAO (READ + REWRITE) ===
NOVO SALDO DO CLIENTE 2:     4,450.50

=== 4) EXCLUSAO (DELETE) ===
CLIENTE 4 EXCLUIDO

=== 5) LISTAGEM A PARTIR DA CHAVE 3 (START) ===
00003 CARLA MENDES RIBEIRO      MG
00005 EDUARDA ALVES             SP
00006 FERNANDO GOMES            BA
...
00012 LUCAS TEIXEIRA            SP
```

Repare: o cliente 4 (excluído) não aparece mais na listagem, e o código 99 deu FILE STATUS **23** (não encontrado).

---

## Relatórios: AFTER ADVANCING e paginação

Relatórios de mainframe são arquivos de impressão. O `WRITE` controla o "avanço do papel":

```cobol
           WRITE REG-RELATORIO FROM CAB-1 AFTER ADVANCING PAGE
           WRITE REG-RELATORIO FROM CAB-DEPTO AFTER ADVANCING 2 LINES
           WRITE REG-RELATORIO FROM DET-FUNCIONARIO AFTER ADVANCING 1 LINE
```

- `AFTER ADVANCING n LINES`: pula n linhas **e depois** imprime.
- `AFTER ADVANCING PAGE`: salta para uma nova página.
- O programa conta as linhas impressas e, ao chegar no limite da página, imprime o cabeçalho de novo. O Projeto 1 faz isso (`WS-LINHAS-PAGINA` e `WS-MAX-LINHAS`).

> ⚠️ **Lição aprendida na prática** (aconteceu ao montar o Projeto 1): no GnuCOBOL, misturar `WRITE` **com** e **sem** `AFTER ADVANCING` no mesmo arquivo faz linhas saírem **grudadas**. Escolha um estilo e use em **todos** os `WRITE` do relatório. O estilo de mainframe é colocar `AFTER ADVANCING` em todos.

Layouts de relatório são montados com grupos de `FILLER` e campos editados:

```cobol
       01 DET-FUNCIONARIO.
          05 DET-MATRICULA     PIC 9(5).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 DET-NOME          PIC X(25).
          05 DET-SALARIO       PIC BZZZ.ZZ9,99.
```

---

## Exercícios

1. Qual a diferença entre `OPEN OUTPUT` e `OPEN EXTEND`?
2. O que significam os FILE STATUS `10`, `23`, `35` e `39`?
3. Por que é melhor conferir o FILE STATUS logo depois do `OPEN`?
4. Altere o `ex08` para gerar um **segundo** relatório só com os clientes de SP.
5. No `ex08`, o que acontece se o arquivo `clientes.dat` estiver vazio? Teste.
6. Escreva o `SELECT` e a `FD` de um arquivo indexado de produtos, com chave no código do produto e chave alternativa (com duplicatas) na categoria.

<details>
<summary>Ver respostas</summary>

1. `OUTPUT` cria o arquivo do zero (apaga o que havia). `EXTEND` mantém o conteúdo e grava no final.
2. `10` = fim de arquivo; `23` = registro não encontrado (chave inexistente); `35` = arquivo não existe na abertura; `39` = atributos do arquivo (tamanho, organização) não batem com o declarado no programa.
3. Porque se a abertura falhar e o programa seguir, todos os `READ`/`WRITE` seguintes também falham, e o erro aparece longe da causa real (às vezes como "fim de arquivo" falso, gerando um relatório vazio sem nenhum alerta).
4. Crie outro `SELECT`/`FD` (ex.: `ARQ-REL-SP`), abra como `OUTPUT` no `1000-INICIALIZAR` e, no `2000-PROCESSAR`, acrescente `IF CLI-UF = "SP"` gravando nesse arquivo. Feche no final.
5. A primeira leitura (antecipada) já liga `FIM-ARQUIVO`. O laço não executa nenhuma vez e o relatório sai só com cabeçalho e total zero. Não há erro: essa é uma das vantagens da leitura antecipada. Teste com um arquivo vazio: `: > dados/vazio.dat` e troque o `ASSIGN`.
6. ```cobol
   SELECT ARQ-PRODUTOS ASSIGN TO "produtos.idx"
       ORGANIZATION IS INDEXED
       ACCESS MODE IS DYNAMIC
       RECORD KEY IS PRD-CODIGO
       ALTERNATE RECORD KEY IS PRD-CATEGORIA WITH DUPLICATES
       FILE STATUS IS WS-FS-PRODUTOS.
   ...
   FD  ARQ-PRODUTOS.
   01  REG-PRODUTO.
       05 PRD-CODIGO       PIC 9(6).
       05 PRD-CATEGORIA    PIC X(10).
       05 PRD-DESCRICAO    PIC X(30).
       05 PRD-PRECO        PIC 9(5)V99.
   ```

</details>

---

⬅️ Anterior: [6. Textos e tabelas](06-strings-e-tabelas.md) · ➡️ Próximo: [8. Intermediário: copybooks, subprogramas, SORT e padrões batch](08-intermediario.md)
