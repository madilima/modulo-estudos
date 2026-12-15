      ******************************************************************
      * PROGRAMA : FLUXO
      * OBJETIVO : IF, EVALUATE, NIVEL 88 E AS FORMAS DE PERFORM
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. FLUXO.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-NOTA              PIC 99V9.
       01 WS-FREQUENCIA        PIC 999.
       01 WS-CONCEITO          PIC X.
          88 CONCEITO-APROVADO          VALUE "A" "B" "C".
       01 WS-SITUACAO          PIC X(20).
       01 WS-ED-NOTA           PIC Z9.9.

       01 WS-I                 PIC 99.
       01 WS-J                 PIC 99.
       01 WS-RESULTADO         PIC 999.
       01 WS-CONTADOR          PIC 9          VALUE 0.

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           DISPLAY "=== 1. IF / EVALUATE: AVALIACAO DE ALUNOS ==="
           MOVE 9.5 TO WS-NOTA
           MOVE 100 TO WS-FREQUENCIA
           PERFORM 1000-AVALIAR-ALUNO
           MOVE 6.8 TO WS-NOTA
           MOVE 90  TO WS-FREQUENCIA
           PERFORM 1000-AVALIAR-ALUNO
           MOVE 8.0 TO WS-NOTA
           MOVE 60  TO WS-FREQUENCIA
           PERFORM 1000-AVALIAR-ALUNO
           MOVE 3.2 TO WS-NOTA
           MOVE 80  TO WS-FREQUENCIA
           PERFORM 1000-AVALIAR-ALUNO

           DISPLAY "=== 2. PERFORM N TIMES ==="
           PERFORM 3 TIMES
               ADD 1 TO WS-CONTADOR
               DISPLAY "EXECUCAO NUMERO " WS-CONTADOR
           END-PERFORM

           DISPLAY "=== 3. PERFORM UNTIL (CONTAGEM REGRESSIVA) ==="
           MOVE 5 TO WS-I
           PERFORM UNTIL WS-I = 0
               DISPLAY WS-I "... " WITH NO ADVANCING
               SUBTRACT 1 FROM WS-I
           END-PERFORM
           DISPLAY "FIM!"

           DISPLAY "=== 4. PERFORM VARYING (TABUADA DO 7) ==="
           PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 10
               COMPUTE WS-RESULTADO = 7 * WS-I
               DISPLAY "7 X " WS-I " = " WS-RESULTADO
           END-PERFORM

           DISPLAY "=== 5. PERFORM VARYING ... AFTER (ANINHADO) ==="
           PERFORM 2000-MOSTRAR-CELULA
               VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 3
                 AFTER WS-J FROM 1 BY 1 UNTIL WS-J > 3

           STOP RUN.

      *----------------------------------------------------------------
      * DEFINE O CONCEITO PELA NOTA E A SITUACAO PELA NOTA + FREQUENCIA
      *----------------------------------------------------------------
       1000-AVALIAR-ALUNO.
           EVALUATE TRUE
               WHEN WS-NOTA >= 9
                   MOVE "A" TO WS-CONCEITO
               WHEN WS-NOTA >= 7
                   MOVE "B" TO WS-CONCEITO
               WHEN WS-NOTA >= 5
                   MOVE "C" TO WS-CONCEITO
               WHEN OTHER
                   MOVE "D" TO WS-CONCEITO
           END-EVALUATE

           IF WS-FREQUENCIA < 75
               MOVE "REPROVADO POR FALTA" TO WS-SITUACAO
           ELSE
               IF CONCEITO-APROVADO
                   MOVE "APROVADO" TO WS-SITUACAO
               ELSE
                   MOVE "REPROVADO POR NOTA" TO WS-SITUACAO
               END-IF
           END-IF

           MOVE WS-NOTA TO WS-ED-NOTA
           DISPLAY "NOTA " WS-ED-NOTA "  FREQ " WS-FREQUENCIA
                   "%  CONCEITO " WS-CONCEITO "  -> " WS-SITUACAO.

       2000-MOSTRAR-CELULA.
           COMPUTE WS-RESULTADO = WS-I * WS-J
           DISPLAY "(" WS-I "," WS-J ") = " WS-RESULTADO.
