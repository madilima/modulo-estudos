# =============================================================
# Projeto: análise de um catálogo musical (Spotify, 2010 a 2019)
# Compara popularidade, duração e energia por gênero e por ano.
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

# ---- 1. Importar --------------------------------------------
# Os nomes originais são abreviados (nrgy, dnce, spch...): renomeia já na entrada.
bruto <- read_csv("dados/spotify_top_music.csv", show_col_types = FALSE) |>
  rename(titulo = title, artista = artist, genero = `top genre`, ano = year,
         energia = nrgy, dancante = dnce, volume_db = dB, ao_vivo = live,
         positividade = val, duracao_s = dur, acustica = acous,
         fala = spch, popularidade = pop)

cat("\n== 1. Base bruta ==\n")
glimpse(bruto)

# ---- 2. Procurar problemas ----------------------------------
cat("\n== 2. Problemas encontrados ==\n")

cat("Valores ausentes (NA):", sum(is.na(bruto)), "\n")

# Zero também pode ser um "NA disfarçado": nenhuma música tem 0 bpm e -60 dB.
cat("\nMúsica com todos os atributos zerados:\n")
bruto |> filter(bpm == 0) |> select(titulo, artista, ano, bpm, energia, volume_db) |> print()

# São sucessos conhecidos: popularidade 0 não faz sentido.
cat("\nPopularidade igual a zero:\n")
bruto |> filter(popularidade == 0) |> select(titulo, artista, ano, popularidade) |> print()

cat("\nMesma música duas vezes no MESMO ano:\n")
bruto |> filter(n() > 1, .by = c(titulo, artista, ano)) |>
  select(titulo, artista, ano, popularidade) |> print()

cat("\nMúsicas que aparecem em anos diferentes:",
    bruto |> distinct(titulo, artista, ano) |> count(titulo, artista) |> filter(n > 1) |> nrow(), "\n")

# ---- 3. Limpar ----------------------------------------------
# Agrupa os 50 gêneros em 6 famílias. O gênero original continua na coluna `genero`.
eletronica <- c("australian dance", "belgian edm", "big room", "brostep", "complextro",
                "downtempo", "edm", "electro", "electro house", "electronic trap",
                "house", "tropical house")
hiphop_rnb <- c("alternative r&b", "atl hip hop", "australian hip hop",
                "canadian contemporary r&b", "canadian hip hop", "chicago rap",
                "detroit hip hop", "escape room", "hip hop", "hip pop")
soul_rock  <- c("acoustic pop", "alaska indie", "baroque pop", "british soul",
                "celtic rock", "folk-pop", "french indie pop", "indie pop",
                "irish singer-songwriter", "metropopolis", "neo mellow", "permanent wave")
outros     <- c("canadian latin", "colombian pop", "contemporary country",
                "hollywood", "latin", "moroccan pop")
outros_pop <- c("pop", "art pop", "australian pop", "barbadian pop", "boy band",
                "canadian pop", "candy pop", "danish pop", "electropop")

familias <- c("Dance pop", "Outros pops", "Eletrônica", "Hip hop e R&B",
              "Soul, rock e indie", "Latino e outros")

# Uma linha por música e ano: base das análises "ao longo dos anos".
por_ano <- bruto |>
  # aspas do Windows-1252 lidas como caractere de controle
  mutate(across(c(titulo, artista),
                \(x) x |> gsub("\u0092", "\u2019", x = _) |>
                  gsub("\u0093", "\u201c", x = _) |> gsub("\u0094", "\u201d", x = _))) |>
  filter(bpm > 0) |>                                        # tira a música zerada
  mutate(popularidade = na_if(popularidade, 0)) |>          # 0 vira NA
  slice_max(popularidade, n = 1, with_ties = FALSE, na_rm = FALSE,
            by = c(titulo, artista, ano)) |>                # repetida no mesmo ano
  mutate(
    familia = case_when(
      genero == "dance pop"    ~ "Dance pop",
      genero %in% outros_pop   ~ "Outros pops",
      genero %in% eletronica   ~ "Eletrônica",
      genero %in% hiphop_rnb   ~ "Hip hop e R&B",
      genero %in% soul_rock    ~ "Soul, rock e indie",
      genero %in% outros       ~ "Latino e outros"
    ) |> factor(levels = familias),
    duracao_min = duracao_s / 60
  )

# Uma linha por música: base das análises "por gênero". Sem isso, quem ficou
# dois anos na lista contaria em dobro.
musicas <- por_ano |> slice_min(ano, n = 1, by = c(titulo, artista))

