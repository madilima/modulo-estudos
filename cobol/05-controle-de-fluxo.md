# 5. Controle de fluxo: IF, EVALUATE e PERFORM

## IF / ELSE / END-IF

```cobol
           IF WS-SALDO < 0
               DISPLAY "CONTA NEGATIVA"
               ADD 1 TO WS-QTD-NEGATIVAS
           ELSE
               DISPLAY "CONTA POSITIVA"
           END-IF
```

### Tipos de condição

| Tipo | Exemplos |
|---|---|
| **Relacional** | `IF A = B`, `IF A > 10`, `IF A NOT = B`, `IF A >= B`. Também por extenso: `IS GREATER THAN`, `IS LESS THAN`, `IS EQUAL TO` |
| **Classe** (o que tem no campo) | `IF WS-VALOR IS NUMERIC`, `IF WS-NOME IS ALPHABETIC`, `ALPHABETIC-UPPER`, `ALPHABETIC-LOWER` |
| **Sinal** | `IF WS-SALDO IS POSITIVE`, `IS NEGATIVE`, `IS ZERO` |
| **Nome de condição (88)** | `IF FIM-ARQUIVO`, `IF NOT CONTA-ATIVA` |
| **Combinada** | `IF A > 0 AND B > 0`, `IF A = 1 OR B = 2`, `IF NOT (A = B)` |
| **Abreviada** | `IF WS-UF = "SP" OR "RJ" OR "MG"`, que significa `WS-UF = "SP" OR WS-UF = "RJ" OR WS-UF = "MG"` |

> 💡 O teste `IS NUMERIC` é **essencial**: antes de fazer conta com um campo que veio de um arquivo, confira se ele tem só dígitos. Fazer conta com um campo numérico "sujo" é a causa número 1 de ABEND **S0C7** no mainframe. Veja a validação no Projeto 1 (`2250-VALIDAR-REGISTRO`).

### IF aninhado

```cobol
           IF WS-FREQUENCIA < 75
               MOVE "REPROVADO POR FALTA" TO WS-SITUACAO
           ELSE
               IF CONCEITO-APROVADO
                   MOVE "APROVADO" TO WS-SITUACAO
               ELSE
                   MOVE "REPROVADO POR NOTA" TO WS-SITUACAO
               END-IF
           END-IF
```

Com mais de 2 níveis de `IF`, prefira `EVALUATE`.

### CONTINUE x NEXT SENTENCE

| | O que faz |
|---|---|
| `CONTINUE` | **Não faz nada** e segue para depois do `END-IF`. É o "comando vazio" |
| `NEXT SENTENCE` | Pula para depois do **próximo ponto final**, que pode estar bem longe. **Evite**: é fonte de bug quando misturado com `END-IF` |

```cobol
           IF WS-VALOR IS NUMERIC
               CONTINUE
           ELSE
               PERFORM 9000-ERRO-VALOR
           END-IF
```

---

## EVALUATE: o "switch" do COBOL

É bem mais poderoso que um `switch` comum.

### 1) Avaliando uma variável

```cobol
           EVALUATE WS-TIPO-MOVIMENTO
               WHEN "D"
                   PERFORM 3100-DEPOSITO
               WHEN "S"
               WHEN "T"
                   PERFORM 3200-DEBITO
               WHEN OTHER
                   PERFORM 3900-TIPO-INVALIDO
           END-EVALUATE
```

- **Não existe `break`**: só **um** `WHEN` é executado (o primeiro verdadeiro).
- Dois `WHEN` seguidos = a mesma ação para os dois valores.
- `WHEN OTHER` = o `default`.

### 2) EVALUATE TRUE: uma lista de condições

O formato mais usado. Os `WHEN` são testados **em ordem** e para no primeiro verdadeiro, ideal para **faixas**:

```cobol
           EVALUATE TRUE
               WHEN WS-NOTA >= 9
                   MOVE "A" TO WS-CONCEITO
               WHEN WS-NOTA >= 7
                   MOVE "B" TO WS-CONCEITO
               WHEN WS-NOTA >= 5
                   MOVE "C" TO WS-CONCEITO
               WHEN OTHER
                   MOVE "D" TO WS-CONCEITO
           END-EVALUATE
```

O Projeto 1 calcula o **imposto de renda** exatamente assim, faixa por faixa. Como para no primeiro `WHEN` verdadeiro, também serve para **validar campos na ordem certa** (primeiro testa se é numérico, depois se é zero).

### 3) Faixa com THRU

```cobol
           EVALUATE WS-IDADE
               WHEN 0 THRU 11    MOVE "CRIANCA"     TO WS-FAIXA
               WHEN 12 THRU 17   MOVE "ADOLESCENTE" TO WS-FAIXA
               WHEN 18 THRU 59   MOVE "ADULTO"      TO WS-FAIXA
               WHEN OTHER        MOVE "IDOSO"       TO WS-FAIXA
           END-EVALUATE
```

