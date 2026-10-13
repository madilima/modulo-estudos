# Modelos de Machine Learning — Tipos, Escolhas e Estratégias

> A diferença entre IA e ML, os quatro tipos de tarefa (regressão, classificação, clusterização e redução de dimensionalidade), quais modelos usar em cada uma e três cases para praticar a escolha.
>
> Depois: [engenharia-variaveis-features.md](engenharia-variaveis-features.md) · [explainable-ai.md](explainable-ai.md)

---

## 1. O que é um modelo de ML

Um modelo de **Machine Learning** aprende padrões a partir de dados para **fazer previsões** ou **descobrir relações**.

### IA × ML

- **Inteligência Artificial (IA)** = o campo amplo da ciência da computação que busca criar máquinas que imitam comportamentos inteligentes humanos.
- **Machine Learning (ML)** = uma subárea da IA que ensina computadores a aprender com dados.

> Em resumo: **IA = objetivo geral** (simular inteligência); **ML = uma das formas de atingir esse objetivo** (via aprendizado com dados).

### Como funciona

| Etapa | O que acontece |
|---|---|
| **Entrada** | Você dá os dados (X) + a resposta (y) |
| **Aprendizado** | O modelo encontra padrões |
| **Avaliação** | Você testa se ele aprendeu bem |
| **Predição** | Ele faz previsões com base no padrão |

---

## 2. Tipos de tarefas em ML

| Tipo | O que é | Quando usar |
|---|---|---|
| **Regressão** | Prever valores numéricos contínuos com base em variáveis explicativas | Quando a saída que se quer prever é um número real (R$, tempo, quantidade, nota) |
| **Classificação** | Prever categorias ou classes — "sim/não", "baixo/médio/alto" | Quando a saída não é um número, e sim uma decisão ou rótulo (ex.: fraudulento ou não) |
| **Clusterização** | Agrupar dados semelhantes sem rótulo pré-definido; o algoritmo descobre padrões escondidos | Quando não há resposta certa nos dados (sem y) e o objetivo é explorar e descobrir grupos |
| **Redução de dimensionalidade** | Transformar um conjunto com muitas variáveis em um menor, preservando o máximo de informação | Quando se quer facilitar a análise exploratória e melhorar a performance dos modelos |

---

## 3. Supervisionado × não supervisionado

- **Supervisionado:** você ensina o modelo com **respostas corretas**.
- **Não supervisionado:** você entrega os dados, mas **não diz a resposta** — o modelo explora padrões.

| Aspecto | Supervisionado | Não supervisionado |
|---|---|---|
| Tem variável de resposta (y)? | ✅ Sim | ❌ Não |
| Objetivo principal | Prever um resultado conhecido | Descobrir estrutura ou padrões ocultos |
| Exemplo | Prever churn ou vendas | Agrupar perfis de cliente |
| Exemplos de modelo | Regressão, Random Forest | K-Means, PCA |

### Exemplos de modelos supervisionados

**Regressão Linear**

- Estima valores contínuos com base em uma relação linear entre as variáveis.
- *Ex.: prever faturamento com base em investimento em marketing.*

**Regressão Logística**

- Usada para **classificação binária**; retorna a probabilidade de um evento acontecer.
- *Ex.: prever se um cliente vai ou não cancelar o serviço.*

**Random Forest**

- Junta várias árvores de decisão para tomar uma decisão mais precisa e confiável — como uma votação em grupo.
- Funciona bem para regressão e classificação, mesmo com dados ruidosos.

**XGBoost**

- Aprende em etapas, corrigindo os erros anteriores a cada rodada. Muito poderoso para previsões de alta precisão.

### Exemplos de modelos não supervisionados

**K-Means**

- Divide os dados em grupos parecidos, colocando juntos os que estão mais próximos entre si — como "bolhas" de comportamento.

**DBSCAN**

- Encontra grupos com base na **densidade** dos dados e ainda detecta pontos fora do padrão, sem precisar saber quantos grupos existem.

**PCA (Principal Component Analysis)**

- Resume várias variáveis em poucas, mantendo o que mais importa, para facilitar a análise e a visualização.

---

## 4. Regressão × Classificação

| Classificação | Regressão |
|---|---|
| Prediz **categoria** | Prediz **valores contínuos** |

### Exemplos de regressão

**1. Previsão de faturamento**

- **Entrada:** dados históricos de vendas · investimento em marketing · quantidade de leads por canal · sazonalidade (mês, dia da semana) · região ou segmento do cliente.
- **Aprendizado:** o modelo identifica como cada variável influencia o faturamento.
  *Ex.: "para cada R$ 1.000 a mais em mídia paga, a receita sobe R$ 3.500 em média."*

**2. Previsão de tempo de atendimento**

- **Entrada:** tipo de solicitação (cancelamento, dúvida técnica) · canal de entrada (telefone, chat, e-mail) · turno ou horário · nível de experiência do atendente · tempo médio histórico por tipo de demanda.
- **Aprendizado:** padrões do tempo de atendimento conforme as características da solicitação e do contexto.
  *Ex.: "chamados técnicos no WhatsApp duram 40% menos tempo do que por e-mail."*

**3. Previsão de nota de NPS**

