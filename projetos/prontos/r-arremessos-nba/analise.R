# =============================================================
# Projeto: arremessos de quatro jogadores da NBA (playoffs de 2021)
# De onde, a que distância e contra quem cada um acerta mais.
# Explicação e conclusões: README.md
#
# Rode a partir da pasta do projeto:  Rscript analise.R
# Os gráficos são gravados em graficos/.
# =============================================================

suppressPackageStartupMessages({
  library(readr)
  library(dplyr)
  library(tidyr)
  library(forcats)
  library(ggplot2)
})
options(pillar.sigfig = 3, width = 120)

# ---- 1. Importar --------------------------------------------
bruto <- read_csv("dados/nba_players_shooting.csv", show_col_types = FALSE)
cat("\n== 1. Base bruta ==\n")
glimpse(bruto)

# ---- 2. Preparar --------------------------------------------
# As medidas estão em pés (1 pé = 30 cm). O aro fica em x = 0, y = 5,25.
aro_y <- 5.25
faixas <- c("(0, 4)", "(5, 9)", "(10, 14)", "(15, 19)", "(20, 24)", "(25, 29)")

arremessos <- bruto |>
  transmute(
    arremessador = SHOOTER, defensor = DEFENDER, x = X, y = Y,
    # factor() com níveis explícitos: sem isso, "10-14" viria antes de "5-9"
    faixa = factor(RANGE, levels = faixas, labels = c("0–4", "5–9", "10–14", "15–19", "20–24", "25–29")),
    acertou = SCORE == "MADE",
    distancia = sqrt(x^2 + (y - aro_y)^2),
    # Linha de três: 22 pés nos cantos e 23,75 no resto do arco. A base não traz
    # o valor da cesta, então ele é calculado pela posição.
    de_tres = (abs(x) >= 22 & y < 14.2) | distancia >= 23.75,
    pontos = acertou * if_else(de_tres, 3, 2),
    area = case_when(de_tres ~ "Três pontos", distancia < 10 ~ "Perto da cesta", TRUE ~ "Meia distância") |>
      factor(levels = c("Perto da cesta", "Meia distância", "Três pontos")),
    lado = case_when(x < -8 ~ "Esquerda", x > 8 ~ "Direita", TRUE ~ "Centro") |>
      factor(levels = c("Esquerda", "Centro", "Direita"))
  )

stopifnot(
  "faixa não reconhecida" = !anyNA(arremessos$faixa),
  "valor ausente" = !anyNA(arremessos),
  "SCORE diferente de MADE/MISSED" = all(bruto$SCORE %in% c("MADE", "MISSED")),
  "jogador defendendo a si mesmo" = all(arremessos$arremessador != arremessos$defensor)
)
cat("\nArremessos:", nrow(arremessos), "| acertos:", sum(arremessos$acertou),
    "| de três:", sum(arremessos$de_tres), "\n")

# ---- 3. Agregações ------------------------------------------
# Taxa de acerto com intervalo de confiança de 95% (Wilson): com poucos
# arremessos o intervalo fica largo e avisa que a taxa é pouco confiável.
wilson <- function(acertos, n, sinal) {
  z <- qnorm(0.975)
  p <- acertos / n
  (p + z^2 / (2 * n) + sinal * z * sqrt(p * (1 - p) / n + z^2 / (4 * n^2))) / (1 + z^2 / n)
}
taxa <- function(dados, ...) {
  dados |>
    summarise(n = n(), acertos = sum(acertou), distancia_media = mean(distancia),
              pontos_por_arremesso = mean(pontos), .by = c(...)) |>
    mutate(acerto = acertos / n,
           baixo = wilson(acertos, n, -1),
           alto = wilson(acertos, n, +1)) |>
    relocate(acerto, baixo, alto, .after = n)
}
minimo <- 10   # com menos arremessos que isso, não apontamos "o melhor"

cat("\n== 3a. Cada arremessador no geral ==\n")
por_jogador <- taxa(arremessos, arremessador) |> arrange(desc(pontos_por_arremesso))
print(por_jogador)

