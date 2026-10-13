      ******************************************************************
      * PROGRAMA : ARQSEQ
      * OBJETIVO : LER UM ARQUIVO SEQUENCIAL DE CLIENTES, SELECIONAR OS
      *            CLIENTES COM SALDO >= 10.000,00 E GRAVAR UM
      *            RELATORIO. PADRAO "LEITURA ANTECIPADA" + FILE STATUS
      * ENTRADA  : dados/clientes.dat
      * SAIDA    : saida/clientes-premium.txt
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. ARQSEQ.

       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT ARQ-CLIENTES ASSIGN TO "dados/clientes.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-CLIENTES.
           SELECT ARQ-RELATORIO ASSIGN TO "saida/clientes-premium.txt"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-RELATORIO.

       DATA DIVISION.
       FILE SECTION.
       FD  ARQ-CLIENTES.
       01  REG-CLIENTE.
           05 CLI-CODIGO       PIC 9(5).
           05 CLI-NOME         PIC X(25).
           05 CLI-UF           PIC X(2).
           05 CLI-SALDO        PIC 9(7)V99.
           05 CLI-DATA-CAD     PIC 9(8).

       FD  ARQ-RELATORIO.
       01  REG-RELATORIO       PIC X(80).

       WORKING-STORAGE SECTION.
       01 WS-FS-CLIENTES       PIC XX.
       01 WS-FS-RELATORIO      PIC XX.

       01 WS-FIM-ARQUIVO       PIC X          VALUE "N".
          88 FIM-ARQUIVO                      VALUE "S".

       01 WS-SALDO-MINIMO      PIC 9(7)V99    VALUE 10000.00.
       01 WS-QTD-LIDOS         PIC 9(5)       VALUE 0.
       01 WS-QTD-PREMIUM       PIC 9(5)       VALUE 0.
       01 WS-TOTAL-PREMIUM     PIC 9(9)V99    VALUE 0.

      *--- LINHAS DO RELATORIO -----------------------------------------
       01 WS-CABECALHO-1.
          05 FILLER            PIC X(40)
                               VALUE "RELATORIO DE CLIENTES PREMIUM".
       01 WS-CABECALHO-2.
          05 FILLER            PIC X(8)       VALUE "CODIGO".
          05 FILLER            PIC X(27)      VALUE "NOME".
          05 FILLER            PIC X(4)       VALUE "UF".
          05 FILLER            PIC X(14)      VALUE "         SALDO".
          05 FILLER            PIC X(12)      VALUE "  CLIENTE DE".
       01 WS-TRACOS            PIC X(65)      VALUE ALL "-".
       01 WS-DETALHE.
          05 DET-CODIGO        PIC 9(5).
          05 FILLER            PIC X(3)       VALUE SPACES.
          05 DET-NOME          PIC X(25).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 DET-UF            PIC X(2).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 DET-SALDO         PIC Z,ZZZ,ZZ9.99.
          05 FILLER            PIC X(8)       VALUE SPACES.
          05 DET-ANO           PIC 9(4).
       01 WS-RODAPE.
          05 FILLER            PIC X(18)      VALUE "TOTAL CLIENTES:".
          05 ROD-QTD           PIC ZZ,ZZ9.
          05 FILLER            PIC X(13)      VALUE "  SOMA SALDO:".
          05 ROD-TOTAL         PIC ZZZ,ZZZ,ZZ9.99.

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           PERFORM 1000-INICIALIZAR
           PERFORM 2000-PROCESSAR UNTIL FIM-ARQUIVO
           PERFORM 3000-FINALIZAR
           STOP RUN.

       1000-INICIALIZAR.
           OPEN INPUT ARQ-CLIENTES
           IF WS-FS-CLIENTES NOT = "00"
               DISPLAY "ERRO AO ABRIR CLIENTES. FILE STATUS: "
                       WS-FS-CLIENTES
               STOP RUN
           END-IF
           OPEN OUTPUT ARQ-RELATORIO
           IF WS-FS-RELATORIO NOT = "00"
               DISPLAY "ERRO AO ABRIR RELATORIO. FILE STATUS: "
                       WS-FS-RELATORIO
               STOP RUN
           END-IF
           WRITE REG-RELATORIO FROM WS-CABECALHO-1
           WRITE REG-RELATORIO FROM WS-TRACOS
           WRITE REG-RELATORIO FROM WS-CABECALHO-2
           WRITE REG-RELATORIO FROM WS-TRACOS
      *    LEITURA ANTECIPADA: O LACO PRINCIPAL JA COMECA COM UM
      *    REGISTRO NA MAO (OU COM FIM-ARQUIVO LIGADO SE ESTIVER VAZIO)
           PERFORM 2100-LER-CLIENTE.

       2000-PROCESSAR.
           IF CLI-SALDO >= WS-SALDO-MINIMO
               PERFORM 2200-GRAVAR-DETALHE
           END-IF
           PERFORM 2100-LER-CLIENTE.

       2100-LER-CLIENTE.
           READ ARQ-CLIENTES
               AT END
                   SET FIM-ARQUIVO TO TRUE
               NOT AT END
                   ADD 1 TO WS-QTD-LIDOS
           END-READ.

       2200-GRAVAR-DETALHE.
           MOVE CLI-CODIGO        TO DET-CODIGO
           MOVE CLI-NOME          TO DET-NOME
           MOVE CLI-UF            TO DET-UF
           MOVE CLI-SALDO         TO DET-SALDO
           MOVE CLI-DATA-CAD(1:4) TO DET-ANO
           WRITE REG-RELATORIO FROM WS-DETALHE
           ADD 1 TO WS-QTD-PREMIUM
           ADD CLI-SALDO TO WS-TOTAL-PREMIUM.

       3000-FINALIZAR.
           MOVE WS-QTD-PREMIUM   TO ROD-QTD
           MOVE WS-TOTAL-PREMIUM TO ROD-TOTAL
           WRITE REG-RELATORIO FROM WS-TRACOS
           WRITE REG-RELATORIO FROM WS-RODAPE
           CLOSE ARQ-CLIENTES ARQ-RELATORIO
           DISPLAY "REGISTROS LIDOS   : " WS-QTD-LIDOS
           DISPLAY "CLIENTES PREMIUM  : " WS-QTD-PREMIUM
           DISPLAY "RELATORIO GERADO  : saida/clientes-premium.txt".
