# Gera as bases de estudo do capítulo 11 (limpeza e tratamento de dados).
# Elas reproduzem os problemas das bases Churn.csv e tempo.csv usadas no
# curso "Formação Cientista de Dados", mas os valores são sintéticos.
# Rode a partir da pasta linguagem-r:  Rscript ferramentas/gerar-bases-limpeza.R

set.seed(2026)
n <- 998

estado <- sample(c("RS", "SC", "PR"), n, replace = TRUE, prob = c(0.48, 0.26, 0.26))
estado[c(40, 211, 377, 702)] <- "SP"   # fora da região atendida
estado[150] <- "RP"                     # erro de digitação
estado[613] <- "TD"                     # sigla que não existe

genero <- sample(c("Feminino", "Masculino"), n, replace = TRUE, prob = c(0.47, 0.53))
genero[c(29, 310)] <- "F"
genero[455] <- "Fem"
genero[c(7, 16, 98, 260, 520, 871)] <- "M"
genero[c(55, 120, 333, 404, 590, 666, 777, 950)] <- ""   # vazio: vira NA na importação

idade <- round(pmin(pmax(rnorm(n, 38.5, 9), 18), 82))
idade[c(85, 400)] <- c(-20, -10)
idade[c(230, 640)] <- c(140, 120)

saldo <- ifelse(runif(n) < 0.3, 0, round(runif(n, 3e6, 2.1e7)))
salario <- round(rlnorm(n, log(8e6), 0.9))
salario[salario < 9677] <- 9677
salario[c(8, 300, 750)] <- c(11934688000, 6.9e9, 4.2e9)   # digitados com zeros a mais
salario[c(18, 102, 287, 445, 512, 803, 911)] <- NA

churn <- data.frame(
  X0 = 1:n,
  X1 = pmin(pmax(round(rnorm(n, 650, 95)), 376), 850),
  X2 = estado,
  X3 = genero,
  X4 = idade,
  X4.1 = sample(0:10, n, replace = TRUE),
  X6 = saldo,
  X7 = sample(1:4, n, replace = TRUE, prob = c(0.5, 0.46, 0.03, 0.01)),
  X8 = rbinom(n, 1, 0.7),
  X9 = rbinom(n, 1, 0.51),
  X10 = salario,
  X11 = rbinom(n, 1, 0.2)
)
# o cliente de Id 81 foi gravado duas vezes
churn <- rbind(churn[1:81, ], churn[81, ], churn[82:n, ])

# O arquivo original tem um cabeçalho numérico (0;1;2;3;4;4;6;...) que o R
# transforma em X0, X1... ao importar. Reproduzimos o mesmo cabeçalho.
cabecalho <- "0;1;2;3;4;4;6;7;8;9;10;11"
linhas <- apply(churn, 1, function(l) paste(trimws(l), collapse = ";"))
linhas <- gsub(";NA;", ";;", linhas)
writeLines(c(cabecalho, linhas), "dados/Churn.csv", useBytes = TRUE)

tempo <- data.frame(
  Aparencia   = c("sol", "sol", "nublado", "chuva", "chuva", "chuva", "nublado", "sol", "sol", "chuva", "menos", "nublado", "nublado", "chuva"),
  Temperatura = c(85, 80, 83, 70, 68, 65, 64, 72, 69, 75, 75, 72, 81, 1220),
  Umidade     = c(85, 90, 86, NA, 80, 70, 65, 95, 70, 80, 70, 90, 75, 200),
  Vento       = c("FALSO", "VERDADEIRO", "FALSO", "FALSO", "FALSO", "VERDADEIRO", "VERDADEIRO", "FALSO", "FALSO", NA, "VERDADEIRO", "VERDADEIRO", "FALSO", "VERDADEIRO"),
  Jogar       = c("nao", "nao", "sim", "sim", "sim", "nao", "sim", "nao", "sim", "sim", "sim", "sim", "sim", "nao")
)
write.table(tempo, "dados/tempo.csv", sep = ";", row.names = FALSE, quote = FALSE, na = "")
cat("bases geradas:", nrow(churn), "linhas em Churn.csv,", nrow(tempo), "em tempo.csv\n")
