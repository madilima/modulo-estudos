      ******************************************************************
      * COPYBOOK : CONTA
      * OBJETIVO : LAYOUT DO CADASTRO DE CONTAS CORRENTES (LRECL 53)
      *            ARQUIVO ORDENADO PELO NUMERO DA CONTA
      ******************************************************************
       01 CTA-CONTA.
          05 CTA-NUMERO        PIC 9(6).
          05 CTA-TITULAR       PIC X(25).
          05 CTA-STATUS        PIC X.
             88 CTA-ATIVA                     VALUE "A".
             88 CTA-BLOQUEADA                 VALUE "B".
      *   SINAL SEPARADO NA FRENTE (+/-): DEIXA O ARQUIVO LEGIVEL
          05 CTA-SALDO         PIC S9(9)V99
                               SIGN IS LEADING SEPARATE.
          05 CTA-LIMITE        PIC 9(7)V99.
