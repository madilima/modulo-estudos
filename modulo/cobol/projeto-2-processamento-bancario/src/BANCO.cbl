      ******************************************************************
      * PROGRAMA : BANCO
      * SISTEMA  : PROCESSAMENTO BANCARIO (MINI PROJETO 2)
      * OBJETIVO : ATUALIZAR O CADASTRO DE CONTAS COM OS MOVIMENTOS DO
      *            DIA, NO ESTILO DE UM BATCH NOTURNO DE BANCO:
      *            1) ORDENA OS MOVIMENTOS (SORT) POR CONTA/DATA/HORA
      *            2) CASA CADASTRO x MOVIMENTOS (BALANCE LINE)
      *            3) VALIDA CADA MOVIMENTO (SUBPROGRAMA VALIDMOV +
      *               REGRAS DA CONTA) E APLICA OU REJEITA
      *            4) GERA O NOVO CADASTRO, O EXTRATO E OS REJEITADOS
      *
      * ENTRADAS : dados/contas.dat          CADASTRO (LRECL 53)
      *            dados/movimentos.dat      MOVIMENTOS (LRECL 50)
      * SAIDAS   : saida/movimentos-ordenados.dat
      *            saida/contas-atualizado.dat   NOVO CADASTRO
      *            saida/extrato.rel             EXTRATO POR CONTA
      *            saida/rejeitados.rel          MOVIMENTOS RECUSADOS
      *
      * REGRAS   : D = DEPOSITO (CREDITO)
      *            S = SAQUE (DEBITO, PRECISA DE SALDO + LIMITE)
      *            T = TARIFA (DEBITO, COBRADA MESMO SEM SALDO)
      *            CONTA BLOQUEADA NAO ACEITA MOVIMENTO
      *
      * RETURN-CODE: 0 = OK   4 = HOUVE REJEITADOS   12 = ERRO GRAVE
      ******************************************************************
       IDENTIFICATION DIVISION.
       PROGRAM-ID. BANCO.

       ENVIRONMENT DIVISION.
       CONFIGURATION SECTION.
       SPECIAL-NAMES.
           DECIMAL-POINT IS COMMA.

       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT ARQ-CONTAS ASSIGN TO "dados/contas.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-CONTAS.
           SELECT ARQ-MOVTOS ASSIGN TO "dados/movimentos.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-MOVTOS.
           SELECT ARQ-SORT ASSIGN TO "SORTWORK".
           SELECT ARQ-MOVTOS-ORD
               ASSIGN TO "saida/movimentos-ordenados.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-ORD.
           SELECT ARQ-CONTAS-NOVO
               ASSIGN TO "saida/contas-atualizado.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-NOVO.
           SELECT ARQ-EXTRATO ASSIGN TO "saida/extrato.rel"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-EXTRATO.
           SELECT ARQ-REJEITADOS ASSIGN TO "saida/rejeitados.rel"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-FS-REJ.

       DATA DIVISION.
       FILE SECTION.
      *--- CADASTRO: FD "GENERICO" + READ INTO / WRITE FROM ------------
       FD  ARQ-CONTAS.
       01  REG-CONTA-ANT       PIC X(53).

       FD  ARQ-CONTAS-NOVO.
       01  REG-CONTA-NOVO      PIC X(53).

      *--- MOVIMENTOS: O MESMO COPYBOOK COM PREFIXOS DIFERENTES --------
       FD  ARQ-MOVTOS.
       COPY MOVTO REPLACING ==:MV:== BY ==MOV==.

       SD  ARQ-SORT.
       COPY MOVTO REPLACING ==:MV:== BY ==SRT==.

       FD  ARQ-MOVTOS-ORD.
       COPY MOVTO REPLACING ==:MV:== BY ==ORD==.

       FD  ARQ-EXTRATO.
       01  REG-EXTRATO         PIC X(80).

       FD  ARQ-REJEITADOS.
       01  REG-REJEITADO       PIC X(80).

       WORKING-STORAGE SECTION.
      *--- CONTA QUE ESTA SENDO ATUALIZADA (COPYBOOK) ------------------
       COPY CONTA.
       COPY VALIDRET.

      *--- FILE STATUS -------------------------------------------------
       01 WS-FS-CONTAS         PIC XX.
       01 WS-FS-MOVTOS         PIC XX.
       01 WS-FS-ORD            PIC XX.
       01 WS-FS-NOVO           PIC XX.
       01 WS-FS-EXTRATO        PIC XX.
       01 WS-FS-REJ            PIC XX.

      *--- CHAVES DO BALANCE LINE --------------------------------------
      *    SAO ALFANUMERICAS PARA PODER RECEBER HIGH-VALUES (O MAIOR
      *    VALOR POSSIVEL) NO FIM DE CADA ARQUIVO
       01 WS-CHAVE-CONTA       PIC X(6).
       01 WS-CHAVE-MOVTO       PIC X(6).
       01 WS-CHAVE-CONTA-ANT   PIC X(6)       VALUE LOW-VALUES.

       01 WS-TEVE-MOVIMENTO    PIC X.
          88 CONTA-TEVE-MOVIMENTO             VALUE "S".
          88 CONTA-SEM-MOVIMENTO              VALUE "N".

       01 WS-MOTIVO            PIC X(30).

      *--- DATA DO PROCESSAMENTO ---------------------------------------
       01 WS-DATA-PROC.
          05 WS-PROC-ANO       PIC 9(4).
          05 WS-PROC-MES       PIC 99.
          05 WS-PROC-DIA       PIC 99.
       01 WS-DATA-AUX.
          05 WS-AUX-ANO        PIC 9(4).
          05 WS-AUX-MES        PIC 99.
          05 WS-AUX-DIA        PIC 99.
       01 WS-DATA-EDITADA      PIC X(10).

      *--- CONTADORES E TOTAIS -----------------------------------------
       01 WS-CONTADORES.
          05 WS-QTD-CONTAS     PIC 9(7)       VALUE 0.
          05 WS-QTD-MOVTOS     PIC 9(7)       VALUE 0.
          05 WS-QTD-APLICADOS  PIC 9(7)       VALUE 0.
          05 WS-QTD-REJEITADOS PIC 9(7)       VALUE 0.
          05 WS-TOTAL-CREDITOS PIC 9(11)V99   VALUE 0.
          05 WS-TOTAL-DEBITOS  PIC 9(11)V99   VALUE 0.

      *--- LINHAS DO EXTRATO -------------------------------------------
       01 EXT-CAB-1.
          05 FILLER            PIC X(51)
                               VALUE "EXTRATO DE CONTA CORRENTE".
          05 FILLER            PIC X(15)      VALUE "PROCESSAMENTO: ".
          05 EXT-CAB1-DATA     PIC X(10).
       01 EXT-IGUAIS           PIC X(80)      VALUE ALL "=".
       01 EXT-TRACOS           PIC X(80)      VALUE ALL "-".
       01 EXT-CAB-CONTA.
          05 FILLER            PIC X(7)       VALUE "CONTA: ".
          05 EXT-CONTA         PIC 9(6).
          05 FILLER            PIC X(11)      VALUE "  TITULAR: ".
          05 EXT-TITULAR       PIC X(25).
          05 FILLER            PIC X(10)      VALUE "  LIMITE: ".
          05 EXT-LIMITE        PIC Z.ZZZ.ZZ9,99.
       01 EXT-CAB-COLUNAS.
          05 FILLER            PIC X(12)      VALUE "DATA".
          05 FILLER            PIC X(22)      VALUE "HISTORICO".
          05 FILLER            PIC X(13)      VALUE "        VALOR".
          05 FILLER            PIC X(4)       VALUE " D/C".
          05 FILLER            PIC X(16)      VALUE "           SALDO".
       01 EXT-DETALHE.
          05 EXT-DATA          PIC X(10).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 EXT-HISTORICO     PIC X(20).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 EXT-VALOR         PIC ZZ.ZZZ.ZZ9,99.
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 EXT-DC            PIC X.
          05 FILLER            PIC X(3)       VALUE SPACES.
          05 EXT-SALDO         PIC ---.---.--9,99.
       01 EXT-SALDO-LINHA.
          05 FILLER            PIC X(12)      VALUE SPACES.
          05 EXT-SALDO-TEXTO   PIC X(39).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 EXT-SALDO-VALOR   PIC ---.---.--9,99.

      *--- LINHAS DO RELATORIO DE REJEITADOS ---------------------------
       01 REJ-CAB-1.
          05 FILLER            PIC X(51)
                               VALUE "MOVIMENTOS REJEITADOS".
          05 FILLER            PIC X(15)      VALUE "PROCESSAMENTO: ".
          05 REJ-CAB1-DATA     PIC X(10).
       01 REJ-CAB-COLUNAS.
          05 FILLER            PIC X(8)       VALUE "CONTA".
          05 FILLER            PIC X(12)      VALUE "DATA".
          05 FILLER            PIC X(5)       VALUE "TIPO".
          05 FILLER            PIC X(13)      VALUE "        VALOR".
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 FILLER            PIC X(30)      VALUE "MOTIVO".
       01 REJ-DETALHE.
          05 REJ-CONTA         PIC 9(6).
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 REJ-DATA          PIC X(10).
          05 FILLER            PIC X(4)       VALUE SPACES.
          05 REJ-TIPO          PIC X.
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 REJ-VALOR         PIC ZZ.ZZZ.ZZ9,99.
          05 FILLER            PIC X(2)       VALUE SPACES.
          05 REJ-MOTIVO        PIC X(30).

      *--- RESUMO NO CONSOLE -------------------------------------------
       01 WS-ED-QTD            PIC ZZ.ZZZ.ZZ9.
       01 WS-ED-VALOR          PIC ZZ.ZZZ.ZZ9,99.

       PROCEDURE DIVISION.
      ******************************************************************
      * ROTINA PRINCIPAL
      ******************************************************************
       0000-PRINCIPAL.
           PERFORM 1000-ORDENAR-MOVIMENTOS
           PERFORM 2000-INICIALIZAR
           PERFORM 3000-BALANCE-LINE
               UNTIL WS-CHAVE-CONTA = HIGH-VALUES
                 AND WS-CHAVE-MOVTO = HIGH-VALUES
           PERFORM 4000-FINALIZAR
           STOP RUN.

      ******************************************************************
      * PASSO 1: SORT. O BALANCE LINE SO FUNCIONA SE OS DOIS ARQUIVOS
      * ESTIVEREM NA MESMA ORDEM (AQUI, PELO NUMERO DA CONTA)
      ******************************************************************
       1000-ORDENAR-MOVIMENTOS.
           SORT ARQ-SORT
               ON ASCENDING KEY SRT-CONTA SRT-DATA SRT-HORA
               USING  ARQ-MOVTOS
               GIVING ARQ-MOVTOS-ORD
           IF SORT-RETURN NOT = 0
               DISPLAY "BANCO: ERRO NO SORT. SORT-RETURN = "
                       SORT-RETURN
               PERFORM 9999-ABORTAR
           END-IF.

      ******************************************************************
      * PASSO 2: ABRE ARQUIVOS, CABECALHOS E PRIMEIRAS LEITURAS
      ******************************************************************
       2000-INICIALIZAR.
           OPEN INPUT ARQ-CONTAS ARQ-MOVTOS-ORD
           IF WS-FS-CONTAS NOT = "00" OR WS-FS-ORD NOT = "00"
               DISPLAY "BANCO: ERRO NA ABERTURA DAS ENTRADAS - FS "
                       WS-FS-CONTAS " / " WS-FS-ORD
               PERFORM 9999-ABORTAR
           END-IF
           OPEN OUTPUT ARQ-CONTAS-NOVO ARQ-EXTRATO ARQ-REJEITADOS
           IF WS-FS-NOVO NOT = "00" OR WS-FS-EXTRATO NOT = "00"
                                    OR WS-FS-REJ NOT = "00"
               DISPLAY "BANCO: ERRO NA ABERTURA DAS SAIDAS"
               PERFORM 9999-ABORTAR
           END-IF

           MOVE FUNCTION CURRENT-DATE(1:8) TO WS-DATA-PROC
           MOVE WS-DATA-PROC TO WS-DATA-AUX
           PERFORM 8900-EDITAR-DATA
           MOVE WS-DATA-EDITADA TO EXT-CAB1-DATA REJ-CAB1-DATA

           WRITE REG-EXTRATO FROM EXT-CAB-1
                 AFTER ADVANCING 1 LINE
           WRITE REG-EXTRATO FROM EXT-IGUAIS
                 AFTER ADVANCING 1 LINE
           WRITE REG-REJEITADO FROM REJ-CAB-1
                 AFTER ADVANCING 1 LINE
           WRITE REG-REJEITADO FROM EXT-IGUAIS
                 AFTER ADVANCING 1 LINE
           WRITE REG-REJEITADO FROM REJ-CAB-COLUNAS
                 AFTER ADVANCING 1 LINE
           WRITE REG-REJEITADO FROM EXT-TRACOS
                 AFTER ADVANCING 1 LINE

           PERFORM 8100-LER-CONTA
           PERFORM 8200-LER-MOVIMENTO.

      ******************************************************************
      * PASSO 3: BALANCE LINE (CASAMENTO DE ARQUIVOS)
      *
      *   CONTA < MOVTO  -> A CONTA NAO TEM (MAIS) MOVIMENTOS:
      *                     GRAVA NO NOVO CADASTRO E LE A PROXIMA CONTA
      *   CONTA = MOVTO  -> APLICA O MOVIMENTO NA CONTA EM MEMORIA
      *                     E LE O PROXIMO MOVIMENTO
      *   CONTA > MOVTO  -> MOVIMENTO DE CONTA QUE NAO EXISTE:
      *                     REJEITA E LE O PROXIMO MOVIMENTO
      *
      *   QUANDO UM ARQUIVO ACABA, SUA CHAVE VIRA HIGH-VALUES, ENTAO O
      *   OUTRO ARQUIVO CONTINUA SENDO PROCESSADO ATE ACABAR TAMBEM.
      ******************************************************************
       3000-BALANCE-LINE.
           EVALUATE TRUE
               WHEN WS-CHAVE-CONTA < WS-CHAVE-MOVTO
                   PERFORM 3100-GRAVAR-CONTA
                   PERFORM 8100-LER-CONTA
               WHEN WS-CHAVE-CONTA = WS-CHAVE-MOVTO
                   PERFORM 3200-TRATAR-MOVIMENTO
                   PERFORM 8200-LER-MOVIMENTO
               WHEN OTHER
                   MOVE "CONTA INEXISTENTE" TO WS-MOTIVO
                   PERFORM 3900-REJEITAR-MOVIMENTO
                   PERFORM 8200-LER-MOVIMENTO
           END-EVALUATE.

       3100-GRAVAR-CONTA.
           IF CONTA-TEVE-MOVIMENTO
               MOVE "SALDO ATUAL" TO EXT-SALDO-TEXTO
               MOVE CTA-SALDO     TO EXT-SALDO-VALOR
               WRITE REG-EXTRATO FROM EXT-SALDO-LINHA
                     AFTER ADVANCING 1 LINE
           END-IF
           WRITE REG-CONTA-NOVO FROM CTA-CONTA
           IF WS-FS-NOVO NOT = "00"
               DISPLAY "BANCO: ERRO GRAVANDO CONTA " CTA-NUMERO
                       " - FS " WS-FS-NOVO
               PERFORM 9999-ABORTAR
           END-IF.

      *----------------------------------------------------------------
      * VALIDA O MOVIMENTO: PRIMEIRO OS CAMPOS (SUBPROGRAMA), DEPOIS
      * AS REGRAS QUE DEPENDEM DA CONTA
      *----------------------------------------------------------------
       3200-TRATAR-MOVIMENTO.
           CALL "VALIDMOV" USING ORD-MOVIMENTO VR-RETORNO
           EVALUATE TRUE
               WHEN NOT VR-MOVIMENTO-OK
                   MOVE VR-MENSAGEM TO WS-MOTIVO
                   PERFORM 3900-REJEITAR-MOVIMENTO
               WHEN CTA-BLOQUEADA
                   MOVE "CONTA BLOQUEADA" TO WS-MOTIVO
                   PERFORM 3900-REJEITAR-MOVIMENTO
               WHEN ORD-SAQUE
                AND ORD-VALOR > CTA-SALDO + CTA-LIMITE
                   MOVE "SALDO INSUFICIENTE" TO WS-MOTIVO
                   PERFORM 3900-REJEITAR-MOVIMENTO
               WHEN OTHER
                   PERFORM 3300-EFETIVAR-MOVIMENTO
           END-EVALUATE.

       3300-EFETIVAR-MOVIMENTO.
           IF CONTA-SEM-MOVIMENTO
               PERFORM 3310-IMPRIMIR-CAB-CONTA
               SET CONTA-TEVE-MOVIMENTO TO TRUE
           END-IF

           EVALUATE TRUE
               WHEN ORD-DEPOSITO
                   ADD ORD-VALOR TO CTA-SALDO
                   ADD ORD-VALOR TO WS-TOTAL-CREDITOS
                   MOVE "C" TO EXT-DC
      *        DOIS WHEN SEGUIDOS = MESMA ACAO PARA OS DOIS CASOS
               WHEN ORD-SAQUE
               WHEN ORD-TARIFA
                   SUBTRACT ORD-VALOR FROM CTA-SALDO
                   ADD ORD-VALOR TO WS-TOTAL-DEBITOS
                   MOVE "D" TO EXT-DC
           END-EVALUATE
           ADD 1 TO WS-QTD-APLICADOS

           MOVE ORD-DATA TO WS-DATA-AUX
           PERFORM 8900-EDITAR-DATA
           MOVE WS-DATA-EDITADA TO EXT-DATA
           MOVE ORD-DESCRICAO   TO EXT-HISTORICO
           MOVE ORD-VALOR       TO EXT-VALOR
           MOVE CTA-SALDO       TO EXT-SALDO
           WRITE REG-EXTRATO FROM EXT-DETALHE
                 AFTER ADVANCING 1 LINE.

       3310-IMPRIMIR-CAB-CONTA.
           MOVE CTA-NUMERO  TO EXT-CONTA
           MOVE CTA-TITULAR TO EXT-TITULAR
           MOVE CTA-LIMITE  TO EXT-LIMITE
           WRITE REG-EXTRATO FROM EXT-CAB-CONTA
                 AFTER ADVANCING 2 LINES
           WRITE REG-EXTRATO FROM EXT-CAB-COLUNAS
                 AFTER ADVANCING 1 LINE
           WRITE REG-EXTRATO FROM EXT-TRACOS
                 AFTER ADVANCING 1 LINE
      *    O SALDO ANTERIOR E O SALDO ANTES DO PRIMEIRO MOVIMENTO
           MOVE "SALDO ANTERIOR" TO EXT-SALDO-TEXTO
           MOVE CTA-SALDO        TO EXT-SALDO-VALOR
           WRITE REG-EXTRATO FROM EXT-SALDO-LINHA
                 AFTER ADVANCING 1 LINE.

       3900-REJEITAR-MOVIMENTO.
           MOVE ORD-CONTA TO REJ-CONTA
           MOVE ORD-DATA  TO WS-DATA-AUX
           PERFORM 8900-EDITAR-DATA
           MOVE WS-DATA-EDITADA TO REJ-DATA
           MOVE ORD-TIPO  TO REJ-TIPO
           IF ORD-VALOR IS NUMERIC
               MOVE ORD-VALOR TO REJ-VALOR
           ELSE
               MOVE ZERO TO REJ-VALOR
           END-IF
           MOVE WS-MOTIVO TO REJ-MOTIVO
           WRITE REG-REJEITADO FROM REJ-DETALHE
                 AFTER ADVANCING 1 LINE
           ADD 1 TO WS-QTD-REJEITADOS.

      ******************************************************************
      * PASSO 4: RESUMO, RETURN-CODE E FECHAMENTO
      ******************************************************************
       4000-FINALIZAR.
           CLOSE ARQ-CONTAS ARQ-MOVTOS-ORD ARQ-CONTAS-NOVO
                 ARQ-EXTRATO ARQ-REJEITADOS

           DISPLAY "=============================================="
           DISPLAY " BANCO - RESUMO DO PROCESSAMENTO"
           DISPLAY "=============================================="
           MOVE WS-QTD-CONTAS TO WS-ED-QTD
           DISPLAY " CONTAS PROCESSADAS ....... " WS-ED-QTD
           MOVE WS-QTD-MOVTOS TO WS-ED-QTD
           DISPLAY " MOVIMENTOS LIDOS ......... " WS-ED-QTD
           MOVE WS-QTD-APLICADOS TO WS-ED-QTD
           DISPLAY " MOVIMENTOS APLICADOS ..... " WS-ED-QTD
           MOVE WS-QTD-REJEITADOS TO WS-ED-QTD
           DISPLAY " MOVIMENTOS REJEITADOS .... " WS-ED-QTD
           MOVE WS-TOTAL-CREDITOS TO WS-ED-VALOR
           DISPLAY " TOTAL DE CREDITOS ........ " WS-ED-VALOR
           MOVE WS-TOTAL-DEBITOS TO WS-ED-VALOR
           DISPLAY " TOTAL DE DEBITOS ......... " WS-ED-VALOR
           DISPLAY "=============================================="

           IF WS-QTD-REJEITADOS > 0
               MOVE 4 TO RETURN-CODE
           ELSE
               MOVE 0 TO RETURN-CODE
           END-IF.

      ******************************************************************
      * LEITURAS
      ******************************************************************
       8100-LER-CONTA.
           READ ARQ-CONTAS INTO CTA-CONTA
               AT END
                   MOVE HIGH-VALUES TO WS-CHAVE-CONTA
               NOT AT END
                   ADD 1 TO WS-QTD-CONTAS
                   MOVE CTA-NUMERO TO WS-CHAVE-CONTA
                   SET CONTA-SEM-MOVIMENTO TO TRUE
      *            O BALANCE LINE PRESSUPOE O CADASTRO EM ORDEM:
      *            SE NAO ESTIVER, E MELHOR PARAR DO QUE ESTRAGAR TUDO
                   IF WS-CHAVE-CONTA NOT > WS-CHAVE-CONTA-ANT
                       DISPLAY "BANCO: CADASTRO FORA DE ORDEM NA CONTA "
                               CTA-NUMERO
                       PERFORM 9999-ABORTAR
                   END-IF
                   MOVE WS-CHAVE-CONTA TO WS-CHAVE-CONTA-ANT
           END-READ.

       8200-LER-MOVIMENTO.
           READ ARQ-MOVTOS-ORD
               AT END
                   MOVE HIGH-VALUES TO WS-CHAVE-MOVTO
               NOT AT END
                   ADD 1 TO WS-QTD-MOVTOS
                   MOVE ORD-CONTA TO WS-CHAVE-MOVTO
           END-READ.

      *----------------------------------------------------------------
      * AAAAMMDD (WS-DATA-AUX) -> DD/MM/AAAA (WS-DATA-EDITADA)
      *----------------------------------------------------------------
       8900-EDITAR-DATA.
           STRING WS-AUX-DIA "/" WS-AUX-MES "/" WS-AUX-ANO
               DELIMITED BY SIZE INTO WS-DATA-EDITADA
           END-STRING.

       9999-ABORTAR.
           DISPLAY "BANCO: PROCESSAMENTO CANCELADO"
           MOVE 12 TO RETURN-CODE
           STOP RUN.
