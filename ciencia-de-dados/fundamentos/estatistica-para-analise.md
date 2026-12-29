# Por que Precisamos de Estatística

> O que a estatística resolve no dia a dia de quem trabalha com dados, como tirar uma amostra, os tipos de variável, o que procurar em uma análise exploratória (EDA) e por que a intuição sozinha erra.
>
> Depois: [distribuicoes-estatisticas.md](distribuicoes-estatisticas.md) · [hipoteses-formular-testar.md](hipoteses-formular-testar.md)

---

## 1. Estatística é entender o que os dados estão dizendo

Estatística é o conjunto de métodos usados para:

- **Organizar** → colocar o dado bruto em uma forma que possa ser lida.
- **Observar** → enxergar o comportamento geral, não só um caso isolado.
- **Medir** → dar um número ao que antes era impressão.
- **Interpretar** → dizer o que aquele número significa e o quanto se pode confiar nele.

Não é decorar fórmula. É o que separa "acho que melhorou" de "melhorou, e a chance disso ser acaso é pequena".

### As três divisões da estatística

| Divisão | Para que serve | Pergunta típica | Ferramentas |
|---|---|---|---|
| **Descritiva** | organizar, demonstrar e resumir dados | "Como foram as vendas do mês?" | média, mediana, desvio padrão, tabelas, gráficos |
| **Probabilística** | analisar situações sujeitas ao acaso | "Qual a chance de vender mais de 100 unidades amanhã?" | probabilidade, distribuições (Normal, Binomial, Poisson) |
| **Inferencial** | obter respostas sobre um fenômeno com dados representativos | "O que esta amostra diz sobre todos os clientes?" | intervalo de confiança, teste de hipóteses, valor-p |

As três se completam. Em uma pesquisa com 500 clientes:

1. **Descritiva** → 60% dos 500 disseram que voltariam a comprar. Isso vale só para quem respondeu.
2. **Probabilística** → outra amostra de 500 daria um número um pouco diferente. A probabilidade diz quanto ele costuma variar por acaso.
3. **Inferencial** → juntando as duas, dá para estimar que, entre **todos** os clientes, a parte que voltaria fica entre 56% e 64%, com 95% de confiança.

> ⚠️ A palavra-chave da inferência é **representativos**. Se só os clientes satisfeitos responderam, a conta sai certa e a conclusão sai errada, por maior que seja a amostra.

> 📌 As divisões são da aula de introdução à estatística da Formação Cientista de Dados. Na prática: [capítulo 7 da trilha de R](../linguagem-r/capitulos/07-estatistica.md), com a parte descritiva e a inferencial.

---

## 2. População, amostra e censo

| Conceito | O que é | Exemplo em uma loja |
|---|---|---|
| **População** | o alvo do estudo: todos os elementos sobre os quais se quer concluir algo | todos os clientes |
| **Amostra** | um subconjunto da população | 500 clientes sorteados |
| **Censo** | a pesquisa feita com **toda** a população | perguntar a cada um dos clientes |

**Censo ou amostra?** O censo não tem erro de amostragem, porque não há sorteio: todos entram. Em troca, é caro e demorado, e às vezes impossível: para saber quanto dura uma lâmpada, é preciso usá-la até queimar, e um censo queimaria a produção inteira. Ele compensa quando a população é pequena ou quando os dados de todos já estão no banco.

> 📌 População não é só de pessoas. Podem ser pedidos, peças de uma fábrica ou músicas, e quem define é a pergunta: "nossos clientes" e "clientes que compraram em 2026" são populações diferentes.

### Como escolher a amostra

Qualquer parte da população é uma amostra, mas nem toda amostra serve para falar do todo. Para isso, ela é selecionada com uma técnica que dá a **todos os elementos a mesma chance** de serem escolhidos. No R, quem sorteia é o `sample()`. Como exemplo, a base do projeto [Catálogo musical (Spotify)](../../projetos/prontos/r-catalogo-spotify/README.md) faz o papel de população: 603 músicas, com energia média de 70,5.

