# 10. Glossário, perguntas de entrevista e próximos passos

## Glossário

| Termo | Significado |
|---|---|
| **ABEND** | *Abnormal end*: o programa terminou com erro (ex.: S0C7) |
| **Área A / Área B** | Colunas 8–11 / 12–72 do formato fixo |
| **Balance line** | Algoritmo de casamento de dois arquivos ordenados pela mesma chave (cadastro × movimento) |
| **Batch** | Processamento em lote, agendado, sem interação |
| **BIND** | Etapa que registra o SQL de um programa no DB2 (gera *package/plan*) |
| **BMS** | *Basic Mapping Support*: definição das telas no CICS |
| **Book** / layout | Documentação das posições e formatos dos campos de um arquivo |
| **CICS** | Monitor de transações online do mainframe |
| **COMMAREA** | Área de comunicação entre execuções/programas no CICS |
| **COMP / COMP-3** | Formatos de armazenamento binário / decimal compactado |
| **Copybook** | Trecho de código (geralmente um layout) incluído com `COPY` |
| **DCLGEN** | Gerador de copybook a partir de uma tabela DB2 |
| **DD / DDNAME** | Cartão do JCL que liga o nome lógico do programa a um dataset |
| **Dataset** | Arquivo no mainframe |
| **DB2** | Banco de dados relacional da IBM |
| **DFSORT / SYNCSORT** | Utilitários de ordenação usados em steps do JCL |
| **EBCDIC** | Codificação de caracteres do mainframe (diferente do ASCII) |
| **Endevor / ChangeMan** | Ferramentas de controle de versão e promoção de código no mainframe |
| **FD / SD** | Descrição de arquivo / de arquivo de sort, na `FILE SECTION` |
| **FILE STATUS** | Código de 2 caracteres com o resultado de cada operação de arquivo |
| **GDG** | Grupo de gerações (versões) de um dataset |
| **High-values / Low-values** | Maior / menor valor possível de um byte (hex FF / 00) |
| **Host variable** | Variável COBOL usada dentro de SQL (com `:` na frente) |
| **IDCAMS** | Utilitário para criar e manipular arquivos VSAM |
| **ISPF / TSO** | Ambiente de terminal e editor do z/OS |
| **JCL** | Linguagem que descreve os jobs batch |
| **Job / Step** | Um processamento batch / cada passo (programa) dentro dele |
| **KSDS / ESDS / RRDS** | Tipos de VSAM: por chave / sequencial / relativo |
| **LINKAGE SECTION** | Parâmetros recebidos por um subprograma |
| **Load module** | O executável gerado no mainframe (fica numa LOADLIB) |
| **LRECL / RECFM** | Tamanho / formato do registro |
| **Mainframe** | Computador de grande porte (IBM Z) onde roda a maior parte do COBOL |
| **Nível 88** | Nome de condição associado a valores de um campo |
| **Packed decimal** | Mesmo que COMP-3 |
| **Parágrafo** | Bloco nomeado de código na `PROCEDURE DIVISION`, executado com `PERFORM` |
| **PDS / PDSE** | Biblioteca de membros no mainframe |
| **PIC** | Cláusula que define o formato de um campo |
| **Quebra de controle** | Técnica de subtotais por grupo num arquivo ordenado |
| **Remessa / retorno** | Arquivos trocados entre empresas e bancos (ex.: padrão CNAB) |
| **RETURN-CODE / RC** | Código de saída do programa, usado pelo JCL |
| **SDSF** | Tela para acompanhar jobs e ler as saídas |
| **SQLCA / SQLCODE** | Área de retorno do DB2 / código do resultado do SQL |
| **SYSIN / SYSOUT** | Entrada de dados no JCL / saída de mensagens no spool |
| **VSAM** | Método de acesso a arquivos indexados/relativos do z/OS |
| **WORKING-STORAGE** | Seção das variáveis do programa |
| **z/OS** | Sistema operacional do mainframe IBM |

---

## Perguntas comuns em entrevista (com respostas)

Clique para ver a resposta depois de tentar responder sozinha.

<details>
<summary><b>1. Quais são as divisões de um programa COBOL?</b></summary>

