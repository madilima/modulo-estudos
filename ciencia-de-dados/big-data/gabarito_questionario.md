# Gabarito Comentado — Ciência de Dados e Big Data

---

## Questão 1 — Dados Categóricos

**Analise as afirmações abaixo sobre dados categóricos:**

I. Dados categóricos podem ser ordinais ou nominais;
II. Dados nominais são aqueles que não remetem a uma ordem;
III. Dados ordinais representam categorias com algum ranqueamento intrínseco.

**Alternativas:**
- A) I, II e III
- B) I
- C) II e III
- D) I e III
- E) I e II

### ✅ Resposta correta: A) I, II e III

**Explicação:**
- **I** — Correta. Dados categóricos (qualitativos) se dividem em nominais e ordinais.
- **II** — Correta. Dados nominais são categorias sem nenhuma ordem ou hierarquia entre elas (ex: cor dos olhos, sexo, tipo sanguíneo).
- **III** — Correta. Dados ordinais são categorias que possuem uma ordem natural entre si, mas sem uma distância numérica definida (ex: nível de escolaridade, grau de satisfação: baixo/médio/alto).

---

## Questão 2 — Dados Numéricos

**Considere as afirmações abaixo sobre dados numéricos:**

I. Dados numéricos dividem-se em dois subgrupos: Discretos e Contínuos;
II. Dados discretos são dados numéricos contáveis, representados por números inteiros positivos e negativos;
III. Dados contínuos são dados numéricos mensuráveis e podem assumir um número infinito de valores dentro de um intervalo.

**Alternativas:**
- A) I e III
- B) I e II
- C) I, II e III
- D) II e III
- E) I

### ✅ Resposta correta: A) I e III

**Explicação:**
- **I** — Correta. Dados numéricos (quantitativos) se dividem em discretos e contínuos.
- **III** — Correta. Dados contínuos são mensuráveis e podem assumir infinitos valores dentro de um intervalo (ex: altura, peso, temperatura).
- **II** — Incorreta. Dados discretos são contáveis, mas não precisam ser necessariamente representados por números inteiros positivos *e* negativos — o ponto central da definição é ser **contável**, não a exigência de incluir negativos. Por isso a afirmação restringe demais o conceito.

---

## Questão 3 — Estrutura dos Dados

**Analise as afirmações abaixo sobre a estrutura dos dados:**

I. Dados estruturados são organizados em linhas e colunas e geralmente são encontrados em base de dados relacionais;
II. Dados semi-estruturados são dados da WEB mantidos em SGBD;
III. Um exemplo de dado não estruturado é uma tabela no formato .csv.

**Alternativas:**
- A) I e II
- B) II e III
- C) I e III
- D) I
- E) I, II e III

### ✅ Resposta correta: D) I

**Explicação:**
- **I** — Correta. Dados estruturados são organizados em linhas e colunas, tipicamente armazenados em bancos de dados relacionais.
- **II** — Incorreta. Dados semi-estruturados (XML, JSON, HTML) não se encaixam no formato rígido de tabelas de um SGBD relacional.
- **III** — Incorreta. Um arquivo .csv é um exemplo clássico de dado **estruturado**, pois organiza a informação em linhas e colunas.

---

## Questão 4 — Estrutura de Armazenamento e Uso de Big Data

**Considere as afirmações abaixo sobre a estrutura de armazenamento e uso de Big Data:**

I. Uma plataforma de Big Data bem completa deve ser estruturada de forma que garanta um bom desempenho da etapa de coleta e armazenamento de dados, permitindo aos desenvolvedores utilizem uma ampla variedade e quantidade de dados, em qualquer velocidade, tanto em tempo real como em lote;
II. As etapas de um projeto Big Data seguem um formato muito próximo de projetos de análise de bancos de dados tradicionais, a diferença é que os dados de Big Data nunca precisam ser analisados por seres humanos, pois sempre terá inteligência artificial para as análises;
III. Em Big Data são armazenados apenas dados estruturados.

**Alternativas:**
- A) I e III
- B) I
- C) II e III
- D) I, II e III
- E) I e II

### ✅ Resposta correta: B) I

**Explicação:**
- **I** — Correta. Uma boa plataforma de Big Data precisa suportar volume, variedade e velocidade, garantindo desempenho na coleta e armazenamento, seja em tempo real ou em lote.
- **II** — Incorreta. É falso afirmar que os dados "nunca precisam ser analisados por seres humanos" — a interpretação e validação humana continuam essenciais.
- **III** — Incorreta. Big Data armazena dados estruturados, semi-estruturados **e** não estruturados (textos, imagens, vídeos, posts de redes sociais).