```r
musicas <- read.csv("dados/spotify_top_music.csv")
mean(musicas$nrgy)                            # a população inteira (censo)

set.seed(42)                                  # repete o mesmo sorteio
sorteadas <- musicas[sample(nrow(musicas), 60), ]
mean(sorteadas$nrgy)                          # 60 sorteadas

mean(head(musicas, 60)$nrgy)                  # as 60 primeiras
```

```
[1] 70.50415
[1] 74.13333
[1] 76.63333
```

As duas partes têm 60 músicas e nenhuma acerta em cheio, mas os erros são diferentes:

- **Sorteadas** → o erro é **acaso**. Repetindo o sorteio 1.000 vezes, 95% das médias ficam entre 66,7 e 74,3, em volta da média verdadeira.
- **As 60 primeiras** → o erro é **viés**. O arquivo está em ordem de ano, então só entraram músicas de 2010 e 2011, quando a energia era mais alta. Quase nenhum dos 1.000 sorteios chega a 76,6.

> ⚠️ Aumentar a amostra diminui o acaso, mas não corrige o viés. Cuidado com as "amostras" que já vêm prontas: as primeiras linhas do arquivo, quem respondeu à pesquisa, os clientes que ainda não cancelaram.

> 📌 A definição com chances iguais é a da **amostra aleatória simples**. Há outras técnicas, como a **estratificada**, que sorteia dentro de cada grupo (por exemplo, algumas músicas de cada ano) para nenhum ficar de fora.

---

## 3. Tipos de variável

Variável é cada característica registrada nos dados: em uma tabela, cada **coluna**. Saber o tipo dela vem antes de qualquer conta, porque é o tipo que define quais medidas e gráficos fazem sentido.

| Tipo | Subtipo | Como reconhecer | Exemplos |
|---|---|---|---|
| **Quantitativa** (numérica) | **Contínua** | você **mede**; entre dois valores sempre cabe outro | distância de um arremesso (23,75 pés), duração de uma música, salário |
| | **Discreta** | você **conta**; os valores vão aos saltos | músicas por artista, pedidos por dia, número de filhos |
| **Qualitativa** (categórica) | **Nominal** | as categorias **não** têm ordem | gênero musical, nome do jogador, estado |
| | **Ordinal** | as categorias **têm** ordem | faixa de distância (0–4, 5–9, 10–14), escolaridade, grau de satisfação |

> ⚠️ **Nem todo número é quantitativo.** CEP, CPF e número da camisa são nominais: a média das camisas 3, 11 e 30 dá 14,7, e isso não quer dizer nada. Na dúvida, pergunte se faz sentido somar ou tirar a média.

> 📌 Discreta quer dizer **contável**, não necessariamente inteira. O tamanho de calçado (36, 36,5, 37) tem casa decimal e é discreto.

### O que muda na prática

| Tipo | Como resumir | Gráficos |
|---|---|---|
| **Contínua** | média, mediana, desvio padrão, quartis | histograma, boxplot, dispersão |
| **Discreta** | as mesmas, e a contagem de cada valor | barras, histograma |
| **Nominal** | contagem, porcentagem e moda | barras, da maior para a menor |
| **Ordinal** | as da nominal, e a mediana | barras, **na ordem das categorias** |

O erro mais comum é tratar uma ordinal como texto. O R ordena o texto em ordem alfabética, e "10–14" passa na frente de "5–9":

```r
f <- c("5–9", "0–4", "10–14", "0–4")
sort(f)
```

```
[1] "0–4"   "0–4"   "10–14" "5–9"
```

Com `factor()`, a ordem certa vai junto com o dado, e os gráficos também a respeitam:

```r
faixa <- factor(f, levels = c("0–4", "5–9", "10–14"), ordered = TRUE)
sort(faixa)
```

```
[1] 0–4   0–4   5–9   10–14
Levels: 0–4 < 5–9 < 10–14
```

