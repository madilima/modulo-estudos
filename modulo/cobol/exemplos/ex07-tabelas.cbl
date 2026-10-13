      ******************************************************************
      * PROGRAMA : TABELAS
      * OBJETIVO : OCCURS, TABELA CARREGADA COM REDEFINES, TABELA DE
      *            DUAS DIMENSOES, SEARCH (LINEAR), SEARCH ALL (BINARIA)
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. TABELAS.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
      *--- 1) VENDAS POR MES: VALORES INICIAIS VIA REDEFINES -----------
       01 WS-VENDAS-VALORES.
          05 FILLER            PIC 9(6)V99    VALUE 12500.00.
          05 FILLER            PIC 9(6)V99    VALUE 11800.50.
          05 FILLER            PIC 9(6)V99    VALUE 14200.00.
          05 FILLER            PIC 9(6)V99    VALUE 13050.25.
          05 FILLER            PIC 9(6)V99    VALUE 15900.00.
          05 FILLER            PIC 9(6)V99    VALUE 16750.80.
          05 FILLER            PIC 9(6)V99    VALUE 14300.00.
          05 FILLER            PIC 9(6)V99    VALUE 15100.00.
          05 FILLER            PIC 9(6)V99    VALUE 13900.40.
          05 FILLER            PIC 9(6)V99    VALUE 17200.00.
          05 FILLER            PIC 9(6)V99    VALUE 19850.00.
          05 FILLER            PIC 9(6)V99    VALUE 24600.90.
       01 WS-VENDAS REDEFINES WS-VENDAS-VALORES.
          05 WS-VENDA-MES      PIC 9(6)V99    OCCURS 12 TIMES.

       01 WS-MESES-VALORES     PIC X(36)
                    VALUE "JANFEVMARABRMAIJUNJULAGOSETOUTNOVDEZ".
       01 WS-MESES REDEFINES WS-MESES-VALORES.
          05 WS-NOME-MES       PIC X(3)       OCCURS 12 TIMES.

       01 WS-MES               PIC 99.
       01 WS-MELHOR-MES        PIC 99         VALUE 1.
       01 WS-TOTAL-ANO         PIC 9(8)V99    VALUE 0.
       01 WS-MEDIA             PIC 9(8)V99.

      *--- 2) DUAS DIMENSOES: 3 ALUNOS X 4 BIMESTRES -------------------
       01 WS-BOLETIM.
          05 WS-ALUNO                         OCCURS 3 TIMES.
             10 WS-ALUNO-NOME  PIC X(10).
             10 WS-NOTA        PIC 99V9       OCCURS 4 TIMES.
       01 WS-A                 PIC 9.
       01 WS-B                 PIC 9.
       01 WS-SOMA-NOTAS        PIC 99V9.
       01 WS-MEDIA-ALUNO       PIC 99V99.

      *--- 3) TABELA DE UFS ORDENADA PELA SIGLA (PARA SEARCH ALL) ------
       01 TB-UF-VALORES.
          05 FILLER PIC X(22) VALUE "ACACRE".
          05 FILLER PIC X(22) VALUE "ALALAGOAS".
          05 FILLER PIC X(22) VALUE "AMAMAZONAS".
          05 FILLER PIC X(22) VALUE "APAMAPA".
          05 FILLER PIC X(22) VALUE "BABAHIA".
          05 FILLER PIC X(22) VALUE "CECEARA".
          05 FILLER PIC X(22) VALUE "DFDISTRITO FEDERAL".
          05 FILLER PIC X(22) VALUE "ESESPIRITO SANTO".
          05 FILLER PIC X(22) VALUE "GOGOIAS".
          05 FILLER PIC X(22) VALUE "MAMARANHAO".
          05 FILLER PIC X(22) VALUE "MGMINAS GERAIS".
          05 FILLER PIC X(22) VALUE "MSMATO GROSSO DO SUL".
          05 FILLER PIC X(22) VALUE "MTMATO GROSSO".
          05 FILLER PIC X(22) VALUE "PAPARA".
          05 FILLER PIC X(22) VALUE "PBPARAIBA".
          05 FILLER PIC X(22) VALUE "PEPERNAMBUCO".
          05 FILLER PIC X(22) VALUE "PIPIAUI".
          05 FILLER PIC X(22) VALUE "PRPARANA".
          05 FILLER PIC X(22) VALUE "RJRIO DE JANEIRO".
          05 FILLER PIC X(22) VALUE "RNRIO GRANDE DO NORTE".
          05 FILLER PIC X(22) VALUE "RORONDONIA".
          05 FILLER PIC X(22) VALUE "RRRORAIMA".
          05 FILLER PIC X(22) VALUE "RSRIO GRANDE DO SUL".
          05 FILLER PIC X(22) VALUE "SCSANTA CATARINA".
          05 FILLER PIC X(22) VALUE "SESERGIPE".
          05 FILLER PIC X(22) VALUE "SPSAO PAULO".
          05 FILLER PIC X(22) VALUE "TOTOCANTINS".
       01 TB-UF REDEFINES TB-UF-VALORES.
          05 TB-UF-ITEM                       OCCURS 27 TIMES
                                ASCENDING KEY IS TB-UF-SIGLA
                                INDEXED BY IX-UF.
             10 TB-UF-SIGLA    PIC X(2).
             10 TB-UF-NOME     PIC X(20).

       01 WS-SIGLA-BUSCA       PIC X(2).
       01 WS-NOME-BUSCA        PIC X(20).

       01 WS-ED-VALOR          PIC ZZZ,ZZ9.99.
       01 WS-ED-MEDIA          PIC Z9.99.

       PROCEDURE DIVISION.
       0000-PRINCIPAL.
           PERFORM 1000-VENDAS-POR-MES
           PERFORM 2000-BOLETIM
           PERFORM 3000-BUSCAS
           STOP RUN.

       1000-VENDAS-POR-MES.
           DISPLAY "=== VENDAS POR MES ==="
           PERFORM VARYING WS-MES FROM 1 BY 1 UNTIL WS-MES > 12
               ADD WS-VENDA-MES(WS-MES) TO WS-TOTAL-ANO
               IF WS-VENDA-MES(WS-MES) > WS-VENDA-MES(WS-MELHOR-MES)
                   MOVE WS-MES TO WS-MELHOR-MES
               END-IF
               MOVE WS-VENDA-MES(WS-MES) TO WS-ED-VALOR
               DISPLAY WS-NOME-MES(WS-MES) "  " WS-ED-VALOR
           END-PERFORM
           COMPUTE WS-MEDIA ROUNDED = WS-TOTAL-ANO / 12
           MOVE WS-TOTAL-ANO TO WS-ED-VALOR
           DISPLAY "TOTAL " WS-ED-VALOR
           MOVE WS-MEDIA TO WS-ED-VALOR
           DISPLAY "MEDIA " WS-ED-VALOR
           DISPLAY "MELHOR MES: " WS-NOME-MES(WS-MELHOR-MES).

       2000-BOLETIM.
           DISPLAY " "
           DISPLAY "=== BOLETIM (TABELA DE DUAS DIMENSOES) ==="
           MOVE "ANA"   TO WS-ALUNO-NOME(1)
           MOVE "BRUNO" TO WS-ALUNO-NOME(2)
           MOVE "CARLA" TO WS-ALUNO-NOME(3)
           MOVE 8.5 TO WS-NOTA(1, 1)
           MOVE 7.0 TO WS-NOTA(1, 2)
           MOVE 9.0 TO WS-NOTA(1, 3)
           MOVE 9.5 TO WS-NOTA(1, 4)
           MOVE 5.0 TO WS-NOTA(2, 1)
           MOVE 6.5 TO WS-NOTA(2, 2)
           MOVE 4.0 TO WS-NOTA(2, 3)
           MOVE 7.5 TO WS-NOTA(2, 4)
           MOVE 10  TO WS-NOTA(3, 1)
           MOVE 9.5 TO WS-NOTA(3, 2)
           MOVE 9.0 TO WS-NOTA(3, 3)
           MOVE 8.0 TO WS-NOTA(3, 4)

           PERFORM VARYING WS-A FROM 1 BY 1 UNTIL WS-A > 3
               MOVE 0 TO WS-SOMA-NOTAS
               PERFORM VARYING WS-B FROM 1 BY 1 UNTIL WS-B > 4
                   ADD WS-NOTA(WS-A, WS-B) TO WS-SOMA-NOTAS
               END-PERFORM
               COMPUTE WS-MEDIA-ALUNO ROUNDED = WS-SOMA-NOTAS / 4
               MOVE WS-MEDIA-ALUNO TO WS-ED-MEDIA
               DISPLAY WS-ALUNO-NOME(WS-A) " MEDIA " WS-ED-MEDIA
           END-PERFORM.

       3000-BUSCAS.
           DISPLAY " "
           DISPLAY "=== SEARCH ALL (BUSCA BINARIA PELA SIGLA) ==="
           MOVE "PE" TO WS-SIGLA-BUSCA
           PERFORM 3100-BUSCAR-SIGLA
           MOVE "SP" TO WS-SIGLA-BUSCA
           PERFORM 3100-BUSCAR-SIGLA
           MOVE "XX" TO WS-SIGLA-BUSCA
           PERFORM 3100-BUSCAR-SIGLA

           DISPLAY " "
           DISPLAY "=== SEARCH (BUSCA LINEAR PELO NOME) ==="
           MOVE "BAHIA" TO WS-NOME-BUSCA
           SET IX-UF TO 1
           SEARCH TB-UF-ITEM
               AT END
                   DISPLAY WS-NOME-BUSCA " NAO ENCONTRADO"
               WHEN TB-UF-NOME(IX-UF) = WS-NOME-BUSCA
                   DISPLAY "SIGLA DE " FUNCTION TRIM(WS-NOME-BUSCA)
                           ": " TB-UF-SIGLA(IX-UF)
           END-SEARCH.

       3100-BUSCAR-SIGLA.
           SEARCH ALL TB-UF-ITEM
               AT END
                   DISPLAY WS-SIGLA-BUSCA " -> UF INEXISTENTE"
               WHEN TB-UF-SIGLA(IX-UF) = WS-SIGLA-BUSCA
                   DISPLAY WS-SIGLA-BUSCA " -> " TB-UF-NOME(IX-UF)
           END-SEARCH.
