# =============================================================
# Capítulo 12 - Gráficos básicos com o R base
# Explicação passo a passo: capitulos/12-graficos-basicos-r-base.md
# Usa só dados que vêm com o R: trees (cerejeiras) e CO2 (plantas).
# =============================================================

# ---- 1. Conhecer os dados -----------------------------------
head(trees, 3)
dim(trees)

# ---- 2. Histograma ------------------------------------------
hist(trees$Height)
hist(trees$Height, main = "Árvores", xlab = "Altura (pés)", ylab = "Frequência", col = "blue")
hist(trees$Height, main = "Árvores", xlab = "Altura (pés)", ylab = "Frequência", col = "blue",
     density = 20, breaks = 20)

# ---- 3. Densidade -------------------------------------------
densidade <- density(trees$Height)
plot(densidade, main = "Densidade da altura", xlab = "Altura (pés)", ylab = "Densidade")

# ---- 4. Densidade sobre o histograma ------------------------
# Jeito da aula: par(new = TRUE) desenha por cima, mas cada gráfico tem a sua escala.
# No RStudio, execute o bloco inteiro de uma vez (Ctrl+Shift+Enter).
hist(trees$Height, main = NULL, xlab = NULL)
par(new = TRUE)
plot(densidade)

# Jeito recomendado: histograma em densidade + lines(), tudo no mesmo eixo
hist(trees$Height, freq = FALSE, ylim = c(0, 0.07), col = "#cbb2f5", border = "white",
     main = "Altura das árvores", xlab = "Altura (pés)", ylab = "Densidade")
lines(densidade, col = "#7e0090", lwd = 2)

# ---- 5. Dispersão -------------------------------------------
plot(trees$Girth, trees$Volume)
plot(trees$Girth, trees$Volume, main = "Árvores", col = "blue", pch = 20,
     xlab = "Diâmetro (polegadas)", ylab = "Volume (pés cúbicos)")

# ---- 6. Mudar o tipo ----------------------------------------
plot(trees$Girth, trees$Volume, main = "Árvores", col = "blue", type = "l",
     xlab = "Diâmetro (polegadas)", ylab = "Volume (pés cúbicos)")

# ---- 7. Tremulação (jitter) ---------------------------------
set.seed(42)   # o deslocamento é sorteado: a semente deixa o gráfico reproduzível
plot(jitter(trees$Girth), trees$Volume, main = "Árvores", col = "blue", pch = 20,
     xlab = "Diâmetro (polegadas)", ylab = "Volume (pés cúbicos)")

# ---- 8. Legenda com dimensão categórica ---------------------
plot(CO2$conc, CO2$uptake, pch = 20, col = CO2$Treatment,
     main = "Absorção de CO2", xlab = "Concentração de CO2 (mL/L)", ylab = "Absorção (µmol/m² s)")
legend("topleft", legend = levels(CO2$Treatment), col = seq_along(levels(CO2$Treatment)), pch = 20)

# ---- 9. Legenda como na aula: fill e cex ---------------------
# fill = 1:2 usa as mesmas cores da paleta que col = CO2$Treatment
plot(CO2$conc, CO2$uptake, pch = 20, col = CO2$Treatment)
legend("topleft", legend = levels(CO2$Treatment), cex = 1, fill = 1:2)

# ---- 10. Todas as combinações --------------------------------
plot(trees)

# ---- 11. Dividir a tela --------------------------------------
split.screen(figs = c(2, 2))
screen(1)
plot(trees$Girth, trees$Volume)
screen(2)
plot(trees$Girth, trees$Height)
screen(3)
plot(trees$Height, trees$Volume)
screen(4)
hist(trees$Volume)
close.screen(all = TRUE)

# o mesmo com par(mfrow)
par(mfrow = c(2, 2))
plot(trees$Girth, trees$Volume)
plot(trees$Girth, trees$Height)
plot(trees$Height, trees$Volume)
hist(trees$Volume)
par(mfrow = c(1, 1))

# ---- 12. Boxplot ---------------------------------------------
boxplot(trees$Volume, main = "Árvores", xlab = "Volume")
boxplot(trees$Volume, main = "Árvores", xlab = "Volume", col = "blue", horizontal = TRUE)
boxplot(trees$Volume, main = "Árvores", xlab = "Volume", col = "blue", outline = FALSE)
boxplot(trees$Height, main = "Árvores", xlab = "Altura", col = "blue", notch = TRUE)
boxplot.stats(trees$Height)
boxplot.stats(trees$Height)$stats
boxplot(trees)

# ---- 13. Agregação e barras ----------------------------------
spray <- aggregate(. ~ spray, data = InsectSprays, sum)
spray
barplot(spray$count, col = gray.colors(6), xlab = "Spray", ylab = "Total",
        names.arg = spray$spray)
box()

# ---- 14. Pizza -----------------------------------------------
pie(spray$count, labels = spray$spray, main = "Spray", col = c(1:6))
pie(spray$count, labels = NA, main = "Spray", col = c(1:6))
legend("bottomright", legend = spray$spray, cex = 1, fill = c(1:6))
