# Engenharia de Variáveis — Escolhendo Features

> As sete técnicas de criação de features, cinco exemplos reais de "sem feature engineering × com feature engineering" e o passo a passo completo, da compreensão do problema à validação do impacto.
>
> Antes: [modelos-machine-learning.md](modelos-machine-learning.md) · Depois: [explainable-ai.md](explainable-ai.md)

---

## 1. O que é engenharia de variável

> Se o modelo fosse um carro, as **features** seriam o combustível. Qual você está colocando no tanque?

**Feature Engineering** é o processo de **criar, transformar e selecionar** as variáveis que alimentam os modelos.

### Por que isso importa tanto

- **Variáveis irrelevantes** → causam ruído e reduzem a performance.
- **Variáveis mal construídas** → confundem o modelo e prejudicam a generalização.
- **Variáveis bem pensadas** → aumentam acurácia, interpretabilidade e robustez.

> Na prática, trocar um algoritmo por outro costuma render pouco. Criar uma feature que traduz o comportamento certo costuma render muito.

---

## 2. Tipos de features

| Tipo | Exemplos |
|---|---|
| **Numéricas** | idade, salário |
| **Categóricas** | estado civil, região |
| **Ordinais** | nível de escolaridade (há ordem entre as categorias) |
| **Temporais** | dia da semana, mês, sazonalidade |
| **Texto** | usado em NLP — sentimentos, contagem de palavras |

---

## 3. As sete técnicas de criação

1. **Transformações básicas** → transformações diretas em colunas existentes.
2. **Binning (faixas ou discretização)** → converte variáveis contínuas em categorias.
3. **Variáveis temporais** → cria features a partir de datas e tempos.
4. **Codificação de variáveis categóricas** → converte texto para número de forma útil.
5. **Interações entre variáveis** → multiplica ou combina variáveis.
6. **Estatísticas por grupo** → cria variáveis com base em estatísticas locais.
7. **Encoding avançado** → técnicas mais específicas para modelos.

### 3.1 Transformações básicas

| Técnica | Exemplo prático | Quando usar |
|---|---|---|
| Soma, subtração, média | `ticket_medio = receita / numero_de_compras` | Criar métricas simples a partir de colunas base |
| Diferença de datas | `dias_desde_ultima_compra = hoje - ultima_compra` | Variáveis temporais |
| Proporções e razões | `porcentagem_desconto = desconto / preco_original` | Avaliar intensidade ou impacto relativo |
| Agregações por grupo | `compra_media_por_cliente`, `total_por_cidade` | Comparações entre grupos |

### 3.2 Binning (faixas ou discretização)

| Técnica | Exemplo | Quando usar |
|---|---|---|
| Faixas fixas | Idade: 18–25, 26–35, etc. | Simplificar variáveis contínuas |
| Quartis | Dividir em quartis, decis, percentis | Detectar comportamento por grupo |
| Binarização | `renda > R$ 5.000 = "alta"` | Para modelos que lidam melhor com categorias |

### 3.3 Variáveis temporais

| Técnica | Exemplo | Quando usar |
|---|---|---|
| Extrair partes da data | `dia_da_semana`, `mes`, `hora` | Detectar padrões sazonais ou horários de pico |
| Lags | `vendas_mes_anterior` | Modelos com memória temporal |
| Diferença entre datas | `dias_entre_compras` | Comportamento de usuário, recorrência |
| Rolling averages (médias móveis) | `media_3_meses_de_vendas` | Suavização de séries temporais |

### 3.4 Codificação de variáveis categóricas

| Técnica | Exemplo | Quando usar |
|---|---|---|
| **One-hot encoding** | Gera colunas binárias por categoria | Quando há poucas categorias |
| **Label encoding** | Transforma categorias em números | Quando há ordenação implícita |
| **Target encoding** | Média do target por categoria | Quando há forte relação entre categoria e target |
| **Frequency encoding** | Número de vezes que a categoria aparece | Categóricos com muitos níveis |

### 3.5 Interações entre variáveis

| Técnica | Exemplo | Quando usar |
|---|---|---|
| Produto de variáveis | `preco * quantidade` | Reflete o valor total de transações |
| Combinação de categorias | `plano_tipo + canal_venda = novo_grupo` | Descobrir interações que afetam o resultado |
| Razões cruzadas | `vendas_por_cliente / vendas_total` | Medir proporções entre dimensões |

### 3.6 Estatísticas por grupo

| Técnica | Exemplo | Quando usar |
|---|---|---|
| Média por grupo | `salario_medio_por_cargo` | Comparar o indivíduo com o grupo |
| Desvio padrão por grupo | `variabilidade_dentro_da_cidade` | Medir dispersão contextual |
| Ranking | `ranking_de_vendas_no_estado` | Ver performance relativa |

### 3.7 Encoding avançado (para ML)

| Técnica | Exemplo | Quando usar |
|---|---|---|
| **Embeddings** (NLP, Deep Learning) | Vetores de palavras ou categorias | Modelos de aprendizado profundo |
| **Polynomial features** | `x`, `x²`, `x³`… | Regressões não lineares |
| **PCA / redução de dimensão** | Transformar muitas variáveis correlacionadas | Evitar overfitting e melhorar performance |

---

## 4. Exemplos: com e sem feature engineering

