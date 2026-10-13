      ******************************************************************
      * PROGRAMA : FINANC
      * OBJETIVO : SIMULAR UM FINANCIAMENTO PELA TABELA PRICE
      *            (PARCELAS FIXAS) E MOSTRAR A EVOLUCAO DO SALDO
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. FINANC.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-VALOR-FINANCIADO  PIC 9(7)V99    VALUE 10000.00.
       01 WS-TAXA-MENSAL       PIC 9V9(6)     VALUE 0.015.
       01 WS-QTD-PARCELAS      PIC 9(3)       VALUE 12.

       01 WS-PARCELA           PIC 9(7)V99.
       01 WS-SALDO-DEVEDOR     PIC 9(7)V99.
       01 WS-JUROS             PIC 9(7)V99.
       01 WS-AMORTIZACAO       PIC 9(7)V99.
       01 WS-VALOR-PAGO        PIC 9(7)V99.
       01 WS-TOTAL-PAGO        PIC 9(9)V99    VALUE 0.
       01 WS-TOTAL-JUROS       PIC 9(9)V99    VALUE 0.
       01 WS-N                 PIC 9(3).

       01 WS-ED-N              PIC ZZ9.
       01 WS-ED-PARCELA        PIC ZZZ,ZZ9.99.
       01 WS-ED-JUROS          PIC ZZZ,ZZ9.99.
       01 WS-ED-AMORT          PIC ZZZ,ZZ9.99.
       01 WS-ED-SALDO          PIC ZZZ,ZZ9.99.
       01 WS-ED-TAXA           PIC Z9.99.

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           PERFORM 1000-CALCULAR-PARCELA
           PERFORM 2000-MOSTRAR-CABECALHO
           MOVE WS-VALOR-FINANCIADO TO WS-SALDO-DEVEDOR
           PERFORM 3000-CALCULAR-MES
               VARYING WS-N FROM 1 BY 1
               UNTIL WS-N > WS-QTD-PARCELAS
           PERFORM 4000-MOSTRAR-TOTAIS
           STOP RUN.

      *----------------------------------------------------------------
      * PMT = PV * I / (1 - (1 + I) ** -N)
      *----------------------------------------------------------------
       1000-CALCULAR-PARCELA.
           COMPUTE WS-PARCELA ROUNDED =
               WS-VALOR-FINANCIADO * WS-TAXA-MENSAL
               / (1 - (1 + WS-TAXA-MENSAL) ** (- WS-QTD-PARCELAS)).

       2000-MOSTRAR-CABECALHO.
           MOVE WS-VALOR-FINANCIADO TO WS-ED-SALDO
           COMPUTE WS-ED-TAXA = WS-TAXA-MENSAL * 100
           MOVE WS-QTD-PARCELAS TO WS-ED-N
           MOVE WS-PARCELA TO WS-ED-PARCELA
           DISPLAY "VALOR FINANCIADO: " WS-ED-SALDO
           DISPLAY "TAXA MENSAL     : " WS-ED-TAXA "%"
           DISPLAY "PARCELAS        : " WS-ED-N
           DISPLAY "VALOR DA PARCELA: " WS-ED-PARCELA
           DISPLAY " "
           DISPLAY "MES     PARCELA       JUROS  AMORTIZACAO"
                   "       SALDO"
           DISPLAY "--- ----------- ----------- -----------"
                   " -----------".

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
           COMPUTE WS-VALOR-PAGO = WS-JUROS + WS-AMORTIZACAO
           SUBTRACT WS-AMORTIZACAO FROM WS-SALDO-DEVEDOR
           ADD WS-VALOR-PAGO TO WS-TOTAL-PAGO
           ADD WS-JUROS      TO WS-TOTAL-JUROS

           MOVE WS-N             TO WS-ED-N
           MOVE WS-VALOR-PAGO    TO WS-ED-PARCELA
           MOVE WS-JUROS         TO WS-ED-JUROS
           MOVE WS-AMORTIZACAO   TO WS-ED-AMORT
           MOVE WS-SALDO-DEVEDOR TO WS-ED-SALDO
           DISPLAY WS-ED-N " " WS-ED-PARCELA "  " WS-ED-JUROS
                   "  " WS-ED-AMORT "  " WS-ED-SALDO.

       4000-MOSTRAR-TOTAIS.
           MOVE WS-TOTAL-PAGO  TO WS-ED-PARCELA
           MOVE WS-TOTAL-JUROS TO WS-ED-JUROS
           DISPLAY " "
           DISPLAY "TOTAL PAGO : " WS-ED-PARCELA
           DISPLAY "TOTAL JUROS: " WS-ED-JUROS.
