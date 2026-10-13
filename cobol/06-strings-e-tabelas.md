# 6. Textos (strings) e tabelas (arrays)

# Parte A: textos

Lembre: em COBOL todo texto tem **tamanho fixo** e é completado com espaços. Por isso o trabalho com strings gira em torno de **posições** e **delimitadores**.

## Reference modification: pegar um pedaço do campo

Sintaxe: `CAMPO(posição-inicial:tamanho)`. A primeira posição é **1**.

```cobol
       01 WS-DATA-ISO          PIC X(10)      VALUE "2026-10-13".
      ...
           DISPLAY WS-DATA-ISO(1:4)      *> 2026
           DISPLAY WS-DATA-ISO(6:2)      *> 10
           DISPLAY WS-DATA-ISO(9:2)      *> 13
           MOVE "X" TO WS-NOME(1:1)      *> troca só o primeiro caractere
```

Também funciona com variáveis: `WS-CPF(WS-I:1)` pega o caractere da posição `WS-I`. É assim que se percorre um texto caractere por caractere.

## STRING: juntar textos

```cobol
           STRING WS-SOBRENOME     DELIMITED BY SPACE
                  ", "             DELIMITED BY SIZE
                  WS-PRIMEIRO-NOME DELIMITED BY SPACE
               INTO WS-NOME-COMPLETO
               WITH POINTER WS-PONTEIRO
               ON OVERFLOW
                   DISPLAY "TEXTO NAO COUBE NO DESTINO"
           END-STRING
```

Resultado: `PEREIRA, MARIA`.

| Cláusula | Significado |
|---|---|
| `DELIMITED BY SIZE` | Usa o campo **inteiro**, com os espaços |
| `DELIMITED BY SPACE` | Usa até o **primeiro espaço** (cuidado com nomes compostos: `"MARIA CLARA"` vira `"MARIA"`) |
| `DELIMITED BY ";"` | Usa até o caractere indicado |
| `WITH POINTER p` | Começa a escrever na posição `p` e devolve onde parou |
| `ON OVERFLOW` | Executa se o resultado não couber no destino |

> ⚠️ `STRING` **não limpa o destino** antes: só escreve por cima das posições que usar. Faça `MOVE SPACES TO destino` antes.

Para nomes com espaço no meio, prefira `FUNCTION TRIM(campo)` com `DELIMITED BY SIZE`:

```cobol
           STRING "TOTAL "                 DELIMITED BY SIZE
                  FUNCTION TRIM(WS-DEPTO)  DELIMITED BY SIZE
               INTO WS-DESCRICAO
           END-STRING
```

## UNSTRING: quebrar um texto (ler CSV)

```cobol
       01 WS-LINHA-CSV  PIC X(50) VALUE "12345;MARIA SOUZA;SP;2500.75".
      ...
           UNSTRING WS-LINHA-CSV DELIMITED BY ";"
               INTO WS-CODIGO WS-NOME WS-UF WS-VALOR-TXT
               TALLYING IN WS-QTD-CAMPOS
           END-UNSTRING
           COMPUTE WS-VALOR = FUNCTION NUMVAL(WS-VALOR-TXT)
```

| Cláusula | Significado |
|---|---|
| `DELIMITED BY ";"` | Separador. Pode ter vários: `DELIMITED BY ";" OR ","` |
| `DELIMITED BY ALL SPACE` | Vários espaços seguidos contam como um só separador |
| `TALLYING IN n` | Conta quantos campos foram preenchidos |
| `ON OVERFLOW` | Sobrou texto e não há mais campos de destino |

> 💡 O texto quebrado é **texto**. Para virar número, use `FUNCTION NUMVAL` (ou `NUMVAL-C` se tiver R$ / separadores de milhar).

## INSPECT: contar, substituir e converter

```cobol
      *    CONTAR
           INSPECT WS-FRASE TALLYING WS-QTD-A FOR ALL "A"
           INSPECT WS-CAMPO TALLYING WS-QTD-ESP FOR LEADING SPACES

      *    SUBSTITUIR (MESMO TAMANHO)
           INSPECT WS-FRASE REPLACING ALL "BANCO" BY "MUNDO"
           INSPECT WS-VALOR-TXT REPLACING LEADING SPACES BY ZEROS

      *    CONVERTER CARACTERE A CARACTERE
           INSPECT WS-NUMERO-TXT CONVERTING ".," TO ",."
```