O projeto [Arremessos da NBA](../../projetos/prontos/r-arremessos-nba/README.md) mostra esse erro em um gráfico real e como corrigir.

---

## 4. EDA: explorar antes de concluir

A **análise exploratória de dados** (EDA, de *exploratory data analysis*) busca as informações que estão escondidas nos dados. É a estatística descritiva em ação: primeiro se conhece a base, depois se testa hipótese ou se cria modelo.

A EDA faz parte do pipeline de **qualquer** análise de dados, mesmo que informal. Abrir a tabela, olhar as primeiras linhas, rodar um `summary()` e estranhar um valor já é EDA. Fazer de propósito, com uma lista do que procurar, só evita esquecer alguma coisa.

São seis coisas para procurar. Os exemplos são do projeto [Catálogo musical (Spotify)](../../projetos/prontos/r-catalogo-spotify/README.md):

| O que procurar | Pergunta | Como ver | O que apareceu no projeto |
|---|---|---|---|
| **Variação** | Os valores são parecidos ou muito diferentes? | desvio padrão, quartis, boxplot | A energia varia muito mais em soul, rock e indie (metade das músicas entre 34,5 e 80,5) do que no dance pop (entre 64 e 83) |
| **Anomalias** | Algum valor foge do esperado? | mínimo e máximo, boxplot, filtros | Uma música com 0 bpm e energia 0: era dado ausente disfarçado de zero |
| **Distribuição** | Onde os valores se concentram? | histograma, densidade, quartis | Metade das músicas dura entre 3,4 e 4 minutos; poucas passam de 5 |
| **Tendências** | O que muda com o tempo? | gráfico de linha | A energia mediana caiu de 82 (2010) para 68 (2019) |
| **Padrões** | O que se repete entre os grupos? | comparação por grupo, painéis | A queda da energia aparece nas cinco famílias de gênero comparadas |
| **Relações** | Duas variáveis andam juntas? | dispersão, correlação | Músicas com mais energia são mais altas (correlação de 0,67) e menos acústicas (−0,57) |

**Tendência ou padrão?** Tendência é a direção ao longo do **tempo**. Padrão é qualquer regularidade: entre grupos, por dia da semana, por faixa de valor.

> ⚠️ A EDA **levanta** hipóteses, não as confirma. Uma relação encontrada nela ainda pode ser acaso ou efeito de um terceiro fator, e é disso que trata a seção 5.

Para praticar: [quiz de EDA e SQL](../sql-para-dados/quiz_eda_sql.md) e [lista 03 de R](../linguagem-r/exercicios/lista-03-diarias-enunciado.md).

### As áreas da análise de dados

A EDA serve de entrada para todas elas. O que muda é o que se olha primeiro:

| Área | O que olhar na EDA | Onde estudar aqui |
|---|---|---|
| **Limpeza e tratamento** | valores ausentes, duplicados e impossíveis | [capítulo 11 de R](../linguagem-r/capitulos/11-limpeza-e-tratamento-de-dados.md) · [tratando os dados em Python](../python-para-dados/resumos/tratando_os_dados.md) |
| **Estatística I e II** | tipo das variáveis, centro, dispersão e forma da distribuição | [capítulo 7 de R](../linguagem-r/capitulos/07-estatistica.md) · [distribuições](distribuicoes-estatisticas.md) · [hipóteses](hipoteses-formular-testar.md) |
| **Regressão linear e logística** | relação entre cada variável e a resposta | [linear](../python-para-dados/transformando-dados-em-insights/Regressao_Linear_Pratico.ipynb) · [logística](../python-para-dados/transformando-dados-em-insights/Regressao_Logistica.ipynb) |
| **Séries temporais** | tendência, sazonalidade e datas faltando | [ARIMA em Python](../python-para-dados/transformando-dados-em-insights/Analise_Temporal_ARIMA.ipynb) |
| **Machine learning e ANN** (redes neurais artificiais) | equilíbrio entre as classes, escalas diferentes, outliers | [modelos de ML](modelos-machine-learning.md) · [capítulo 8 de R](../linguagem-r/capitulos/08-modelos-tidymodels.md) · [redes neurais](../big-data/big_data_fundamentos.md) |
| **Visualização, gráficos e dashboards** | qual gráfico responde a cada pergunta | [visualização e dashboards](visualizacao-graficos-dashboards.md) · [`ggplot2`](../linguagem-r/capitulos/06-ggplot2.md) |
| **Mineração de texto** | palavras mais frequentes, tamanho dos textos | ainda sem material |
| **Grafos** (redes de conexões) | quantas conexões cada elemento tem, quem ficou isolado | ainda sem material |

