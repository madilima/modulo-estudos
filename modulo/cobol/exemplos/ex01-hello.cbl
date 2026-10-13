      ******************************************************************
      * PROGRAMA : HELLO
      * OBJETIVO : PRIMEIRO PROGRAMA COBOL - AS QUATRO DIVISOES
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. HELLO.

       ENVIRONMENT DIVISION.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-NOME              PIC X(20) VALUE "MUNDO".

       PROCEDURE DIVISION.
           DISPLAY "OLA, " WS-NOME "!"
           DISPLAY "OLA, " FUNCTION TRIM(WS-NOME) "!"
           STOP RUN.
