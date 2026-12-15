# 4. Comandos básicos e aritmética

## MOVE: copiar valores

`MOVE origem TO destino` copia (e converte, se precisar) o valor para um ou mais destinos.

```cobol
           MOVE "MARIA"   TO WS-NOME
           MOVE 0         TO WS-TOTAL WS-CONTADOR WS-MEDIA
           MOVE WS-SALDO  TO WS-SALDO-EDITADO
           MOVE SPACES    TO WS-LINHA
           MOVE ALL "="   TO WS-SEPARADOR
```

As regras de alinhamento e truncamento estão no [capítulo 3](03-dados-e-pic.md#o-que-acontece-num-move-alinhamento-e-truncamento).

| Combinação | Pode? | Cuidado |
|---|---|---|
| Numérico → numérico | ✅ | Alinha pela vírgula decimal. Pode cortar dígitos |
| Numérico → editado | ✅ | É assim que se formata para relatório |
| Numérico → alfanumérico | ✅ (só inteiros) | Copia os dígitos como texto |
| Alfanumérico → numérico | ⚠️ | Se a origem tiver letras, o campo fica com lixo e **o programa pode cair** (ABEND S0C7) quando for usado numa conta |
| Grupo → grupo | ✅ | É uma cópia **byte a byte**, sem conversão nenhuma |

`MOVE CORRESPONDING grupo-a TO grupo-b` copia os campos que têm **o mesmo nome** nos dois grupos. Existe, mas muitas empresas proíbem nos padrões internos, porque esconde quais campos estão sendo copiados.

---

## DISPLAY e ACCEPT: console

```cobol
           DISPLAY "TOTAL: " WS-TOTAL
           DISPLAY "SEM PULAR LINHA..." WITH NO ADVANCING

           ACCEPT WS-NOME                     *> lê do teclado (ou do SYSIN no mainframe)
           ACCEPT WS-DATA FROM DATE YYYYMMDD  *> data do sistema: 20261013
           ACCEPT WS-HORA FROM TIME           *> hora: HHMMSScc
           ACCEPT WS-DIA  FROM DAY-OF-WEEK    *> 1 = segunda ... 7 = domingo
```

> No mainframe, `DISPLAY` vai para o **SYSOUT** do job (a "saída" que você vê no SDSF), e `ACCEPT` sem `FROM` lê do **SYSIN** (dados que vêm no próprio JCL). É um jeito comum de passar **parâmetros** para um programa batch, como a data de referência.

---

## Os verbos aritméticos

| Verbo | Forma | O que faz |
|---|---|---|
| `ADD` | `ADD A TO B` | B = B + A |
| | `ADD A B GIVING C` | C = A + B (A e B não mudam) |
| `SUBTRACT` | `SUBTRACT A FROM B` | B = B − A |
| | `SUBTRACT A FROM B GIVING C` | C = B − A |
| `MULTIPLY` | `MULTIPLY A BY B` | B = B × A |
| | `MULTIPLY A BY B GIVING C` | C = A × B |
| `DIVIDE` | `DIVIDE A INTO B` | B = B ÷ A |
| | `DIVIDE A BY B GIVING C` | C = A ÷ B |
| | `DIVIDE A BY B GIVING C REMAINDER R` | Quociente e resto |
| `COMPUTE` | `COMPUTE C = (A + B) * 2 / 5` | Expressão livre |

> ⚠️ **Sem `GIVING`, o último operando é alterado.** `ADD 5 TO WS-A` muda o `WS-A`. `ADD WS-A WS-B GIVING WS-C` só muda o `WS-C`.

### COMPUTE e a ordem das operações

| Prioridade | Operador |
|---|---|
| 1ª | `( )` parênteses |
| 2ª | `+` `-` unários (sinal) |
| 3ª | `**` potência |
| 4ª | `*` `/` |
| 5ª | `+` `-` |

**Coloque espaço antes e depois dos operadores**: `A - B` é uma subtração, mas `A-B` é o **nome de uma variável** (hífen é válido em nomes)!

**Resposta direta:** no dia a dia use `COMPUTE` para fórmulas e `ADD`/`SUBTRACT` para acumular (`ADD VALOR TO TOTAL`). É o que a maioria dos padrões de codificação recomenda, por ser o mais legível.

---

## ROUNDED: arredondar em vez de cortar

Por padrão, COBOL **trunca** as casas decimais que não cabem no destino. `ROUNDED` arredonda (meio para cima):

```cobol
           COMPUTE WS-TRUNCADO = 10 / 3 * 2            *> 6.66
           COMPUTE WS-ARREDONDADO ROUNDED = 10 / 3 * 2 *> 6.67
```

Em cálculos financeiros, **multiplique antes de dividir** para não perder precisão no meio da conta. No Projeto 1, a hora extra é:

```cobol
           COMPUTE WS-VALOR-HE ROUNDED =
                   FUN-SALARIO * WS-ADICIONAL-HE * FUN-HORAS-EXTRAS
                   / WS-HORAS-MES
```

e **não** `FUN-SALARIO / 220 * 1,5 * horas`.

---

## ON SIZE ERROR: quando o resultado não cabe

Se o resultado for maior que o campo (ou houver divisão por zero), `ON SIZE ERROR` deixa você tratar o problema em vez de gravar um valor cortado:

```cobol
           COMPUTE WS-PEQUENO = 99 + 1
               ON SIZE ERROR
                   DISPLAY "ESTOUROU! 100 NAO CABE EM PIC 9(2)"
               NOT ON SIZE ERROR
                   DISPLAY "RESULTADO: " WS-PEQUENO
           END-COMPUTE

           DIVIDE 10 BY WS-DIVISOR GIVING WS-PEQUENO
               ON SIZE ERROR
                   DISPLAY "DIVISAO POR ZERO CAPTURADA"
           END-DIVIDE
```

Sem `ON SIZE ERROR`, uma divisão por zero derruba o programa no mainframe (ABEND **S0CB**).

---

## Por que COBOL não erra centavos

Em JavaScript (ou Python, Java com `double`...):

```javascript
0.1 + 0.2            // 0.30000000000000004
0.1 + 0.2 === 0.3    // false
```

Isso acontece porque `0.1` não tem representação exata em binário. Em COBOL, um campo `PIC 9V99` guarda os dígitos **em decimal**:

```cobol
       01 WS-SOMA-DECIMAL      PIC 9V9(2)     VALUE 0.
      ...
           ADD 0.10 TO WS-SOMA-DECIMAL
           ADD 0.20 TO WS-SOMA-DECIMAL
           IF WS-SOMA-DECIMAL = 0.30
               DISPLAY "IGUAL A 0.30 (SEM ERRO DE PONTO FLUTUANTE)"
           END-IF
```

Saída: `IGUAL A 0.30 (SEM ERRO DE PONTO FLUTUANTE)`. É por isso que linguagens modernas, em sistemas financeiros, usam tipos como `BigDecimal` (Java) ou `Decimal` (Python). Em COBOL isso é o comportamento **padrão**.

---

## Funções intrínsecas mais usadas

Chamadas com a palavra `FUNCTION`:

| Função | Exemplo | Resultado |
|---|---|---|
| `CURRENT-DATE` | `FUNCTION CURRENT-DATE(1:8)` | `20261013` (data AAAAMMDD; da posição 9 em diante vem a hora) |
| `INTEGER-OF-DATE` | `FUNCTION INTEGER-OF-DATE(20261225)` | Número do dia. **Subtraia dois para ter a diferença em dias** |
| `DATE-OF-INTEGER` | `FUNCTION DATE-OF-INTEGER(n)` | Volta para AAAAMMDD (somar dias a uma data) |
| `TEST-DATE-YYYYMMDD` | `FUNCTION TEST-DATE-YYYYMMDD(20261332)` | `0` se a data é válida |
| `MOD` / `REM` | `FUNCTION MOD(17, 5)` | `2` |
| `MAX` / `MIN` | `FUNCTION MAX(3, 9, 4)` | `9` |
| `SUM` | `FUNCTION SUM(A B C)` | Soma |
| `SQRT` | `FUNCTION SQRT(144)` | `12` |
| `UPPER-CASE` / `LOWER-CASE` | `FUNCTION UPPER-CASE("cobol")` | `COBOL` |
| `TRIM` | `FUNCTION TRIM(WS-NOME)` | Sem espaços nas pontas (`TRIM(x LEADING)` / `TRAILING`) |
| `LENGTH` | `FUNCTION LENGTH(WS-NOME)` | Tamanho **declarado** do campo |
| `REVERSE` | `FUNCTION REVERSE("COBOL")` | `LOBOC` |
| `NUMVAL` | `FUNCTION NUMVAL("2500.75")` | Converte texto em número |
| `NUMVAL-C` | `FUNCTION NUMVAL-C("$1,234.50")` | Igual, aceitando moeda e separadores |

---

## Programa de exemplo: os verbos na prática

Arquivo: [exemplos/ex03-aritmetica.cbl](exemplos/ex03-aritmetica.cbl)

```bash
./rodar.sh ex03-aritmetica
```

```
--- VERBOS ARITMETICOS ---
ADD 100 30 GIVING        =    130.00
SUBTRACT 30 FROM 100     =     70.00
MULTIPLY 100 BY 30       =  3,000.00
DIVIDE 100 BY 30         = 00003 RESTO 00010
ADD 5 TO A (A MUDA!)     =    105.00
COMPUTE (105 + 30)*2/5   =     54.00
--- ROUNDED x TRUNCAMENTO ---
10/3*2 SEM ROUNDED       = 006.66
10/3*2 COM ROUNDED       = 006.67
--- ON SIZE ERROR ---
ESTOUROU! 100 NAO CABE EM PIC 9(2)
DIVISAO POR ZERO CAPTURADA
--- ARITMETICA DECIMAL EXATA ---
0.10 + 0.20 = 0.30
IGUAL A 0.30 (SEM ERRO DE PONTO FLUTUANTE)
--- FUNCOES INTRINSECAS ---
MOD(17, 5)        = 000000002
MAX(3, 9, 4)      = 9
SQRT(144)         = 000000012
UPPER-CASE        = COBOL
REVERSE           = LOBOC
LENGTH DE WS-ED   = 9
DATA DE HOJE      = 20261013
DIAS ATE 25/12/2026 = +0000073
```

(As duas últimas linhas mudam conforme o dia em que você roda.)

---

## Caso de uso: simulador de financiamento (Tabela Price)

Um cálculo que bancos fazem o tempo todo: dado o valor, a taxa e o prazo, qual a **parcela fixa** e como fica o saldo a cada mês?

Fórmula da parcela:

```
                 PV × i
PMT = ──────────────────────
         1 − (1 + i) ^ (−n)
```

Em COBOL:

```cobol
       1000-CALCULAR-PARCELA.
           COMPUTE WS-PARCELA ROUNDED =
               WS-VALOR-FINANCIADO * WS-TAXA-MENSAL
               / (1 - (1 + WS-TAXA-MENSAL) ** (- WS-QTD-PARCELAS)).
```

E, para cada mês: juros = saldo × taxa; amortização = parcela − juros; saldo = saldo − amortização.

```cobol
       3000-CALCULAR-MES.
           COMPUTE WS-JUROS ROUNDED =
                   WS-SALDO-DEVEDOR * WS-TAXA-MENSAL
      *    NA ULTIMA PARCELA A AMORTIZACAO QUITA O SALDO INTEIRO,
      *    ABSORVENDO OS CENTAVOS DE DIFERENCA DO ARREDONDAMENTO
           IF WS-N = WS-QTD-PARCELAS
               MOVE WS-SALDO-DEVEDOR TO WS-AMORTIZACAO
           ELSE
               COMPUTE WS-AMORTIZACAO = WS-PARCELA - WS-JUROS
           END-IF
           ...
```

Programa completo: [exemplos/ex04-financiamento.cbl](exemplos/ex04-financiamento.cbl)

```bash
./rodar.sh ex04-financiamento
```

```
VALOR FINANCIADO:  10,000.00
TAXA MENSAL     :  1.50%
PARCELAS        :  12
VALOR DA PARCELA:     916.80

MES     PARCELA       JUROS  AMORTIZACAO       SALDO
--- ----------- ----------- ----------- -----------
  1     916.80      150.00      766.80    9,233.20
  2     916.80      138.50      778.30    8,454.90
  3     916.80      126.82      789.98    7,664.92
  ...
 11     916.80       26.90      889.90      903.26
 12     916.81       13.55      903.26        0.00

TOTAL PAGO :  11,001.61
TOTAL JUROS:   1,001.61
```

> 💡 Repare na **última parcela: 916,81**. Arredondando os juros mês a mês, sobra 1 centavo, que é absorvido no final. Sistemas reais têm exatamente esse tipo de regra ("ajuste de arredondamento na última parcela"), e o COBOL deixa isso explícito e auditável.

---

## Exercícios

1. Qual a diferença entre `ADD A TO B` e `ADD A TO B GIVING C`?
2. Por que `COMPUTE X = A-B` não faz uma subtração?
3. Escreva um `COMPUTE` que calcule 10% de desconto sobre `WS-PRECO` e guarde em `WS-PRECO-FINAL`, arredondando.
4. Escreva o código que calcula quantos dias faltam entre `WS-DATA-INI` e `WS-DATA-FIM` (ambos `PIC 9(8)` no formato AAAAMMDD).
5. No `ex04-financiamento.cbl`, mude a taxa para 2% e o prazo para 24 meses. Qual o novo valor da parcela?
6. Desafio: altere o `ex04` para calcular pelo **SAC** (amortização constante = valor ÷ n; a parcela vai diminuindo).

<details>
<summary>Ver respostas</summary>

1. `ADD A TO B` altera o B (B = B + A). Com `GIVING C`, A e B ficam iguais e o resultado vai para C (C = A + B). Nesse formato o `TO` é opcional: `ADD A B GIVING C` faz a mesma coisa.
2. Porque sem espaços `A-B` é lido como o **nome** de uma variável. O correto é `A - B`.
3. ```cobol
   COMPUTE WS-PRECO-FINAL ROUNDED = WS-PRECO * 0.90
   ```
   (com `DECIMAL-POINT IS COMMA`: `* 0,90`)
4. ```cobol
   COMPUTE WS-DIAS = FUNCTION INTEGER-OF-DATE(WS-DATA-FIM)
                   - FUNCTION INTEGER-OF-DATE(WS-DATA-INI)
   ```
5. Mude `WS-TAXA-MENSAL` para `0.02` e `WS-QTD-PARCELAS` para `24`. A parcela fica em **528,71**.
6. Calcule a amortização uma vez (`WS-AMORTIZACAO ROUNDED = WS-VALOR-FINANCIADO / WS-QTD-PARCELAS`) e, a cada mês, faça `WS-PARCELA = WS-AMORTIZACAO + WS-JUROS`. Na última parcela, amortize o saldo que sobrou.

</details>

---

⬅️ Anterior: [3. Dados: PIC, níveis e tipos](03-dados-e-pic.md) · ➡️ Próximo: [5. Controle de fluxo](05-controle-de-fluxo.md)
