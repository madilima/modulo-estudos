      ******************************************************************
      * COPYBOOK : JUROSPAR
      * OBJETIVO : AREA DE COMUNICACAO ENTRE O PROGRAMA CHAMADOR E O
      *            SUBPROGRAMA CALCJURO. OS DOIS LADOS FAZEM COPY DESTE
      *            MESMO ARQUIVO, ENTAO O LAYOUT NUNCA FICA DIFERENTE.
      ******************************************************************
       01 PARAM-JUROS.
          05 PJ-CAPITAL        PIC 9(9)V99.
          05 PJ-TAXA-MENSAL    PIC 9V9(6).
          05 PJ-MESES          PIC 9(3).
          05 PJ-MONTANTE       PIC 9(11)V99.
          05 PJ-JUROS          PIC 9(11)V99.
          05 PJ-RETORNO        PIC 99.
             88 PJ-OK                         VALUE 0.
             88 PJ-ERRO-ENTRADA               VALUE 8.
          05 PJ-MENSAGEM       PIC X(40).
