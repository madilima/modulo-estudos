# =============================================================
# Lista 02 - Faça você mesmo: tratar os dados de tempo.csv
# Explicação de cada passo: lista-02-tempo.md
# Rode a partir da pasta linguagem-r.
#
# Domínio de cada coluna:
#   Aparencia:   sol, nublado, chuva
#   Temperatura: -130 a 130 (Fahrenheit)
#   Umidade:     0 a 100
#   Vento:       VERDADEIRO / FALSO
#   Jogar:       sim / nao
# =============================================================

# ---- Importar ------------------------------------------------
tempo <- read.csv("dados/tempo.csv", sep = ";", na.strings = "", stringsAsFactors = TRUE)
head(tempo)
summary(tempo)

# ---- Aparência fora do domínio -------------------------------
summary(tempo$Aparencia)
# "menos" não é uma aparência válida: troca pela moda (a mais frequente)
moda_aparencia <- names(which.max(table(tempo$Aparencia)))
moda_aparencia
tempo[!tempo$Aparencia %in% c("sol", "nublado", "chuva"), ]$Aparencia <- moda_aparencia
tempo$Aparencia <- factor(tempo$Aparencia)   # remove o nível "menos"
summary(tempo$Aparencia)

# ---- Temperatura fora do domínio -----------------------------
summary(tempo$Temperatura)
tempo[tempo$Temperatura < -130 | tempo$Temperatura > 130, ]
# a mediana é calculada só com os valores válidos
mediana_temp <- median(tempo$Temperatura[tempo$Temperatura >= -130 & tempo$Temperatura <= 130])
mediana_temp
tempo[tempo$Temperatura < -130 | tempo$Temperatura > 130, ]$Temperatura <- mediana_temp
summary(tempo$Temperatura)

# ---- Umidade: fora do domínio e NA ---------------------------
summary(tempo$Umidade)
validas <- !is.na(tempo$Umidade) & tempo$Umidade >= 0 & tempo$Umidade <= 100
mediana_umid <- median(tempo$Umidade[validas])
mediana_umid
tempo[!validas, ]$Umidade <- mediana_umid
summary(tempo$Umidade)

# ---- Vento: NA -----------------------------------------------
summary(tempo$Vento)
tempo[is.na(tempo$Vento), ]$Vento <- names(which.max(table(tempo$Vento)))
summary(tempo$Vento)

# ---- Jogar: conferir domínio ---------------------------------
summary(tempo$Jogar)

# ---- Conferência final ---------------------------------------
colSums(is.na(tempo))
summary(tempo)