---

## 5. Nossa mente adora inventar padrões

O cérebro humano é bom em achar padrão — inclusive onde não existe. Duas frases típicas de reunião:

- "Na semana passada choveu e a loja vendeu mais. Foi a chuva?"
- "O total de vendas caiu porque o time mudou?"

Nos dois casos, alguém pegou duas coisas que aconteceram juntas e transformou em causa. Pode ser verdade — mas também pode ser variação normal, coincidência ou efeito de um terceiro fator que ninguém olhou.

> Esse é exatamente o terreno de [causalidade-vieses.md](causalidade-vieses.md): correlação não implica causalidade.

---

## 6. Por que a estatística importa

Porque trabalhar com dados é **lidar com incerteza**:

- **Não temos todos os dados possíveis** → trabalhamos com amostra, não com a população inteira.
- **Não conseguimos testar tudo** → o tempo e o orçamento são finitos.
- **Sempre existe um pouco de "sorte" envolvida** → duas semanas idênticas dão números diferentes só por variação natural.

A estatística é a ferramenta que mede **quanta** incerteza existe e diz se o que foi observado é grande o bastante para não ser explicado por acaso.

### A diferença na prática

| Sem estatística | Com estatística |
|---|---|
| "Acho que deu certo porque…" | "A diferença foi significativa com 95% de confiança." |
| A conclusão depende de quem fala | A conclusão pode ser conferida por outra pessoa |
| Não dá para saber o risco de errar | O risco de errar está declarado (o α do teste) |

---

## 7. Onde ela aparece no trabalho de um analista

| Situação | O que a estatística entrega |
|---|---|
| **Comparar grupos** (teste A/B, campanhas) | Dizer se a diferença entre A e B é real ou ruído |
| **Identificar padrões** (tendências, anomalias) | Separar o que é tendência do que é oscilação normal |
| **Validar hipóteses** (por que uma métrica caiu?) | Testar a explicação em vez de aceitar a primeira teoria |
| **Explicar e prever** (modelos, regressões) | Estimar o efeito de cada variável e projetar cenários |

---

## 8. O analista que domina estatística

Não precisa saber tudo de matemática para se destacar. Precisa saber usar o raciocínio:

- ✅ **Faz perguntas melhores** → "essa diferença é grande em relação à variação normal?"
- ✅ **Interpreta resultados com mais profundidade** → sabe o que um valor-p diz e o que ele não diz.
- ✅ **Identifica riscos, ruídos e erros comuns** → amostra pequena, viés de seleção, teste errado.
- ✅ **Ganha mais espaço na decisão final** → quem consegue defender o número participa da escolha.

---

## 9. Conclusão

A estatística ajuda a **ver o invisível**:

- Ela não serve para decorar fórmulas.
- Ela serve para melhorar a leitura de mundo.
- Analistas que entendem estatística pensam melhor — inclusive fora dos dados.

O caminho a partir daqui: entender **como os dados se distribuem** ([distribuicoes-estatisticas.md](distribuicoes-estatisticas.md)), aprender a **formular hipóteses** ([hipoteses-formular-testar.md](hipoteses-formular-testar.md)) e saber **medir a evidência** ([valor-p.md](valor-p.md)).