IDENTIFICATION (identifica o programa), ENVIRONMENT (ambiente e arquivos), DATA (variáveis e layouts) e PROCEDURE (lógica).
</details>

<details>
<summary><b>2. Qual a diferença entre COMP e COMP-3?</b></summary>

COMP guarda o número em **binário** (2, 4 ou 8 bytes): bom para contadores e índices. COMP-3 guarda em **decimal compactado** (2 dígitos por byte + meio byte de sinal): o padrão para valores monetários. `S9(7)V99 COMP-3` ocupa 5 bytes.
</details>

<details>
<summary><b>3. O que é um S0C7 e como você resolve?</b></summary>

Erro de dado: uma operação numérica encontrou um campo com conteúdo inválido (espaços, letras, lixo). Investiga-se o registro que estava sendo processado (dump/DISPLAY), acha-se o campo, corrige-se a origem do dado e acrescenta-se validação com `IS NUMERIC` e inicialização de variáveis.
</details>

<details>
<summary><b>4. Qual a diferença entre SEARCH e SEARCH ALL?</b></summary>

`SEARCH` é busca **linear**, a partir do índice atual (precisa de `SET` antes). `SEARCH ALL` é busca **binária**: exige tabela ordenada, `ASCENDING/DESCENDING KEY`, `INDEXED BY` e `WHEN` de igualdade na chave. É muito mais rápida em tabelas grandes.
</details>

<details>
<summary><b>5. Qual a diferença entre subscrito e índice?</b></summary>

Subscrito é uma variável numérica comum com a posição do elemento. Índice é declarado com `INDEXED BY`, manipulado com `SET` e guarda o deslocamento em bytes. É mais eficiente e obrigatório para `SEARCH`.
</details>

<details>
<summary><b>6. Explique o algoritmo de balance line.</b></summary>

Dois arquivos ordenados pela mesma chave (cadastro e movimento). Lê-se um de cada e compara-se: cadastro < movimento → grava o cadastro e lê o próximo cadastro; igual → aplica o movimento e lê o próximo movimento; cadastro > movimento → movimento sem cadastro (rejeita ou inclui) e lê o próximo movimento. No fim de cada arquivo, a chave recebe HIGH-VALUES; termina quando as duas forem HIGH-VALUES.
</details>

<details>
<summary><b>7. O que é REDEFINES? Dê um exemplo de uso.</b></summary>

Permite descrever a mesma área de memória de outra forma. Exemplos: quebrar uma data AAAAMMDD em ano/mês/dia; carregar uma tabela com valores fixos (FILLERs com VALUE redefinidos com OCCURS); registros com vários layouts (header/detalhe/trailer).
</details>

<details>
<summary><b>8. Para que serve o nível 88?</b></summary>

Dá nome a valores de um campo, criando condições legíveis: `IF CONTA-BLOQUEADA` em vez de `IF STATUS = "B"`. Pode ter vários valores ou faixas (`THRU`) e ser ligado com `SET ... TO TRUE`.
</details>

<details>
<summary><b>9. Qual a diferença entre STOP RUN, GOBACK e EXIT PROGRAM?</b></summary>

`STOP RUN` encerra toda a execução. `GOBACK` volta para quem chamou (ou encerra, se for o principal). `EXIT PROGRAM` volta para quem chamou, mas não faz nada no programa principal. Em subprogramas, nunca use STOP RUN.
</details>

<details>
<summary><b>10. O que é passagem BY REFERENCE e BY CONTENT?</b></summary>

BY REFERENCE (padrão) passa o endereço: alterações no subprograma aparecem no chamador. BY CONTENT passa uma cópia: o original fica protegido.
</details>

<details>
<summary><b>11. Para que serve o FILE STATUS? Cite alguns códigos.</b></summary>

Informa o resultado de cada operação de arquivo. 00 = ok, 10 = fim de arquivo, 22 = chave duplicada, 23 = não encontrado, 35 = arquivo não encontrado no OPEN, 39 = atributos conflitantes.
</details>

<details>
<summary><b>12. Qual a diferença entre CALL estático e dinâmico?</b></summary>

