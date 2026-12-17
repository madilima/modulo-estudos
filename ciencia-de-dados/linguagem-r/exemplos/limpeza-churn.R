# =============================================================
# Capítulo 11 - Limpeza e tratamento de dados (base Churn.csv)
# Explicação passo a passo: capitulos/11-limpeza-e-tratamento-de-dados.md
# Rode a partir da pasta linguagem-r (setwd ou "Set As Working Directory").
# =============================================================

# ---- 1. Importar --------------------------------------------
# sep = ";"         o separador do arquivo
# na.strings = ""   célula vazia vira NA
# stringsAsFactors  texto vira fator (categoria)
dados <- read.csv("dados/Churn.csv", sep = ";", na.strings = "", stringsAsFactors = TRUE)
head(dados)
summary(dados)

# ---- 2. Dar nomes corretos às colunas -----------------------
colnames(dados) <- c("Id", "Score", "Estado", "Genero", "Idade", "Patrimonio", "Saldo",
                     "Produtos", "TemCartCredito", "Ativo", "Salario", "Saiu")
head(dados, 3)

# ---- 3. Explorar colunas categóricas ------------------------
table(dados$Estado)
table(dados$Genero, useNA = "ifany")
barplot(table(dados$Estado), main = "Estados", xlab = "Estados")

# ---- 4. Explorar colunas numéricas --------------------------
summary(dados$Score)
summary(dados$Idade)
summary(dados$Salario)
boxplot(dados$Salario, outline = FALSE)   # sem os outliers, para ver a caixa
hist(dados$Idade)

# ---- 5. Valores faltantes (NA) ------------------------------
colSums(is.na(dados))
dados[!complete.cases(dados), c("Id", "Genero", "Salario")]

# Salário: substituir NA pela mediana
mediana_salario <- median(dados$Salario, na.rm = TRUE)
mediana_salario
dados[is.na(dados$Salario), ]$Salario <- mediana_salario
sum(is.na(dados$Salario))

# ---- 6. Falta de padronização em Gênero ---------------------
unique(dados$Genero)
# F e Fem -> Feminino; M e NA -> Masculino (a moda)
dados[is.na(dados$Genero) | dados$Genero == "M", ]$Genero <- "Masculino"
dados[dados$Genero == "F" | dados$Genero == "Fem", ]$Genero <- "Feminino"
summary(dados$Genero)          # os níveis antigos continuam lá, com zero
dados$Genero <- factor(dados$Genero)   # remove os níveis sem uso
summary(dados$Genero)

# ---- 7. Idade fora do domínio -------------------------------
dados[dados$Idade < 0 | dados$Idade > 110, c("Id", "Idade")]
mediana_idade <- median(dados$Idade)
dados[dados$Idade < 0 | dados$Idade > 110, ]$Idade <- mediana_idade
summary(dados$Idade)

# ---- 8. Dados duplicados ------------------------------------
x <- dados[duplicated(dados$Id), ]
x
# Remove só a CÓPIA (a segunda ocorrência), mantendo o registro original
dados <- dados[!duplicated(dados$Id), ]
dados[dados$Id == 81, c("Id", "Score", "Estado", "Genero")]
nrow(dados)

# ---- 9. Estado fora do domínio ------------------------------
summary(dados$Estado)
dados[!dados$Estado %in% c("RS", "SC", "PR"), ]$Estado <- "RS"   # a moda
dados$Estado <- factor(dados$Estado)
summary(dados$Estado)

# ---- 10. Outliers em Salário --------------------------------
desv <- sd(dados$Salario)
desv
media <- mean(dados$Salario)
# critério: mais de 2 desvios-padrão acima da média
dados[dados$Salario > media + 2 * desv, c("Id", "Salario")]
# outro critério: os pontos que o boxplot desenha fora dos "bigodes" (1,5 × IQR)
length(boxplot.stats(dados$Salario)$out)
# substituir os outliers pela mediana
dados[dados$Salario > media + 2 * desv, ]$Salario <- median(dados$Salario)
summary(dados$Salario)

# ---- 11. Conferência final ----------------------------------
str(dados)
colSums(is.na(dados))
