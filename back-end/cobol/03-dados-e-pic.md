# 3. Dados: PIC, níveis e tipos

Em COBOL **não existe `int`, `string` ou `float`**. Cada variável é descrita pelo seu **formato**: quantos caracteres tem e o que cabe em cada posição. Isso é feito com a cláusula **`PIC`** (de *PICTURE*, "desenho" do campo).

---

## Seções da DATA DIVISION

| Seção | O que vai nela |
|---|---|
| `FILE SECTION` | Layout dos registros dos **arquivos** (`FD`) |
| `WORKING-STORAGE SECTION` | **Variáveis do programa**. Existem durante toda a execução |
| `LOCAL-STORAGE SECTION` | Variáveis recriadas a **cada chamada** do programa (pouco usada em batch) |
| `LINKAGE SECTION` | **Parâmetros** recebidos de quem chamou (subprogramas) |

---

## Números de nível

O número antes do nome diz **a posição da variável na hierarquia**:

```cobol
       01 WS-CLIENTE.                              <- grupo (a "struct")
          05 WS-CLI-CODIGO     PIC 9(5).           <- campo elementar
          05 WS-CLI-NOME       PIC X(15).
          05 WS-CLI-ENDERECO.                      <- subgrupo
             10 WS-CLI-CIDADE  PIC X(10).
             10 WS-CLI-UF      PIC X(2).
```

| Nível | Significado |
|---|---|
| `01` | Início de um registro/variável. Fica na Área A (coluna 8) |
| `02` a `49` | Subdivisões de um grupo. Por convenção, de 5 em 5 (`05`, `10`, `15`) para sobrar espaço para inserir níveis no meio |
| `77` | Variável independente, que não pode ter subdivisões. É legado: hoje se usa `01` |
| `88` | **Nome de condição**: dá um nome a um ou mais **valores** de um campo (veja abaixo) |
| `66` | `RENAMES`: reagrupa campos. Raríssimo |

**Item de grupo** (sem `PIC`) = a soma dos campos de dentro. O grupo é sempre tratado como **texto** (alfanumérico), mesmo que os filhos sejam números.

---

## A cláusula PIC

| Símbolo | Significa | Exemplo | Valor | Ocupa (em `DISPLAY`) |
|---|---|---|---|---|
| `9` | Um dígito | `PIC 9(5)` | `00123` | 5 bytes |
| `X` | Qualquer caractere | `PIC X(10)` | `"ANA       "` | 10 bytes |
| `A` | Só letra ou espaço | `PIC A(3)` | `"ABC"` | 3 bytes |
| `S` | O número tem **sinal** | `PIC S9(3)` | `-123` | 3 bytes (sinal "embutido") |
| `V` | **Vírgula decimal implícita** | `PIC 9(3)V99` | `123,45` | **5 bytes**: o `V` não ocupa espaço |
| `P` | Dígito "fantasma" para escalar (raro) | `PIC 9(3)PP` | `12300` | 3 bytes |

`9(5)` é atalho para `99999`, e `X(3)` para `XXX`.

### O `V` não é uma vírgula de verdade

`PIC 9(5)V99` guarda **7 dígitos** e o compilador "lembra" que os dois últimos são centavos. No arquivo, `1.500,75` fica gravado como:

```
000150075
```

Sem vírgula, sem ponto. Quem lê o arquivo precisa conhecer o layout. Por isso todo sistema COBOL tem a **documentação de layout** (o "book" do arquivo): posição inicial, tamanho e formato de cada campo.

### Sem `S`, o número perde o sinal

```cobol
       01 WS-SEM-SINAL  PIC 9(3).
       01 WS-COM-SINAL  PIC S9(3).
      ...
           MOVE -5 TO WS-SEM-SINAL      *> fica 5 (perdeu o sinal!)
           MOVE -5 TO WS-COM-SINAL      *> fica -5
```

**Resposta direta:** campos de saldo, diferença ou ajuste, que podem ficar negativos, **precisam de `S`**.

---

## O que acontece num MOVE: alinhamento e truncamento

| Tipo do destino | Alinhamento | Se sobrar espaço | Se faltar espaço |
|---|---|---|---|
| Numérico (`9`) | Pela vírgula decimal (inteiros à direita) | Completa com **zeros** | **Corta os dígitos da esquerda** (os mais importantes!) |
| Alfanumérico (`X`) | À esquerda | Completa com **espaços** à direita | **Corta à direita** |

