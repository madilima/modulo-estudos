      ******************************************************************
      * PROGRAMA : PRINCIP
      * OBJETIVO : CHAMAR O SUBPROGRAMA CALCJURO (CALL ... USING),
      *            COMPARTILHANDO O LAYOUT VIA COPYBOOK
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. PRINCIP.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       COPY JUROSPAR.

       01 WS-ED-VALOR          PIC ZZ,ZZZ,ZZ9.99.

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           DISPLAY "SIMULACAO 1: R$ 1.000,00 A 1% AO MES POR 12 MESES"
           MOVE 1000.00  TO PJ-CAPITAL
           MOVE 0.01     TO PJ-TAXA-MENSAL
           MOVE 12       TO PJ-MESES
           PERFORM 1000-CHAMAR-CALCULO

           DISPLAY "SIMULACAO 2: R$ 5.000,00 A 0,8% AO MES POR 60 MESES"
           MOVE 5000.00  TO PJ-CAPITAL
           MOVE 0.008    TO PJ-TAXA-MENSAL
           MOVE 60       TO PJ-MESES
           PERFORM 1000-CHAMAR-CALCULO

           DISPLAY "SIMULACAO 3: DADOS INVALIDOS (0 MESES)"
           MOVE 0        TO PJ-MESES
           PERFORM 1000-CHAMAR-CALCULO

           STOP RUN.

       1000-CHAMAR-CALCULO.
           CALL "CALCJURO" USING PARAM-JUROS
           IF PJ-OK
               MOVE PJ-MONTANTE TO WS-ED-VALOR
               DISPLAY "  MONTANTE: " WS-ED-VALOR
               MOVE PJ-JUROS TO WS-ED-VALOR
               DISPLAY "  JUROS   : " WS-ED-VALOR
           ELSE
               DISPLAY "  ERRO " PJ-RETORNO ": " PJ-MENSAGEM
           END-IF.
