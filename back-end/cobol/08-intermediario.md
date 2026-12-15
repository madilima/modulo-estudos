# 8. Intermediário: copybooks, subprogramas, SORT e os padrões batch

Este capítulo junta o que separa "sei a sintaxe" de "consigo trabalhar num sistema real".

---

## 1. Copybooks (COPY)

Um **copybook** é um pedaço de código guardado em outro arquivo e "colado" no programa durante a compilação. É o `#include` do COBOL.

**Para que serve:** garantir que **todos os programas que usam o mesmo arquivo usem o mesmo layout**. Se o layout muda, você altera um copybook só e recompila os programas.

```cobol
      * copybooks/CONTA.cpy
       01 CTA-CONTA.
          05 CTA-NUMERO        PIC 9(6).
          05 CTA-TITULAR       PIC X(25).
          ...
```

```cobol
       WORKING-STORAGE SECTION.
       COPY CONTA.
```

No GnuCOBOL, informe a pasta dos copybooks com `-I`: `cobc -x -I copybooks ...`. No mainframe, os copybooks ficam numa biblioteca (PDS) informada no JCL de compilação (`//SYSLIB DD`).

### COPY ... REPLACING

Permite usar **o mesmo layout com nomes diferentes**. Com a marcação `:TAG:`, troca-se só um pedaço do nome:

```cobol
      * copybooks/MOVTO.cpy
       01 :MV:-MOVIMENTO.
          05 :MV:-CONTA        PIC 9(6).
          05 :MV:-TIPO         PIC X.
             88 :MV:-DEPOSITO                 VALUE "D".
          ...
```

```cobol
       FD  ARQ-MOVTOS.
       COPY MOVTO REPLACING ==:MV:== BY ==MOV==.   *> MOV-CONTA, MOV-TIPO...

       SD  ARQ-SORT.
       COPY MOVTO REPLACING ==:MV:== BY ==SRT==.   *> SRT-CONTA, SRT-TIPO...

       FD  ARQ-MOVTOS-ORD.
       COPY MOVTO REPLACING ==:MV:== BY ==ORD==.   *> ORD-CONTA, ORD-TIPO...
```

É exatamente o que o [Projeto 2](../../projetos/prontos/cobol-processamento-bancario/README.md) faz: um layout, quatro usos.

---

## 2. Subprogramas (CALL)

Sistemas grandes são divididos em vários programas. Um programa chama outro com `CALL`, passando parâmetros com `USING`.

```
 PRINCIP (chamador)                      CALCJURO (subprograma)
 ┌──────────────────────────┐            ┌───────────────────────────────┐
 │ WORKING-STORAGE          │            │ LINKAGE SECTION               │
 │   COPY JUROSPAR.  ───────┼── mesma ───┼──▶ COPY JUROSPAR.             │
 │                          │  memória   │                               │
 │ CALL "CALCJURO"          │            │ PROCEDURE DIVISION            │
 │      USING PARAM-JUROS ──┼───────────▶│     USING PARAM-JUROS.        │
 │                          │◀───────────┼── GOBACK                      │
 └──────────────────────────┘            └───────────────────────────────┘
```

**Chamador** ([ex10-principal.cbl](exemplos/ex10-principal.cbl)):

```cobol
       WORKING-STORAGE SECTION.
       COPY JUROSPAR.
      ...
           MOVE 1000.00  TO PJ-CAPITAL
           MOVE 0.01     TO PJ-TAXA-MENSAL
           MOVE 12       TO PJ-MESES
           CALL "CALCJURO" USING PARAM-JUROS
           IF PJ-OK
               DISPLAY "MONTANTE: " PJ-MONTANTE
           ELSE
               DISPLAY "ERRO " PJ-RETORNO ": " PJ-MENSAGEM
           END-IF
```

**Subprograma** ([ex10-calcjuro.cbl](exemplos/ex10-calcjuro.cbl)):

```cobol
       IDENTIFICATION DIVISION.
       PROGRAM-ID. CALCJURO.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-CHAMADAS          PIC 9(5)       VALUE 0.

       LINKAGE SECTION.
       COPY JUROSPAR.

       PROCEDURE DIVISION USING PARAM-JUROS.
           ADD 1 TO WS-CHAMADAS
           ...
           COMPUTE PJ-MONTANTE ROUNDED =
               PJ-CAPITAL * (1 + PJ-TAXA-MENSAL) ** PJ-MESES
           ...
           GOBACK.
```

