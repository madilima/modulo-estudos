# Resumo — Formação Analista de Dados (Data Analytics)

> Resumo dos módulos com explicações diretas de cada assunto.

---

## NÍVEL 1 — Primeiros Passos

### Módulo: O Trabalho de um Analista de Dados
*(4 aulas · 1 atividade · 52min)*

Módulo introdutório com os fundamentos essenciais da área.

- **O que é análise de dados** → processo de coletar, tratar, explorar e interpretar dados para transformá-los em informação útil. Serve para apoiar decisões com base em evidências, e não em achismo.
- **Importância da análise** → empresas geram dados o tempo todo (vendas, cliques, cadastros). Analisá-los revela padrões, oportunidades e problemas que estariam invisíveis a olho nu.
- **Personas de dados** → os perfis que atuam no ecossistema analítico. Os principais são:
  - **Analista de Dados** → explora e interpreta dados para gerar insights e relatórios.
  - **Engenheiro de Dados** → constrói e mantém a infraestrutura (pipelines, bancos) que leva o dado do ponto A ao B.
  - **Cientista de Dados** → cria modelos estatísticos e de machine learning para prever e classificar.
- **Metodologias de dados** → roteiros/passo a passo usados para conduzir um projeto de dados de forma organizada (ex.: entender o problema → coletar → tratar → analisar → comunicar).
- **Base conceitual de dados** → vocabulário fundamental: o que é dado, informação, dado estruturado (tabelas) vs. não estruturado (texto, imagem), e como esses conceitos se conectam.

---

### Módulo: Entendendo o Problema
*(4 aulas · 1 atividade · 1h 0min)*

Foca na etapa de **compreensão do problema** — o primeiro e mais importante passo, pois analisar a pergunta errada gera resposta inútil.

- **Tipos de demandas (análises):**
  - **Exploratória** → "o que tem nos dados?" — investiga sem hipótese fixa, buscando padrões iniciais.
  - **Descritiva** → "o que aconteceu?" — resume o passado (ex.: total de vendas do mês).
  - **Diagnóstica** → "por que aconteceu?" — busca a causa de um resultado (ex.: por que as vendas caíram).
  - **Preditiva** → "o que vai acontecer?" — usa histórico para prever o futuro.
  - **Prescritiva** → "o que fazer?" — recomenda a melhor ação a tomar.
- **Traduzir demandas em perguntas de dados** → converter um pedido vago ("melhorar vendas") em perguntas objetivas e mensuráveis ("qual produto teve maior queda no último trimestre?").
- **Identificação de stakeholders** → mapear quem tem interesse no resultado (gestores, times, clientes) para entender o que cada um precisa.
- **Técnicas de priorização** → escolher o que analisar primeiro, com base em impacto e urgência, evitando desperdiçar esforço.

---

## Matemática para Dados

### Módulo: Estatística Descritiva
*(6 aulas · 1 atividade · 45min)*

Fundamentos para resumir e descrever um conjunto de dados.

- **População** → o conjunto **completo** que se quer estudar (ex.: todos os clientes de uma loja).
- **Amostra** → um **subconjunto** da população, usado quando estudar tudo é inviável.
- **Variáveis** → as características medidas. Podem ser **quantitativas** (números) ou **qualitativas** (categorias).
- **Medidas de tendência central** (indicam o "centro" dos dados):
  - **Média** → soma de todos os valores dividida pela quantidade. Sensível a valores extremos.
  - **Mediana** → o valor do meio quando os dados estão ordenados. Não sofre com extremos.
  - **Moda** → o valor que mais se repete.

---

### Módulo: Medidas de Dispersão
*(4 aulas · 1 atividade · 32min)*

Mostram o **quão espalhados** os dados estão em relação à média — duas bases com a mesma média podem contar histórias completamente diferentes.

- **Amplitude** → diferença entre o maior e o menor valor. Simples, mas frágil a extremos.
- **Variância** → média dos quadrados das distâncias de cada valor até a média. Quanto maior, mais espalhados os dados.
- **Desvio padrão** → raiz quadrada da variância. Como está na mesma unidade dos dados, é mais fácil de interpretar: mede, em média, o quanto os valores se afastam da média.

