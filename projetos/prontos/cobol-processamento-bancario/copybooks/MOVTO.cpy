      ******************************************************************
      * COPYBOOK : MOVTO
      * OBJETIVO : LAYOUT DO MOVIMENTO (TRANSACAO) DE CONTA (LRECL 50)
      *
      * USO COM REPLACING - O MESMO LAYOUT COM PREFIXOS DIFERENTES:
      *     COPY MOVTO REPLACING ==:MV:== BY ==MOV==.  -> MOV-CONTA ...
      *     COPY MOVTO REPLACING ==:MV:== BY ==SRT==.  -> SRT-CONTA ...
      ******************************************************************
       01 :MV:-MOVIMENTO.
          05 :MV:-CONTA        PIC 9(6).
          05 :MV:-DATA         PIC 9(8).
          05 :MV:-HORA         PIC 9(6).
          05 :MV:-TIPO         PIC X.
             88 :MV:-DEPOSITO                 VALUE "D".
             88 :MV:-SAQUE                    VALUE "S".
             88 :MV:-TARIFA                   VALUE "T".
             88 :MV:-TIPO-VALIDO              VALUE "D" "S" "T".
          05 :MV:-VALOR        PIC 9(7)V99.
          05 :MV:-DESCRICAO    PIC X(20).
