      ******************************************************************
      * PROGRAMA : TIPDADOS
      * OBJETIVO : PIC, TRUNCAMENTO, CAMPOS EDITADOS, GRUPOS,
      *            REDEFINES E NIVEL 88
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. TIPDADOS.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
      *--- CAMPOS SIMPLES ----------------------------------------------
       01 WS-IDADE             PIC 9(3)       VALUE 35.
       01 WS-NOME              PIC X(10)      VALUE "ANA".
       01 WS-SALDO             PIC S9(5)V99   VALUE -1234.56.

      *--- PARA MOSTRAR TRUNCAMENTO ------------------------------------
       01 WS-NUMERO-GRANDE     PIC 9(5)       VALUE 12345.
       01 WS-TRES-DIGITOS      PIC 9(3).
       01 WS-TEXTO-GRANDE      PIC X(6)       VALUE "ABCDEF".
       01 WS-TRES-LETRAS       PIC X(3).
       01 WS-COM-DECIMAIS      PIC 9(3)V99    VALUE 123.45.
       01 WS-SEM-DECIMAIS      PIC 9(3).

      *--- CAMPOS EDITADOS (SO SERVEM PARA EXIBIR/IMPRIMIR) ------------
       01 WS-ED-ZEROS          PIC ZZ,ZZ9.99.
       01 WS-ED-SINAL          PIC --,--9.99.
       01 WS-ED-MOEDA          PIC $$$,$$9.99.
       01 WS-ED-CHEQUE         PIC ***,**9.99.
       01 WS-ED-CREDITO        PIC ZZ,ZZ9.99CR.
       01 WS-ED-DATA           PIC 99/99/9999.

      *--- ITEM DE GRUPO (ESTRUTURA) -----------------------------------
       01 WS-CLIENTE.
          05 WS-CLI-CODIGO     PIC 9(5)       VALUE 123.
          05 WS-CLI-NOME       PIC X(15)      VALUE "JOAO DA SILVA".
          05 WS-CLI-ENDERECO.
             10 WS-CLI-CIDADE  PIC X(10)      VALUE "SAO PAULO".
             10 WS-CLI-UF      PIC X(2)       VALUE "SP".

      *--- REDEFINES: A MESMA MEMORIA VISTA DE DUAS FORMAS -------------
       01 WS-DATA-NUM          PIC 9(8)       VALUE 20261013.
       01 WS-DATA-PARTES REDEFINES WS-DATA-NUM.
          05 WS-ANO            PIC 9(4).
          05 WS-MES            PIC 9(2).
          05 WS-DIA            PIC 9(2).
       01 WS-DATA-DDMMAAAA     PIC 9(8).

      *--- NIVEL 88: NOMES PARA VALORES (CONDICOES) --------------------
       01 WS-ESTADO-CIVIL      PIC X          VALUE "C".
          88 SOLTEIRO                         VALUE "S".
          88 CASADO                           VALUE "C".
          88 ESTADO-CIVIL-VALIDO              VALUE "S" "C" "D" "V".

       PROCEDURE DIVISION.
           DISPLAY "--- CAMPOS SIMPLES ---"
           DISPLAY "IDADE   : [" WS-IDADE "]"
           DISPLAY "NOME    : [" WS-NOME "]"
           DISPLAY "SALDO   : [" WS-SALDO "]"

           DISPLAY "--- TRUNCAMENTO ---"
           MOVE WS-NUMERO-GRANDE TO WS-TRES-DIGITOS
           DISPLAY "12345  EM PIC 9(3) -> [" WS-TRES-DIGITOS "]"
           MOVE WS-TEXTO-GRANDE TO WS-TRES-LETRAS
           DISPLAY "ABCDEF EM PIC X(3) -> [" WS-TRES-LETRAS "]"
           MOVE WS-COM-DECIMAIS TO WS-SEM-DECIMAIS
           DISPLAY "123.45 EM PIC 9(3) -> [" WS-SEM-DECIMAIS "]"

           DISPLAY "--- CAMPOS EDITADOS ---"
           MOVE 1234.5 TO WS-ED-ZEROS
           DISPLAY "ZZ,ZZ9.99    -> [" WS-ED-ZEROS "]"
           MOVE 7 TO WS-ED-ZEROS
           DISPLAY "ZZ,ZZ9.99    -> [" WS-ED-ZEROS "]"
           MOVE WS-SALDO TO WS-ED-SINAL
           DISPLAY "--,--9.99    -> [" WS-ED-SINAL "]"
           MOVE 1234.5 TO WS-ED-MOEDA
           DISPLAY "$$$,$$9.99   -> [" WS-ED-MOEDA "]"
           MOVE 1234.5 TO WS-ED-CHEQUE
           DISPLAY "***,**9.99   -> [" WS-ED-CHEQUE "]"
           MOVE WS-SALDO TO WS-ED-CREDITO
           DISPLAY "ZZ,ZZ9.99CR  -> [" WS-ED-CREDITO "]"

           DISPLAY "--- ITEM DE GRUPO ---"
           DISPLAY "GRUPO INTEIRO : [" WS-CLIENTE "]"
           DISPLAY "SO O ENDERECO : [" WS-CLI-ENDERECO "]"
           DISPLAY "SO A UF       : [" WS-CLI-UF "]"

           DISPLAY "--- REDEFINES ---"
           DISPLAY "DATA (AAAAMMDD): " WS-DATA-NUM
           DISPLAY "ANO: " WS-ANO "  MES: " WS-MES "  DIA: " WS-DIA
           COMPUTE WS-DATA-DDMMAAAA =
                   WS-DIA * 1000000 + WS-MES * 10000 + WS-ANO
           MOVE WS-DATA-DDMMAAAA TO WS-ED-DATA
           DISPLAY "DATA EDITADA  : " WS-ED-DATA

           DISPLAY "--- NIVEL 88 ---"
           IF CASADO
               DISPLAY "ESTADO CIVIL: CASADO"
           END-IF
           SET SOLTEIRO TO TRUE
           DISPLAY "DEPOIS DO SET SOLTEIRO TO TRUE: " WS-ESTADO-CIVIL
           MOVE "X" TO WS-ESTADO-CIVIL
           IF NOT ESTADO-CIVIL-VALIDO
               DISPLAY "VALOR 'X' E INVALIDO PARA ESTADO CIVIL"
           END-IF

           STOP RUN.