cat("\n== 3b. Melhor posição de cada um (mínimo de", minimo, "arremessos) ==\n")
por_zona <- taxa(arremessos, arremessador, area, lado)
cat("Pelo acerto:\n")
por_zona |> filter(n >= minimo) |> slice_max(acerto, n = 1, by = arremessador) |>
  select(arremessador, area, lado, n, acerto, pontos_por_arremesso) |> print()
cat("Pelos pontos por arremesso:\n")
por_zona |> filter(n >= minimo) |> slice_max(pontos_por_arremesso, n = 1, by = arremessador) |>
  select(arremessador, area, lado, n, acerto, pontos_por_arremesso) |> print()

cat("\n== 3c. Acerto por distância ==\n")
por_faixa <- taxa(arremessos, arremessador, faixa) |> arrange(arremessador, faixa)
por_faixa |>
  mutate(texto = sprintf("%.0f%% (%d)", 100 * acerto, n)) |>
  select(arremessador, faixa, texto) |>
  pivot_wider(names_from = faixa, values_from = texto) |> print()
cat("Melhor faixa de cada um (mínimo de", minimo, "arremessos):\n")
por_faixa |> filter(n >= minimo) |> slice_max(acerto, n = 1, by = arremessador) |>
  select(arremessador, faixa, n, acerto) |> print()

cat("\n== 3d. Defensores: acerto que cada um PERMITIU ==\n")
por_defensor <- taxa(arremessos, defensor) |> arrange(acerto)
print(por_defensor)

cat("\n== 3e. Onde o melhor defensor faz mais diferença? ==\n")
melhor <- por_defensor$defensor[1]
efeito <- arremessos |>
  filter(arremessador != melhor) |>
  summarise(contra_o_melhor = mean(acertou[defensor == melhor]),
            contra_os_outros = mean(acertou[defensor != melhor]),
            pontos_contra_o_melhor = mean(pontos[defensor == melhor]),
            pontos_contra_os_outros = mean(pontos[defensor != melhor]),
            .by = arremessador) |>
  mutate(pontos_evitados = pontos_contra_os_outros - pontos_contra_o_melhor) |>
  arrange(desc(pontos_evitados))
cat("Melhor defensor:", melhor, "\n")
print(efeito)

cat("\n== 3f. Confrontos ==\n")
confrontos <- taxa(arremessos, arremessador, defensor)
confrontos |> select(arremessador, defensor, n, acerto) |> arrange(arremessador, acerto) |> print()

# ---- 4. Gráficos --------------------------------------------
azul <- "#257de0"; laranja <- "#f47230"; cinza <- "#b5b5b5"; tinta <- "#191919"; tinta2 <- "#666666"
fonte <- "Fonte: NBA Shooting Data (DataCamp), playoffs de 2021. Distâncias em pés (1 pé = 30 cm)."
# A coluna DEFENDER não bate com os jogos reais (ver "Limites" no README).
fonte_defesa <- paste0(fonte, "\nOs confrontos não aconteceram de verdade: a coluna de defensor parece simulada.")
ordem <- por_jogador$arremessador
porcento <- scales::label_percent(accuracy = 1)

theme_set(
  theme_minimal(base_size = 12) +
    theme(plot.title = element_text(face = "bold", color = tinta),
          plot.subtitle = element_text(color = tinta2, margin = margin(b = 10)),
          plot.caption = element_text(color = tinta2, size = 8.5, hjust = 0),
          plot.title.position = "plot", plot.caption.position = "plot",
          axis.text = element_text(color = tinta2), axis.title = element_text(color = tinta2),
          strip.text = element_text(color = tinta, face = "bold", hjust = 0),
          legend.position = "top", legend.justification = "left",
          panel.grid.minor = element_blank(),
          panel.grid.major = element_line(color = "#ececec", linewidth = 0.3),
          plot.background = element_rect(fill = "white", color = NA),
          plot.margin = margin(14, 16, 10, 14))
)
salvar <- function(nome, grafico, largura = 9, altura = 5) {
  ggsave(file.path("graficos", nome), grafico, width = largura, height = altura, dpi = 130)
}
dir.create("graficos", showWarnings = FALSE)

