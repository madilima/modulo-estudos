# =============================================================
# Lista 03 - Faça você mesmo: análise exploratória de dados.csv
# Empenho em diárias e PIB dos municípios gaúchos
# Enunciado: lista-03-diarias-enunciado.md
# Rode a partir da pasta linguagem-r, com o arquivo da aula em dados/dados.csv
#
# Colunas: CODIGO, MUNICIPIO, PIB, VALOREMPENHO
# =============================================================

# ---- Importar ------------------------------------------------
# uma coluna só no str()? troque o sep por ","
diarias <- read.csv("dados/dados.csv", sep = ";", na.strings = c("", "NA"))
stopifnot(c("CODIGO", "MUNICIPIO", "PIB", "VALOREMPENHO") %in% names(diarias))

# ---- 1. Conhecer a base --------------------------------------
dim(diarias)
str(diarias)      # PIB e VALOREMPENHO precisam ser num ou int, não chr
head(diarias)
stopifnot(is.numeric(diarias$PIB), is.numeric(diarias$VALOREMPENHO))
colSums(is.na(diarias))
sum(duplicated(diarias$CODIGO))

# ---- 2. Distribuição -----------------------------------------
summary(diarias[, c("PIB", "VALOREMPENHO")])
sapply(diarias[, c("PIB", "VALOREMPENHO")], sd, na.rm = TRUE)

par(mfrow = c(2, 2))
hist(diarias$PIB, main = "PIB", xlab = "PIB", ylab = "Municípios")
hist(diarias$VALOREMPENHO, main = "Empenho em diárias", xlab = "Valor", ylab = "Municípios")
boxplot(diarias$PIB, main = "PIB", horizontal = TRUE)
boxplot(diarias$VALOREMPENHO, main = "Empenho em diárias", horizontal = TRUE)
par(mfrow = c(1, 1))

# ---- 3. Outliers ---------------------------------------------
fora_pib <- diarias$PIB %in% boxplot.stats(diarias$PIB)$out
fora_empenho <- diarias$VALOREMPENHO %in% boxplot.stats(diarias$VALOREMPENHO)$out
diarias[fora_pib | fora_empenho, ]

# ---- 4. Quem mais empenha ------------------------------------
maiores <- head(diarias[order(-diarias$VALOREMPENHO), ], 10)
maiores
par(mar = c(5, 10, 4, 2))   # margem esquerda maior, para caber o nome
barplot(rev(maiores$VALOREMPENHO), names.arg = rev(maiores$MUNICIPIO), horiz = TRUE,
        las = 1, main = "Maiores empenhos em diárias", xlab = "Valor")
par(mar = c(5, 4, 4, 2) + 0.1)

# ---- 5. Relação entre PIB e empenho --------------------------
plot(diarias$PIB, diarias$VALOREMPENHO, pch = 20, main = "PIB e empenho em diárias",
     xlab = "PIB", ylab = "Empenho em diárias")
cor(diarias$PIB, diarias$VALOREMPENHO, use = "complete.obs")

# Spearman usa a ordem, e não o valor: sofre menos com os outliers
cor(diarias$PIB, diarias$VALOREMPENHO, use = "complete.obs", method = "spearman")

# a correlação sem os outliers
sem_fora <- diarias[!(fora_pib | fora_empenho), ]
cor(sem_fora$PIB, sem_fora$VALOREMPENHO, use = "complete.obs")

# ---- 6. Empenho em relação ao PIB ----------------------------
# confira a unidade do PIB (R$ ou mil R$) antes de ler isto como porcentagem
diarias$RAZAO <- diarias$VALOREMPENHO / diarias$PIB
head(diarias[order(-diarias$RAZAO), ], 10)
