      ******************************************************************
      * PROGRAMA : ARQIDX
      * OBJETIVO : CRUD EM ARQUIVO INDEXADO (EQUIVALENTE AO VSAM KSDS)
      *            1) CARREGA O INDEXADO A PARTIR DO SEQUENCIAL
      *            2) CONSULTA POR CHAVE (READ ... KEY / INVALID KEY)
      *            3) ALTERA (REWRITE) E EXCLUI (DELETE)
      *            4) LISTA EM ORDEM A PARTIR DE UMA CHAVE (START)
      * ENTRADA  : dados/clientes.dat
      * SAIDA    : saida/clientes.idx
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. ARQIDX.

       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT ARQ-SEQUENCIAL ASSIGN TO "dados/clientes.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-SEQ.
           SELECT ARQ-INDEXADO ASSIGN TO "saida/clientes.idx"
               ORGANIZATION IS INDEXED
               ACCESS MODE IS DYNAMIC
               RECORD KEY IS IDX-CODIGO
               FILE STATUS IS WS-FS-IDX.

       DATA DIVISION.
       FILE SECTION.
       FD  ARQ-SEQUENCIAL.
       01  REG-SEQUENCIAL      PIC X(49).

       FD  ARQ-INDEXADO.
       01  REG-INDEXADO.
           05 IDX-CODIGO       PIC 9(5).
           05 IDX-NOME         PIC X(25).
           05 IDX-UF           PIC X(2).
           05 IDX-SALDO        PIC 9(7)V99.
           05 IDX-DATA-CAD     PIC 9(8).

       WORKING-STORAGE SECTION.
       01 WS-FS-SEQ            PIC XX.
       01 WS-FS-IDX            PIC XX.
       01 WS-FIM               PIC X.
          88 FIM-ARQUIVO                      VALUE "S".
       01 WS-QTD-CARREGADOS    PIC 9(5)       VALUE 0.
       01 WS-ED-SALDO          PIC Z,ZZZ,ZZ9.99.

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           PERFORM 1000-CARREGAR
           OPEN I-O ARQ-INDEXADO
           PERFORM 2000-CONSULTAR
           PERFORM 3000-ALTERAR
           PERFORM 4000-EXCLUIR
           PERFORM 5000-LISTAR-A-PARTIR
           CLOSE ARQ-INDEXADO
           STOP RUN.

       1000-CARREGAR.
           DISPLAY "=== 1) CARGA DO ARQUIVO INDEXADO ==="
           OPEN INPUT  ARQ-SEQUENCIAL
           OPEN OUTPUT ARQ-INDEXADO
           MOVE "N" TO WS-FIM
           PERFORM UNTIL FIM-ARQUIVO
               READ ARQ-SEQUENCIAL
                   AT END
                       SET FIM-ARQUIVO TO TRUE
                   NOT AT END
                       MOVE REG-SEQUENCIAL TO REG-INDEXADO
                       WRITE REG-INDEXADO
                           INVALID KEY
                               DISPLAY "CHAVE DUPLICADA: " IDX-CODIGO
                           NOT INVALID KEY
                               ADD 1 TO WS-QTD-CARREGADOS
                       END-WRITE
               END-READ
           END-PERFORM
           CLOSE ARQ-SEQUENCIAL ARQ-INDEXADO
           DISPLAY "REGISTROS CARREGADOS: " WS-QTD-CARREGADOS.

       2000-CONSULTAR.
           DISPLAY " "
           DISPLAY "=== 2) CONSULTA POR CHAVE ==="
           MOVE 7 TO IDX-CODIGO
           PERFORM 2100-LER-POR-CHAVE
           MOVE 99 TO IDX-CODIGO
           PERFORM 2100-LER-POR-CHAVE.

       2100-LER-POR-CHAVE.
           READ ARQ-INDEXADO
               KEY IS IDX-CODIGO
               INVALID KEY
                   DISPLAY "CLIENTE " IDX-CODIGO " NAO ENCONTRADO"
                           " (FILE STATUS " WS-FS-IDX ")"
               NOT INVALID KEY
                   MOVE IDX-SALDO TO WS-ED-SALDO
                   DISPLAY "CLIENTE " IDX-CODIGO ": " IDX-NOME
                           " SALDO " WS-ED-SALDO
           END-READ.

       3000-ALTERAR.
           DISPLAY " "
           DISPLAY "=== 3) ALTERACAO (READ + REWRITE) ==="
           MOVE 2 TO IDX-CODIGO
           READ ARQ-INDEXADO
               INVALID KEY
                   DISPLAY "CLIENTE 2 NAO ENCONTRADO"
               NOT INVALID KEY
                   ADD 1000.00 TO IDX-SALDO
                   REWRITE REG-INDEXADO
                       INVALID KEY
                           DISPLAY "ERRO NO REWRITE: " WS-FS-IDX
                   END-REWRITE
                   MOVE IDX-SALDO TO WS-ED-SALDO
                   DISPLAY "NOVO SALDO DO CLIENTE 2: " WS-ED-SALDO
           END-READ.

       4000-EXCLUIR.
           DISPLAY " "
           DISPLAY "=== 4) EXCLUSAO (DELETE) ==="
           MOVE 4 TO IDX-CODIGO
           DELETE ARQ-INDEXADO
               INVALID KEY
                   DISPLAY "CLIENTE 4 NAO ENCONTRADO"
               NOT INVALID KEY
                   DISPLAY "CLIENTE 4 EXCLUIDO"
           END-DELETE.

       5000-LISTAR-A-PARTIR.
           DISPLAY " "
           DISPLAY "=== 5) LISTAGEM A PARTIR DA CHAVE 3 (START) ==="
           MOVE 3 TO IDX-CODIGO
           START ARQ-INDEXADO KEY IS >= IDX-CODIGO
               INVALID KEY
                   DISPLAY "NENHUM REGISTRO A PARTIR DA CHAVE"
           END-START
           MOVE "N" TO WS-FIM
           PERFORM UNTIL FIM-ARQUIVO
               READ ARQ-INDEXADO NEXT RECORD
                   AT END
                       SET FIM-ARQUIVO TO TRUE
                   NOT AT END
                       DISPLAY IDX-CODIGO " " IDX-NOME " " IDX-UF
               END-READ
           END-PERFORM.
