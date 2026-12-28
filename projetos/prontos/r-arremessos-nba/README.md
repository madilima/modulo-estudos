# Arremessos da NBA

Análise, em **R**, de 776 arremessos de quatro jogadores nos playoffs da NBA de 2021: **Seth Curry**, **Chris Paul**, **Trae Young** e **Russell Westbrook**. De onde cada um acerta mais, a que distância, e contra quem.

**Nível:** iniciante. **Treina:** colunas calculadas, taxas com intervalo de confiança e gráficos sobre um desenho (a quadra).

## Como rodar

Na primeira vez, instale os pacotes no console do R:

```r
install.packages(c("readr", "dplyr", "tidyr", "forcats", "ggplot2", "scales"))
```

Depois, a partir desta pasta:

```bash
Rscript analise.R
```

O script imprime as tabelas no terminal e grava os seis gráficos em `graficos/`.

## Respostas

> ⚠️ As respostas sobre **defesa** (3, 4 e 5) descrevem o que está na base, não o que aconteceu nos jogos. A coluna de defensor parece simulada: veja [Limites](#limites).

| # | Pergunta | Resposta |
|---|---|---|
| 1 | Melhor posição de cada um? | **Curry**: três pontos pela direita (1,78 ponto por arremesso). **Paul**: perto da cesta (1,41). **Westbrook**: meia distância pela direita (1,23, em só 13 arremessos). **Young**: meia distância pelo centro (1,14) |
| 2 | Em que distância cada um mais acerta? | **Curry**: 15 a 19 pés (72%). **Paul**, **Young** e **Westbrook**: 0 a 4 pés (75%, 52% e 40%) |
| 3 | Quem é o melhor defensor? | **Westbrook**: contra ele, só 26% dos arremessos entraram. Contra Young, 73% |
| 4 | Em quem colocar o melhor defensor? | Em **Seth Curry**: é o mais eficiente e o que mais perde com a marcação do Westbrook (1,11 ponto a menos por arremesso) |
| 5 | A eficiência do arremessador e a do defensor têm relação? | O **defensor pesa** no resultado de todos. Já se quem arremessa bem defende bem, quatro jogadores não bastam para dizer |
| 6 | Como acertos e erros se espalham? | Os erros se concentram na linha de três: lá o acerto é de 38%, contra 55% perto da cesta |

"Direita" e "esquerda" são os lados do mapa, com a cesta embaixo. Só entram na disputa de "melhor" as posições com pelo menos 10 arremessos.

## A base

[NBA Shooting Data](https://www.datacamp.com/pt/workspace/datasets/dataset-r-nba-shooting-data), da DataCamp. O arquivo veio de uma [cópia pública no GitHub](https://github.com/kacpersienkiewicz/NBAShootingAnalysis), porque a página original exige login.

| Coluna | O que é |
|---|---|
| `SHOOTER` | quem arremessou |
| `X`, `Y` | posição na quadra, em pés (1 pé = 30 cm); o aro fica em (0, 5,25) |
| `RANGE` | faixa de distância até a cesta |
| `DEFENDER` | quem marcava |
| `SCORE` | `MADE` (acertou) ou `MISSED` (errou) |

A base não tem `NA` nem duplicados. O script **calcula** o que falta: a distância exata, se o arremesso valia três pontos, a área e o lado da quadra.

## Gráficos e leituras

### 1. O mapa da quadra

![Arremessos de cada jogador na quadra](graficos/01-mapa-da-quadra.png)

Cada um tem um desenho: Young arremessa muito embaixo da cesta e atrás da linha de três; Paul vive na meia distância; Curry se espalha pelo arco.

### 2. Acertos e erros por distância

![Acertos e erros por faixa de distância](graficos/02-acertos-e-erros-por-distancia.png)

O exemplo da DataCamp mostra acertos e erros em dois gráficos separados, com as faixas ordenadas pela contagem. Assim, "25–29" parece a melhor distância, porque é a que tem mais acertos. Mas ela também tem mais erros: é onde **mais se arremessa**. Três mudanças resolvem:

- as faixas ficam em ordem de distância (`factor()` com os níveis definidos);
- acertos e erros dividem a mesma barra e a mesma escala;
- o rótulo mostra a **taxa** de acerto, que é o que a pergunta pede.

### 3. Acerto por distância

![Taxa de acerto por distância e jogador](graficos/03-acerto-por-distancia.png)

A linha cinza é o intervalo de confiança de 95%. Os 67% de Westbrook de 10 a 14 pés parecem ótimos, mas vêm de **6 arremessos**: o intervalo vai de 30% a 90%.

### 4. Pontos por arremesso

![Pontos por arremesso em cada zona](graficos/04-pontos-por-zona.png)

A taxa de acerto engana quando os arremessos valem pontos diferentes. O melhor **acerto** de Curry é perto da cesta (68%), mas a bola de três pela direita **rende mais**: 59% × 3 = 1,78 ponto, contra 68% × 2 = 1,36.

### 5. Defensores

![Taxa de acerto permitida por cada defensor](graficos/05-defensores.png)

Aqui, **menor é melhor**. A diferença não vem de arremessos mais difíceis: a distância média enfrentada é parecida entre os quatro (de 14,9 a 17,3 pés).

### 6. Confrontos

![Taxa de acerto em cada confronto](graficos/06-confrontos.png)

A ordem dos defensores quase não muda de uma linha para outra: Westbrook segura todos, e Young cede mais a todos.

| Arremessador | Contra Westbrook | Contra os outros | Pontos evitados por arremesso |
|---|---|---|---|
| Seth Curry | 25% | 74% | 1,11 |
| Chris Paul | 22% | 63% | 0,84 |
| Trae Young | 29% | 50% | 0,45 |

## Limites

- **A coluna de defensor não bate com a realidade.** Na base, os quatro se marcam entre si. Nos playoffs de 2021, porém, o Phoenix Suns de Chris Paul enfrentou Lakers, Nuggets, Clippers e Bucks, e nunca os times dos outros três ([chaves de 2021](https://www.landofbasketball.com/yearbyyear/2020_2021_playoffs_brackets.htm)). Use a parte de defesa como treino de análise, não como fato sobre os jogadores.
- **Westbrook tem só 84 arremessos**, e várias posições têm menos de 10.
- **O valor da cesta é calculado** pela posição; um arremesso em cima da linha pode ter sido classificado errado.
- **Pontos por arremesso** não conta lances livres nem rebotes.

## O que estudar aqui

| Conceito | Onde aparece | Capítulo |
|---|---|---|
| `mutate` com `case_when`, `summarise(.by = )`, `pivot_wider` | etapas 2 e 3 | [5](../../../ciencia-de-dados/linguagem-r/capitulos/05-dplyr-tidyr.md) |
| Função que devolve uma lista de camadas do `ggplot2` (`quadra()`) | etapa 4 | [6](../../../ciencia-de-dados/linguagem-r/capitulos/06-ggplot2.md) |
| Proporção e intervalo de confiança | função `wilson()` | [7](../../../ciencia-de-dados/linguagem-r/capitulos/07-estatistica.md) |

## Desafios

1. Mude o `minimo` de 10 para 20. De quem a "melhor posição" muda?
2. Separe os cantos do resto da linha de três. O acerto é diferente?
3. Compare Curry e Young na linha de três com `prop.test()`. A diferença é significativa?