# Meia quadra desenhada em pés, com as medidas oficiais da NBA.
arco <- function(raio, centro_y, de, ate) {
  t <- seq(de, ate, length.out = 120)
  data.frame(x = raio * cos(t), y = centro_y + raio * sin(t))
}
quadra <- function() {
  canto <- acos(22 / 23.75)
  linha <- function(d) geom_path(data = d, aes(x, y), inherit.aes = FALSE, color = cinza, linewidth = 0.45)
  list(
    linha(data.frame(x = c(-25, -25, 25, 25, -25), y = c(0, 36, 36, 0, 0))),
    linha(data.frame(x = c(-8, -8, 8, 8), y = c(0, 19, 19, 0))),
    linha(arco(6, 19, 0, 2 * pi)),
    linha(rbind(data.frame(x = 22, y = 0), arco(23.75, aro_y, canto, pi - canto), data.frame(x = -22, y = 0))),
    linha(arco(0.75, aro_y, 0, 2 * pi)),
    linha(data.frame(x = c(-3, 3), y = 4))
  )
}

# 4.1 Mapa da quadra
g1 <- arremessos |>
  mutate(arremessador = factor(arremessador, levels = ordem),
         resultado = if_else(acertou, "Acertou", "Errou")) |>
  ggplot(aes(x, y, color = resultado, shape = resultado)) +
  quadra() +
  geom_point(size = 1.7, stroke = 0.8, alpha = 0.85) +
  facet_wrap(~arremessador) +
  coord_fixed(xlim = c(-25, 25), ylim = c(0, 36)) +
  scale_color_manual(values = c(Acertou = azul, Errou = laranja)) +
  scale_shape_manual(values = c(Acertou = 16, Errou = 4)) +
  labs(title = "De onde cada um arremessou",
       subtitle = "A cesta fica embaixo. Cada ponto é um arremesso",
       x = NULL, y = NULL, color = NULL, shape = NULL, caption = fonte) +
  theme(panel.grid.major = element_blank(), axis.text = element_blank())
salvar("01-mapa-da-quadra.png", g1, altura = 8)

# 4.2 Acertos e erros por distância, todos juntos
g2 <- arremessos |>
  count(faixa, acertou) |>
  mutate(taxa = n / sum(n), .by = faixa) |>
  mutate(resultado = factor(if_else(acertou, "Acertou", "Errou"), levels = c("Errou", "Acertou"))) |>
  ggplot(aes(faixa, n, fill = resultado)) +
  geom_col(width = 0.65, color = "white", linewidth = 0.7) +
  geom_text(aes(label = if_else(acertou, porcento(taxa), "")),
            position = position_stack(vjust = 0.5), color = tinta, size = 3.8) +
  scale_fill_manual(values = c(Acertou = azul, Errou = laranja), breaks = c("Acertou", "Errou")) +
  scale_y_continuous(expand = expansion(mult = c(0, 0.05))) +
  labs(title = "É de longe que mais se arremessa, e de longe que menos se acerta",
       subtitle = "Arremessos dos quatro jogadores por distância; a porcentagem é a taxa de acerto",
       x = "Distância da cesta (pés)", y = "Arremessos", fill = NULL, caption = fonte) +
  theme(panel.grid.major.x = element_blank())
salvar("02-acertos-e-erros-por-distancia.png", g2)

# 4.3 Acerto por distância, cada jogador
g3 <- por_faixa |>
  mutate(arremessador = factor(arremessador, levels = ordem), confiavel = n >= minimo) |>
  ggplot(aes(faixa, acerto)) +
  geom_linerange(aes(ymin = baixo, ymax = alto), color = cinza, linewidth = 0.8) +
  geom_point(aes(fill = confiavel), shape = 21, color = azul, size = 3, stroke = 0.9) +
  geom_text(aes(y = 0, label = n), color = tinta2, size = 3.1, vjust = 1.2) +
  facet_wrap(~arremessador, nrow = 1) +
  scale_fill_manual(values = c(`TRUE` = azul, `FALSE` = "white"), guide = "none") +
  scale_y_continuous(labels = porcento, limits = c(-0.05, 1), breaks = seq(0, 1, 0.25)) +
  labs(title = "De 15 a 24 pés, Seth Curry acerta quase 7 em cada 10",
       subtitle = paste0("Taxa de acerto e intervalo de 95%. Embaixo, o número de arremessos; ",
                         "ponto vazio = menos de ", minimo),
       x = "Distância da cesta (pés)", y = NULL, caption = fonte) +
  theme(panel.grid.major.x = element_blank(), axis.text.x = element_text(size = 8.5),
        panel.spacing.x = unit(1.1, "lines"))