O último exemplo transforma `1.234,56` em `1,234.56` numa tacada só: cada caractere da primeira lista é trocado pelo da mesma posição na segunda.

> ⚠️ `REPLACING` só troca por um texto **do mesmo tamanho**. Para trocar por um texto de tamanho diferente, monte o resultado com `STRING`.

## Funções úteis para texto

| Função | Uso |
|---|---|
| `FUNCTION TRIM(x)` | Tira os espaços das pontas |
| `FUNCTION UPPER-CASE(x)` / `LOWER-CASE(x)` | Maiúsculas / minúsculas |
| `FUNCTION LENGTH(x)` | Tamanho **declarado** do campo |
| `FUNCTION LENGTH(FUNCTION TRIM(x))` | Tamanho do texto **sem** os espaços finais |
| `FUNCTION REVERSE(x)` | Inverte |
| `FUNCTION NUMVAL(x)` | Texto → número |

---

# Parte B: tabelas (arrays)

## OCCURS: declarar uma tabela

```cobol
       01 WS-VENDAS.
          05 WS-VENDA-MES      PIC 9(6)V99    OCCURS 12 TIMES.
```

- O primeiro elemento é o **1** (não o 0!): `WS-VENDA-MES(1)` até `WS-VENDA-MES(12)`.
- `OCCURS` **não pode** estar no nível `01`. Precisa ficar dentro de um grupo.
- Acessar o elemento 13 de uma tabela de 12 **não dá erro por padrão**: lê ou grava a memória vizinha. No GnuCOBOL, compile com `-debug` para pegar esse erro.

### Tabela de registros

```cobol
       01 WS-BOLETIM.
          05 WS-ALUNO                         OCCURS 3 TIMES.
             10 WS-ALUNO-NOME  PIC X(10).
             10 WS-NOTA        PIC 99V9       OCCURS 4 TIMES.
```

Tabela de **duas dimensões**: `WS-NOTA(2, 3)` = 3ª nota do 2º aluno. Percorra com `PERFORM VARYING ... AFTER`, ou com um `PERFORM VARYING` dentro de outro.

## Subscrito x índice

| | Subscrito | Índice |
|---|---|---|
| Declaração | Variável comum: `01 WS-I PIC 99.` | Na própria tabela: `INDEXED BY IX-UF` |
| Uso | `MOVE`, `ADD`, `PERFORM VARYING` | `SET IX-UF TO 1`, `SET IX-UF UP BY 1`, `PERFORM VARYING` |
| Desempenho | Bom | Melhor (já guarda o deslocamento em bytes) |
| `SEARCH` / `SEARCH ALL` | ❌ | ✅ **obrigatório** |

## Carregar uma tabela com valores fixos (REDEFINES)

Técnica clássica: declara os valores com `FILLER ... VALUE` e "enxerga" esse bloco como tabela com `REDEFINES`:

```cobol
       01 WS-MESES-VALORES     PIC X(36)
                    VALUE "JANFEVMARABRMAIJUNJULAGOSETOUTNOVDEZ".
       01 WS-MESES REDEFINES WS-MESES-VALORES.
          05 WS-NOME-MES       PIC X(3)       OCCURS 12 TIMES.
```

`WS-NOME-MES(10)` = `"OUT"`. O Projeto 1 usa a mesma técnica para a **tabela progressiva do INSS** (limite de cada faixa + alíquota).

## SEARCH: busca linear

Percorre a tabela do índice atual até o fim. **Precisa de `SET` antes** para começar do 1:

```cobol
           SET IX-UF TO 1
           SEARCH TB-UF-ITEM
               AT END
                   DISPLAY WS-NOME-BUSCA " NAO ENCONTRADO"
               WHEN TB-UF-NOME(IX-UF) = WS-NOME-BUSCA
                   DISPLAY "SIGLA: " TB-UF-SIGLA(IX-UF)
           END-SEARCH
```

## SEARCH ALL: busca binária

Muito mais rápida em tabelas grandes (com 1.000 itens, no máximo ~10 comparações em vez de até 1.000). **Exige**:
1. `ASCENDING KEY` (ou `DESCENDING KEY`) declarado no `OCCURS`;
2. a tabela **realmente ordenada** por essa chave (se não estiver, a busca falha **sem dar erro**);
3. `INDEXED BY`;
4. no `WHEN`, só comparações de **igualdade** com a chave.