- **Entrada:** tempo de resposta a chamados anteriores · volume de interações com o suporte · última ação no produto (erro, compra, renovação) · tipo de plano · histórico de notas anteriores.
- **Aprendizado:** quais fatores influenciam um cliente a dar nota baixa ou alta.
  *Ex.: "clientes com 3+ chamados não resolvidos têm 65% de chance de dar nota < 7."*

### Exemplos de classificação

**1. Vai ou não comprar? (classificação binária)**

- **Entrada:** interações com o site ou app · origem da campanha (e-mail, rede social, tráfego orgânico) · número de visitas anteriores · tempo de navegação · produtos visualizados ou adicionados ao carrinho.
- **Aprendizado:** padrões de comportamento que indicam alta ou baixa propensão de compra.
  *Ex.: "usuários que adicionam 2+ produtos ao carrinho e voltam no mesmo dia têm 82% de chance de comprar."*

**2. E-mail é spam ou não? (classificação binária)**

- **Entrada:** palavras-chave no assunto e no corpo · frequência de envio do remetente · presença de links suspeitos ou anexos · histórico de mensagens semelhantes marcadas como spam · horário de envio.
- **Aprendizado:** padrões linguísticos e comportamentais comuns em spam.
  *Ex.: "e-mails com links + palavras como 'grátis', 'promoção', 'clique aqui' têm alta chance de ser spam."*

### Exemplos de clusterização

**1. Descobrir segmentos de clientes**

- **Entrada:** quantidade de compras · ticket médio · frequência de compras · tempo como cliente · produtos mais comprados.
- **Aprendizado:** o algoritmo (ex.: K-Means) agrupa clientes por similaridade de comportamento.
  *Ex.: "esses 3.000 clientes se dividem naturalmente em 4 perfis distintos de consumo."*

**2. Mapear comportamentos similares**

- **Entrada:** ações do usuário no app ou site (cliques, tempo, ordem) · tipo de navegação (pular etapas, voltar, repetir ações) · dispositivo e horário de uso · perfil demográfico.
- **Aprendizado:** o modelo (ex.: DBSCAN) encontra padrões frequentes e também identifica **outliers**.
  *Ex.: "usuários que visitam o site à noite e clicam 3× no mesmo botão antes de comprar formam um grupo específico."*

### Exemplo de redução de dimensionalidade

**Compressão de informação**

- **Entrada:** base com muitas variáveis (50+ colunas), podendo incluir comportamento de usuário, métricas operacionais e variáveis financeiras. *Exemplo real: matriz com 200 produtos × 10.000 clientes.*
- **Aprendizado:** algoritmos como **PCA** comprimem a informação em menos dimensões, preservando o máximo de variância possível.
  *Ex.: "as 50 colunas podem ser representadas por apenas 2 ou 3 componentes principais, sem perder muito conteúdo."*

---

## 5. Cases para praticar a escolha

### Case 1 — Prever inadimplência

Uma empresa de crédito quer prever se um cliente vai ou não ficar inadimplente nos próximos 3 meses. Dados disponíveis: renda mensal, histórico de pagamentos, idade, quantidade de empréstimos ativos, score de crédito interno e status de inadimplência (sim/não).

**✔ Tipo de problema:** classificação supervisionada **binária** (a resposta é 0 ou 1).

**✔ Modelos sugeridos:**

- **Regressão Logística** → simples, interpretável.
- **Random Forest Classifier** → lida bem com dados mistos e não lineares.
- **XGBoost Classifier** → alta performance, ideal para cenários de risco e volume.

### Case 2 — Prever vendas

Um e-commerce precisa prever o valor de vendas da próxima semana com base em investimento em marketing digital, número de visitas ao site, itens em estoque, semana do ano (sazonalidade) e vendas da semana anterior.

**✔ Tipo de problema:** regressão supervisionada **contínua** (prever um valor numérico).

**✔ Modelos sugeridos:**

- **Regressão Linear** → simples, interpretável, bom ponto de partida.
- **Random Forest Regressor** → bom para dados não lineares e variáveis mistas.
- **XGBoost Regressor** → alta performance, ótimo para séries temporais com múltiplas variáveis.

### Case 3 — Segmentar clientes

O objetivo é descobrir perfis de clientes com comportamentos parecidos para personalizar o marketing. Base com 10.000 clientes: quantidade de compras nos últimos 6 meses, valor médio gasto por compra, frequência de compra, canais utilizados (app, site, loja física) e categoria de produto mais comprada.

**✔ Tipo de problema:** aprendizado **não supervisionado** (clusterização) — não há variável resposta.

**✔ Modelos sugeridos:**

- **K-Means** → quando se assume que os grupos têm formas esféricas e tamanhos equilibrados.
- **DBSCAN** → quando há ruído ou formatos irregulares nos clusters.
- **Hierarchical Clustering** → quando se quer visualizar a formação dos grupos em um dendrograma.

---

## 6. Conclusão

- **Mais importante que o modelo é entender o problema.** A escolha do algoritmo vem depois de definir o que se quer prever e por quê.
- **Modelos bons com dados ruins dão respostas ruins.** É por isso que [a engenharia de variáveis](engenharia-variaveis-features.md) costuma render mais ganho do que trocar de algoritmo.
