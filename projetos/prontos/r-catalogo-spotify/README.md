# Análise de um catálogo musical (Spotify)

Análise exploratória, em **R**, de cerca de 600 músicas que fizeram sucesso entre **2010 e 2019**. O projeto compara popularidade, duração e energia por gênero e mostra como elas mudaram ao longo dos anos.

**Nível:** iniciante. **Treina:** limpeza, agregações com `dplyr` e gráficos comparativos com `ggplot2`.

## Como rodar

Na primeira vez, instale os pacotes no console do R:

```r
install.packages(c("readr", "dplyr", "tidyr", "forcats", "ggplot2", "scales"))
```

Depois, a partir desta pasta:

```bash
Rscript analise.R
```

O script imprime as tabelas no terminal e grava os sete gráficos em `graficos/`.

```
r-catalogo-spotify/
├── analise.R                    importar → limpar → agregar → desenhar
├── dados/spotify_top_music.csv  a base original, sem alterações
└── graficos/                    gerados pelo script
```

## Resumo das respostas

| Pergunta | Resposta |
|---|---|
| Quais são os gêneros mais frequentes? | **Dance pop**, com 324 das 586 músicas (55%). Depois vêm pop (56) e canadian pop (31) |
| O que mudou na década? | A música mediana ficou **mais curta** (3,68 → 3,37 min) e **menos enérgica** (82 → 68) |
| Isso vale para todos os gêneros? | A energia caiu nas cinco famílias comparadas. A duração caiu em quatro: em soul, rock e indie, subiu |
| Quem mais aparece? | Katy Perry (17 músicas), Rihanna (15), Justin Bieber, Lady Gaga e Maroon 5 (14 cada) |
| O que faz uma música ser top? | Esta base **não responde**: só tem sucessos. Entre eles, nenhum atributo do som tem relação forte com a popularidade |

## A base

