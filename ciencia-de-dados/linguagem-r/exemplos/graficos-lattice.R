# =============================================================
# Capítulo 13 - Gráficos condicionais com o lattice
# Explicação passo a passo: capitulos/13-graficos-lattice.md
# Usa só dados que vêm com o R: trees, chickwts, CO2 e esoph.
# =============================================================

# O lattice já vem com o R: basta carregar
library(lattice)

# ---- 1. Boxplot ---------------------------------------------
bwplot(trees$Volume)
bwplot(trees$Volume, main = "Árvores", xlab = "Volume")

# ---- 2. Histograma ------------------------------------------
# aspect = proporção altura/largura; nint = número de faixas
# type = "percent", "count" ou "density"
histogram(trees$Volume, main = "Árvores", xlab = "Volume", aspect = 1,
          type = "percent", nint = 20)

# ---- 3. Histograma condicional ------------------------------
head(chickwts, 3)
table(chickwts$feed)
histogram(chickwts$weight)

# soma (como na aula) e média por alimentação
aggregate(chickwts$weight, by = list(chickwts$feed), FUN = sum)
aggregate(weight ~ feed, data = chickwts, FUN = mean)

# um painel por alimentação
histogram(~ weight | feed, data = chickwts)

# ---- 4. Dispersão condicional -------------------------------
head(CO2, 3)
# como na aula: conc no eixo y
xyplot(CO2$conc ~ CO2$uptake)
xyplot(CO2$conc ~ CO2$uptake | CO2$Type)
xyplot(CO2$conc ~ CO2$uptake | CO2$Treatment)

# com a resposta (uptake) no eixo y, e as duas condições juntas
xyplot(uptake ~ conc | Type * Treatment, data = CO2,
       xlab = "Concentração de CO2 (mL/L)", ylab = "Absorção (µmol/m² s)")

# groups = cores no mesmo painel
xyplot(uptake ~ conc | Type, groups = Treatment, data = CO2, auto.key = TRUE,
       xlab = "Concentração de CO2 (mL/L)", ylab = "Absorção (µmol/m² s)")

# ---- 5. Câncer de esôfago -----------------------------------
head(esoph, 3)
casos <- aggregate(cbind(ncases, ncontrols) ~ alcgp + tobgp, data = esoph, FUN = sum)
casos$proporcao <- casos$ncases / (casos$ncases + casos$ncontrols)
aggregate(cbind(ncases, ncontrols) ~ alcgp, data = esoph, FUN = sum)
barchart(proporcao ~ alcgp | tobgp, data = casos, ylim = c(0, 1),
         xlab = "Álcool por dia", ylab = "Proporção de casos")

# ---- 6. Dentro de função, laço ou source(): print() ---------
for (coluna in names(trees)) {
  print(histogram(trees[[coluna]], xlab = coluna))
}