```bash
./rodar.sh ex10
```

```
SIMULACAO 1: R$ 1.000,00 A 1% AO MES POR 12 MESES
  [CALCJURO] CHAMADA NUMERO 00001
  MONTANTE:      1,126.83
  JUROS   :        126.83
SIMULACAO 2: R$ 5.000,00 A 0,8% AO MES POR 60 MESES
  [CALCJURO] CHAMADA NUMERO 00002
  MONTANTE:      8,064.95
  JUROS   :      3,064.95
SIMULACAO 3: DADOS INVALIDOS (0 MESES)
  [CALCJURO] CHAMADA NUMERO 00003
  ERRO 08: MESES DEVE SER MAIOR QUE ZERO
```

Pontos importantes:

| Conceito | Explicação |
|---|---|
| `LINKAGE SECTION` | Descreve os parâmetros. **Não reserva memória**: aponta para a memória do chamador |
| `BY REFERENCE` (padrão) | O subprograma mexe **na variável original** do chamador |
| `BY CONTENT` | Passa uma **cópia**: o original não muda |
| `BY VALUE` | Passa o valor (usado para chamar rotinas em C) |
| `GOBACK` | Volta para o chamador |
| `WORKING-STORAGE` do subprograma | **Sobrevive entre chamadas** (veja o contador `CHAMADA NUMERO`). Use `INITIAL` no `PROGRAM-ID` ou `CANCEL` para reiniciar |
| `RETURN-CODE` | Registrador especial com o código de retorno; vira o *condition code* do step no JCL |
| CALL **estático** | `CALL "LITERAL"` compilado junto (o subprograma vai dentro do executável) |
| CALL **dinâmico** | `CALL WS-NOME-PROGRAMA` (variável): carrega o módulo em tempo de execução. Permite trocar o subprograma sem recompilar o chamador |

> 💡 **Padrão de mercado:** a área de comunicação (parâmetros) fica num **copybook** usado pelos dois lados, com um **código de retorno** e uma **mensagem**. Assim o chamador sempre sabe se deu certo.

---

## 3. SORT

Ordenar arquivos é tão comum em batch que o COBOL tem um verbo para isso. Precisa de um arquivo de trabalho declarado com **`SD`** (*sort description*).

### Forma simples: USING / GIVING

```cobol
           SELECT ARQ-SORT ASSIGN TO "SORTWORK".
      ...
       SD  ARQ-SORT.
       COPY MOVTO REPLACING ==:MV:== BY ==SRT==.
      ...
           SORT ARQ-SORT
               ON ASCENDING KEY SRT-CONTA SRT-DATA SRT-HORA
               USING  ARQ-MOVTOS
               GIVING ARQ-MOVTOS-ORD
           IF SORT-RETURN NOT = 0
               DISPLAY "ERRO NO SORT"
           END-IF
```

O `SORT` abre, lê, ordena, grava e fecha sozinho. (Não abra os arquivos do `USING`/`GIVING` antes!)

### Forma completa: INPUT / OUTPUT PROCEDURE

Use quando precisa **filtrar ou transformar** antes ou depois de ordenar:

```cobol
           SORT ARQ-SORT
               ON ASCENDING  KEY SRT-UF
               ON DESCENDING KEY SRT-SALDO
               INPUT PROCEDURE  IS 1000-SELECIONAR
               OUTPUT PROCEDURE IS 2000-LISTAR

       1000-SELECIONAR.
           ... READ ARQ-CLIENTES ...
                       IF CLI-SALDO >= 1000.00
                           RELEASE REG-SORT FROM REG-CLIENTE   *> entrega ao SORT
                       END-IF

       2000-LISTAR.
           ... RETURN ARQ-SORT                                 *> recebe já ordenado
                   AT END SET FIM-ARQUIVO TO TRUE
                   NOT AT END DISPLAY SRT-UF " " SRT-NOME
               END-RETURN
```

Exemplo completo: [ex11-sort.cbl](exemplos/ex11-sort.cbl)

```
UF  SALDO         NOME
BA      7,600.25  FERNANDO GOMES
CE     12,750.00  KARINA DUARTE
MG     28,900.00  CARLA MENDES RIBEIRO
PR      1,200.00  HEITOR NASCIMENTO
RJ      3,450.50  BRUNO HENRIQUE LIMA
RS     54,300.80  GABRIELA ROCHA
SC     19,999.99  ISABELA MARTINS
SP     15,200.00  ANA PAULA SOUZA
SP     10,000.00  EDUARDA ALVES
SP      8,800.00  LUCAS TEIXEIRA
DESCARTADOS (SALDO < 1.000,00): 002
```

