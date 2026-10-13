      ******************************************************************
      * PROGRAMA : VALIDMOV  (SUBPROGRAMA)
      * SISTEMA  : PROCESSAMENTO BANCARIO (MINI PROJETO 2)
      * OBJETIVO : VALIDAR OS CAMPOS DE UM MOVIMENTO, SEM OLHAR A CONTA.
      *            REGRAS QUE DEPENDEM DA CONTA (EXISTE? BLOQUEADA?
      *            TEM SALDO?) FICAM NO PROGRAMA PRINCIPAL.
      *
      * CHAMADA  : CALL "VALIDMOV" USING <MOVIMENTO> VR-RETORNO
      *
      * CODIGOS  : 00 = OK
      *            10 = TIPO INVALIDO       20 = VALOR NAO NUMERICO
      *            21 = VALOR ZERADO        30 = DATA INVALIDA
      *            31 = HORA INVALIDA
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. VALIDMOV.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-HORA.
          05 WS-HH             PIC 99.
          05 WS-MM             PIC 99.
          05 WS-SS             PIC 99.

       LINKAGE SECTION.
       COPY MOVTO REPLACING ==:MV:== BY ==LK==.
       COPY VALIDRET.

       PROCEDURE DIVISION USING LK-MOVIMENTO VR-RETORNO.
       0000-PRINCIPAL.
           MOVE 0      TO VR-CODIGO
           MOVE SPACES TO VR-MENSAGEM
           MOVE LK-HORA TO WS-HORA

      *    O EVALUATE PARA NO PRIMEIRO ERRO ENCONTRADO
           EVALUATE TRUE
               WHEN NOT LK-TIPO-VALIDO
                   MOVE 10 TO VR-CODIGO
                   MOVE "TIPO DE MOVIMENTO INVALIDO" TO VR-MENSAGEM
               WHEN LK-VALOR NOT NUMERIC
                   MOVE 20 TO VR-CODIGO
                   MOVE "VALOR NAO NUMERICO" TO VR-MENSAGEM
               WHEN LK-VALOR = ZERO
                   MOVE 21 TO VR-CODIGO
                   MOVE "VALOR ZERADO" TO VR-MENSAGEM
               WHEN LK-DATA NOT NUMERIC
                   MOVE 30 TO VR-CODIGO
                   MOVE "DATA INVALIDA" TO VR-MENSAGEM
               WHEN FUNCTION TEST-DATE-YYYYMMDD(LK-DATA) NOT = 0
                   MOVE 30 TO VR-CODIGO
                   MOVE "DATA INVALIDA" TO VR-MENSAGEM
               WHEN WS-HORA NOT NUMERIC
                   MOVE 31 TO VR-CODIGO
                   MOVE "HORA INVALIDA" TO VR-MENSAGEM
               WHEN WS-HH > 23 OR WS-MM > 59 OR WS-SS > 59
                   MOVE 31 TO VR-CODIGO
                   MOVE "HORA INVALIDA" TO VR-MENSAGEM
           END-EVALUATE

           GOBACK.