# Travas: se a base mudar e a limpeza deixar algo passar, o script para aqui.
stopifnot(
  "gênero sem família" = !anyNA(por_ano$familia),
  "música repetida no mesmo ano" = !anyDuplicated(por_ano[c("titulo", "artista", "ano")]),
  "música repetida" = !anyDuplicated(musicas[c("titulo", "artista")]),
  "atributo fora de 0 a 100" = all(between(por_ano$energia, 0, 100))
)

cat("\n== 3. Depois da limpeza ==\n")
cat("Linhas brutas:", nrow(bruto), "| música por ano:", nrow(por_ano),
    "| músicas únicas:", nrow(musicas), "\n")

# ---- 4. Agregações ------------------------------------------
options(pillar.sigfig = 3, pillar.width = 120, width = 120)

cat("\n== 4a. Por família de gênero ==\n")
resumo_familia <- musicas |>
  summarise(musicas = n(),
            artistas = n_distinct(artista),
            popularidade = median(popularidade, na.rm = TRUE),
            duracao_min = median(duracao_min),
            energia = median(energia),
            dancante = median(dancante),
            .by = familia) |>
  arrange(familia)
print(resumo_familia)

cat("\n== 4b. Por ano ==\n")
resumo_ano <- por_ano |>
  summarise(musicas = n(),
            popularidade = median(popularidade, na.rm = TRUE),
            duracao_min = median(duracao_min),
            energia = median(energia),
            dancante = median(dancante),
            acustica = median(acustica),
            .by = ano) |>
  arrange(ano)
print(resumo_ano)

cat("\n== 4c. Por família e biênio ==\n")
# Por ano sobrariam 2 ou 3 músicas em alguns gêneros; de dois em dois anos a
# mediana fica mais estável. Com menos de 5 músicas, o ponto não é mostrado.
minimo <- 5
com_bienio <- por_ano |>
  mutate(inicio = ano - (ano - 2010) %% 2,
         bienio = sprintf("%d–%02d", inicio, (inicio + 1) %% 100))
resumo_bienio <- com_bienio |>
  summarise(musicas = n(),
            popularidade = median(popularidade, na.rm = TRUE),
            duracao_min = median(duracao_min),
            energia = median(energia),
            .by = c(familia, bienio)) |>
  arrange(familia, bienio)
print(resumo_bienio, n = Inf)

cat("\n== 4d. Artistas com mais músicas ==\n")
top_artistas <- musicas |>
  summarise(musicas = n(), popularidade = median(popularidade, na.rm = TRUE), .by = artista) |>
  arrange(desc(musicas), artista)
top_artistas |> slice_head(n = 12) |> print()

cat("\n== 4e. As dez músicas mais populares ==\n")
musicas |> arrange(desc(popularidade), titulo) |>
  select(titulo, artista, genero, ano, popularidade) |> slice_head(n = 10) |> print()

cat("\n== 4f. Correlação com a popularidade ==\n")
# Spearman usa a ordem dos valores: aguenta melhor assimetria e outliers.
atributos <- c("ano", "volume_db", "dancante", "positividade", "energia", "bpm",
               "acustica", "fala", "ao_vivo", "duracao_s")
correlacoes <- tibble(
  atributo = atributos,
  r = sapply(atributos, \(a) cor(musicas[[a]], musicas$popularidade,
                                 method = "spearman", use = "complete.obs"))
) |> arrange(desc(abs(r)))
print(correlacoes)

# ---- 5. Gráficos --------------------------------------------
cores <- c("Dance pop" = "#257de0", "Outros pops" = "#f47230", "Eletrônica" = "#00b894",
           "Hip hop e R&B" = "#f2a600", "Soul, rock e indie" = "#ee7fac",
           "Latino e outros" = "#b5b5b5")
azul <- "#257de0"; cinza <- "#b5b5b5"; tinta <- "#191919"; tinta2 <- "#666666"
fonte <- "Fonte: Spotify Music Data (DataCamp), sucessos de 2010 a 2019."

virgula <- scales::label_number(decimal.mark = ",")

theme_set(
  theme_minimal(base_size = 12) +
    theme(plot.title = element_text(face = "bold", color = tinta),
          plot.subtitle = element_text(color = tinta2, margin = margin(b = 10)),
          plot.caption = element_text(color = tinta2, size = 8.5, hjust = 0),
          plot.title.position = "plot", plot.caption.position = "plot",
          axis.text = element_text(color = tinta2), axis.title = element_text(color = tinta2),
          strip.text = element_text(color = tinta, face = "bold", hjust = 0),
          panel.grid.minor = element_blank(),
          panel.grid.major = element_line(color = "#ececec", linewidth = 0.3),
          plot.background = element_rect(fill = "white", color = NA),
          plot.margin = margin(14, 16, 10, 14))
)