salvar("03-acerto-por-distancia.png", g3, largura = 12)

# 4.4 Pontos por arremesso em cada zona
g4 <- por_zona |>
  mutate(arremessador = factor(arremessador, levels = ordem),
         valor = if_else(n >= minimo, pontos_por_arremesso, NA),
         rotulo = if_else(n >= minimo,
                          sprintf("%s\n%s em %d", sub(".", ",", sprintf("%.2f", pontos_por_arremesso), fixed = TRUE),
                                  porcento(acerto), n),
                          sprintf("só %d", n))) |>
  ggplot(aes(lado, area, fill = valor)) +
  geom_tile(color = "white", linewidth = 1) +
  geom_text(aes(label = rotulo, color = !is.na(valor) & valor >= 1.15), size = 3.1, lineheight = 0.95) +
  facet_wrap(~arremessador, nrow = 1) +
  scale_fill_gradient(low = "#cce3fd", high = "#1757ac", na.value = "#f2f2f2",
                      labels = scales::label_number(decimal.mark = ",", accuracy = 0.1)) +
  scale_color_manual(values = c(`TRUE` = "white", `FALSE` = tinta), guide = "none") +
  labs(title = "Onde cada arremesso rende mais",
       subtitle = "Em cima: pontos por arremesso. Embaixo: taxa de acerto e número de arremessos",
       x = NULL, y = NULL, fill = "Pontos por\narremesso", caption = fonte) +
  theme(panel.grid.major = element_blank(), legend.position = "right")
salvar("04-pontos-por-zona.png", g4, largura = 13)

# 4.5 Defensores
g5 <- por_defensor |>
  mutate(defensor = fct_reorder(defensor, acerto, .desc = TRUE)) |>
  ggplot(aes(acerto, defensor)) +
  geom_linerange(aes(xmin = baixo, xmax = alto), color = cinza, linewidth = 0.9) +
  geom_point(color = azul, size = 3.6) +
  geom_text(aes(label = porcento(acerto)), vjust = -1.1, color = tinta, size = 3.7) +
  scale_x_continuous(labels = porcento, limits = c(0, 1)) +
  labs(title = "Contra Westbrook, só um em cada quatro arremessos entrou",
       subtitle = "Taxa de acerto que cada defensor permitiu, com intervalo de 95% (menor é melhor)",
       x = NULL, y = NULL, caption = fonte_defesa) +
  theme(panel.grid.major.y = element_blank())
salvar("05-defensores.png", g5, altura = 4)

# 4.6 Confrontos
g6 <- confrontos |>
  mutate(arremessador = factor(arremessador, levels = rev(ordem)),
         defensor = factor(defensor, levels = por_defensor$defensor)) |>
  ggplot(aes(defensor, arremessador, fill = acerto)) +
  geom_tile(color = "white", linewidth = 1) +
  geom_text(aes(label = sprintf("%s\n(%d)", porcento(acerto), n), color = acerto >= 0.5),
            size = 3.6, lineheight = 0.95) +
  scale_fill_gradient(low = "#cce3fd", high = "#1757ac", labels = porcento) +
  scale_color_manual(values = c(`TRUE` = "white", `FALSE` = tinta), guide = "none") +
  labs(title = "O defensor muda o resultado de todos os arremessadores",
       subtitle = "Taxa de acerto em cada confronto e, entre parênteses, o número de arremessos",
       x = "Defensor", y = "Arremessador", fill = "Acerto", caption = fonte_defesa) +
  theme(panel.grid.major = element_blank(), legend.position = "right")
salvar("06-confrontos.png", g6)

cat("\nGráficos gravados em graficos/:\n")
cat(paste0("  ", list.files("graficos")), sep = "\n")
