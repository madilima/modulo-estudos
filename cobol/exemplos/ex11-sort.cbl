      ******************************************************************
      * PROGRAMA : ORDENA
      * OBJETIVO : SORT COM INPUT PROCEDURE (FILTRA ANTES DE ORDENAR)
      *            E OUTPUT PROCEDURE (TRATA CADA REGISTRO ORDENADO).
      *            ORDEM: UF CRESCENTE, SALDO DECRESCENTE
      * ENTRADA  : dados/clientes.dat
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. ORDENA.

       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT ARQ-CLIENTES ASSIGN TO "dados/clientes.dat"
               ORGANIZATION IS LINE SEQUENTIAL.
           SELECT ARQ-SORT ASSIGN TO "SORTWORK".

       DATA DIVISION.
       FILE SECTION.
       FD  ARQ-CLIENTES.
       01  REG-CLIENTE.
           05 CLI-CODIGO       PIC 9(5).
           05 CLI-NOME         PIC X(25).
           05 CLI-UF           PIC X(2).
           05 CLI-SALDO        PIC 9(7)V99.
           05 CLI-DATA-CAD     PIC 9(8).

      * SD = SORT DESCRIPTION: O ARQUIVO DE TRABALHO DO SORT
       SD  ARQ-SORT.
       01  REG-SORT.
           05 SRT-CODIGO       PIC 9(5).
           05 SRT-NOME         PIC X(25).
           05 SRT-UF           PIC X(2).
           05 SRT-SALDO        PIC 9(7)V99.
           05 SRT-DATA-CAD     PIC 9(8).

       WORKING-STORAGE SECTION.
       01 WS-FIM               PIC X.
          88 FIM-ARQUIVO                      VALUE "S".
       01 WS-DESCARTADOS       PIC 9(3)       VALUE 0.
       01 WS-ED-SALDO          PIC Z,ZZZ,ZZ9.99.

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           SORT ARQ-SORT
               ON ASCENDING  KEY SRT-UF
               ON DESCENDING KEY SRT-SALDO
               INPUT PROCEDURE  IS 1000-SELECIONAR
               OUTPUT PROCEDURE IS 2000-LISTAR
           DISPLAY "DESCARTADOS (SALDO < 1.000,00): " WS-DESCARTADOS
           STOP RUN.

      *----------------------------------------------------------------
      * INPUT PROCEDURE: LE O ARQUIVO E ENTREGA (RELEASE) AO SORT SO OS
      * REGISTROS QUE INTERESSAM
      *----------------------------------------------------------------
       1000-SELECIONAR.
           OPEN INPUT ARQ-CLIENTES
           MOVE "N" TO WS-FIM
           PERFORM UNTIL FIM-ARQUIVO
               READ ARQ-CLIENTES
                   AT END
                       SET FIM-ARQUIVO TO TRUE
                   NOT AT END
                       IF CLI-SALDO >= 1000.00
                           RELEASE REG-SORT FROM REG-CLIENTE
                       ELSE
                           ADD 1 TO WS-DESCARTADOS
                       END-IF
               END-READ
           END-PERFORM
           CLOSE ARQ-CLIENTES.

      *----------------------------------------------------------------
      * OUTPUT PROCEDURE: RECEBE (RETURN) OS REGISTROS JA ORDENADOS
      *----------------------------------------------------------------
       2000-LISTAR.
           DISPLAY "UF  SALDO         NOME"
           MOVE "N" TO WS-FIM
           PERFORM UNTIL FIM-ARQUIVO
               RETURN ARQ-SORT
                   AT END
                       SET FIM-ARQUIVO TO TRUE
                   NOT AT END
                       MOVE SRT-SALDO TO WS-ED-SALDO
                       DISPLAY SRT-UF "  " WS-ED-SALDO "  " SRT-NOME
               END-RETURN
           END-PERFORM.