salvar <- function(nome, grafico, largura = 9, altura = 5) {
  ggsave(file.path("graficos", nome), grafico, width = largura, height = altura, dpi = 130)
}
dir.create("graficos", showWarnings = FALSE)

# 5.1 Quantas músicas de cada gênero original?
g1 <- musicas |>
  count(genero) |>
  slice_max(n, n = 10, with_ties = FALSE) |>
  mutate(genero = fct_reorder(genero, n)) |>
  ggplot(aes(n, genero)) +
  geom_col(fill = azul, width = 0.65) +
  geom_text(aes(label = n), hjust = -0.3, color = tinta, size = 3.6) +
  scale_x_continuous(expand = expansion(mult = c(0, 0.08))) +
  labs(title = "Mais da metade dos sucessos é dance pop",
       subtitle = "Músicas únicas nos 10 gêneros mais frequentes (de 50)",
       x = NULL, y = NULL, caption = fonte) +
  theme(panel.grid.major.y = element_blank(), axis.text.x = element_blank(),
        panel.grid.major.x = element_blank())
salvar("01-generos.png", g1)

# 5.2 Como a mistura de gêneros mudou?
g2 <- com_bienio |>
  count(bienio, familia) |>
  mutate(parte = n / sum(n), .by = bienio) |>
  ggplot(aes(bienio, parte, fill = familia)) +
  geom_col(width = 0.68, color = "white", linewidth = 0.7) +
  geom_text(aes(label = ifelse(parte >= 0.08, scales::percent(parte, accuracy = 1), "")),
            position = position_stack(vjust = 0.5), color = tinta, size = 3.4) +
  scale_fill_manual(values = cores) +
  scale_y_continuous(labels = scales::percent, expand = expansion(mult = c(0, 0.02))) +
  labs(title = "O dance pop encolheu e os outros pops ocuparam o espaço",
       subtitle = "Parte de cada família nas músicas da lista, a cada dois anos",
       x = NULL, y = NULL, fill = NULL, caption = fonte) +
  theme(panel.grid.major.x = element_blank())
salvar("02-mistura-de-generos.png", g2, altura = 5.4)

# 5.3 Popularidade, duração e energia por família
rotulos <- c(popularidade = "Popularidade (0 a 100)", duracao_min = "Duração (minutos)",
             energia = "Energia (0 a 100)")
g3 <- musicas |>
  pivot_longer(all_of(names(rotulos)), names_to = "medida", values_to = "valor") |>
  filter(!is.na(valor)) |>
  mutate(medida = factor(rotulos[medida], levels = rotulos)) |>
  ggplot(aes(valor, fct_rev(familia))) +
  geom_boxplot(fill = "#cce3fd", color = "#1757ac", width = 0.55, linewidth = 0.4,
               outlier.size = 0.9, outlier.alpha = 0.5) +
  facet_wrap(~medida, scales = "free_x") +
  labs(title = "Hip hop e soul/rock/indie têm as músicas mais longas",
       subtitle = "O traço grosso é a mediana e a caixa guarda metade das músicas. “Latino e outros” tem só 11",
       x = NULL, y = NULL, caption = fonte) +
  theme(panel.spacing.x = unit(1.4, "lines"), panel.grid.major.y = element_blank())
salvar("03-comparacao-por-familia.png", g3, largura = 11)

# 5.4 Como as medidas mudaram, no geral?
rotulos_ano <- c(rotulos, dancante = "Dançante (0 a 100)")
g4 <- por_ano |>
  pivot_longer(all_of(names(rotulos_ano)), names_to = "medida", values_to = "valor") |>
  filter(!is.na(valor)) |>
  summarise(q1 = quantile(valor, 0.25), mediana = median(valor), q3 = quantile(valor, 0.75),
            .by = c(ano, medida)) |>
  mutate(medida = factor(rotulos_ano[medida], levels = rotulos_ano)) |>
  ggplot(aes(ano, mediana)) +
  geom_ribbon(aes(ymin = q1, ymax = q3), fill = "#cce3fd", alpha = 0.7) +
  geom_line(color = azul, linewidth = 0.9) +
  geom_point(color = azul, size = 2) +
  facet_wrap(~medida, scales = "free_y") +
  scale_x_continuous(breaks = seq(2010, 2019, 3)) +
  scale_y_continuous(labels = virgula) +
  labs(title = "Os sucessos ficaram mais curtos e menos enérgicos",
       subtitle = "Linha: mediana do ano. Faixa: metade central das músicas",
       x = NULL, y = NULL,
       caption = paste(fonte, "A popularidade foi medida uma vez só, no fim do período.")) +
  theme(panel.spacing = unit(1.2, "lines"))