```cobol
       01 TB-UF REDEFINES TB-UF-VALORES.
          05 TB-UF-ITEM                       OCCURS 27 TIMES
                                ASCENDING KEY IS TB-UF-SIGLA
                                INDEXED BY IX-UF.
             10 TB-UF-SIGLA    PIC X(2).
             10 TB-UF-NOME     PIC X(20).
      ...
           SEARCH ALL TB-UF-ITEM
               AT END
                   DISPLAY WS-SIGLA-BUSCA " -> UF INEXISTENTE"
               WHEN TB-UF-SIGLA(IX-UF) = WS-SIGLA-BUSCA
                   DISPLAY WS-SIGLA-BUSCA " -> " TB-UF-NOME(IX-UF)
           END-SEARCH
```

(No `SEARCH ALL` não precisa de `SET` antes.)

## OCCURS DEPENDING ON: tabela de tamanho variável

```cobol
       01 WS-QTD-ITENS         PIC 9(3).
       01 WS-PEDIDO.
          05 WS-ITEM           OCCURS 1 TO 100 TIMES
                               DEPENDING ON WS-QTD-ITENS
                               INDEXED BY IX-ITEM.
             10 WS-ITEM-COD    PIC 9(6).
             10 WS-ITEM-QTD    PIC 9(3).
```

A memória reservada é sempre a do máximo (100), mas `SEARCH` e o tamanho do grupo respeitam `WS-QTD-ITENS`. Também aparece em **registros de tamanho variável** de arquivos.

---

## Programas de exemplo

### Textos: [exemplos/ex06-textos.cbl](exemplos/ex06-textos.cbl)

```bash
./rodar.sh ex06-textos
```

```
--- UNSTRING (QUEBRAR UMA LINHA CSV) ---
CAMPOS LIDOS: 04
CODIGO: 12345
NOME  : MARIA SOUZA
UF    : SP
VALOR :   2,500.75
--- STRING (JUNTAR TEXTOS) ---
NOME FORMATADO: [PEREIRA, MARIA                          ]
CARACTERES USADOS: 14
--- INSPECT ---
LETRAS 'A' NA FRASE: 04
ESPACOS A ESQUERDA : 03
NUMERO CONVERTIDO  : 1,234.56
FRASE ALTERADA     : COBOL RODA NO MAINFRAME DO MUNDO
--- REFERENCE MODIFICATION (CAMPO(INICIO:TAM)) ---
ISO 2026-10-13 -> BR 13/10/2026
3 PRIMEIRAS LETRAS DO NOME: MAR
--- VALIDACAO DE CPF ---
529.982.247-25 -> VALIDO
529.982.247-26 -> INVALIDO
111.111.111-11 -> INVALIDO
52998224725    -> VALIDO
```

### Tabelas: [exemplos/ex07-tabelas.cbl](exemplos/ex07-tabelas.cbl)

```bash
./rodar.sh ex07-tabelas
```

```
=== VENDAS POR MES ===
JAN   12,500.00
FEV   11,800.50
...
DEZ   24,600.90
TOTAL 189,152.85
MEDIA  15,762.74
MELHOR MES: DEZ

=== BOLETIM (TABELA DE DUAS DIMENSOES) ===
ANA        MEDIA  8.50
BRUNO      MEDIA  5.75
CARLA      MEDIA  9.13

=== SEARCH ALL (BUSCA BINARIA PELA SIGLA) ===
PE -> PERNAMBUCO
SP -> SAO PAULO
XX -> UF INEXISTENTE

=== SEARCH (BUSCA LINEAR PELO NOME) ===
SIGLA DE BAHIA: BA
```

---

## Caso de uso: validar CPF

Validar documentos é tarefa comum em qualquer sistema brasileiro. O CPF tem 9 dígitos + 2 **dígitos verificadores** (DV), calculados por **módulo 11**:

1. **DV1**: multiplique os 9 primeiros dígitos pelos pesos 10, 9, 8, ..., 2 e some. DV1 = (soma × 10) mod 11. Se der 10, o DV é 0.
2. **DV2**: mesma coisa com os 10 primeiros dígitos (incluindo o DV1) e pesos 11, 10, ..., 2.
3. CPFs com todos os dígitos iguais (`111.111.111-11`) passam na conta, mas **são inválidos**.

