      ******************************************************************
      * PROGRAMA : CALCJURO  (SUBPROGRAMA)
      * OBJETIVO : CALCULAR JUROS COMPOSTOS. RECEBE E DEVOLVE OS DADOS
      *            PELA AREA PARAM-JUROS (COPYBOOK JUROSPAR)
      *            MONTANTE = CAPITAL * (1 + TAXA) ** MESES
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. CALCJURO.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-CHAMADAS          PIC 9(5)       VALUE 0.

       LINKAGE SECTION.
       COPY JUROSPAR.

       PROCEDURE DIVISION USING PARAM-JUROS.
       0000-PRINCIPAL.
      *    A WORKING-STORAGE DO SUBPROGRAMA SOBREVIVE ENTRE AS CHAMADAS
           ADD 1 TO WS-CHAMADAS
           DISPLAY "  [CALCJURO] CHAMADA NUMERO " WS-CHAMADAS

           MOVE 0      TO PJ-MONTANTE PJ-JUROS
           MOVE SPACES TO PJ-MENSAGEM
           EVALUATE TRUE
               WHEN PJ-CAPITAL = 0
                   SET PJ-ERRO-ENTRADA TO TRUE
                   MOVE "CAPITAL DEVE SER MAIOR QUE ZERO"
                     TO PJ-MENSAGEM
               WHEN PJ-MESES = 0
                   SET PJ-ERRO-ENTRADA TO TRUE
                   MOVE "MESES DEVE SER MAIOR QUE ZERO"
                     TO PJ-MENSAGEM
               WHEN OTHER
                   COMPUTE PJ-MONTANTE ROUNDED =
                       PJ-CAPITAL * (1 + PJ-TAXA-MENSAL) ** PJ-MESES
                   COMPUTE PJ-JUROS = PJ-MONTANTE - PJ-CAPITAL
                   SET PJ-OK TO TRUE
                   MOVE "CALCULO EFETUADO" TO PJ-MENSAGEM
           END-EVALUATE

           GOBACK.