No estático, o subprograma é linkeditado junto com o chamador (vai no mesmo load module). No dinâmico, é carregado em tempo de execução: dá para trocar o subprograma sem recompilar o chamador, ao custo de um pouco de desempenho.
</details>

<details>
<summary><b>13. O que acontece quando você move um valor maior que o campo de destino?</b></summary>

Em campo numérico, os dígitos mais à esquerda são **truncados** sem aviso (12345 em PIC 9(3) vira 345). Em alfanumérico, corta-se à direita. Em contas, use `ON SIZE ERROR` para detectar.
</details>

<details>
<summary><b>14. O que é um copybook e por que é importante?</b></summary>

Arquivo com código reutilizável (normalmente layouts) incluído com `COPY`. Garante que todos os programas usem o mesmo layout de um arquivo ou área de comunicação; uma mudança é feita num lugar só.
</details>

<details>
<summary><b>15. Como o programa sabe qual arquivo usar no mainframe?</b></summary>

Pelo DDNAME: o `SELECT ... ASSIGN TO DDNAME` do programa corresponde a um cartão `//DDNAME DD DSN=...` no JCL do step.
</details>

<details>
<summary><b>16. O que significam os SQLCODEs 100, -803 e -811?</b></summary>

100 = não encontrado / fim do cursor; -803 = chave duplicada; -811 = SELECT INTO retornou mais de uma linha.
</details>

<details>
<summary><b>17. O que é pseudo-conversacional no CICS?</b></summary>

O programa envia a tela e termina, guardando o contexto na COMMAREA; quando o usuário responde, o CICS reinicia o programa. Economiza recursos e permite atender muitos usuários.
</details>

<details>
<summary><b>18. Por que COBOL é bom para sistemas financeiros?</b></summary>

Aritmética decimal exata (sem erros de ponto flutuante), controle explícito de arredondamento, alto desempenho em processamento de arquivos e décadas de confiabilidade comprovada.
</details>

---

## Roteiro de estudos sugerido

| Etapa | O que fazer | Material |
|---|---|---|
| 1 | Entender o que é e onde é usado | Cap. [1](01-o-que-e-cobol.md) |
| 2 | Escrever e rodar os primeiros programas | Cap. [2](02-estrutura-do-programa.md), [3](03-dados-e-pic.md), exemplos ex01 e ex02 |
| 3 | Dominar cálculo e lógica | Cap. [4](04-comandos-e-aritmetica.md), [5](05-controle-de-fluxo.md), ex03 a ex05 |
| 4 | Textos e tabelas | Cap. [6](06-strings-e-tabelas.md), ex06 e ex07 |
| 5 | **Arquivos** (o mais importante) | Cap. [7](07-arquivos.md), ex08 e ex09 |
| 6 | Mini Projeto 1 + desafios | [Folha de pagamento](../../projetos/prontos/cobol-folha-pagamento/README.md) |
| 7 | Copybook, CALL, SORT, balance line | Cap. [8](08-intermediario.md), ex10 e ex11 |
| 8 | Mini Projeto 2 + desafios | [Processamento bancário](../../projetos/prontos/cobol-processamento-bancario/README.md) |
| 9 | Ambiente mainframe | Cap. [9](09-mainframe-jcl-db2-cics.md) + IBM Z Xplore |
| 10 | Aprofundar | JCL e utilitários (IDCAMS, DFSORT), DB2 com COBOL, CICS |

### Ideias de próximos projetos

1. **Controle de estoque**: arquivo indexado de produtos + movimentos de entrada/saída (balance line ou acesso por chave), relatório de produtos abaixo do estoque mínimo.
2. **Arquivo de retorno bancário**: ler um arquivo no layout CNAB (header, detalhes, trailer, com `REDEFINES`), dar baixa nos boletos pagos e conferir o total do trailer.
3. **Fechamento de fatura de cartão**: compras do mês ordenadas por cartão, cálculo de juros rotativos sobre o saldo anterior, quebra por cartão gerando a fatura.
4. **Cálculo de IPTU**: cadastro de imóveis com área e zona, tabela de alíquotas por zona (`SEARCH ALL`), descontos para pagamento à vista.

---

⬅️ Anterior: [9. Mainframe](09-mainframe-jcl-db2-cics.md) · 🏠 [Índice](README.md)