---

## Questão 5 — Algoritmos de IA

**Os algoritmos de inteligência artificial que, dado escolhas prévias do usuário, faz sugestão para escolha futura, são chamados de:**

**Alternativas:**
- A) Algoritmos de classificação
- B) Algoritmos de recomendação
- C) Algoritmos de regressão
- D) Algoritmos de séries temporais
- E) Algoritmos de sugestão

### ✅ Resposta correta: B) Algoritmos de recomendação

**Explicação:**
Algoritmos de recomendação usam o histórico e as escolhas prévias de um usuário (e muitas vezes o comportamento de usuários semelhantes) para sugerir produtos, conteúdos ou opções futuras — como os sistemas usados por Netflix, Amazon e Spotify.

---

## Questão 6 — Conceito de Big Data

**Considere as afirmações abaixo sobre Big Data:**

I. O conceito de Big Data foi inicialmente articulado a 3 V's: volume, variedade e velocidade;
II. O volume atual de dados que trafegam diariamente na internet tomou proporções acima da capacidade de processamento dos bancos de dados tradicionais;
III. Nas organizações, o "valor" dos dados está vinculado à utilidade que eles apresentam ao contribuir em tomadas de decisões mais seguras e insights.

**Alternativas:**
- A) I e III
- B) I e II
- C) I, II e III
- D) I
- E) II e III

### ✅ Resposta correta: C) I, II e III

**Explicação:**
- **I** — Correta. O conceito original de Big Data foi descrito pelos "3 Vs": volume, variedade e velocidade.
- **II** — Correta. O grande volume de dados trafegados supera a capacidade dos bancos de dados relacionais tradicionais.
- **III** — Correta. O "valor" é um V adicional que surgiu para complementar o conceito, referindo-se à utilidade dos dados para gerar insights e apoiar decisões.

---

## Questão 7 — Funções em Projeto de Ciência de Dados

**Sobre as diferentes funções em um projeto de ciência de dados, podemos afirmar que:**

**Alternativas:**
- A) O analista de dados coleta dados na fonte, não estruturados.
- B) O cientista de dados cria modelos para a análise dos dados.
- C) O cientista de dados é aquele que estrutura os dados para modelagem.
- D) O engenheiro de dados é responsável por aplicar técnicas de machine learning aos dados.
- E) O engenheiro de Machine Learning é responsável por apresentar os resultados da análise.

### ✅ Resposta correta: B) O cientista de dados cria modelos para a análise dos dados

**Explicação:**
Essa é a função central do cientista de dados: aplicar estatística, machine learning e conhecimento de negócio para construir modelos analíticos e preditivos.
- **A** — Incorreta. Coletar/preparar dados na fonte é papel do **engenheiro de dados**.
- **C** — Incorreta. Estruturar dados (pipelines, ETL) é função do **engenheiro de dados**.
- **D** — Incorreta. Aplicar ML é papel do **cientista de dados** (ou engenheiro de ML).
- **E** — Incorreta. Apresentar resultados é geralmente função do **cientista de dados**/analista, não do engenheiro de ML.

---

## Questão 8 — Técnica Baseada no Cérebro Humano

**Um cientista de dados utiliza uma técnica complexa e baseada no funcionamento do cérebro humano, em que um conjunto de entrada é utilizado para prever uma ou mais saídas. Qual é o nome dessa técnica?**

**Alternativas:**
- A) Redes bayesianas
- B) Redes Neurais
- C) Regressão
- D) Classificação
- E) Clustering

### ✅ Resposta correta: B) Redes Neurais

**Explicação:**
Redes Neurais são inspiradas no funcionamento do cérebro humano (neurônios biológicos), estruturadas em camadas de "neurônios" artificiais que processam entradas para produzir saídas — base do Deep Learning.

---

## Questão 9 — Aprendizagem de Máquina (I)

**Considere as afirmações abaixo sobre Aprendizagem de Máquina:**

I. A técnica de Redes Neurais é aplicada exclusivamente em aprendizagem supervisionada, em que a variável resposta é qualitativa;
II. Regressão linear múltipla é uma técnica de aprendizagem não supervisionada;
III. A clusterização é uma técnica de aprendizagem supervisionada que visa análise exploratória.

**Alternativas:**
- A) I e II
- B) I
- C) Nenhuma alternativa é correta.
- D) I e III
- E) II e III