---

### Módulo: Medidas de Posição
*(8 aulas · 1 atividade · 1h 31min)*

Ajudam a localizar e segmentar valores dentro da distribuição.

- **Quartis** → dividem os dados ordenados em 4 partes iguais (Q1 = 25%, Q2 = 50% = mediana, Q3 = 75%).
- **Percentis** → dividem os dados em 100 partes; o percentil 90, por exemplo, indica o valor abaixo do qual estão 90% dos dados.
- **Amplitude Interquartil (IQR)** → diferença entre Q3 e Q1. Mede a dispersão dos 50% centrais e é muito usada para detectar **outliers** (valores atípicos).
- **BoxPlot** → gráfico que resume tudo isso visualmente: mostra mediana, quartis, limites e pontos fora do padrão, facilitando comparar grupos.

---

### Módulo: Análise Combinatória e Probabilidade
*(13 aulas · 1 atividade · 1h 54min)*

Base para raciocinar sobre incerteza e contagem de possibilidades.

- **Fatorial (n!)** → produto de todos os inteiros de 1 até n (ex.: 4! = 4×3×2×1 = 24). Base das fórmulas de contagem.
- **Permutação** → número de formas de **ordenar** elementos, quando a ordem importa.
- **Arranjo** → escolher e ordenar parte dos elementos (ordem importa, mas não usa todos).
- **Combinação** → escolher elementos **sem** se importar com a ordem.
- **Espaço amostral** → conjunto de todos os resultados possíveis de um experimento (ex.: {cara, coroa}).
- **Evento** → um subconjunto do espaço amostral (ex.: "sair cara").
- **Probabilidade simples** → chance de um evento = casos favoráveis ÷ casos possíveis.
- **Probabilidade condicional** → chance de um evento ocorrer **dado que** outro já ocorreu.

---

### Módulo: Álgebra Linear
*(6 aulas · 1 atividade · 1h 1min)*

Fundamentos matemáticos por trás de análise de dados e machine learning.

- **Vetores** → listas ordenadas de números; representam pontos, direções ou os atributos de um registro.
- **Matrizes** → tabelas de números organizadas em linhas e colunas; a forma natural de representar um conjunto de dados.
- **Operações matriciais** → soma, multiplicação e transposição de matrizes, usadas para transformar e combinar dados em larga escala.
- **Tensores** → generalização de vetores e matrizes para mais dimensões; estrutura central em bibliotecas de machine learning e deep learning.

---

## Resumos por assunto

Os módulos acima têm resumos detalhados em arquivos próprios:

**Negócio e indicadores**
- [metas-indicadores.md](metas-indicadores.md) — transformando metas vagas em indicadores mensuráveis
- [kpis-areas-negocio.md](kpis-areas-negocio.md) — catálogo de KPIs com fórmula, aplicação e exemplo

**Estatística e inferência**
- [estatistica-para-analise.md](estatistica-para-analise.md) — por que precisamos de estatística
- [distribuicoes-estatisticas.md](distribuicoes-estatisticas.md) — Normal, Exponencial, Poisson, Binomial, Uniforme e Gama
- [hipoteses-formular-testar.md](hipoteses-formular-testar.md) — H0, H1 e tipos de teste
- [valor-p.md](valor-p.md) — significância, erro tipo I e tipo II
- [causalidade-vieses.md](causalidade-vieses.md) — correlação x causalidade e vieses de análise

**Machine learning**
- [modelos-machine-learning.md](modelos-machine-learning.md) — tipos de tarefa e escolha de modelo
- [engenharia-variaveis-features.md](engenharia-variaveis-features.md) — criação e seleção de features
- [explainable-ai.md](explainable-ai.md) — SHAP, LIME e explicabilidade
- [caso-churn-saas.md](caso-churn-saas.md) — caso prático ponta a ponta