Saída real do [ex02-tipos-dados.cbl](exemplos/ex02-tipos-dados.cbl):

```
--- TRUNCAMENTO ---
12345  EM PIC 9(3) -> [345]
ABCDEF EM PIC X(3) -> [ABC]
123.45 EM PIC 9(3) -> [123]
```

> ⚠️ `12345` virou `345`, **sem erro e sem aviso** em tempo de execução. Esse é um dos bugs mais clássicos de COBOL: um campo pequeno demais que "come" os milhares de um valor. Para contas, use `ON SIZE ERROR` (capítulo 4).

---

## Campos editados (formatar para exibir e imprimir)

Campos **editados** servem só para **mostrar** números de forma bonita em relatórios e telas. **Não dá para fazer conta com eles.** O fluxo é sempre:

```
calcula num campo numérico  ──MOVE──▶  campo editado  ──▶  DISPLAY / WRITE
```

| Símbolo | Efeito |
|---|---|
| `Z` | Troca zero à esquerda por espaço |
| `*` | Troca zero à esquerda por `*` (proteção de cheque) |
| `$` | Cifrão "flutuante": fica colado no primeiro dígito |
| `,` `.` | Separadores (milhar e decimal) |
| `-` | Mostra `-` se negativo. Repetido, flutua até o número |
| `+` | Mostra `+` ou `-` |
| `CR` / `DB` | Mostra `CR` ou `DB` se negativo (padrão contábil) |
| `B` | Insere um espaço |
| `0` | Insere um zero |
| `/` | Insere uma barra (datas) |

Saída real do `ex02` (valor `1234.5` ou `-1234.56`):

```
--- CAMPOS EDITADOS ---
ZZ,ZZ9.99    -> [ 1,234.50]
ZZ,ZZ9.99    -> [     7.00]
--,--9.99    -> [-1,234.56]
$$$,$$9.99   -> [ $1,234.50]
***,**9.99   -> [**1,234.50]
ZZ,ZZ9.99CR  -> [ 1,234.56CR]
```

### Formato brasileiro: `DECIMAL-POINT IS COMMA`

Por padrão o COBOL usa o formato americano (ponto decimal). Para usar o brasileiro, declare na `ENVIRONMENT DIVISION`:

```cobol
       ENVIRONMENT DIVISION.
       CONFIGURATION SECTION.
       SPECIAL-NAMES.
           DECIMAL-POINT IS COMMA.
```

A partir daí **vírgula e ponto trocam de papel**, inclusive nos literais do código:

| | Sem `DECIMAL-POINT IS COMMA` | Com `DECIMAL-POINT IS COMMA` |
|---|---|---|
| Edição | `PIC ZZZ,ZZ9.99` → `  1,234.50` | `PIC ZZZ.ZZ9,99` → `  1.234,50` |
| Literal no código | `VALUE 1.50` | `VALUE 1,50` |
| Conta | `COMPUTE X = Y * 0.075` | `COMPUTE X = Y * 0,075` |

> ⚠️ Com vírgula decimal, **separe sempre os itens de uma lista com espaço**: `FUNCTION MAX(1, 5)` devolve `5`, mas `FUNCTION MAX(1,5)` devolve `1,5`, porque `1,5` virou um número só (testado no GnuCOBOL). Os dois mini projetos usam `DECIMAL-POINT IS COMMA`.

---

## USAGE: como o número é guardado na memória

Até agora todos os números usavam o formato padrão, `DISPLAY` (1 byte por dígito, legível). Em mainframe é muito comum ver outros formatos, principalmente em arquivos e no DB2:

| USAGE | Nome | Como guarda | `S9(7)V99` ocupa | Quando usar |
|---|---|---|---|---|
| `DISPLAY` (padrão) | Decimal zonado | 1 byte por dígito | 9 bytes | Arquivos texto, relatórios, troca com outros sistemas |
| `COMP-3` / `PACKED-DECIMAL` | **Decimal compactado** | 2 dígitos por byte + meio byte de sinal | **5 bytes** | **Valores monetários** em arquivos e cálculos. O mais comum em banco |
| `COMP` / `BINARY` / `COMP-4` | Binário | Inteiro binário (2, 4 ou 8 bytes) | 4 bytes | Contadores, índices, tamanhos |
| `COMP-5` | Binário nativo | Igual ao COMP, mas sem limite pelo `PIC` | 4 bytes | Interface com C/APIs |
| `COMP-1` / `COMP-2` | Ponto flutuante | Float / double | 4 / 8 bytes | **Evite para dinheiro** |

