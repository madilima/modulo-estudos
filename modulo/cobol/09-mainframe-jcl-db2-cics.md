# 9. O ambiente mainframe: JCL, datasets, VSAM, DB2 e CICS

No trabalho, saber COBOL é metade do caminho. A outra metade é o **ambiente** onde ele roda. Este capítulo é uma visão geral, para você reconhecer cada peça e saber o que estudar depois.

> ⚠️ Os trechos deste capítulo são para **leitura**: precisam de um mainframe para rodar. No fim há opções gratuitas para praticar.

---

## 1. z/OS, TSO/ISPF e datasets

- **z/OS**: o sistema operacional do mainframe IBM.
- **TSO/ISPF**: o ambiente de terminal (tela verde 3270) com menus, editor de código e utilitários.
- **SDSF**: onde se acompanham os jobs e se lê a saída deles (SYSOUT).

No mainframe não há "pastas e arquivos" como no PC. Há **datasets**:

| Tipo | O que é | Analogia |
|---|---|---|
| **PS** (sequencial) | Um arquivo de registros | Um arquivo `.dat` |
| **PDS / PDSE** | Biblioteca com **membros** | Uma pasta com arquivos (ex.: os fontes COBOL ficam em `USUARIO.COBOL.FONTES(BANCO)`) |
| **VSAM** | Arquivo indexado (KSDS), sequencial por entrada (ESDS) ou relativo (RRDS) | Tabela chave-valor |
| **GDG** | Grupo de **versões** de um dataset: `(0)` = atual, `(+1)` = nova, `(-1)` = anterior | Backups numerados automaticamente |

**Nomes** têm até 44 caracteres, em partes de até 8 separadas por ponto: `PROD.BANCO.CONTAS`. A primeira parte (HLQ) costuma indicar o dono ou o ambiente (PROD, DES, TESTE).

**Atributos** que aparecem em todo JCL:

| Atributo | Significa | Exemplo |
|---|---|---|
| `RECFM` | Formato do registro | `FB` = fixo blocado; `VB` = variável blocado |
| `LRECL` | Tamanho do registro (bate com a `FD`!) | `LRECL=53` |
| `BLKSIZE` | Tamanho do bloco físico | Normalmente deixado para o sistema calcular (0) |

> ⚠️ **EBCDIC x ASCII.** O mainframe usa a codificação **EBCDIC**; o PC usa ASCII. A **ordem** muda: em EBCDIC, letras vêm **antes** dos números; em ASCII, números vêm antes das letras. Um SORT ou um balance line com chaves alfanuméricas pode dar resultado diferente no PC e no mainframe. Lembre disso ao testar no GnuCOBOL.

---

## 2. JCL: o roteiro do job

**JCL** (*Job Control Language*) diz ao sistema **quais programas rodar, em que ordem e com quais arquivos**. Um job tem três tipos de "cartão":

| Cartão | Para quê |
|---|---|
| `JOB` | Início do job: nome, conta, classe, para onde vai a saída |
| `EXEC` | Um **step** (passo): qual programa ou procedure executar |
| `DD` | *Data Definition*: liga um **DDNAME** do programa a um dataset real |

Regras de formato: toda linha começa com `//`; `//*` é comentário; o nome fica na coluna 3; a linha vai até a coluna 71 e continua na seguinte (terminando a anterior com vírgula).

### Exemplo: como o Projeto 2 rodaria em produção

