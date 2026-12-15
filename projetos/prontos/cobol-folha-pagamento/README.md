# Mini Projeto 1: Folha de Pagamento

Programa batch que lê o cadastro de funcionários, calcula **horas extras, INSS e IRRF**, emite o **relatório da folha com subtotais por departamento** e gera o **arquivo de remessa** para o banco pagar os salários.

É um dos usos mais clássicos de COBOL: folha de pagamento roda todo mês em empresas grandes, órgãos públicos e prestadores de serviço de RH.

## O que você pratica

| Conceito | Onde aparece no código | Capítulo |
|---|---|---|
| Leitura sequencial com leitura antecipada | `1000-INICIALIZAR`, `8000-LER-FUNCIONARIO` | [7](../../../back-end/cobol/07-arquivos.md) |
| **Quebra de controle** por departamento | `2000-PROCESSAR-DEPTO` | [8](../../../back-end/cobol/08-intermediario.md#4-quebra-de-controle-control-break) |
| Validação para evitar ABEND S0C7 | `2250-VALIDAR-REGISTRO` | [5](../../../back-end/cobol/05-controle-de-fluxo.md) |
| `COMPUTE ... ROUNDED` | `2300-CALCULAR-BRUTO` | [4](../../../back-end/cobol/04-comandos-e-aritmetica.md) |
| Tabela carregada com `REDEFINES` + `OCCURS` + índice | `TB-INSS`, `2400-CALCULAR-INSS` | [6](../../../back-end/cobol/06-strings-e-tabelas.md) |
| `EVALUATE TRUE` com faixas | `2500-CALCULAR-IRRF` | [5](../../../back-end/cobol/05-controle-de-fluxo.md) |
| `DECIMAL-POINT IS COMMA` (formato brasileiro) | `SPECIAL-NAMES` | [3](../../../back-end/cobol/03-dados-e-pic.md) |
| Relatório com cabeçalho, paginação, subtotais e total | `7000-IMPRIMIR-CAB-PAGINA`, `2900-...`, `3000-...` | [7](../../../back-end/cobol/07-arquivos.md#relatórios-after-advancing-e-paginação) |
| `STRING` para montar texto | `2900-IMPRIMIR-TOTAL-DEPTO` | [6](../../../back-end/cobol/06-strings-e-tabelas.md) |
| Arquivo de interface com header/detalhe/trailer | `REM-HEADER`, `REM-DETALHE`, `REM-TRAILER` | [7](../../../back-end/cobol/07-arquivos.md) |
| `RETURN-CODE` | `3000-FINALIZAR`, `9999-ABORTAR` | [9](../../../back-end/cobol/09-mainframe-jcl-db2-cics.md) |

## Como rodar

Pré-requisito: GnuCOBOL instalado (`brew install gnucobol` no macOS, `sudo apt install gnucobol` no Ubuntu).

```bash
./executar.sh
```

O script compila `src/FOLHA.cbl`, executa e mostra o `RETURN-CODE`. As saídas vão para a pasta `saida/`.

## Estrutura

```
projeto-1-folha-pagamento/
├── executar.sh              compila e roda
├── src/FOLHA.cbl            o programa
├── dados/funcionarios.dat   entrada (ordenada por departamento)
└── saida/                   gerada ao rodar
    ├── folha.rel            relatório da folha
    └── remessa-banco.dat    arquivo para o banco
```

---

## Layout de entrada: `funcionarios.dat` (LRECL 59)

| Campo | Posições | Formato | Descrição |
|---|---|---|---|
| `FUN-MATRICULA` | 1–5 | `9(5)` | Matrícula |
| `FUN-NOME` | 6–35 | `X(30)` | Nome |
| `FUN-DEPTO` | 36–45 | `X(10)` | Departamento (**o arquivo vem ordenado por este campo**) |
| `FUN-SALARIO` | 46–54 | `9(7)V99` | Salário base (2 decimais implícitas) |
| `FUN-HORAS-EXTRAS` | 55–57 | `9(3)` | Horas extras no mês |
| `FUN-DEPENDENTES` | 58–59 | `9(2)` | Dependentes para o IR |

Exemplo:

```
10101ALINE CARVALHO                COMERCIAL 00032000001001
```

= matrícula 10101, ALINE CARVALHO, COMERCIAL, salário 3.200,00, 10 horas extras, 1 dependente.

A última linha do arquivo tem um erro proposital (`0004A0000` no salário) para mostrar a validação.

---

## Regras de negócio

> ⚠️ As tabelas abaixo são as de **2025** e estão aqui para **fins didáticos**. As faixas mudam todo ano; confira a tabela vigente antes de usar em qualquer coisa real. O objetivo é praticar a **técnica**.

### 1. Hora extra

```
valor da hora extra = salário ÷ 220 horas × 1,5 (adicional de 50%)
hora extra do mês   = salário × 1,5 × horas ÷ 220
salário bruto       = salário + hora extra
```

### 2. INSS (progressivo, tabela de 2025)

Cada faixa tributa **só a parte do salário que cai dentro dela**:

| Faixa do salário bruto | Alíquota |
|---|---|
| até 1.518,00 | 7,5% |
| de 1.518,01 até 2.793,88 | 9% |
| de 2.793,89 até 4.190,83 | 12% |
| de 4.190,84 até 8.157,41 | 14% |
| acima de 8.157,41 | contribui sobre o teto (desconto máximo: **951,63**) |

No código, a tabela fica na memória (`TB-INSS`, carregada com `REDEFINES`) e é percorrida faixa a faixa num `PERFORM VARYING`. Para mudar as faixas, basta trocar os `VALUE`.

### 3. IRRF (tabela de 2025, a partir de maio)

```
base de cálculo = bruto − INSS − (dependentes × 189,59)
IRRF            = base × alíquota − parcela a deduzir
```

| Base de cálculo | Alíquota | Parcela a deduzir |
|---|---|---|
| até 2.428,80 | isento | — |
| até 2.826,65 | 7,5% | 182,16 |
| até 3.751,05 | 15% | 394,16 |
| até 4.664,68 | 22,5% | 675,49 |
| acima de 4.664,68 | 27,5% | 908,73 |

### 4. Líquido e encargos

```
líquido = bruto − INSS − IRRF
FGTS    = 8% do bruto  (pago pela empresa; não é descontado do funcionário)
```

### Exemplo calculado à mão: ALINE CARVALHO

| Etapa | Conta | Resultado |
|---|---|---|
| Hora extra | 3.200,00 × 1,5 × 10 ÷ 220 = 218,1818... | **218,18** |
| Bruto | 3.200,00 + 218,18 | **3.418,18** |
| INSS faixa 1 | 1.518,00 × 7,5% | 113,85 |
| INSS faixa 2 | (2.793,88 − 1.518,00) × 9% | 114,8292 |
| INSS faixa 3 | (3.418,18 − 2.793,88) × 12% | 74,916 |
| INSS total | 303,5952 arredondado | **303,60** |
| Base do IR | 3.418,18 − 303,60 − 189,59 | 2.924,99 → faixa de 15% |
| IRRF | 2.924,99 × 15% − 394,16 = 44,5885 | **44,59** |
| Líquido | 3.418,18 − 303,60 − 44,59 | **3.069,99** |

Confira na primeira linha do relatório abaixo. Todos os valores do relatório também foram conferidos com uma implementação independente em Python (tipo `Decimal`).

### 5. Validação

Antes de calcular, cada registro é validado (`2250-VALIDAR-REGISTRO`). Registros com salário, horas extras ou dependentes não numéricos, ou com salário zerado, **não são pagos**: aparecem no relatório como rejeitados e o programa termina com **RETURN-CODE 4**.

---

## Saídas

### `saida/folha.rel`

```
EMPRESA EXEMPLO LTDA          FOLHA DE PAGAMENTO - COMPETENCIA 10/2026                    PAG.   1
PROGRAMA: FOLHA               EMITIDO EM 13/10/2026
==================================================================================================

DEPARTAMENTO: COMERCIAL
MATR.  NOME                       SAL. BASE   H.EXTRAS      BRUTO       INSS       IRRF    LIQUIDO
--------------------------------------------------------------------------------------------------
10101  ALINE CARVALHO              3.200,00     218,18   3.418,18     303,60      44,59   3.069,99
10102  BRUNO TAVARES               2.100,00       0,00   2.100,00     166,23       0,00   1.933,77
10103  CAMILA PRADO                6.800,00     231,82   7.031,82     794,05     702,38   5.535,39
--------------------------------------------------------------------------------------------------
  TOTAL COMERCIAL (3 FUNC.)       12.100,00     450,00  12.550,00   1.263,88     746,97  10.539,15

DEPARTAMENTO: FINANCEIRO
MATR.  NOME                       SAL. BASE   H.EXTRAS      BRUTO       INSS       IRRF    LIQUIDO
--------------------------------------------------------------------------------------------------
20101  DIEGO MORAIS                4.500,00       0,00   4.500,00     439,60     195,44   3.864,96
20102  ELISA FONSECA               9.800,00       0,00   9.800,00     951,63   1.524,57   7.323,80
20103  FABIO RANGEL                1.518,00     124,20   1.642,20     125,03       0,00   1.517,17
--------------------------------------------------------------------------------------------------
  TOTAL FINANCEIRO (3 FUNC.)      15.818,00     124,20  15.942,20   1.516,26   1.720,01  12.705,93

DEPARTAMENTO: RH
MATR.  NOME                       SAL. BASE   H.EXTRAS      BRUTO       INSS       IRRF    LIQUIDO
--------------------------------------------------------------------------------------------------
30101  GISELE NUNES                3.900,00       0,00   3.900,00     361,41      51,31   3.487,28
30102  HUGO BARROS                 2.750,00     150,00   2.900,00     241,41       3,02   2.655,57
--------------------------------------------------------------------------------------------------
  TOTAL RH (2 FUNC.)               6.650,00     150,00   6.800,00     602,82      54,33   6.142,85


EMPRESA EXEMPLO LTDA          FOLHA DE PAGAMENTO - COMPETENCIA 10/2026                    PAG.   2
PROGRAMA: FOLHA               EMITIDO EM 13/10/2026
==================================================================================================

DEPARTAMENTO: TI
MATR.  NOME                       SAL. BASE   H.EXTRAS      BRUTO       INSS       IRRF    LIQUIDO
--------------------------------------------------------------------------------------------------
40101  IGOR SANTANA               12.500,00       0,00  12.500,00     951,63   2.162,80   9.385,57
40102  JULIA MACEDO                7.200,00     981,82   8.181,82     951,63   1.079,57   6.150,62
40103  KLEBER ANTUNES              5.100,00       0,00   5.100,00     523,60     311,54   4.264,86
40104  LARISSA QUEIROZ             2.600,00      70,91   2.670,91     217,61       1,84   2.451,46
40105  MARCOS VIEIRA            *** REGISTRO REJEITADO: SALARIO NAO NUMERICO
--------------------------------------------------------------------------------------------------
  TOTAL TI (4 FUNC.)              27.400,00   1.052,73  28.452,73   2.644,47   3.555,75  22.252,51

==================================================================================================
  TOTAL GERAL                     61.968,00   1.776,93  63.744,93   6.027,43   6.077,06  51.640,44
==================================================================================================

RESUMO
FUNCIONARIOS LIDOS .....................         13
FUNCIONARIOS PAGOS .....................         12
REGISTROS REJEITADOS ...................          1
TOTAL LIQUIDO A PAGAR (REMESSA) ........     51.640,44
INSS RETIDO DOS EMPREGADOS .............      6.027,43
IRRF RETIDO ............................      6.077,06
FGTS A DEPOSITAR (8% DO BRUTO) .........      5.099,59
```

(A competência e a data de emissão vêm da data do sistema. A página 2 começa porque o limite está em 30 linhas por página, em `WS-MAX-LINHAS`.)

### `saida/remessa-banco.dat`: header, detalhes e trailer (LRECL 60)

```
0EMPRESA EXEMPLO LTDA          20261013
110101ALINE CARVALHO                0000030699920261013
110102BRUNO TAVARES                 0000019337720261013
...
140104LARISSA QUEIROZ               0000024514620261013
90000120000005164044
```

| Registro | Posição 1 | Conteúdo |
|---|---|---|
| Header | `0` | Empresa (30) + data de geração (8) |
| Detalhe | `1` | Matrícula (5) + nome (30) + valor líquido `9(9)V99` (11) + data de pagamento (8) |
| Trailer | `9` | Quantidade de detalhes (6) + soma dos valores `9(11)V99` (13) |

O **trailer** permite ao banco conferir se o arquivo chegou inteiro: 12 registros, total 51.640,44, o mesmo valor do relatório. Arquivos reais de remessa (padrão CNAB da Febraban) seguem essa mesma ideia, com mais campos.

### Console

```
FOLHA: MATRICULA 40105 REJEITADA - SALARIO NAO NUMERICO
FOLHA: LIDOS 00013 / PAGOS 00012 / REJEITADOS 00001

RETURN-CODE: 4   (0 = ok, 4 = houve rejeitados, 12 = erro de arquivo)
```

---

## Mapa do programa

```
0000-PRINCIPAL
├── 1000-INICIALIZAR ............ abre arquivos, data, header da remessa, 1ª leitura
├── 2000-PROCESSAR-DEPTO ........ (repete até o fim do arquivo: um departamento por vez)
│   ├── 2100-IMPRIMIR-CAB-DEPTO
│   ├── 2200-PROCESSAR-FUNCIONARIO  (repete enquanto o departamento for o mesmo)
│   │   ├── 2250-VALIDAR-REGISTRO
│   │   ├── 2300-CALCULAR-BRUTO
│   │   ├── 2400-CALCULAR-INSS ..... percorre a tabela TB-INSS
│   │   ├── 2500-CALCULAR-IRRF ..... EVALUATE por faixa
│   │   ├── 2600-IMPRIMIR-DETALHE / 2650-IMPRIMIR-REJEITADO
│   │   ├── 2700-GRAVAR-REMESSA
│   │   ├── 2800-ACUMULAR-TOTAIS
│   │   └── 8000-LER-FUNCIONARIO
│   └── 2900-IMPRIMIR-TOTAL-DEPTO .. subtotal e soma no total geral
└── 3000-FINALIZAR .............. total geral, resumo, trailer, RETURN-CODE
    7000-IMPRIMIR-CAB-PAGINA ...... chamado quando a página enche
    9999-ABORTAR .................. erro de arquivo: RETURN-CODE 12
```

---

## Desafios para evoluir o projeto

1. **Tabela em arquivo**: tire as faixas do INSS (e do IR) de dentro do programa e leia de um arquivo de parâmetros no início. Assim a tabela muda todo ano **sem recompilar**, que é o que sistemas reais fazem.
2. **SORT**: hoje o programa depende de a entrada vir ordenada por departamento. Acrescente um `SORT ... USING ... GIVING` no começo.
3. **Competência por parâmetro**: leia o mês/ano de referência com `ACCEPT` (no mainframe viria do SYSIN do JCL) em vez de usar a data do sistema.
4. **Desconto simplificado do IR**: na regra de 2025, o funcionário pode usar um desconto simplificado mensal de 607,20 (25% da faixa de isenção) no lugar do INSS + dependentes, se for mais vantajoso. Calcule os dois e use o menor imposto.
5. **Regras de 2026**: a partir de 2026 houve mudanças no IR para salários mais baixos (isenção maior e uma redução gradual). Pesquise a regra vigente e implemente como um novo parágrafo.
6. **Vale-transporte**: acrescente um campo no layout (custo mensal do VT) e desconte até 6% do salário base.
7. **Holerite**: gere um arquivo `holerites.txt` com um contracheque por funcionário (proventos, descontos, líquido).
8. **Totais por faixa de IR**: no resumo, mostre quantos funcionários ficaram em cada faixa (use uma tabela `OCCURS 5`).