### Como funciona o COMP-3 (packed decimal)

Cada dígito ocupa **meio byte** (um *nibble*), e o último meio byte guarda o **sinal** (`C` = positivo, `D` = negativo, `F` = sem sinal).

```
Valor: +12345,67    PIC S9(5)V99 COMP-3    (7 dígitos + sinal = 8 nibbles = 4 bytes)

  byte 1   byte 2   byte 3   byte 4
 ┌───┬───┬───┬───┬───┬───┬───┬───┐
 │ 1 │ 2 │ 3 │ 4 │ 5 │ 6 │ 7 │ C │    em hexadecimal: 12 34 56 7C
 └───┴───┴───┴───┴───┴───┴───┴───┘
```

**Fórmula para calcular o tamanho:** bytes = (quantidade de dígitos ÷ 2) arredondado para baixo + 1.
`S9(7)V99` → 9 dígitos → 9 ÷ 2 = 4 → **5 bytes**.

> 💡 Arquivos com campos `COMP-3` **não são legíveis** num editor de texto: aparecem caracteres estranhos. No mainframe você os lê com ferramentas como File-AID ou com o comando `HEX ON` do editor ISPF.

### Sinal em campo `DISPLAY` no mainframe

Num campo `S9(3)` em `DISPLAY`, o sinal fica "embutido" no último dígito (*overpunch*). No mainframe, `-123` aparece como `12L` quando você olha o arquivo. Se quiser o sinal visível e separado, use:

```cobol
          05 CTA-SALDO         PIC S9(9)V99
                               SIGN IS LEADING SEPARATE.
```

Assim `-150,00` é gravado como `-00000015000`. É o que o [Projeto 2](../../projetos/prontos/cobol-processamento-bancario/README.md) usa no cadastro de contas.

---

## REDEFINES: a mesma memória vista de dois jeitos

`REDEFINES` faz duas declarações **compartilharem os mesmos bytes**. Não é cópia: é outra "lente" sobre a mesma memória.

```cobol
       01 WS-DATA-NUM          PIC 9(8)       VALUE 20261013.
       01 WS-DATA-PARTES REDEFINES WS-DATA-NUM.
          05 WS-ANO            PIC 9(4).
          05 WS-MES            PIC 9(2).
          05 WS-DIA            PIC 9(2).
```

```
WS-DATA-NUM     │ 2 │ 0 │ 2 │ 6 │ 1 │ 0 │ 1 │ 3 │
WS-DATA-PARTES  │    WS-ANO     │ WS-MES│ WS-DIA│
```

Usos clássicos:
1. Quebrar uma data ou código em partes (acima).
2. **Carregar uma tabela com valores fixos** (capítulo 6 e Projeto 1, na tabela do INSS).
3. Registros com **mais de um layout** no mesmo arquivo (por exemplo, header, detalhe e trailer).

---

## Nível 88: nomes para valores

O nível 88 transforma **valores** em **condições com nome**. É o jeito COBOL de criar flags e enums legíveis.

```cobol
       01 WS-ESTADO-CIVIL      PIC X          VALUE "C".
          88 SOLTEIRO                         VALUE "S".
          88 CASADO                           VALUE "C".
          88 ESTADO-CIVIL-VALIDO              VALUE "S" "C" "D" "V".

       01 WS-NOTA              PIC 99.
          88 NOTA-APROVADA                    VALUE 7 THRU 10.
```

```cobol
           IF CASADO                       *> mesmo que IF WS-ESTADO-CIVIL = "C"
               ...
           SET SOLTEIRO TO TRUE            *> mesmo que MOVE "S" TO WS-ESTADO-CIVIL
           IF NOT ESTADO-CIVIL-VALIDO      *> testa vários valores de uma vez
               ...
```

O padrão mais usado em todo programa batch:

```cobol
       01 WS-FIM-ARQUIVO       PIC X          VALUE "N".
          88 FIM-ARQUIVO                      VALUE "S".
      ...
           PERFORM 2000-PROCESSAR UNTIL FIM-ARQUIVO
      ...
               AT END
                   SET FIM-ARQUIVO TO TRUE
```

---

## FILLER, VALUE e INITIALIZE

- **`FILLER`**: campo sem nome. Usado em layouts de relatório (textos fixos) e para pular posições de um registro.
- **`VALUE`**: valor inicial, na declaração.
- **`INITIALIZE`**: "zera" um grupo inteiro: campos numéricos viram **zero** e alfanuméricos viram **espaço**. Útil para limpar acumuladores a cada quebra.

```cobol
       01 WS-LINHA-TOTAL.
          05 FILLER            PIC X(7)       VALUE "TOTAL: ".
          05 WS-TOTAL-ED       PIC ZZZ.ZZ9,99.
      ...
           INITIALIZE WS-TOTAIS-DEPTO
```

---

## Programa completo

O arquivo [exemplos/ex02-tipos-dados.cbl](exemplos/ex02-tipos-dados.cbl) junta tudo deste capítulo. Rode com:

```bash
./rodar.sh ex02-tipos-dados
```

Trecho da saída:

```
--- CAMPOS SIMPLES ---
IDADE   : [035]
NOME    : [ANA       ]
SALDO   : [-01234.56]
--- ITEM DE GRUPO ---
GRUPO INTEIRO : [00123JOAO DA SILVA  SAO PAULO SP]
SO O ENDERECO : [SAO PAULO SP]
SO A UF       : [SP]
--- REDEFINES ---
DATA (AAAAMMDD): 20261013
ANO: 2026  MES: 10  DIA: 13
DATA EDITADA  : 13/10/2026
--- NIVEL 88 ---
ESTADO CIVIL: CASADO
DEPOIS DO SET SOLTEIRO TO TRUE: S
VALOR 'X' E INVALIDO PARA ESTADO CIVIL
```

Repare em `GRUPO INTEIRO`: o grupo é só a **concatenação dos bytes** dos campos filhos (`00123` + `JOAO DA SILVA  ` + `SAO PAULO ` + `SP`).

---

## Exercícios

1. Declare um campo para guardar um salário de até R$ 99.999,99.
2. Quantos bytes ocupa `PIC S9(9)V99 COMP-3`? E em `DISPLAY`?
3. Qual o valor final de `WS-X` (`PIC 9(4)`) depois de `MOVE 123456 TO WS-X`?
4. Qual o valor de `WS-NOME` (`PIC X(5)`) depois de `MOVE "AB" TO WS-NOME`?
5. Crie um nível 88 `MAIOR-IDADE` para um campo `WS-IDADE PIC 999` que valha de 18 a 130.
6. Monte um layout de registro para um arquivo de produtos com: código (6 dígitos), descrição (30), preço (até 99.999,99) e quantidade em estoque (até 9.999, pode ficar negativa). Qual o tamanho total do registro (LRECL) em `DISPLAY`?

<details>
<summary>Ver respostas</summary>

1. `01 WS-SALARIO PIC 9(5)V99.`
2. 11 dígitos → 11 ÷ 2 = 5 → **6 bytes** em COMP-3. Em DISPLAY, **11 bytes** (o `S` fica embutido no último dígito).
3. `3456`: os dígitos da esquerda são cortados.
4. `"AB   "`: completa com espaços à direita.
5. ```cobol
   01 WS-IDADE             PIC 999.
      88 MAIOR-IDADE                   VALUE 18 THRU 130.
   ```
6. ```cobol
   01 REG-PRODUTO.
      05 PRD-CODIGO        PIC 9(6).
      05 PRD-DESCRICAO     PIC X(30).
      05 PRD-PRECO         PIC 9(5)V99.
      05 PRD-ESTOQUE       PIC S9(4).
   ```
   LRECL = 6 + 30 + 7 + 4 = **47 bytes**.

</details>

---

⬅️ Anterior: [2. Estrutura do programa](02-estrutura-do-programa.md) · ➡️ Próximo: [4. Comandos básicos e aritmética](04-comandos-e-aritmetica.md)