### 4) ALSO: tabela de decisão

Avalia **duas ou mais coisas ao mesmo tempo**. `ANY` = "tanto faz".

```cobol
           EVALUATE CONCEITO-APROVADO ALSO WS-FREQUENCIA >= 75
               WHEN TRUE  ALSO TRUE
                   MOVE "APROVADO"            TO WS-SITUACAO
               WHEN ANY   ALSO FALSE
                   MOVE "REPROVADO POR FALTA" TO WS-SITUACAO
               WHEN FALSE ALSO TRUE
                   MOVE "REPROVADO POR NOTA"  TO WS-SITUACAO
           END-EVALUATE
```

| Conceito aprovado? | Frequência ≥ 75? | Situação |
|---|---|---|
| sim | sim | APROVADO |
| tanto faz | não | REPROVADO POR FALTA |
| não | sim | REPROVADO POR NOTA |

---

## PERFORM: chamar parágrafos e fazer laços

`PERFORM` é o comando mais importante da `PROCEDURE DIVISION`. Ele faz duas coisas: **chama parágrafos** (como chamar uma função) e **repete** código (laços).

| Forma | Equivale a | Exemplo |
|---|---|---|
| `PERFORM paragrafo` | Chamar uma função | `PERFORM 1000-INICIALIZAR` |
| `PERFORM par-a THRU par-b` | Executar uma sequência de parágrafos | `PERFORM 2000-CALC THRU 2000-CALC-FIM` |
| `PERFORM n TIMES` | `for` de n vezes | `PERFORM 3 TIMES ... END-PERFORM` |
| `PERFORM UNTIL cond` | `while (!cond)` | `PERFORM UNTIL FIM-ARQUIVO` |
| `PERFORM WITH TEST AFTER UNTIL cond` | `do ... while` | Executa pelo menos uma vez |
| `PERFORM VARYING i FROM a BY b UNTIL cond` | `for (i = a; !cond; i += b)` | Percorrer tabelas |
| `... VARYING i ... AFTER j ...` | `for` dentro de `for` | Tabelas de 2 dimensões |

Cada forma pode ser:
- **fora de linha** (*out-of-line*): `PERFORM 2000-PROCESSAR UNTIL FIM-ARQUIVO`, que executa um parágrafo;
- **em linha** (*inline*): o código fica entre `PERFORM` e `END-PERFORM`.

```cobol
      *    EM LINHA
           PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 10
               COMPUTE WS-RESULTADO = 7 * WS-I
               DISPLAY "7 X " WS-I " = " WS-RESULTADO
           END-PERFORM

      *    FORA DE LINHA, COM LACO ANINHADO
           PERFORM 2000-MOSTRAR-CELULA
               VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 3
                 AFTER WS-J FROM 1 BY 1 UNTIL WS-J > 3
```

> ⚠️ **`UNTIL` testa ANTES** de cada volta (por padrão). Por isso `PERFORM VARYING I FROM 1 BY 1 UNTIL I > 10` executa com I = 1..10, e depois do laço **I vale 11**.

> ⚠️ **Parágrafos não recebem parâmetros nem devolvem valores.** Tudo é feito com variáveis da WORKING-STORAGE: você faz `MOVE` dos dados para variáveis "de entrada", chama o `PERFORM` e lê as variáveis "de saída".

---

## A estrutura padrão de um programa batch

Quase todo programa batch do mercado segue este esqueleto. Aprenda-o de cor:

```cobol
       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           PERFORM 1000-INICIALIZAR
           PERFORM 2000-PROCESSAR UNTIL FIM-ARQUIVO
           PERFORM 3000-FINALIZAR
           STOP RUN.

       1000-INICIALIZAR.
      *    ABRE ARQUIVOS, ZERA CONTADORES, ESCREVE CABECALHOS
           OPEN INPUT ARQ-ENTRADA
           OPEN OUTPUT ARQ-SAIDA
           PERFORM 8000-LER-ENTRADA.          *> LEITURA ANTECIPADA

       2000-PROCESSAR.
      *    TRATA O REGISTRO QUE ESTA NA MAO E LE O PROXIMO
           ...
           PERFORM 8000-LER-ENTRADA.

       3000-FINALIZAR.
      *    TOTAIS, FECHA ARQUIVOS, RETURN-CODE
           CLOSE ARQ-ENTRADA ARQ-SAIDA.

       8000-LER-ENTRADA.
           READ ARQ-ENTRADA
               AT END
                   SET FIM-ARQUIVO TO TRUE
           END-READ.
```

