      ******************************************************************
      * PROGRAMA : TEXTOS
      * OBJETIVO : UNSTRING (LER CSV), STRING (MONTAR TEXTO), INSPECT,
      *            REFERENCE MODIFICATION E VALIDACAO DE CPF
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. TEXTOS.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
      *--- UNSTRING ----------------------------------------------------
       01 WS-LINHA-CSV         PIC X(50)
                               VALUE "12345;MARIA SOUZA;SP;2500.75".
       01 WS-CODIGO            PIC X(5).
       01 WS-NOME              PIC X(30).
       01 WS-UF                PIC X(2).
       01 WS-VALOR-TXT         PIC X(12).
       01 WS-VALOR             PIC 9(7)V99.
       01 WS-QTD-CAMPOS        PIC 99         VALUE 0.
       01 WS-ED-VALOR          PIC ZZZ,ZZ9.99.

      *--- STRING ------------------------------------------------------
       01 WS-PRIMEIRO-NOME     PIC X(15)      VALUE "MARIA".
       01 WS-SOBRENOME         PIC X(15)      VALUE "PEREIRA".
       01 WS-NOME-COMPLETO     PIC X(40)      VALUE SPACES.
       01 WS-PONTEIRO          PIC 99.

      *--- INSPECT -----------------------------------------------------
       01 WS-FRASE             PIC X(40)
                               VALUE "COBOL RODA NO MAINFRAME DO BANCO".
       01 WS-QTD-A             PIC 99         VALUE 0.
       01 WS-QTD-ESPACOS-INI   PIC 99         VALUE 0.
       01 WS-NUMERO-TXT        PIC X(10)      VALUE "1.234,56".
       01 WS-CAMPO-ALINHADO    PIC X(10)      VALUE "   ABC".

      *--- REFERENCE MODIFICATION --------------------------------------
       01 WS-DATA-ISO          PIC X(10)      VALUE "2026-10-13".
       01 WS-DATA-BR           PIC X(10).

      *--- CPF ---------------------------------------------------------
       01 WS-CPF-ENTRADA       PIC X(14).
       01 WS-CPF-DIGITOS.
          05 WS-DIG            PIC 9          OCCURS 11 TIMES.
       01 WS-QTD-DIGITOS       PIC 99.
       01 WS-QTD-IGUAIS        PIC 99.
       01 WS-I                 PIC 99.
       01 WS-SOMA              PIC 9(4).
       01 WS-RESTO             PIC 99.
       01 WS-DV1               PIC 9.
       01 WS-DV2               PIC 9.
       01 WS-CPF-OK            PIC X.
          88 CPF-VALIDO                       VALUE "S".
          88 CPF-INVALIDO                     VALUE "N".

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           PERFORM 1000-UNSTRING
           PERFORM 2000-STRING
           PERFORM 3000-INSPECT
           PERFORM 4000-REFERENCE-MOD

           DISPLAY "--- VALIDACAO DE CPF ---"
           MOVE "529.982.247-25" TO WS-CPF-ENTRADA
           PERFORM 5000-VALIDAR-CPF
           MOVE "529.982.247-26" TO WS-CPF-ENTRADA
           PERFORM 5000-VALIDAR-CPF
           MOVE "111.111.111-11" TO WS-CPF-ENTRADA
           PERFORM 5000-VALIDAR-CPF
           MOVE "52998224725"    TO WS-CPF-ENTRADA
           PERFORM 5000-VALIDAR-CPF
           STOP RUN.

       1000-UNSTRING.
           DISPLAY "--- UNSTRING (QUEBRAR UMA LINHA CSV) ---"
           UNSTRING WS-LINHA-CSV DELIMITED BY ";"
               INTO WS-CODIGO WS-NOME WS-UF WS-VALOR-TXT
               TALLYING IN WS-QTD-CAMPOS
           END-UNSTRING
           COMPUTE WS-VALOR = FUNCTION NUMVAL(WS-VALOR-TXT)
           MOVE WS-VALOR TO WS-ED-VALOR
           DISPLAY "CAMPOS LIDOS: " WS-QTD-CAMPOS
           DISPLAY "CODIGO: " WS-CODIGO
           DISPLAY "NOME  : " WS-NOME
           DISPLAY "UF    : " WS-UF
           DISPLAY "VALOR : " WS-ED-VALOR.

       2000-STRING.
           DISPLAY "--- STRING (JUNTAR TEXTOS) ---"
           MOVE 1 TO WS-PONTEIRO
           STRING WS-SOBRENOME     DELIMITED BY SPACE
                  ", "             DELIMITED BY SIZE
                  WS-PRIMEIRO-NOME DELIMITED BY SPACE
               INTO WS-NOME-COMPLETO
               WITH POINTER WS-PONTEIRO
               ON OVERFLOW
                   DISPLAY "TEXTO NAO COUBE NO DESTINO"
           END-STRING
           DISPLAY "NOME FORMATADO: [" WS-NOME-COMPLETO "]"
           SUBTRACT 1 FROM WS-PONTEIRO
           DISPLAY "CARACTERES USADOS: " WS-PONTEIRO.

       3000-INSPECT.
           DISPLAY "--- INSPECT ---"
           INSPECT WS-FRASE TALLYING WS-QTD-A FOR ALL "A"
           DISPLAY "LETRAS 'A' NA FRASE: " WS-QTD-A

           INSPECT WS-CAMPO-ALINHADO
               TALLYING WS-QTD-ESPACOS-INI FOR LEADING SPACES
           DISPLAY "ESPACOS A ESQUERDA : " WS-QTD-ESPACOS-INI

      *    CONVERTE "1.234,56" (BR) PARA "1,234.56" (US) DE UMA VEZ
           INSPECT WS-NUMERO-TXT CONVERTING ".," TO ",."
           DISPLAY "NUMERO CONVERTIDO  : " WS-NUMERO-TXT

           INSPECT WS-FRASE REPLACING ALL "BANCO" BY "MUNDO"
           DISPLAY "FRASE ALTERADA     : " WS-FRASE.

       4000-REFERENCE-MOD.
           DISPLAY "--- REFERENCE MODIFICATION (CAMPO(INICIO:TAM)) ---"
           MOVE SPACES TO WS-DATA-BR
           STRING WS-DATA-ISO(9:2) "/"
                  WS-DATA-ISO(6:2) "/"
                  WS-DATA-ISO(1:4)
               DELIMITED BY SIZE INTO WS-DATA-BR
           END-STRING
           DISPLAY "ISO " WS-DATA-ISO " -> BR " WS-DATA-BR
           DISPLAY "3 PRIMEIRAS LETRAS DO NOME: " WS-NOME(1:3).

      *----------------------------------------------------------------
      * CPF: 9 DIGITOS + 2 DIGITOS VERIFICADORES (MODULO 11)
      *  DV1: PESOS 10..2 SOBRE OS 9 PRIMEIROS DIGITOS
      *  DV2: PESOS 11..2 SOBRE OS 9 PRIMEIROS + DV1
      *  SE (SOMA * 10) MOD 11 = 10, O DIGITO E 0
      *----------------------------------------------------------------
       5000-VALIDAR-CPF.
           SET CPF-VALIDO TO TRUE
           MOVE 0 TO WS-QTD-DIGITOS
           PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 14
               IF WS-CPF-ENTRADA(WS-I:1) IS NUMERIC
                   ADD 1 TO WS-QTD-DIGITOS
                   IF WS-QTD-DIGITOS <= 11
                       MOVE WS-CPF-ENTRADA(WS-I:1)
                         TO WS-DIG(WS-QTD-DIGITOS)
                   END-IF
               END-IF
           END-PERFORM

           IF WS-QTD-DIGITOS NOT = 11
               SET CPF-INVALIDO TO TRUE
           END-IF

      *    CPFS COM TODOS OS DIGITOS IGUAIS PASSAM NA CONTA MAS NAO
      *    EXISTEM (EX.: 111.111.111-11)
           IF CPF-VALIDO
               MOVE 0 TO WS-QTD-IGUAIS
               INSPECT WS-CPF-DIGITOS
                   TALLYING WS-QTD-IGUAIS FOR ALL WS-DIG(1)
               IF WS-QTD-IGUAIS = 11
                   SET CPF-INVALIDO TO TRUE
               END-IF
           END-IF

           IF CPF-VALIDO
               MOVE 0 TO WS-SOMA
               PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 9
                   COMPUTE WS-SOMA = WS-SOMA
                                   + WS-DIG(WS-I) * (11 - WS-I)
               END-PERFORM
               COMPUTE WS-RESTO = FUNCTION MOD(WS-SOMA * 10, 11)
               IF WS-RESTO = 10
                   MOVE 0 TO WS-DV1
               ELSE
                   MOVE WS-RESTO TO WS-DV1
               END-IF

               MOVE 0 TO WS-SOMA
               PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 10
                   COMPUTE WS-SOMA = WS-SOMA
                                   + WS-DIG(WS-I) * (12 - WS-I)
               END-PERFORM
               COMPUTE WS-RESTO = FUNCTION MOD(WS-SOMA * 10, 11)
               IF WS-RESTO = 10
                   MOVE 0 TO WS-DV2
               ELSE
                   MOVE WS-RESTO TO WS-DV2
               END-IF

               IF WS-DV1 NOT = WS-DIG(10) OR WS-DV2 NOT = WS-DIG(11)
                   SET CPF-INVALIDO TO TRUE
               END-IF
           END-IF

           IF CPF-VALIDO
               DISPLAY WS-CPF-ENTRADA " -> VALIDO"
           ELSE
               DISPLAY WS-CPF-ENTRADA " -> INVALIDO"
           END-IF.