### ✅ Resposta correta: C) Nenhuma alternativa é correta

**Explicação:**
- **I** — Incorreta. Redes Neurais não são exclusivas da aprendizagem supervisionada e a variável resposta pode ser qualitativa ou quantitativa.
- **II** — Incorreta. Regressão linear múltipla é **supervisionada** (usa rótulos conhecidos para treinar).
- **III** — Incorreta. Clusterização é **não supervisionada**.

---

## Questão 10 — Aprendizagem de Máquina (II) — Alternativa Incorreta

**Assinale a alternativa incorreta sobre os tipos de aprendizado em machine learning.**

**Alternativas:**
- A) Existem duas vertentes básicas: supervisionado e não supervisionado.
- B) No agrupamento, o objetivo é agrupar dados de interesse em subconjuntos ou grupos.
- C) A técnica de aprendizado não supervisionado lida com dados rotulados em que os padrões de saída são conhecidos pelo sistema.
- D) No aprendizado supervisionado, o modelo recebe entradas e saídas desejadas e busca uma função que relacione ambas.
- E) Aprendizado por reforço é um treinamento com decisões e sistema de recompensas.

### ✅ Resposta incorreta: C

**Explicação:**
O item C está errado porque é o **contrário**: o aprendizado **não supervisionado** lida com dados **não rotulados**, em que os padrões de saída **não** são previamente conhecidos (o algoritmo descobre os padrões sozinho, como em clusterização). Dados rotulados são característicos do aprendizado **supervisionado**. As demais alternativas (A, B, D, E) estão corretas.

---

## Questão 11 — Tipos de Análise de Dados

**Considere as afirmações abaixo sobre os diferentes tipos de análise de dados:**

I. A análise descritiva identifica padrões passados de comportamento em bases de dados, permitindo predizer o comportamento futuro;
II. A análise preditiva tem como objetivo compreender de maneira causal as relações existentes nos dados. Avalia-se as relações de causa e efeito entre as variáveis;
III. A análise prescritiva simula e prescreve ações adequadas ao cenário que apresenta maior probabilidade de ocorrência.

**Alternativas:**
- A) I, II e III
- B) II e III
- C) III
- D) I e II
- E) I

### ✅ Resposta correta: C) III

**Explicação:**
- **I** — Incorreta. A análise descritiva identifica padrões passados ("o que aconteceu"), mas não prediz o futuro — isso é papel da análise **preditiva**.
- **II** — Incorreta. A análise preditiva prevê comportamentos futuros ("o que pode acontecer"). Compreender causa e efeito é mais característico da análise **diagnóstica**.
- **III** — Correta. A análise prescritiva simula cenários e recomenda ações para o cenário com maior probabilidade de ocorrência ("o que fazer a respeito").

---

## Questão 12 — CRISP-DM

**De acordo com o CRISP-DM, os projetos em ciência de dados estão divididos, em ordem, como:**

**Alternativas:**
- A) Entendimento de dados, modelagem, avaliação e produção.
- B) Entendimento de negócio, entendimento e preparação dos dados, modelagem e produção.
- C) Entendimento de negócio, entendimento e preparação dos dados, modelagem, avaliação e produção.
- D) Entendimento de negócio, modelagem, entendimento e preparação dos dados, avaliação e produção.
- E) Entendimento e preparação dos dados, modelagem, avaliação e produção.

### ✅ Resposta correta: C

**Explicação:**
O CRISP-DM (Cross Industry Standard Process for Data Mining) segue, em ordem:
1. Entendimento do negócio (Business Understanding)
2. Entendimento dos dados (Data Understanding)
3. Preparação dos dados (Data Preparation)
4. Modelagem (Modeling)
5. Avaliação (Evaluation)
6. Produção/Implantação (Deployment)

---

## Questão 13 — Vantagens da Computação em Cluster

**Assinale a alternativa que apresenta as principais vantagens da computação em cluster.**

**Alternativas:**
- A) Pool de recursos, portabilidade, usabilidade e confiabilidade
- B) Alta disponibilidade, escalabilidade, segurança e flexibilidade
- C) Pool de recursos, alta disponibilidade, escalabilidade e segurança
- D) Pool de recursos, portabilidade, disponibilidade e escalabilidade
- E) Alta disponibilidade, portabilidade, usabilidade e confiabilidade

### ✅ Resposta correta: C

**Explicação:**
- **Pool de recursos** — reúne processamento, memória e armazenamento de várias máquinas como um recurso único.
- **Alta disponibilidade** — se uma máquina falha, outras assumem a carga.
- **Escalabilidade** — permite adicionar máquinas para lidar com aumento de demanda.
- **Segurança** — redundância e distribuição contribuem para maior proteção contra falhas.