Também existe `MERGE`, que junta arquivos **já ordenados** numa saída ordenada.

> 💡 No mainframe, muitas vezes a ordenação é feita **fora do COBOL**, num step do JCL com o utilitário **DFSORT** (ou SYNCSORT), que é extremamente rápido. Você vai ver muito `//SORT EXEC PGM=SORT` com `SORT FIELDS=(1,6,CH,A)`.

---

## 4. Quebra de controle (control break)

**Problema:** o arquivo está **ordenado** por departamento e você precisa imprimir **subtotais por departamento** e um total geral.

```
 COMERCIAL  ALINE    3.069,99  ┐
 COMERCIAL  BRUNO    1.933,77  ├─▶ TOTAL COMERCIAL  10.539,15
 COMERCIAL  CAMILA   5.535,39  ┘
 FINANCEIRO DIEGO    3.864,96  ┐   ◀── mudou o departamento: "quebra"!
 FINANCEIRO ELISA    7.323,80  ├─▶ TOTAL FINANCEIRO 12.705,93
 ...
                                   TOTAL GERAL      51.640,44
```

O jeito estruturado (e mais elegante) de escrever:

```cobol
       0000-PRINCIPAL.
           PERFORM 1000-INICIALIZAR            *> inclui a leitura antecipada
           PERFORM 2000-PROCESSAR-DEPTO UNTIL FIM-ARQUIVO
           PERFORM 3000-FINALIZAR              *> imprime o total geral
           STOP RUN.

       2000-PROCESSAR-DEPTO.
           MOVE FUN-DEPTO TO WS-DEPTO-ATUAL    *> guarda a chave da quebra
           INITIALIZE WS-TOTAIS-DEPTO          *> zera o subtotal
           PERFORM 2100-IMPRIMIR-CAB-DEPTO
           PERFORM 2200-PROCESSAR-FUNCIONARIO
               UNTIL FIM-ARQUIVO
                  OR FUN-DEPTO NOT = WS-DEPTO-ATUAL   *> a quebra
           PERFORM 2900-IMPRIMIR-TOTAL-DEPTO.  *> subtotal + soma no geral
```

A ideia: um laço **por grupo** (departamento) contendo um laço **por registro**. O laço de dentro para quando o arquivo acaba **ou** quando a chave muda. Para **vários níveis** (empresa > filial > departamento), aninhe mais um laço por nível.

Requisitos:
- Arquivo **ordenado** pela chave da quebra (senão os grupos aparecem "picados").
- Leitura antecipada.

Implementação completa: [Projeto 1 — Folha de Pagamento](../../projetos/prontos/cobol-folha-pagamento/README.md).

---

## 5. Balance line (casamento de arquivos)

O algoritmo mais clássico do COBOL batch, e pergunta frequente em entrevistas.

**Problema:** atualizar um **cadastro** (ex.: contas) com um arquivo de **movimentos** (ex.: depósitos e saques). Os dois arquivos estão **ordenados pela mesma chave**. Gera-se um **novo cadastro** atualizado.

**Por que não usar um arquivo indexado e ler cada conta pela chave?** Com milhões de registros, ler os dois arquivos sequencialmente **uma única vez** é muito mais rápido do que fazer milhões de acessos aleatórios. Além disso, o cadastro antigo fica intacto (dá para reprocessar se algo der errado).

### O algoritmo

Leia um registro de cada arquivo. Compare as chaves:

| Situação | Significa | Ação |
|---|---|---|
| chave cadastro **<** chave movimento | Essa conta não tem (mais) movimentos | **Grava** a conta no novo cadastro e **lê a próxima conta** |
| chave cadastro **=** chave movimento | Movimento da conta atual | **Aplica** o movimento na conta (em memória) e **lê o próximo movimento** |
| chave cadastro **>** chave movimento | Movimento de uma conta que não existe | **Rejeita** o movimento e **lê o próximo movimento** |

Quando um arquivo acaba, sua chave recebe **`HIGH-VALUES`** (o maior valor possível). Assim, tudo o que sobrou no outro arquivo cai naturalmente nas regras acima. O processamento termina quando **as duas chaves** forem `HIGH-VALUES`.