```jcl
//BANCO01  JOB (FIN),'ATUALIZA CONTAS',CLASS=A,MSGCLASS=X
//*--------------------------------------------------------------
//* STEP010: ORDENA OS MOVIMENTOS POR CONTA, DATA E HORA (DFSORT)
//*--------------------------------------------------------------
//STEP010  EXEC PGM=SORT
//SYSOUT   DD SYSOUT=*
//SORTIN   DD DSN=PROD.BANCO.MOVTOS.DIARIO,DISP=SHR
//SORTOUT  DD DSN=&&MOVORD,DISP=(NEW,PASS),
//            SPACE=(CYL,(10,5)),
//            DCB=(RECFM=FB,LRECL=50)
//SYSIN    DD *
  SORT FIELDS=(1,6,CH,A,7,8,CH,A,15,6,CH,A)
/*
//*--------------------------------------------------------------
//* STEP020: ATUALIZA O CADASTRO (BALANCE LINE)
//*          SO RODA SE O SORT TERMINOU COM RC = 0
//*--------------------------------------------------------------
//STEP020  EXEC PGM=BANCO,COND=(0,NE,STEP010)
//STEPLIB  DD DSN=PROD.BANCO.LOADLIB,DISP=SHR
//CONTAS   DD DSN=PROD.BANCO.CONTAS(0),DISP=SHR
//MOVTOS   DD DSN=&&MOVORD,DISP=(OLD,DELETE)
//CONTNOVO DD DSN=PROD.BANCO.CONTAS(+1),
//            DISP=(NEW,CATLG,DELETE),
//            SPACE=(CYL,(50,10),RLSE),
//            DCB=(RECFM=FB,LRECL=53)
//EXTRATO  DD SYSOUT=*
//REJEIT   DD SYSOUT=*
//SYSOUT   DD SYSOUT=*
//*--------------------------------------------------------------
//* STEP030: SO RODA SE O STEP020 TERMINOU BEM (RC 0 OU 4)
//*--------------------------------------------------------------
//         IF (STEP020.RC <= 4) THEN
//STEP030  EXEC PGM=ENVIAEXT
//STEPLIB  DD DSN=PROD.BANCO.LOADLIB,DISP=SHR
//ENTRADA  DD DSN=PROD.BANCO.CONTAS(+1),DISP=SHR
//         ENDIF
```

Como o programa se liga ao JCL:

```cobol
      * NO MAINFRAME, O ASSIGN APONTA PARA O DDNAME DO JCL
           SELECT ARQ-CONTAS ASSIGN TO CONTAS.
           SELECT ARQ-CONTAS-NOVO ASSIGN TO CONTNOVO.
```

(No GnuCOBOL, o Projeto 2 usa caminhos de arquivo no `ASSIGN`, como `"dados/contas.dat"`, porque não há JCL.)

### O que cada parte significa

| Parâmetro | Significado |
|---|---|
| `DISP=SHR` | O dataset já existe e pode ser lido por outros ao mesmo tempo |
| `DISP=OLD` | Já existe, e o job quer uso exclusivo |
| `DISP=(NEW,CATLG,DELETE)` | Criar; se o step terminar bem, **catalogar**; se der ABEND, **apagar** |
| `DISP=(NEW,PASS)` | Criar e **passar** para os próximos steps (dataset temporário) |
| `&&MOVORD` | Dataset **temporário**, apagado no fim do job |
| `SYSOUT=*` | A saída vai para o spool (você vê no SDSF) |
| `DD *` ... `/*` | Dados digitados no próprio JCL (é o SYSIN, lido pelo `ACCEPT` ou pelo utilitário) |
| `SPACE=(CYL,(50,10),RLSE)` | Espaço: 50 cilindros iniciais, 10 a cada extensão, libera o que sobrar |
| `PROD.BANCO.CONTAS(+1)` | Nova geração do GDG. A anterior continua lá: dá para **reprocessar** se algo der errado |
| `COND=(0,NE,STEP010)` | **Pula** este step se 0 for diferente do RC do STEP010 (ou seja, se o sort não deu 0) |
| `IF (STEP020.RC <= 4) THEN` | Forma mais legível de condicionar steps |
| `SORT FIELDS=(1,6,CH,A,...)` | Ordenar pela posição 1, tamanho 6, caractere, crescente... |

**Resposta direta:** é por isso que os programas devolvem `RETURN-CODE` (0, 4, 8, 12...). O JCL usa esse código para decidir se os próximos steps rodam.

### Compilando no mainframe

A IBM fornece *procedures* prontas. A mais simples compila, linkedita e executa:

```jcl
//COMPILA  JOB (DES),'COMPILA HELLO',CLASS=A,MSGCLASS=X,
//             NOTIFY=&SYSUID
//CLG      EXEC IGYWCLG
//COBOL.SYSIN DD DSN=&SYSUID..COBOL.FONTES(HELLO),DISP=SHR
```

| Procedure | Faz |
|---|---|
| `IGYWC` | Só compila |
| `IGYWCL` | Compila + linkedita (gera o *load module* numa LOADLIB) |
| `IGYWCLG` | Compila + linkedita + executa |