[Spotify Music Data](https://www.datacamp.com/pt/workspace/datasets/dataset-r-spotify-music), da DataCamp: 603 linhas, uma por música e ano. O arquivo veio de uma [cópia pública no GitHub](https://github.com/peterphann/spotify-data-analysis), porque a página original exige login.

| Coluna original | No script | O que é |
|---|---|---|
| `top genre` | `genero` | gênero do **artista**, não da música |
| `year` | `ano` | ano em que a música esteve na lista (não o de lançamento) |
| `nrgy` | `energia` | intensidade, de 0 a 100 |
| `dnce` | `dancante` | quanto a música convida a dançar, de 0 a 100 |
| `dB` | `volume_db` | volume médio, em decibéis |
| `val` | `positividade` | de triste (0) a alegre (100) |
| `dur` | `duracao_s` | duração em segundos |
| `acous`, `spch`, `live` | `acustica`, `fala`, `ao_vivo` | quanto a música é acústica, falada ou gravada ao vivo |
| `pop` | `popularidade` | de 0 a 100, quanto maior, mais popular |

## Limpeza

A base não tem nenhum `NA`, mas isso não quer dizer que esteja limpa:

| Problema | O que foi feito |
|---|---|
| *Million Years Ago* (Adele) com 0 bpm, energia 0 e −60 dB | Linha removida: é um valor ausente disfarçado de zero |
| Outros 4 sucessos com popularidade 0 | O 0 virou `NA`; os outros atributos continuam valendo |
| *Sugar* (Maroon 5) duas vezes em 2015 | Ficou a de maior popularidade |
| 15 músicas em dois anos diferentes | Contam nos dois anos na análise por ano, e **uma vez só** na análise por gênero |
| Aspas quebradas nos títulos (`Just Can\u0092t Get Enough`) | Trocadas pelas aspas certas |
| 50 gêneros, muitos com uma música só | Agrupados em 6 famílias, em uma coluna nova |

Sobram **601** linhas de música por ano e **586** músicas únicas. O agrupamento em famílias é uma escolha minha e muda os resultados: as listas estão na etapa 3 do script.

## Gráficos e leituras

### 1. O dance pop domina

![Dez gêneros mais frequentes](graficos/01-generos.png)

### 2. Mas foi perdendo espaço

![Parte de cada família por biênio](graficos/02-mistura-de-generos.png)

O dance pop foi de 66% da lista em 2010–11 para 47% em 2018–19. Os outros pops (pop, canadian pop, boy band, electropop...) quase dobraram, de 18% para 34%.

### 3. Comparando as famílias

![Popularidade, duração e energia por família](graficos/03-comparacao-por-familia.png)

| Família | Músicas | Popularidade | Duração (min) | Energia |
|---|---|---|---|---|
| Dance pop | 324 | 67 | 3,66 | 75 |
| Outros pops | 146 | 73 | 3,63 | 72 |
| Eletrônica | 40 | 72 | 3,56 | 75,5 |
| Hip hop e R&B | 30 | 72,5 | 4,09 | 68 |
| Soul, rock e indie | 35 | 63 | 4,00 | 64 |
| Latino e outros | 11 | 56 | 3,50 | 81 |

Os valores são **medianas**. O gênero mais frequente (dance pop) não é o de maior popularidade mediana (outros pops). Em soul, rock e indie a caixa da energia é a mais larga: a família junta as baladas da Adele e o Coldplay.

### 4. Tendências gerais

![Medianas por ano](graficos/04-tendencias-gerais.png)

> ⚠️ A alta da popularidade **não** quer dizer que as músicas melhoraram. A nota é a do momento da coleta, no fim do período, e favorece o que é recente: as dez músicas mais populares da base são todas de 2019.

### 5. Tendências dentro de cada gênero

![Medianas por família e biênio](graficos/05-tendencias-por-genero.png)

Este gráfico testa uma dúvida importante: a energia geral caiu porque a **mistura** de gêneros mudou, ou caiu **dentro** de cada um? Caiu dentro das cinco famílias. No dance pop, que tem mais músicas e por isso é a curva mais confiável, foi de 80 para 69.

As outras curvas pedem cuidado: eletrônica, hip hop e soul têm de 5 a 16 músicas por ponto, e uma ou duas já mexem na mediana.

### 6. O que anda junto com a popularidade?

![Correlação de cada atributo com a popularidade](graficos/06-correlacao-popularidade.png)

A maior correlação é com o **ano** (0,27), pelo motivo do gráfico 4. Entre os atributos do som, a mais forte é a da energia, e é fraca (−0,14).

### 7. Artistas

![Artistas com mais músicas](graficos/07-artistas.png)

## Limites

- **Só há sucessos.** Para saber o que faz uma música ser top, seria preciso comparar com músicas que não foram. É o *viés de sobrevivência* ([causalidade e vieses](../../../ciencia-de-dados/fundamentos/causalidade-vieses.md)).
- **A quantidade varia por ano**: de 31 músicas em 2019 a 94 em 2015.
- **O gênero é do artista**, então toda música da Rihanna é "barbadian pop", seja balada ou dance.
- **Correlação não é causa**, e aqui ela já é fraca.

## O que estudar aqui

| Conceito | Onde aparece | Capítulo |
|---|---|---|
| `summarise(.by = )`, `mutate`, `slice_max`, `pivot_longer` | etapas 3 e 4 | [5](../../../ciencia-de-dados/linguagem-r/capitulos/05-dplyr-tidyr.md) |
| `facet_wrap`, `facet_grid`, `geom_ribbon`, tema próprio | etapa 5 | [6](../../../ciencia-de-dados/linguagem-r/capitulos/06-ggplot2.md) |
| Mediana, quartis e correlação | etapa 4 | [7](../../../ciencia-de-dados/linguagem-r/capitulos/07-estatistica.md) |
| `NA` disfarçado, duplicados, categorias | etapas 2 e 3 | [11](../../../ciencia-de-dados/linguagem-r/capitulos/11-limpeza-e-tratamento-de-dados.md) |

## Desafios

1. Troque a mediana pela média na tabela por família. Qual família muda mais? Por quê?
2. Mova "electropop" para a família Eletrônica e veja quais conclusões continuam de pé.
3. Refaça a correlação separando por ano. A da energia continua negativa?
4. Faça um gráfico da quantidade de palavras faladas (`fala`) por família.