```cobol
           PERFORM 3000-BALANCE-LINE
               UNTIL WS-CHAVE-CONTA = HIGH-VALUES
                 AND WS-CHAVE-MOVTO = HIGH-VALUES

       3000-BALANCE-LINE.
           EVALUATE TRUE
               WHEN WS-CHAVE-CONTA < WS-CHAVE-MOVTO
                   PERFORM 3100-GRAVAR-CONTA
                   PERFORM 8100-LER-CONTA
               WHEN WS-CHAVE-CONTA = WS-CHAVE-MOVTO
                   PERFORM 3200-TRATAR-MOVIMENTO
                   PERFORM 8200-LER-MOVIMENTO
               WHEN OTHER
                   MOVE "CONTA INEXISTENTE" TO WS-MOTIVO
                   PERFORM 3900-REJEITAR-MOVIMENTO
                   PERFORM 8200-LER-MOVIMENTO
           END-EVALUATE.

       8100-LER-CONTA.
           READ ARQ-CONTAS INTO CTA-CONTA
               AT END
                   MOVE HIGH-VALUES TO WS-CHAVE-CONTA
               NOT AT END
                   MOVE CTA-NUMERO TO WS-CHAVE-CONTA
           END-READ.
```

> As chaves de comparação (`WS-CHAVE-CONTA`, `WS-CHAVE-MOVTO`) são **`PIC X`**, porque `HIGH-VALUES` não é um número válido para um campo `PIC 9`.

### Simulação passo a passo

| Passo | Cadastro | Movimento | Comparação | Ação |
|---|---|---|---|---|
| 1 | 100001 | 000500 | > | Rejeita 000500 (conta inexistente) |
| 2 | 100001 | 100001 (depósito) | = | Aplica |
| 3 | 100001 | 100001 (saque) | = | Aplica |
| 4 | 100001 | 100001 (tarifa) | = | Aplica |
| 5 | 100001 | 100002 | < | Grava 100001 atualizada, lê 100002 |
| ... | | | | |
| n | 100007 | 100009 | < | Grava 100007, lê cadastro → **fim** (HIGH-VALUES) |
| n+1 | HIGH-VALUES | 100009 | > | Rejeita 100009 |
| n+2 | HIGH-VALUES | 999999 | > | Rejeita 999999 |
| n+3 | HIGH-VALUES | HIGH-VALUES | | **Fim** |

Implementação completa, com SORT, validação em subprograma e extrato: [Projeto 2 — Processamento Bancário](../../projetos/prontos/cobol-processamento-bancario/README.md).

---

## 6. Quando dá errado: ABENDs e depuração

**ABEND** = *abnormal end*, o programa "caiu". No mainframe, o job termina com um código. Os mais comuns:

| Código | Nome | Causa típica | Como investigar |
|---|---|---|---|
| **S0C7** | Data exception | **Conta com campo numérico que tem lixo** (espaços, letras). O campeão absoluto | Ver qual registro estava sendo lido; validar com `IS NUMERIC`; inicializar variáveis |
| **S0C4** | Protection exception | Acesso a memória inválida: índice fora da tabela, parâmetro de `LINKAGE` não passado | Conferir subscritos e o `CALL ... USING` |
| **S0CB** | Decimal divide | Divisão por zero | `ON SIZE ERROR` ou testar o divisor |
| **S322** | Time out | Estourou o tempo de CPU: quase sempre **loop infinito** | Conferir a condição do `UNTIL` |
| **S806** | Module not found | Subprograma do `CALL` não encontrado | Conferir a biblioteca (`STEPLIB`) no JCL |
| **S013** | Open error | Problema ao abrir arquivo (LRECL/RECFM incompatível, membro inexistente) | Conferir o DD no JCL e a `FD` |
| **SB37 / SD37 / SE37** | Sem espaço | O arquivo de saída encheu | Aumentar o `SPACE` no JCL |
| **U4038** | Erro do Language Environment | Erro grave em tempo de execução (o detalhe vem na mensagem `CEE...`) | Ler a mensagem no SYSOUT |

Técnicas de depuração:
- `DISPLAY` estratégico (o "console.log" do COBOL): mostre a chave do registro, contadores e valores antes da conta que falha.
- Contar registros lidos e gravados e mostrar no final (todo programa de produção faz isso).
- No GnuCOBOL: compile com `-debug` (verifica índices, dados numéricos inválidos etc.) e `-ftrace` / `-ftraceall` (mostra cada parágrafo executado).
- No mainframe: o *dump* do ABEND mostra o deslocamento (offset) da instrução que falhou. A listagem de compilação (com `LIST`/`OFFSET`) diz qual linha é. Ferramentas como Abend-AID e IBM Fault Analyzer fazem isso por você.