Nas empresas, a compilação normalmente passa por uma ferramenta de **gestão de mudanças** (Endevor, ChangeMan ZMF ou Git + pipelines), que controla versões e promove o programa de desenvolvimento → homologação → produção.

---

## 3. VSAM

VSAM é o método de acesso para arquivos indexados (e outros) no z/OS. Para o programa COBOL, um **KSDS** é simplesmente um arquivo `ORGANIZATION IS INDEXED`: tudo o que você viu no [capítulo 7](07-arquivos.md#arquivo-indexado-vsam-ksds) vale aqui.

| Tipo | Acesso | Em COBOL |
|---|---|---|
| **KSDS** | Por chave | `ORGANIZATION IS INDEXED` |
| **ESDS** | Sequencial, na ordem de gravação | `ORGANIZATION IS SEQUENTIAL` (`ASSIGN TO AS-ddname`) |
| **RRDS** | Por número do registro | `ORGANIZATION IS RELATIVE` |

O arquivo é criado antes, com o utilitário **IDCAMS**:

```jcl
//DEFVSAM  EXEC PGM=IDCAMS
//SYSPRINT DD SYSOUT=*
//SYSIN    DD *
  DEFINE CLUSTER (NAME(PROD.BANCO.CLIENTES.KSDS)  -
                  INDEXED                         -
                  KEYS(5 0)                       -
                  RECORDSIZE(49 49)               -
                  CYLINDERS(5 1))                 -
         DATA    (NAME(PROD.BANCO.CLIENTES.KSDS.DATA))  -
         INDEX   (NAME(PROD.BANCO.CLIENTES.KSDS.INDEX))
/*
```

`KEYS(5 0)` = chave de **5 bytes** começando na posição **0** (o código do cliente). `RECORDSIZE(49 49)` = tamanho médio e máximo do registro. O IDCAMS também faz `REPRO` (copiar/carregar), `PRINT` (listar) e `DELETE`.

---

## 4. DB2: SQL dentro do COBOL

DB2 é o banco de dados relacional do mainframe. O SQL fica **dentro** do COBOL, entre `EXEC SQL` e `END-EXEC`. As variáveis COBOL usadas no SQL (**host variables**) levam **dois-pontos** na frente.

### Consulta de uma linha

```cobol
       WORKING-STORAGE SECTION.
           EXEC SQL INCLUDE SQLCA    END-EXEC.
           EXEC SQL INCLUDE DCLCLIEN END-EXEC.

       01 WS-COD-CLIENTE       PIC S9(9) COMP.
       01 WS-NOME              PIC X(30).
       01 WS-SALDO             PIC S9(9)V99 COMP-3.
      ...
       PROCEDURE DIVISION.
           EXEC SQL
               SELECT NOME, SALDO
                 INTO :WS-NOME, :WS-SALDO
                 FROM CLIENTE
                WHERE CODIGO = :WS-COD-CLIENTE
           END-EXEC

           EVALUATE SQLCODE
               WHEN 0
                   DISPLAY "CLIENTE: " WS-NOME
               WHEN 100
                   DISPLAY "CLIENTE NAO ENCONTRADO"
               WHEN OTHER
                   DISPLAY "ERRO DB2. SQLCODE: " SQLCODE
                   PERFORM 9999-ABORTAR
           END-EVALUATE
```

- **`SQLCA`**: área de comunicação. Depois de cada comando, `SQLCODE` diz o que aconteceu.
- **DCLGEN**: ferramenta que gera um copybook com a declaração da tabela e as variáveis COBOL correspondentes (aqui, `DCLCLIEN`).

### Várias linhas: cursor

```cobol
           EXEC SQL
               DECLARE CUR-CLIENTES CURSOR FOR
                SELECT CODIGO, NOME, SALDO
                  FROM CLIENTE
                 WHERE UF = :WS-UF
                 ORDER BY SALDO DESC
           END-EXEC

           EXEC SQL OPEN CUR-CLIENTES END-EXEC
           PERFORM 2100-FETCH                    *> leitura antecipada!
           PERFORM UNTIL SQLCODE NOT = 0
               DISPLAY WS-COD-CLIENTE " " WS-NOME
               PERFORM 2100-FETCH
           END-PERFORM
           EXEC SQL CLOSE CUR-CLIENTES END-EXEC
      ...
       2100-FETCH.
           EXEC SQL
               FETCH CUR-CLIENTES
                INTO :WS-COD-CLIENTE, :WS-NOME, :WS-SALDO
           END-EXEC.
```

Um cursor funciona como um arquivo sequencial: abrir, ler até o fim (`SQLCODE = 100`), fechar.

### Tipos DB2 x COBOL

| DB2 | COBOL |
|---|---|
| `CHAR(n)` | `PIC X(n)` |
| `VARCHAR(n)` | Grupo com `49 xx-LEN PIC S9(4) COMP` + `49 xx-TEXT PIC X(n)` |
| `SMALLINT` / `INTEGER` | `PIC S9(4) COMP` / `PIC S9(9) COMP` |
| `DECIMAL(p,s)` | `PIC S9(p-s)V9(s) COMP-3` |
| `DATE` / `TIMESTAMP` | `PIC X(10)` / `PIC X(26)` |
| Coluna que aceita `NULL` | + **variável indicadora** `PIC S9(4) COMP` (`-1` = nulo) |

### SQLCODEs que todo mundo encontra

| SQLCODE | Significado |
|---|---|
| `0` | Sucesso |
| `100` | Não encontrado / fim do cursor |
| `-803` | Chave duplicada no `INSERT` |
| `-811` | `SELECT ... INTO` retornou **mais de uma linha** (use cursor) |
| `-305` | Veio `NULL` e não havia variável indicadora |
| `-911` / `-913` | Deadlock ou timeout |
| `-904` | Recurso indisponível |
| `-818` | Programa e *package* fora de sincronia (o *bind* não foi refeito) |

**Fluxo de compilação com DB2:** o pré-compilador (ou o coprocessador do compilador) separa o SQL num **DBRM**, que passa por um **BIND** para virar um *package/plan* no DB2. O COBOL é compilado e linkeditado normalmente. Em batch, o programa roda sob o programa `IKJEFT01` com o comando `RUN PROGRAM(...) PLAN(...)`.

Em batch longo, faça **COMMIT a cada N registros** (`EXEC SQL COMMIT END-EXEC`) e guarde a última chave processada, para poder **reiniciar** do ponto onde parou se o job cair (*checkpoint/restart*).

---

## 5. CICS: transações online

CICS é o monitor de transações do mainframe: atende telas 3270 e, hoje, também chamadas de **APIs** (REST/JSON, via z/OS Connect) que apps e sites usam. Cada transação tem um código de 4 caracteres (ex.: `CONS`) ligado a um programa COBOL.

Diferenças em relação ao batch:

| Batch | CICS |
|---|---|
| `OPEN`/`READ`/`CLOSE` | `EXEC CICS READ FILE(...)`: o CICS gerencia os arquivos |
| `DISPLAY` / `ACCEPT` | `EXEC CICS SEND MAP` / `RECEIVE MAP` (telas definidas em **BMS**) |
| `STOP RUN` | `EXEC CICS RETURN` |
| Roda por minutos ou horas | Cada interação dura milissegundos |

### Pseudo-conversacional

Para atender milhares de usuários, o programa **não fica esperando** o usuário digitar. Ele manda a tela e **termina**, guardando o contexto numa área chamada **COMMAREA**. Quando o usuário aperta ENTER, o CICS inicia o programa de novo, já com a COMMAREA.

```cobol
       LINKAGE SECTION.
       01 DFHCOMMAREA          PIC X(100).

       PROCEDURE DIVISION.
           IF EIBCALEN = 0
      *        PRIMEIRA VEZ (SEM COMMAREA): MOSTRA A TELA VAZIA
               EXEC CICS SEND MAP('CONSMAP') MAPSET('CONSSET')
                    ERASE
               END-EXEC
           ELSE
      *        O USUARIO DIGITOU A CONTA E APERTOU ENTER
               EXEC CICS RECEIVE MAP('CONSMAP') MAPSET('CONSSET')
                    INTO(CONSMAPI)
               END-EXEC
               EXEC CICS READ FILE('CONTAS')
                    INTO(CTA-CONTA)
                    RIDFLD(CONTAI)
                    RESP(WS-RESP)
               END-EXEC
               IF WS-RESP = DFHRESP(NORMAL)
                   MOVE CTA-TITULAR TO TITULARO
                   MOVE CTA-SALDO   TO SALDOO
               ELSE
                   MOVE "CONTA NAO ENCONTRADA" TO MENSAGO
               END-IF
               EXEC CICS SEND MAP('CONSMAP') MAPSET('CONSSET')
                    FROM(CONSMAPO) DATAONLY
               END-EXEC
           END-IF

           EXEC CICS RETURN TRANSID('CONS')
                COMMAREA(WS-COMMAREA)
           END-EXEC.
```

- `EIBCALEN`: tamanho da COMMAREA recebida. `0` = primeira execução.
- `CONSMAPI` / `CONSMAPO`: estruturas de entrada/saída geradas a partir da tela BMS (o campo `CONTA` vira `CONTAI` na entrada e `CONTAO` na saída).
- `RESP(...)` + `DFHRESP(NORMAL / NOTFND / ...)`: o jeito moderno de tratar erros no CICS.
- Outros comandos comuns: `LINK` (chama outro programa e volta), `XCTL` (transfere o controle sem voltar), `WRITE`, `REWRITE`, `DELETE`, `STARTBR`/`READNEXT` (navegar num arquivo).

---

## 6. Ferramentas modernas e onde praticar de graça

O mainframe também usa ferramentas atuais:
- **VS Code** com as extensões **Zowe Explorer** (navegar em datasets, enviar jobs, ver saídas) e **IBM Z Open Editor** (realce, autocompletar e análise de COBOL, JCL e copybooks).
- **Zowe CLI**: linha de comando para o mainframe, usada em scripts e pipelines.
- **Git** e pipelines de CI/CD (com ferramentas como IBM DBB) no lugar, ou ao lado, de Endevor/ChangeMan.

Para praticar sem ter acesso a um mainframe:

| Opção | O que oferece |
|---|---|
| **GnuCOBOL** (usado neste material) | COBOL no seu computador. Ótimo para lógica, arquivos, SORT, subprogramas |
| **IBM Z Xplore** | Programa gratuito da IBM com acesso a um **z/OS de verdade** e desafios de COBOL, JCL, VSAM e DB2 |
| **COBOL Programming Course** (Open Mainframe Project, no GitHub) | Curso aberto com laboratórios usando VS Code + Zowe |
| **Hercules** + distribuições antigas do MVS | Emulador de mainframe para entusiastas (sistema antigo, mas JCL e conceitos iguais) |

---

## Revisão

1. Qual a diferença entre um PS e um PDS?
2. O que fazem os cartões `JOB`, `EXEC` e `DD`?
3. Como o programa COBOL "encontra" o arquivo real no mainframe?
4. O que significa `DISP=(NEW,CATLG,DELETE)`?
5. Para que serve o `RETURN-CODE` do programa no JCL?
6. O que significam os SQLCODEs 0, 100 e -811?
7. O que é uma transação pseudo-conversacional e por que ela é usada?

<details>
<summary>Ver respostas</summary>

1. PS é um único arquivo sequencial; PDS (ou PDSE) é uma biblioteca com vários membros (como uma pasta), usada para fontes, copybooks, JCLs e load modules.
2. `JOB` inicia o job e define atributos gerais; `EXEC` define cada passo (o programa a executar); `DD` liga cada DDNAME usado pelo programa a um dataset (ou ao spool, ou a dados em linha).
3. O `SELECT ... ASSIGN TO DDNAME` do programa precisa ter um `//DDNAME DD DSN=...` correspondente no step do JCL.
4. Criar o dataset; se o step terminar normalmente, catalogá-lo; se terminar com ABEND, apagá-lo.
5. O JCL usa o RC para decidir se os steps seguintes rodam (`COND` ou `IF/THEN`). Por convenção: 0 = ok, 4 = alerta, 8 ou mais = erro.
6. 0 = sucesso; 100 = nenhuma linha encontrada / fim do cursor; -811 = um `SELECT INTO` encontrou mais de uma linha.
7. O programa envia a tela e termina, guardando o contexto na COMMAREA; quando o usuário responde, o CICS o executa de novo. Assim nenhum recurso fica preso enquanto a pessoa lê ou digita, e o sistema atende muito mais usuários ao mesmo tempo.

</details>

---

⬅️ Anterior: [8. Intermediário](08-intermediario.md) · ➡️ Próximo: [10. Glossário, entrevista e próximos passos](10-glossario-e-entrevista.md)