A **leitura antecipada** (*priming read*) é explicada no [capítulo 7](07-arquivos.md#o-padrão-de-leitura-antecipada).

---

## Encerrando: STOP RUN, GOBACK e EXIT PROGRAM

| Comando | O que faz | Use em |
|---|---|---|
| `STOP RUN` | Encerra **a execução inteira** (o programa e todos os que ele chamou) | Programa principal |
| `GOBACK` | Volta para quem chamou. Se for o principal, encerra | **Qualquer programa**. Muitos padrões usam só `GOBACK` |
| `EXIT PROGRAM` | Volta para quem chamou. Se for o principal, não faz nada | Subprogramas (estilo antigo) |

> ⚠️ Nunca use `STOP RUN` dentro de um subprograma: ele derruba também o programa que chamou.

### E o GO TO?

Existe, mas **evite**. `GO TO` pula para outro parágrafo sem voltar, e o código vira o famoso "espaguete". Você vai encontrá-lo em código legado, normalmente em dois usos "tolerados":
- `GO TO xxx-FIM` para sair de um parágrafo executado com `PERFORM ... THRU xxx-FIM`;
- desvio para uma rotina de erro que encerra o programa.

Em código novo, use `IF`/`EVALUATE` e `PERFORM`.

---

## Programa de exemplo

Arquivo: [exemplos/ex05-controle-fluxo.cbl](exemplos/ex05-controle-fluxo.cbl)

```bash
./rodar.sh ex05-controle-fluxo
```

```
=== 1. IF / EVALUATE: AVALIACAO DE ALUNOS ===
NOTA  9.5  FREQ 100%  CONCEITO A  -> APROVADO
NOTA  6.8  FREQ 090%  CONCEITO C  -> APROVADO
NOTA  8.0  FREQ 060%  CONCEITO B  -> REPROVADO POR FALTA
NOTA  3.2  FREQ 080%  CONCEITO D  -> REPROVADO POR NOTA
=== 2. PERFORM N TIMES ===
EXECUCAO NUMERO 1
EXECUCAO NUMERO 2
EXECUCAO NUMERO 3
=== 3. PERFORM UNTIL (CONTAGEM REGRESSIVA) ===
05... 04... 03... 02... 01... FIM!
=== 4. PERFORM VARYING (TABUADA DO 7) ===
7 X 01 = 007
7 X 02 = 014
...
7 X 10 = 070
=== 5. PERFORM VARYING ... AFTER (ANINHADO) ===
(01,01) = 001
(01,02) = 002
(01,03) = 003
(02,01) = 002
...
(03,03) = 009
```

---

## Exercícios

1. Reescreva com `EVALUATE` o `IF` aninhado da seção "IF aninhado".
2. Quantas vezes o `DISPLAY` abaixo executa? Qual o valor de `WS-I` no fim?

```cobol
           PERFORM VARYING WS-I FROM 0 BY 2 UNTIL WS-I > 6
               DISPLAY WS-I
           END-PERFORM
```

3. Escreva um `EVALUATE` que classifique o IMC (`WS-IMC PIC 99V9`): abaixo de 18,5 "ABAIXO DO PESO"; até 24,9 "NORMAL"; até 29,9 "SOBREPESO"; acima, "OBESIDADE".
4. Qual a diferença entre `PERFORM ... UNTIL` e `PERFORM WITH TEST AFTER ... UNTIL`?
5. No `ex05`, acrescente um `PERFORM VARYING` que mostre a tabuada **completa** do 1 ao 9 (use `AFTER`).

<details>
<summary>Ver respostas</summary>

1. ```cobol
   EVALUATE TRUE
       WHEN WS-FREQUENCIA < 75
           MOVE "REPROVADO POR FALTA" TO WS-SITUACAO
       WHEN CONCEITO-APROVADO
           MOVE "APROVADO" TO WS-SITUACAO
       WHEN OTHER
           MOVE "REPROVADO POR NOTA" TO WS-SITUACAO
   END-EVALUATE
   ```
2. 4 vezes (0, 2, 4, 6). No fim, `WS-I` vale **8**.
3. ```cobol
   EVALUATE TRUE
       WHEN WS-IMC < 18.5
           MOVE "ABAIXO DO PESO" TO WS-CLASSIFICACAO
       WHEN WS-IMC <= 24.9
           MOVE "NORMAL"         TO WS-CLASSIFICACAO
       WHEN WS-IMC <= 29.9
           MOVE "SOBREPESO"      TO WS-CLASSIFICACAO
       WHEN OTHER
           MOVE "OBESIDADE"      TO WS-CLASSIFICACAO
   END-EVALUATE
   ```
4. `UNTIL` (padrão = `WITH TEST BEFORE`) testa a condição **antes** de cada volta: pode executar zero vezes. `WITH TEST AFTER` testa **depois**: executa pelo menos uma vez (como `do ... while`).
5. ```cobol
   PERFORM 2000-MOSTRAR-CELULA
       VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 9
         AFTER WS-J FROM 1 BY 1 UNTIL WS-J > 9
   ```

</details>

---

⬅️ Anterior: [4. Comandos básicos e aritmética](04-comandos-e-aritmetica.md) · ➡️ Próximo: [6. Textos e tabelas](06-strings-e-tabelas.md)
