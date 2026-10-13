      ******************************************************************
      * PROGRAMA : FOLHA
      * SISTEMA  : FOLHA DE PAGAMENTO (MINI PROJETO 1)
      * OBJETIVO : LER O CADASTRO DE FUNCIONARIOS (ORDENADO POR
      *            DEPARTAMENTO), CALCULAR HORAS EXTRAS, INSS E IRRF,
      *            EMITIR O RELATORIO DA FOLHA COM QUEBRA POR
      *            DEPARTAMENTO E GERAR O ARQUIVO DE REMESSA PARA O
      *            BANCO PAGAR OS SALARIOS.
      *
      * ENTRADA  : dados/funcionarios.dat   (LRECL 59)
      * SAIDAS   : saida/folha.rel          (RELATORIO, 98 COLUNAS) 
      *            saida/remessa-banco.dat  (LRECL 60)
      *
      * RETURN-CODE: 0 = OK
      *              4 = PROCESSOU, MAS HOUVE REGISTROS REJEITADOS
      *             12 = ERRO DE ARQUIVO
      *
      * OBS.: TABELAS DE INSS E IRRF DE 2025, USADAS PARA FINS
      *       DIDATICOS. CONFIRA A TABELA VIGENTE ANTES DE USAR.
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. FOLHA.

       ENVIRONMENT DIVISION.
       CONFIGURATION SECTION.
       SPECIAL-NAMES.
      *    FORMATO BRASILEIRO: VIRGULA DECIMAL E PONTO DE MILHAR.
      *    A PARTIR DAQUI, OS LITERAIS NUMERICOS DO FONTE TAMBEM USAM
      *    VIRGULA: 1,50 E NAO 1.50
           DECIMAL-POINT IS COMMA.

       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT ARQ-FUNCIONARIOS ASSIGN TO "dados/funcionarios.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-FUNC.
           SELECT ARQ-RELATORIO ASSIGN TO "saida/folha.rel"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-REL.
           SELECT ARQ-REMESSA ASSIGN TO "saida/remessa-banco.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-REM.

       DATA DIVISION.
       FILE SECTION.
       FD  ARQ-FUNCIONARIOS.
       01  REG-FUNCIONARIO.
           05 FUN-MATRICULA    PIC 9(5).
           05 FUN-NOME         PIC X(30).
           05 FUN-DEPTO        PIC X(10).
           05 FUN-SALARIO      PIC 9(7)V99.
           05 FUN-HORAS-EXTRAS PIC 9(3).
           05 FUN-DEPENDENTES  PIC 9(2).

       FD  ARQ-RELATORIO.
       01  REG-RELATORIO       PIC X(98).

       FD  ARQ-REMESSA.
       01  REG-REMESSA         PIC X(60).

       WORKING-STORAGE SECTION.
      *--- FILE STATUS E CONTROLE --------------------------------------
       01 WS-FS-FUNC           PIC XX.
       01 WS-FS-REL            PIC XX.
       01 WS-FS-REM            PIC XX.

       01 WS-FIM-ARQUIVO       PIC X          VALUE "N".
          88 FIM-ARQUIVO                      VALUE "S".

       01 WS-REGISTRO          PIC X          VALUE "S".
          88 REGISTRO-VALIDO                  VALUE "S".
          88 REGISTRO-INVALIDO                VALUE "N".
       01 WS-MOTIVO            PIC X(30).

       01 WS-DEPTO-ATUAL       PIC X(10).

      *--- DATAS -------------------------------------------------------
       01 WS-DATA-SISTEMA.
          05 WS-ANO            PIC 9(4).
          05 WS-MES            PIC 9(2).
          05 WS-DIA            PIC 9(2).
       01 WS-DATA-AAAAMMDD REDEFINES WS-DATA-SISTEMA
                               PIC 9(8).

      *--- PARAMETROS DO CALCULO ---------------------------------------
       01 WS-HORAS-MES         PIC 9(3)       VALUE 220.
       01 WS-ADICIONAL-HE      PIC 9V99       VALUE 1,50.
       01 WS-DEDUCAO-DEPEND    PIC 9(3)V99    VALUE 189,59.
       01 WS-ALIQ-FGTS         PIC 9V99       VALUE 0,08.

      *--- TABELA PROGRESSIVA DO INSS (LIMITE DA FAIXA + ALIQUOTA %) ---
      *    CARREGADA COM VALUE + REDEFINES: A TECNICA CLASSICA PARA
      *    TABELAS FIXAS EM COBOL
       01 TB-INSS-VALORES.
          05 FILLER            PIC 9(5)V99    VALUE 1518,00.
          05 FILLER            PIC 99V99      VALUE 07,50.
          05 FILLER            PIC 9(5)V99    VALUE 2793,88.
          05 FILLER            PIC 99V99      VALUE 09,00.
          05 FILLER            PIC 9(5)V99    VALUE 4190,83.
          05 FILLER            PIC 99V99      VALUE 12,00.
          05 FILLER            PIC 9(5)V99    VALUE 8157,41.
          05 FILLER            PIC 99V99      VALUE 14,00.
       01 TB-INSS REDEFINES TB-INSS-VALORES.
          05 TB-INSS-FAIXA                    OCCURS 4 TIMES
                                              INDEXED BY IX-INSS.
             10 TB-INSS-LIMITE PIC 9(5)V99.
             10 TB-INSS-ALIQ   PIC 99V99.

      *--- VALORES CALCULADOS PARA O FUNCIONARIO DA VEZ ----------------
       01 WS-CALCULO.
          05 WS-VALOR-HE       PIC 9(7)V99.
          05 WS-BRUTO          PIC 9(7)V99.
          05 WS-INSS           PIC 9(7)V99.
          05 WS-INSS-ACUM      PIC 9(7)V9(4).
          05 WS-BASE-FAIXA     PIC 9(7)V99.
          05 WS-LIMITE-ANT     PIC 9(7)V99.
          05 WS-BASE-IR        PIC S9(7)V99.
          05 WS-IRRF           PIC 9(7)V99.
          05 WS-LIQUIDO        PIC 9(7)V99.

      *--- ACUMULADORES (DEPARTAMENTO E GERAL TEM O MESMO LAYOUT) ------
       01 WS-TOTAIS-DEPTO.
          05 TD-QTD            PIC 9(5).
          05 TD-SALARIO        PIC 9(9)V99.
          05 TD-HE             PIC 9(9)V99.
          05 TD-BRUTO          PIC 9(9)V99.
          05 TD-INSS           PIC 9(9)V99.
          05 TD-IRRF           PIC 9(9)V99.
          05 TD-LIQUIDO        PIC 9(9)V99.
       01 WS-TOTAIS-GERAL.
          05 TG-QTD            PIC 9(5)       VALUE 0.
          05 TG-SALARIO        PIC 9(9)V99    VALUE 0.
          05 TG-HE             PIC 9(9)V99    VALUE 0.
          05 TG-BRUTO          PIC 9(9)V99    VALUE 0.
          05 TG-INSS           PIC 9(9)V99    VALUE 0.
          05 TG-IRRF           PIC 9(9)V99    VALUE 0.
          05 TG-LIQUIDO        PIC 9(9)V99    VALUE 0.
       01 WS-QTD-LIDOS         PIC 9(5)       VALUE 0.
       01 WS-QTD-REJEITADOS    PIC 9(5)       VALUE 0.
       01 WS-FGTS              PIC 9(9)V99.

      *--- CONTROLE DE PAGINACAO ---------------------------------------
       01 WS-PAGINA            PIC 9(3)       VALUE 0.
       01 WS-LINHAS-PAGINA     PIC 9(3)       VALUE 99.
       01 WS-MAX-LINHAS        PIC 9(3)       VALUE 30.

      *--- LINHAS DO RELATORIO -----------------------------------------
       01 CAB-1.
          05 FILLER            PIC X(30)
                               VALUE "EMPRESA EXEMPLO LTDA".
          05 FILLER            PIC X(21)
                               VALUE "FOLHA DE PAGAMENTO - ".
          05 FILLER            PIC X(12)      VALUE "COMPETENCIA ".
          05 CAB1-MES          PIC 99.
          05 FILLER            PIC X          VALUE "/".
          05 CAB1-ANO          PIC 9(4).
          05 FILLER            PIC X(20)      VALUE SPACES.
          05 FILLER            PIC X(5)       VALUE "PAG. ".
          05 CAB1-PAGINA       PIC ZZ9.
       01 CAB-2.
          05 FILLER            PIC X(30)      VALUE "PROGRAMA: FOLHA".
          05 FILLER            PIC X(11)      VALUE "EMITIDO EM ".
          05 CAB2-DATA         PIC 99/99/9999.
       01 CAB-IGUAIS           PIC X(98)      VALUE ALL "=".
       01 CAB-TRACOS           PIC X(98)      VALUE ALL "-".
       01 CAB-DEPTO.
          05 FILLER            PIC X(14)      VALUE "DEPARTAMENTO: ".
          05 CABD-DEPTO        PIC X(10).
       01 CAB-COLUNAS.
          05 FILLER            PIC X(32)
                               VALUE "MATR.  NOME".
          05 FILLER            PIC X(11)      VALUE "  SAL. BASE".
          05 FILLER            PIC X(11)      VALUE "   H.EXTRAS".
          05 FILLER            PIC X(11)      VALUE "      BRUTO".
          05 FILLER            PIC X(11)      VALUE "       INSS".
          05 FILLER            PIC X(11)      VALUE "       IRRF".
          05 FILLER            PIC X(11)      VALUE "    LIQUIDO".
       01 DET-FUNCIONARIO.
          05 DET-MATRICULA     PIC 9(5).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 DET-NOME          PIC X(25).
          05 DET-SALARIO       PIC BZZZ.ZZ9,99.
          05 DET-HE            PIC BZZZ.ZZ9,99.
          05 DET-BRUTO         PIC BZZZ.ZZ9,99.
          05 DET-INSS          PIC BZZZ.ZZ9,99.
          05 DET-IRRF          PIC BZZZ.ZZ9,99.
          05 DET-LIQUIDO       PIC BZZZ.ZZ9,99.
       01 DET-REJEITADO.
          05 REJ-MATRICULA     PIC 9(5).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 REJ-NOME          PIC X(25).
          05 FILLER            PIC X(24)
                               VALUE "*** REGISTRO REJEITADO: ".
          05 REJ-MOTIVO        PIC X(30).
       01 TOT-LINHA.
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 TOT-DESCRICAO     PIC X(30).
          05 TOT-SALARIO       PIC BZZZ.ZZ9,99.
          05 TOT-HE            PIC BZZZ.ZZ9,99.
          05 TOT-BRUTO         PIC BZZZ.ZZ9,99.
          05 TOT-INSS          PIC BZZZ.ZZ9,99.
          05 TOT-IRRF          PIC BZZZ.ZZ9,99.
          05 TOT-LIQUIDO       PIC BZZZ.ZZ9,99.
       01 WS-ED-QTD            PIC ZZZZ9.
       01 RES-LINHA.
          05 RES-DESCRICAO     PIC X(40).
          05 RES-VALOR         PIC ZZZ.ZZZ.ZZ9,99.
       01 RES-LINHA-QTD REDEFINES RES-LINHA.
          05 FILLER            PIC X(40).
          05 RES-QTD           PIC Z(10)9.
          05 FILLER            PIC X(3).
       01 WS-RES-DESC          PIC X(40).
       01 WS-RES-NUM           PIC 9(9)V99.

      *--- REGISTROS DO ARQUIVO DE REMESSA (HEADER/DETALHE/TRAILER) ----
       01 REM-HEADER.
          05 FILLER            PIC X          VALUE "0".
          05 REMH-EMPRESA      PIC X(30)
                               VALUE "EMPRESA EXEMPLO LTDA".
          05 REMH-DATA         PIC 9(8).
          05 FILLER            PIC X(21)      VALUE SPACES.
       01 REM-DETALHE.
          05 FILLER            PIC X          VALUE "1".
          05 REMD-MATRICULA    PIC 9(5).
          05 REMD-NOME         PIC X(30).
          05 REMD-VALOR        PIC 9(9)V99.
          05 REMD-DATA         PIC 9(8).
          05 FILLER            PIC X(5)       VALUE SPACES.
       01 REM-TRAILER.
          05 FILLER            PIC X          VALUE "9".
          05 REMT-QTD          PIC 9(6).
          05 REMT-TOTAL        PIC 9(11)V99.
          05 FILLER            PIC X(40)      VALUE SPACES.

       PROCEDURE DIVISION.
      ******************************************************************
      * ROTINA PRINCIPAL
      ******************************************************************
       0000-PRINCIPAL.
           PERFORM 1000-INICIALIZAR
           PERFORM 2000-PROCESSAR-DEPTO UNTIL FIM-ARQUIVO
           PERFORM 3000-FINALIZAR
           STOP RUN.

      ******************************************************************
      * ABRE ARQUIVOS, PEGA A DATA E FAZ A LEITURA ANTECIPADA
      ******************************************************************
       1000-INICIALIZAR.
           OPEN INPUT ARQ-FUNCIONARIOS
           IF WS-FS-FUNC NOT = "00"
               DISPLAY "FOLHA: ERRO NA ABERTURA DE FUNCIONARIOS - FS "
                       WS-FS-FUNC
               PERFORM 9999-ABORTAR
           END-IF
           OPEN OUTPUT ARQ-RELATORIO ARQ-REMESSA
           IF WS-FS-REL NOT = "00" OR WS-FS-REM NOT = "00"
               DISPLAY "FOLHA: ERRO NA ABERTURA DAS SAIDAS - FS "
                       WS-FS-REL " / " WS-FS-REM
               DISPLAY "       A PASTA saida/ EXISTE?"
               PERFORM 9999-ABORTAR
           END-IF

           MOVE FUNCTION CURRENT-DATE(1:8) TO WS-DATA-AAAAMMDD
           MOVE WS-MES TO CAB1-MES
           MOVE WS-ANO TO CAB1-ANO
           COMPUTE CAB2-DATA = WS-DIA * 1000000
                             + WS-MES * 10000 + WS-ANO

           MOVE WS-DATA-AAAAMMDD TO REMH-DATA
           WRITE REG-REMESSA FROM REM-HEADER

           PERFORM 8000-LER-FUNCIONARIO.

      ******************************************************************
      * QUEBRA DE CONTROLE: PROCESSA TODOS OS FUNCIONARIOS DE UM
      * DEPARTAMENTO E, QUANDO O DEPARTAMENTO MUDA, IMPRIME O TOTAL
      ******************************************************************
       2000-PROCESSAR-DEPTO.
           MOVE FUN-DEPTO TO WS-DEPTO-ATUAL
           INITIALIZE WS-TOTAIS-DEPTO
           PERFORM 2100-IMPRIMIR-CAB-DEPTO
           PERFORM 2200-PROCESSAR-FUNCIONARIO
               UNTIL FIM-ARQUIVO
                  OR FUN-DEPTO NOT = WS-DEPTO-ATUAL
           PERFORM 2900-IMPRIMIR-TOTAL-DEPTO.

       2100-IMPRIMIR-CAB-DEPTO.
           IF WS-LINHAS-PAGINA + 6 > WS-MAX-LINHAS
               PERFORM 7000-IMPRIMIR-CAB-PAGINA
           END-IF
           MOVE WS-DEPTO-ATUAL TO CABD-DEPTO
           WRITE REG-RELATORIO FROM CAB-DEPTO AFTER ADVANCING 2 LINES
           WRITE REG-RELATORIO FROM CAB-COLUNAS
                 AFTER ADVANCING 1 LINE
           WRITE REG-RELATORIO FROM CAB-TRACOS
                 AFTER ADVANCING 1 LINE
           ADD 4 TO WS-LINHAS-PAGINA.

       2200-PROCESSAR-FUNCIONARIO.
           PERFORM 2250-VALIDAR-REGISTRO
           IF REGISTRO-VALIDO
               PERFORM 2300-CALCULAR-BRUTO
               PERFORM 2400-CALCULAR-INSS
               PERFORM 2500-CALCULAR-IRRF
               COMPUTE WS-LIQUIDO = WS-BRUTO - WS-INSS - WS-IRRF
               PERFORM 2600-IMPRIMIR-DETALHE
               PERFORM 2700-GRAVAR-REMESSA
               PERFORM 2800-ACUMULAR-TOTAIS
           ELSE
               PERFORM 2650-IMPRIMIR-REJEITADO
           END-IF
           PERFORM 8000-LER-FUNCIONARIO.

      *----------------------------------------------------------------
      * VALIDAR ANTES DE CALCULAR: UM CAMPO NUMERICO COM LIXO DERRUBA
      * O PROGRAMA NO MAINFRAME (ABEND S0C7). O EVALUATE PARA NO
      * PRIMEIRO WHEN VERDADEIRO, ENTAO "= 0" SO E TESTADO SE NUMERICO
      *----------------------------------------------------------------
       2250-VALIDAR-REGISTRO.
           SET REGISTRO-VALIDO TO TRUE
           EVALUATE TRUE
               WHEN FUN-SALARIO NOT NUMERIC
                   SET REGISTRO-INVALIDO TO TRUE
                   MOVE "SALARIO NAO NUMERICO" TO WS-MOTIVO
               WHEN FUN-HORAS-EXTRAS NOT NUMERIC
                   SET REGISTRO-INVALIDO TO TRUE
                   MOVE "HORAS EXTRAS NAO NUMERICAS" TO WS-MOTIVO
               WHEN FUN-DEPENDENTES NOT NUMERIC
                   SET REGISTRO-INVALIDO TO TRUE
                   MOVE "DEPENDENTES NAO NUMERICO" TO WS-MOTIVO
               WHEN FUN-SALARIO = ZERO
                   SET REGISTRO-INVALIDO TO TRUE
                   MOVE "SALARIO ZERADO" TO WS-MOTIVO
           END-EVALUATE.

      *----------------------------------------------------------------
      * HORA EXTRA = SALARIO / 220 HORAS * 1,5 * QTD DE HORAS
      * (MULTIPLICA ANTES DE DIVIDIR PARA NAO PERDER PRECISAO)
      *----------------------------------------------------------------
       2300-CALCULAR-BRUTO.
           COMPUTE WS-VALOR-HE ROUNDED =
                   FUN-SALARIO * WS-ADICIONAL-HE * FUN-HORAS-EXTRAS
                   / WS-HORAS-MES
           COMPUTE WS-BRUTO = FUN-SALARIO + WS-VALOR-HE.

      *----------------------------------------------------------------
      * INSS PROGRESSIVO: CADA FAIXA TRIBUTA SO A PARTE DO SALARIO QUE
      * CAI DENTRO DELA. ACIMA DA ULTIMA FAIXA O VALOR FICA NO TETO.
      *----------------------------------------------------------------
       2400-CALCULAR-INSS.
           MOVE 0 TO WS-INSS-ACUM WS-LIMITE-ANT
           PERFORM VARYING IX-INSS FROM 1 BY 1
                   UNTIL IX-INSS > 4
                      OR WS-BRUTO <= WS-LIMITE-ANT
               IF WS-BRUTO > TB-INSS-LIMITE(IX-INSS)
                   MOVE TB-INSS-LIMITE(IX-INSS) TO WS-BASE-FAIXA
               ELSE
                   MOVE WS-BRUTO TO WS-BASE-FAIXA
               END-IF
               COMPUTE WS-INSS-ACUM = WS-INSS-ACUM
                     + (WS-BASE-FAIXA - WS-LIMITE-ANT)
                     * TB-INSS-ALIQ(IX-INSS) / 100
               MOVE TB-INSS-LIMITE(IX-INSS) TO WS-LIMITE-ANT
           END-PERFORM
           COMPUTE WS-INSS ROUNDED = WS-INSS-ACUM.

      *----------------------------------------------------------------
      * IRRF: BASE = BRUTO - INSS - DEDUCAO POR DEPENDENTE
      *       IMPOSTO = BASE * ALIQUOTA - PARCELA A DEDUZIR
      *----------------------------------------------------------------
       2500-CALCULAR-IRRF.
           COMPUTE WS-BASE-IR = WS-BRUTO - WS-INSS
                   - FUN-DEPENDENTES * WS-DEDUCAO-DEPEND
           EVALUATE TRUE
               WHEN WS-BASE-IR <= 2428,80
                   MOVE 0 TO WS-IRRF
               WHEN WS-BASE-IR <= 2826,65
                   COMPUTE WS-IRRF ROUNDED =
                           WS-BASE-IR * 0,075 - 182,16
               WHEN WS-BASE-IR <= 3751,05
                   COMPUTE WS-IRRF ROUNDED =
                           WS-BASE-IR * 0,15 - 394,16
               WHEN WS-BASE-IR <= 4664,68
                   COMPUTE WS-IRRF ROUNDED =
                           WS-BASE-IR * 0,225 - 675,49
               WHEN OTHER
                   COMPUTE WS-IRRF ROUNDED =
                           WS-BASE-IR * 0,275 - 908,73
           END-EVALUATE.

       2600-IMPRIMIR-DETALHE.
           IF WS-LINHAS-PAGINA >= WS-MAX-LINHAS
               PERFORM 7000-IMPRIMIR-CAB-PAGINA
               PERFORM 2100-IMPRIMIR-CAB-DEPTO
           END-IF
           MOVE FUN-MATRICULA TO DET-MATRICULA
           MOVE FUN-NOME      TO DET-NOME
           MOVE FUN-SALARIO   TO DET-SALARIO
           MOVE WS-VALOR-HE   TO DET-HE
           MOVE WS-BRUTO      TO DET-BRUTO
           MOVE WS-INSS       TO DET-INSS
           MOVE WS-IRRF       TO DET-IRRF
           MOVE WS-LIQUIDO    TO DET-LIQUIDO
           WRITE REG-RELATORIO FROM DET-FUNCIONARIO
                 AFTER ADVANCING 1 LINE
           ADD 1 TO WS-LINHAS-PAGINA.

       2650-IMPRIMIR-REJEITADO.
           MOVE FUN-MATRICULA TO REJ-MATRICULA
           MOVE FUN-NOME      TO REJ-NOME
           MOVE WS-MOTIVO     TO REJ-MOTIVO
           WRITE REG-RELATORIO FROM DET-REJEITADO
                 AFTER ADVANCING 1 LINE
           ADD 1 TO WS-LINHAS-PAGINA
           ADD 1 TO WS-QTD-REJEITADOS
           DISPLAY "FOLHA: MATRICULA " FUN-MATRICULA
                   " REJEITADA - " FUNCTION TRIM(WS-MOTIVO).

       2700-GRAVAR-REMESSA.
           MOVE FUN-MATRICULA    TO REMD-MATRICULA
           MOVE FUN-NOME         TO REMD-NOME
           MOVE WS-LIQUIDO       TO REMD-VALOR
           MOVE WS-DATA-AAAAMMDD TO REMD-DATA
           WRITE REG-REMESSA FROM REM-DETALHE.

       2800-ACUMULAR-TOTAIS.
           ADD 1           TO TD-QTD
           ADD FUN-SALARIO TO TD-SALARIO
           ADD WS-VALOR-HE TO TD-HE
           ADD WS-BRUTO    TO TD-BRUTO
           ADD WS-INSS     TO TD-INSS
           ADD WS-IRRF     TO TD-IRRF
           ADD WS-LIQUIDO  TO TD-LIQUIDO.

      *----------------------------------------------------------------
      * FIM DO DEPARTAMENTO: IMPRIME O SUBTOTAL E SOMA NO TOTAL GERAL
      *----------------------------------------------------------------
       2900-IMPRIMIR-TOTAL-DEPTO.
           MOVE TD-QTD TO WS-ED-QTD
           MOVE SPACES TO TOT-DESCRICAO
           STRING "TOTAL "                 DELIMITED BY SIZE
                  WS-DEPTO-ATUAL           DELIMITED BY SPACE
                  " ("                     DELIMITED BY SIZE
                  FUNCTION TRIM(WS-ED-QTD) DELIMITED BY SIZE
                  " FUNC.)"                DELIMITED BY SIZE
               INTO TOT-DESCRICAO
           END-STRING
           MOVE TD-SALARIO     TO TOT-SALARIO
           MOVE TD-HE          TO TOT-HE
           MOVE TD-BRUTO       TO TOT-BRUTO
           MOVE TD-INSS        TO TOT-INSS
           MOVE TD-IRRF        TO TOT-IRRF
           MOVE TD-LIQUIDO     TO TOT-LIQUIDO
           WRITE REG-RELATORIO FROM CAB-TRACOS
                 AFTER ADVANCING 1 LINE
           WRITE REG-RELATORIO FROM TOT-LINHA
                 AFTER ADVANCING 1 LINE
           ADD 2 TO WS-LINHAS-PAGINA

           ADD TD-QTD          TO TG-QTD
           ADD TD-SALARIO      TO TG-SALARIO
           ADD TD-HE           TO TG-HE
           ADD TD-BRUTO        TO TG-BRUTO
           ADD TD-INSS         TO TG-INSS
           ADD TD-IRRF         TO TG-IRRF
           ADD TD-LIQUIDO      TO TG-LIQUIDO.

      ******************************************************************
      * TOTAL GERAL, RESUMO, TRAILER DA REMESSA E FECHAMENTO
      ******************************************************************
       3000-FINALIZAR.
           MOVE "TOTAL GERAL"  TO TOT-DESCRICAO
           MOVE TG-SALARIO     TO TOT-SALARIO
           MOVE TG-HE          TO TOT-HE
           MOVE TG-BRUTO       TO TOT-BRUTO
           MOVE TG-INSS        TO TOT-INSS
           MOVE TG-IRRF        TO TOT-IRRF
           MOVE TG-LIQUIDO     TO TOT-LIQUIDO
           WRITE REG-RELATORIO FROM CAB-IGUAIS
                 AFTER ADVANCING 2 LINES
           WRITE REG-RELATORIO FROM TOT-LINHA
                 AFTER ADVANCING 1 LINE
           WRITE REG-RELATORIO FROM CAB-IGUAIS
                 AFTER ADVANCING 1 LINE

           COMPUTE WS-FGTS ROUNDED = TG-BRUTO * WS-ALIQ-FGTS
           MOVE "RESUMO" TO REG-RELATORIO
           WRITE REG-RELATORIO AFTER ADVANCING 2 LINES
           MOVE "FUNCIONARIOS LIDOS ....................."
             TO WS-RES-DESC
           MOVE WS-QTD-LIDOS TO WS-RES-NUM
           PERFORM 3110-RESUMO-QTD
           MOVE "FUNCIONARIOS PAGOS ....................."
             TO WS-RES-DESC
           MOVE TG-QTD TO WS-RES-NUM
           PERFORM 3110-RESUMO-QTD
           MOVE "REGISTROS REJEITADOS ..................."
             TO WS-RES-DESC
           MOVE WS-QTD-REJEITADOS TO WS-RES-NUM
           PERFORM 3110-RESUMO-QTD
           MOVE "TOTAL LIQUIDO A PAGAR (REMESSA) ........"
             TO WS-RES-DESC
           MOVE TG-LIQUIDO TO WS-RES-NUM
           PERFORM 3120-RESUMO-VALOR
           MOVE "INSS RETIDO DOS EMPREGADOS ............."
             TO WS-RES-DESC
           MOVE TG-INSS TO WS-RES-NUM
           PERFORM 3120-RESUMO-VALOR
           MOVE "IRRF RETIDO ............................"
             TO WS-RES-DESC
           MOVE TG-IRRF TO WS-RES-NUM
           PERFORM 3120-RESUMO-VALOR
           MOVE "FGTS A DEPOSITAR (8% DO BRUTO) ........."
             TO WS-RES-DESC
           MOVE WS-FGTS TO WS-RES-NUM
           PERFORM 3120-RESUMO-VALOR

           MOVE TG-QTD     TO REMT-QTD
           MOVE TG-LIQUIDO TO REMT-TOTAL
           WRITE REG-REMESSA FROM REM-TRAILER

           CLOSE ARQ-FUNCIONARIOS ARQ-RELATORIO ARQ-REMESSA

           DISPLAY "FOLHA: LIDOS " WS-QTD-LIDOS
                   " / PAGOS " TG-QTD
                   " / REJEITADOS " WS-QTD-REJEITADOS
           IF WS-QTD-REJEITADOS > 0
               MOVE 4 TO RETURN-CODE
           ELSE
               MOVE 0 TO RETURN-CODE
           END-IF.

       3110-RESUMO-QTD.
           MOVE SPACES      TO RES-LINHA
           MOVE WS-RES-DESC TO RES-DESCRICAO
           MOVE WS-RES-NUM  TO RES-QTD
           WRITE REG-RELATORIO FROM RES-LINHA
                 AFTER ADVANCING 1 LINE.

       3120-RESUMO-VALOR.
           MOVE SPACES      TO RES-LINHA
           MOVE WS-RES-DESC TO RES-DESCRICAO
           MOVE WS-RES-NUM  TO RES-VALOR
           WRITE REG-RELATORIO FROM RES-LINHA
                 AFTER ADVANCING 1 LINE.

      ******************************************************************
      * CABECALHO DE PAGINA
      ******************************************************************
       7000-IMPRIMIR-CAB-PAGINA.
           ADD 1 TO WS-PAGINA
           MOVE WS-PAGINA TO CAB1-PAGINA
      *    NA IMPRESSORA DO MAINFRAME SERIA "AFTER ADVANCING PAGE"
      *    (SALTO DE PAGINA). NO PC ISSO GERA UM CARACTER FORM FEED,
      *    ENTAO AQUI SEPARAMOS AS PAGINAS COM LINHAS EM BRANCO.
           IF WS-PAGINA = 1
               WRITE REG-RELATORIO FROM CAB-1
                     AFTER ADVANCING 1 LINE
           ELSE
               WRITE REG-RELATORIO FROM CAB-1
                     AFTER ADVANCING 3 LINES
           END-IF
           WRITE REG-RELATORIO FROM CAB-2
                 AFTER ADVANCING 1 LINE
           WRITE REG-RELATORIO FROM CAB-IGUAIS
                 AFTER ADVANCING 1 LINE
           MOVE 3 TO WS-LINHAS-PAGINA.

       8000-LER-FUNCIONARIO.
           READ ARQ-FUNCIONARIOS
               AT END
                   SET FIM-ARQUIVO TO TRUE
               NOT AT END
                   ADD 1 TO WS-QTD-LIDOS
           END-READ.

       9999-ABORTAR.
           MOVE 12 TO RETURN-CODE
           STOP RUN.