---

## Questão 14 — Função do Hadoop e Spark

**O Hadoop e Spark são frameworks, mantidos pela Apache Software Foundation, utilizados para o processamento de big data. A principal função desses frameworks é possibilitar:**

**Alternativas:**
- A) Computação quântica
- B) Computação resiliente
- C) Computação na nuvem
- D) Computação distribuída
- E) Computação segura

### ✅ Resposta correta: D) Computação distribuída

**Explicação:**
Hadoop e Spark possibilitam o processamento de grandes volumes de dados dividindo o trabalho entre várias máquinas de um cluster, que operam em paralelo, escalando o processamento de big data de forma eficiente.

---

## Questão 15 — Aumento de Capacidade de um Cluster

**Quando há necessidade de aumentar a capacidade de um cluster, qual das seguintes estratégias deve ser utilizada?**

**Alternativas:**
- A) Adicionar mais memória e processadores melhores nas máquinas do cluster
- B) Substituir as máquinas do cluster
- C) Adicionar processadores melhores nas máquinas do cluster
- D) Adicionar novas máquinas ao cluster
- E) Adicionar mais memória nas máquinas do cluster

### ✅ Resposta correta: D) Adicionar novas máquinas ao cluster

**Explicação:**
Essa estratégia representa a **escalabilidade horizontal** (scale-out), característica da computação em cluster: em vez de melhorar componentes de máquinas existentes (escalabilidade vertical/scale-up, alternativas A, C e E), aumenta-se a capacidade total adicionando novas máquinas, distribuindo mais o processamento.

---

## Questão 16 — Gráficos por Tipo de Dado

**Os gráficos mais indicados para apresentar (1) uma dimensão de dados, (2) duas dimensões de dados, (3) correlação entre dados e (4) distribuição de valores são, respectivamente:**

**Alternativas:**
- A) (1) Pizza, (2) barras, (3) histograma e (4) dispersão
- B) (1) Pizza, (2) barras, (3) dispersão e (4) histograma
- C) (1) Barras, (2) pizza, (3) dispersão e (4) histograma
- D) (1) Dispersão, (2) pizza, (3) histograma e (4) barras
- E) (1) Barras, (2) pizza, (3) histograma e (4) dispersão

### ✅ Resposta correta: B

**Explicação:**
- **(1) Uma dimensão** → **Pizza** — mostra proporções de categorias em relação a um total.
- **(2) Duas dimensões** → **Barras** — compara valores numéricos por categoria.
- **(3) Correlação entre dados** → **Dispersão** — ideal para mostrar relação entre duas variáveis numéricas.
- **(4) Distribuição de valores** → **Histograma** — mostra como os valores estão distribuídos em intervalos.

---

## Questão 17 — Recursos do Cluster para Big Data

**Assinale a alternativa que apresenta os principais recursos disponibilizados pelo cluster para o processamento de big data.**

**Alternativas:**
- A) Memória
- B) Armazenamento, processamento e memória
- C) Armazenamento
- D) Processamento e memória
- E) Processamento

### ✅ Resposta correta: B) Armazenamento, processamento e memória

**Explicação:**
Esses são os três principais recursos que um cluster disponibiliza e combina a partir das várias máquinas que o compõem, permitindo o processamento eficiente de big data de forma paralela e distribuída.

---

## Questão 18 — Frameworks para Dashboard e Cockpit

**Assinale a alternativa que apresenta exemplos de frameworks utilizados para análise e apresentação de dados (dashboard e cockpit).**

**Alternativas:**
- A) Apache Zeppelin, Spark Notebook, HDFS e Power BI
- B) Apache Zeppelin, Spark Notebook, Map Reduce e Power BI
- C) Tableau, Apache Zeppelin, Spark Notebook e Power BI
- D) Tableau, HDFS, Apache Zeppelin e Spark Notebook
- E) Tableau, HDFS, Map Reduce e Power BI

### ✅ Resposta correta: C

**Explicação:**
- **Tableau** e **Power BI** — ferramentas de visualização e criação de dashboards.
- **Apache Zeppelin** e **Spark Notebook** — notebooks interativos para análise e apresentação de resultados.

As demais alternativas incluem **HDFS** (sistema de arquivos distribuído — armazenamento) e **Map Reduce** (modelo de programação para processamento distribuído), que não são frameworks de análise/apresentação.