---

## 7. Boas práticas (checklist de revisão de código)

- [ ] Um único ponto por parágrafo; `END-IF`, `END-PERFORM`, `END-READ` etc. sempre explícitos
- [ ] Parágrafos numerados e com nome que diz o que fazem (`2100-LER-CLIENTE`)
- [ ] FILE STATUS conferido, pelo menos no `OPEN`
- [ ] Campos numéricos vindos de arquivo **validados** com `IS NUMERIC` antes de contas
- [ ] `ROUNDED` em cálculos de dinheiro; multiplicar antes de dividir
- [ ] Campos que podem ficar negativos declarados com `S`
- [ ] Campos grandes o bastante para totais (um total geral precisa de mais dígitos que o campo individual)
- [ ] Níveis 88 em vez de "números mágicos" (`IF CONTA-BLOQUEADA` e não `IF CTA-STATUS = "B"`)
- [ ] Layouts em copybooks
- [ ] Contadores de lidos/gravados/rejeitados exibidos no final
- [ ] `RETURN-CODE` coerente (0 = ok, 4 = alerta, 8/12/16 = erro), para o JCL decidir os próximos passos
- [ ] Nada de `GO TO` (a não ser o padrão aceito pela empresa)
- [ ] Nenhuma linha passando da coluna 72

---

## Exercícios

1. Para que serve um copybook? O que o `REPLACING` acrescenta?
2. Qual a diferença entre passar um parâmetro `BY REFERENCE` e `BY CONTENT`?
3. Quando usar `INPUT PROCEDURE` no lugar de `USING`?
4. Na quebra de controle, o que acontece se o arquivo **não** estiver ordenado?
5. No balance line, por que usar `HIGH-VALUES` no fim de cada arquivo?
6. Um job caiu com S0C7. Por onde você começa a investigar?
7. Desafio: altere o `ex11-sort.cbl` para usar `USING` e `GIVING`, gravando o resultado em `saida/clientes-ordenados.dat`.

<details>
<summary>Ver respostas</summary>

1. Para compartilhar layouts (e trechos de código) entre programas, garantindo que todos usem a mesma definição. O `REPLACING` permite reaproveitar o mesmo layout com nomes diferentes (ex.: prefixos `MOV-`, `SRT-`, `ORD-` no mesmo programa).
2. `BY REFERENCE` passa o endereço: se o subprograma alterar, o chamador vê a alteração. `BY CONTENT` passa uma cópia: o original fica protegido.
3. Quando é preciso filtrar, validar ou transformar os registros antes de ordenar (`INPUT`), ou tratar os registros ordenados sem gravar um arquivo intermediário (`OUTPUT`).
4. O mesmo departamento aparece em vários "pedaços", cada um com seu subtotal, e os totais por departamento ficam errados. Por isso é comum ter um SORT antes.
5. Porque `HIGH-VALUES` é maior que qualquer chave real. Quando um arquivo acaba, todos os registros que sobraram no outro caem automaticamente na regra certa (gravar conta ou rejeitar movimento), sem tratamento especial de fim de arquivo. O laço termina quando os dois estão em `HIGH-VALUES`.
6. Identifique o registro que estava sendo processado (contadores e `DISPLAY` da chave, ou o dump) e procure um campo numérico com conteúdo inválido (espaços, letras, `LOW-VALUES`) usado numa conta ou comparação. Depois corrija a origem do dado e/ou acrescente a validação com `IS NUMERIC`.
7. ```cobol
   SELECT ARQ-ORDENADO ASSIGN TO "saida/clientes-ordenados.dat"
       ORGANIZATION IS LINE SEQUENTIAL.
   ...
   FD  ARQ-ORDENADO.
   01  REG-ORDENADO         PIC X(49).
   ...
   SORT ARQ-SORT
       ON ASCENDING  KEY SRT-UF
       ON DESCENDING KEY SRT-SALDO
       USING  ARQ-CLIENTES
       GIVING ARQ-ORDENADO
   ```
   (Sem o filtro de saldo, que só é possível com `INPUT PROCEDURE`.)

</details>

---

⬅️ Anterior: [7. Arquivos](07-arquivos.md) · ➡️ Próximo: [9. Mainframe: JCL, VSAM, DB2 e CICS](09-mainframe-jcl-db2-cics.md)
