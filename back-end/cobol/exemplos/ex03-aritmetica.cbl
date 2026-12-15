      ******************************************************************
      * PROGRAMA : ARITMET
      * OBJETIVO : ADD, SUBTRACT, MULTIPLY, DIVIDE, COMPUTE, ROUNDED,
      *            ON SIZE ERROR E FUNCOES INTRINSECAS
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. ARITMET.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-A                 PIC 9(5)V99    VALUE 100.
       01 WS-B                 PIC 9(5)V99    VALUE 30.
       01 WS-RESULTADO         PIC 9(5)V99.
       01 WS-QUOCIENTE         PIC 9(5).
       01 WS-RESTO             PIC 9(5).
       01 WS-PEQUENO           PIC 9(2).
       01 WS-DIVISOR           PIC 9          VALUE 0.
       01 WS-SOMA-DECIMAL      PIC 9V9(2)     VALUE 0.
       01 WS-ARREDONDADO       PIC 9(3)V99.
       01 WS-TRUNCADO          PIC 9(3)V99.
       01 WS-ED                PIC ZZ,ZZ9.99.
       01 WS-HOJE              PIC 9(8).
       01 WS-DIAS              PIC S9(7).

       PROCEDURE DIVISION.
           DISPLAY "--- VERBOS ARITMETICOS ---"
           ADD WS-A WS-B GIVING WS-RESULTADO
           MOVE WS-RESULTADO TO WS-ED
           DISPLAY "ADD 100 30 GIVING        = " WS-ED

           SUBTRACT WS-B FROM WS-A GIVING WS-RESULTADO
           MOVE WS-RESULTADO TO WS-ED
           DISPLAY "SUBTRACT 30 FROM 100     = " WS-ED

           MULTIPLY WS-A BY WS-B GIVING WS-RESULTADO
           MOVE WS-RESULTADO TO WS-ED
           DISPLAY "MULTIPLY 100 BY 30       = " WS-ED

           DIVIDE WS-A BY WS-B GIVING WS-QUOCIENTE
               REMAINDER WS-RESTO
           DISPLAY "DIVIDE 100 BY 30         = " WS-QUOCIENTE
                   " RESTO " WS-RESTO

           ADD 5 TO WS-A
           MOVE WS-A TO WS-ED
           DISPLAY "ADD 5 TO A (A MUDA!)     = " WS-ED

           COMPUTE WS-RESULTADO = (WS-A + WS-B) * 2 / 5
           MOVE WS-RESULTADO TO WS-ED
           DISPLAY "COMPUTE (105 + 30)*2/5   = " WS-ED

           DISPLAY "--- ROUNDED x TRUNCAMENTO ---"
           COMPUTE WS-TRUNCADO = 10 / 3 * 2
           COMPUTE WS-ARREDONDADO ROUNDED = 10 / 3 * 2
           DISPLAY "10/3*2 SEM ROUNDED       = " WS-TRUNCADO
           DISPLAY "10/3*2 COM ROUNDED       = " WS-ARREDONDADO

           DISPLAY "--- ON SIZE ERROR ---"
           COMPUTE WS-PEQUENO = 99 + 1
               ON SIZE ERROR
                   DISPLAY "ESTOUROU! 100 NAO CABE EM PIC 9(2)"
               NOT ON SIZE ERROR
                   DISPLAY "RESULTADO: " WS-PEQUENO
           END-COMPUTE
           DIVIDE 10 BY WS-DIVISOR GIVING WS-PEQUENO
               ON SIZE ERROR
                   DISPLAY "DIVISAO POR ZERO CAPTURADA"
           END-DIVIDE

           DISPLAY "--- ARITMETICA DECIMAL EXATA ---"
           ADD 0.10 TO WS-SOMA-DECIMAL
           ADD 0.20 TO WS-SOMA-DECIMAL
           DISPLAY "0.10 + 0.20 = " WS-SOMA-DECIMAL
           IF WS-SOMA-DECIMAL = 0.30
               DISPLAY "IGUAL A 0.30 (SEM ERRO DE PONTO FLUTUANTE)"
           END-IF

           DISPLAY "--- FUNCOES INTRINSECAS ---"
           DISPLAY "MOD(17, 5)        = " FUNCTION MOD(17, 5)
           DISPLAY "MAX(3, 9, 4)      = " FUNCTION MAX(3, 9, 4)
           DISPLAY "SQRT(144)         = " FUNCTION SQRT(144)
           DISPLAY "UPPER-CASE        = " FUNCTION UPPER-CASE("cobol")
           DISPLAY "REVERSE           = " FUNCTION REVERSE("COBOL")
           DISPLAY "LENGTH DE WS-ED   = " FUNCTION LENGTH(WS-ED)
           MOVE FUNCTION CURRENT-DATE(1:8) TO WS-HOJE
           DISPLAY "DATA DE HOJE      = " WS-HOJE
           COMPUTE WS-DIAS = FUNCTION INTEGER-OF-DATE(20261225)
                           - FUNCTION INTEGER-OF-DATE(WS-HOJE)
           DISPLAY "DIAS ATE 25/12/2026 = " WS-DIAS

           STOP RUN.