O exemplo usa quase tudo deste capítulo:

```cobol
      *    1) EXTRAI SO OS DIGITOS (IGNORA PONTO E TRACO)
           PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 14
               IF WS-CPF-ENTRADA(WS-I:1) IS NUMERIC
                   ADD 1 TO WS-QTD-DIGITOS
                   IF WS-QTD-DIGITOS <= 11
                       MOVE WS-CPF-ENTRADA(WS-I:1)
                         TO WS-DIG(WS-QTD-DIGITOS)
                   END-IF
               END-IF
           END-PERFORM

      *    2) TODOS OS DIGITOS IGUAIS? (INSPECT CONTA OS IGUAIS AO 1o)
               INSPECT WS-CPF-DIGITOS
                   TALLYING WS-QTD-IGUAIS FOR ALL WS-DIG(1)

      *    3) PRIMEIRO DIGITO VERIFICADOR
               PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 9
                   COMPUTE WS-SOMA = WS-SOMA
                                   + WS-DIG(WS-I) * (11 - WS-I)
               END-PERFORM
               COMPUTE WS-RESTO = FUNCTION MOD(WS-SOMA * 10, 11)
```

Veja o parágrafo `5000-VALIDAR-CPF` completo no arquivo.

---

## Exercícios

1. Dado `WS-TELEFONE PIC X(11) VALUE "11987654321"`, use reference modification para montar `(11) 98765-4321`.
2. Use `UNSTRING` para separar `"2026-10-13"` em ano, mês e dia.
3. Conte quantas vírgulas existem em `WS-LINHA`.
4. Qual a diferença entre `SEARCH` e `SEARCH ALL`? Quais os requisitos do `SEARCH ALL`?
5. Declare uma tabela de 50 produtos com código (`9(5)`), descrição (`X(20)`) e preço (`9(5)V99`), pronta para busca binária pelo código.
6. Desafio: adapte o `5000-VALIDAR-CPF` para validar **CNPJ** (14 dígitos; pesos do DV1: 5,4,3,2,9,8,7,6,5,4,3,2; pesos do DV2: 6,5,4,3,2,9,8,7,6,5,4,3,2; resto < 2 → DV 0, senão DV = 11 − resto).

<details>
<summary>Ver respostas</summary>

1. ```cobol
   STRING "(" WS-TELEFONE(1:2) ") "
          WS-TELEFONE(3:5) "-" WS-TELEFONE(8:4)
       DELIMITED BY SIZE INTO WS-TELEFONE-FORMATADO
   END-STRING
   ```
2. A origem do `UNSTRING` precisa ser uma variável (não pode ser literal):
   ```cobol
   01 WS-DATA-ISO  PIC X(10) VALUE "2026-10-13".
   ...
   UNSTRING WS-DATA-ISO DELIMITED BY "-"
       INTO WS-ANO WS-MES WS-DIA
   END-UNSTRING
   ```
3. ```cobol
   MOVE 0 TO WS-QTD-VIRGULAS
   INSPECT WS-LINHA TALLYING WS-QTD-VIRGULAS FOR ALL ","
   ```
4. `SEARCH` é linear (testa um por um, a partir do índice atual) e funciona com qualquer tabela. `SEARCH ALL` é binária: precisa de `ASCENDING/DESCENDING KEY`, de `INDEXED BY`, da tabela ordenada pela chave e de `WHEN` com igualdade na chave.
5. ```cobol
   01 TB-PRODUTOS.
      05 TB-PRODUTO        OCCURS 50 TIMES
                           ASCENDING KEY IS TB-PRD-CODIGO
                           INDEXED BY IX-PRD.
         10 TB-PRD-CODIGO  PIC 9(5).
         10 TB-PRD-DESCR   PIC X(20).
         10 TB-PRD-PRECO   PIC 9(5)V99.
   ```
   (Lembre de carregar a tabela **em ordem de código**.)
6. Mesma estrutura do CPF: extraia 14 dígitos, guarde os pesos numa tabela (com `REDEFINES`) e calcule `FUNCTION MOD(soma, 11)`.

</details>

---

⬅️ Anterior: [5. Controle de fluxo](05-controle-de-fluxo.md) · ➡️ Próximo: [7. Arquivos](07-arquivos.md)