salvar("04-tendencias-gerais.png", g4, altura = 6)

# 5.5 E dentro de cada gênero?
longo <- function(d) {
  d |>
    pivot_longer(all_of(names(rotulos)), names_to = "medida", values_to = "valor") |>
    mutate(medida = factor(c("Popularidade", "Duração (min)", "Energia")[match(medida, names(rotulos))],
                           levels = c("Popularidade", "Duração (min)", "Energia")))
}
geral <- com_bienio |>
  summarise(across(all_of(names(rotulos)), \(x) median(x, na.rm = TRUE)), .by = bienio) |>
  longo()
g5 <- resumo_bienio |>
  filter(musicas >= minimo, familia != "Latino e outros") |>
  longo() |>
  ggplot(aes(bienio, valor, group = 1)) +
  geom_line(data = geral, color = cinza, linewidth = 0.8) +
  geom_line(aes(group = familia), color = azul, linewidth = 0.9) +
  geom_point(color = azul, size = 1.9) +
  facet_grid(medida ~ familia, scales = "free_y", switch = "y") +
  scale_x_discrete(labels = \(x) paste0("'", substr(x, 3, 4))) +
  scale_y_continuous(labels = virgula) +
  labs(title = "A energia caiu nas cinco famílias; a duração, em quatro delas",
       subtitle = paste0("Mediana a cada dois anos. Azul: a família. Cinza: todas as músicas. ",
                         "Pontos com menos de ", minimo, " músicas foram omitidos"),
       x = "Início do biênio", y = NULL, caption = fonte) +
  theme(strip.placement = "outside", panel.spacing = unit(1, "lines"),
        strip.text.y.left = element_text(angle = 90, hjust = 0.5))
salvar("05-tendencias-por-genero.png", g5, largura = 11, altura = 6.5)

# 5.6 O que anda junto com a popularidade?
nomes <- c(ano = "Ano na lista", volume_db = "Volume (dB)", dancante = "Dançante",
           positividade = "Positividade", energia = "Energia", bpm = "Andamento (bpm)",
           acustica = "Acústica", fala = "Palavras faladas", ao_vivo = "Ao vivo",
           duracao_s = "Duração")
g6 <- correlacoes |>
  mutate(nome = fct_reorder(nomes[atributo], r)) |>
  ggplot(aes(r, nome)) +
  geom_vline(xintercept = 0, color = tinta2, linewidth = 0.4) +
  geom_segment(aes(x = 0, xend = r, yend = nome), color = cinza, linewidth = 0.8) +
  geom_point(aes(color = atributo == "ano"), size = 3.4) +
  geom_text(aes(label = virgula(round(r, 2)), hjust = ifelse(r >= 0, -0.45, 1.4)),
            color = tinta, size = 3.5) +
  scale_color_manual(values = c(`TRUE` = "#f47230", `FALSE` = azul), guide = "none") +
  scale_x_continuous(limits = c(-1, 1), labels = virgula) +
  labs(title = "Nenhum atributo do som explica a popularidade; o ano explica um pouco",
       subtitle = "Correlação de Spearman com a popularidade (0 = nenhuma relação, 1 ou -1 = relação perfeita)",
       x = NULL, y = NULL, caption = fonte) +
  theme(panel.grid.major.y = element_blank())
salvar("06-correlacao-popularidade.png", g6)

# 5.7 Quem mais aparece?
g7 <- top_artistas |>
  slice_max(musicas, n = 10) |>
  mutate(artista = fct_reorder(artista, musicas)) |>
  ggplot(aes(musicas, artista)) +
  geom_col(fill = azul, width = 0.65) +
  geom_text(aes(label = musicas), hjust = -0.4, color = tinta, size = 3.6) +
  scale_x_continuous(expand = expansion(mult = c(0, 0.08))) +
  labs(title = "Katy Perry é quem mais emplacou músicas na década",
       subtitle = "Músicas únicas por artista principal",
       x = NULL, y = NULL, caption = fonte) +
  theme(panel.grid.major = element_blank(), axis.text.x = element_blank())
salvar("07-artistas.png", g7)

cat("\nGráficos gravados em graficos/:\n")
cat(paste0("  ", list.files("graficos")), sep = "\n")