### Churn em telecom

**Problema:** prever quais clientes vão cancelar o serviço.

- ❌ **Sem:** usar apenas idade, plano atual e tempo de contrato.
- ✅ **Com:**
  - `tempo_desde_ultimo_contato` → dias desde o último atendimento ao cliente.
  - `qtde_reclamacoes_ultimos_3m` → número de reclamações recentes.

**Por que melhora:** clientes que entram em contato com frequência e reclamam bastante têm maior probabilidade de churn. Sem essas variáveis, o modelo ignora sinais comportamentais críticos.

### Previsão de vendas

**Problema:** estimar a venda diária de uma loja.

- ❌ **Sem:** usa data da venda, código da loja e região.
- ✅ **Com:**
  - `e_feriado` → flag indicando se é feriado.
  - `dias_ate_fim_do_mes` → número de dias até encerrar o mês.

**Por que melhora:** vendas tendem a crescer perto do fim do mês (salário) e cair em feriados. Com essas variáveis, o modelo entende melhor o comportamento temporal.

### Crédito bancário

**Problema:** prever inadimplência de clientes.

- ❌ **Sem:** só usa renda, idade e valor da dívida.
- ✅ **Com:**
  - `comprometimento_renda = valor_divida / renda_mensal`.
  - `historico_pagamentos_atrasados` → conta atrasos anteriores.

**Por que melhora:** apenas saber o valor da dívida não basta. A relação dívida/renda captura a **pressão financeira real**, e o histórico é um preditor essencial de comportamento futuro.

### Pedidos fraudulentos

**Problema:** identificar pedidos suspeitos de fraude em e-commerce.

- ❌ **Sem:** usa valor do pedido, estado de entrega e data.
- ✅ **Com:**
  - `tempo_conta_criada = data_pedido - data_criacao_conta`.
  - `dispositivo_diferente = dispositivo_ultimo_login != dispositivo_atual`.

**Por que melhora:** fraudes geralmente vêm de contas recém-criadas e com comportamento diferente do padrão. Essas variáveis capturam exatamente isso.

### Prever internações

**Problema:** prever risco de internação nos próximos 6 meses.

- ❌ **Sem:** só usa idade, histórico de doenças e consultas anteriores.
- ✅ **Com:**
  - `media_intervalo_consultas` → tempo médio entre visitas médicas.
  - `qtde_medicamentos_diferentes` → número de remédios distintos em uso.

**Por que melhora:** frequência médica anormal ou polifarmácia (muitos medicamentos) são preditores de piora clínica — algo que não é evidente sem essas novas variáveis.

---

## 5. Passo a passo de feature engineering

### 1. Entenda profundamente o problema de negócio

Antes de qualquer linha de código:

- O que estou tentando prever ou explicar?
- Quais fatores potencialmente influenciam esse resultado?
- Como os dados foram gerados?

*Ex.: se você está prevendo churn, entenda o que costuma causar a saída dos clientes.*

### 2. Explore os dados com atenção

Use técnicas de **EDA** (Análise Exploratória de Dados):

- Verifique tipos de variáveis, nulos, distribuição e valores extremos.
- Use `.describe()`, `.info()`, `.value_counts()`, histogramas, scatter plots.

*Ex.: descubra se salário tem outliers, se estado civil tem categorias pouco frequentes.*

### 3. Crie novas variáveis com base na lógica de negócio

Aplique as técnicas da seção 3. **Boas features são aquelas que melhor traduzem comportamentos e padrões** — não as mais sofisticadas.

### 4. Normalize ou padronize quando necessário

Especialmente útil para:

- Modelos lineares e regressão logística.
- Algoritmos baseados em distância (KNN, SVM, PCA, clustering).

### 5. Elimine ou combine variáveis colineares

- Use **VIF** (*Variance Inflation Factor*).
- Evite deixar variáveis muito correlacionadas juntas: elas causam instabilidade e dificultam a interpretação.

### 6. Faça feature selection

| Família | Como funciona | Exemplos |
|---|---|---|
| **Filter Methods** (pré-modelo) | Selecionam com base em estatísticas simples, sem usar modelo | Correlação, Qui-quadrado, ANOVA |
| **Wrapper Methods** | Usam o modelo para testar as variáveis | RFE (*Recursive Feature Elimination*, remove features e testa performance), SFS (*Sequential Feature Selection*, adiciona ou remove uma a uma) |
| **Embedded Methods** | Integrados ao próprio modelo | Árvores de decisão |
| **Análise de colinearidade** | Mede redundância entre variáveis | VIF |

### 7. Valide o impacto das features na performance

- Compare o modelo **com e sem** certas features.
- Acompanhe métricas como **R²**, **RMSE**, **AUC**, **precisão** e **F1**.
- Faça **validação cruzada** (dividir os dados em múltiplos subconjuntos).

> Se a nova feature não melhora performance nem interpretabilidade, **remova**.

### Dica de bônus: envolva o time de negócio

Eles conhecem as variáveis por dentro e sugerem relações que não aparecem no dado cru — o tipo de conhecimento que nenhum algoritmo descobre sozinho.

---

## 6. Conclusão

- **Modelos aprendem com os dados que você entrega.**
- **Boas features capturam conhecimento do negócio** — elas são o lugar onde o entendimento do problema entra no modelo.
