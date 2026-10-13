# Explainable AI — Tornando Modelos Complexos Compreensíveis

> Por que explicar um modelo importa tanto quanto acertar, a diferença entre explicabilidade global e local, as técnicas (Feature Importance, SHAP e LIME) e como levar a explicação para o time de negócio.
>
> Antes: [modelos-machine-learning.md](modelos-machine-learning.md) · [engenharia-variaveis-features.md](engenharia-variaveis-features.md)

---

## 1. Por que precisamos de modelos explicáveis

> **Melhor desempenho ≠ melhor entendimento.** Se você não consegue explicar, o modelo serve pra quem?

### Do ponto de vista do analista de dados

- **Modelos são cada vez mais complexos** → algoritmos como XGBoost, redes neurais e ensembles oferecem alto desempenho, mas são verdadeiras "caixas-pretas".
- **Facilita o diagnóstico e a melhoria do modelo** → entender quais variáveis mais influenciam o resultado permite detectar erros, ajustar o modelo e construir melhores features.
- **Evita decisões erradas** → se uma variável irrelevante estiver influenciando demais, dá para detectar isso com SHAP ou LIME.
- **Mais confiança no que se entrega** → você não está apenas dizendo "o modelo prevê bem", mas mostrando **por quê**.

### Do ponto de vista do stakeholder

- **Precisa confiar para agir** → não basta saber que "o modelo prevê churn com 89% de acurácia". O stakeholder quer saber: *quem* são os clientes que vão sair, *por que* vão sair e *o que* pode ser feito.
- **Impacta decisões críticas** → em crédito, saúde, RH ou precificação, previsão sem explicação é risco.
- **Permite alinhamento estratégico** → entender os fatores por trás da previsão ajuda a montar planos de ação.
- **Ajuda a contar a história certa** → o stakeholder consegue levar o insight para comitês, investidores e clientes com clareza.

---

## 2. O que é Explainable AI (XAI)

**Conceito:** conjunto de técnicas que tornam previsões de IA interpretáveis.

- **Interpretabilidade** → transparência do próprio modelo (ex.: regressão linear, em que se lê o coeficiente).
- **Explicabilidade** → capacidade de explicar um modelo **não transparente** (ex.: XGBoost) por fora, com ferramentas.

**Benefícios:**

- Confiabilidade
- Diagnóstico
- Aderência a compliance
- Confiança dos stakeholders

---

## 3. Níveis de explicabilidade

### Explicabilidade Global

**O que é:** entendimento do comportamento **geral** do modelo — como ele se comporta em média, quais variáveis mais considera, como decide de forma agregada.

**Para que serve:**

- Avaliar se o modelo está aprendendo padrões corretos.
- Comunicar fatores de influência para as áreas de negócio.
- Garantir compliance e alinhamento com valores éticos (ex.: evitar viés sistêmico).

**Exemplo prático:** em um modelo de previsão de churn, descobrir que "tempo de contrato" e "número de chamadas no suporte" são os principais preditores no conjunto todo.

### Explicabilidade Local

**O que é:** explicação da previsão para **um indivíduo específico**. Não responde "como o modelo funciona", e sim "por que **essa** previsão foi feita".

**Para que serve:**

- Tomar decisão individual (aprovar crédito, intervir com um cliente específico).
- Justificar uma decisão com base em evidências.
- Fazer debugging de previsões fora do esperado.

**Exemplo prático:** um cliente específico foi classificado com alto risco de churn. O SHAP mostra que isso aconteceu porque ele está há pouco tempo na base, teve 3 chamados no mês e não usou o app nos últimos 10 dias.

---

## 4. Técnicas de interpretação

### Feature Importance (Importância das Variáveis)

- **O que é:** mede quanto cada variável contribui para as previsões do modelo. Pode ser global (em média) ou local (por instância).
- **Como funciona:**
  - Em modelos de árvore (Random Forest, XGBoost): mede a **redução de impureza**.
  - Com **permutation importance**: mede o impacto de embaralhar uma variável no desempenho do modelo.
- **Uso prático:** entender se "renda" influencia mais que "idade" na concessão de crédito.

### SHAP (SHapley Additive exPlanations)

- **O que é:** explica a contribuição de cada variável para a previsão feita (local ou global). Baseado na Teoria dos Jogos de Shapley.
- **Diferencial:**
  - Mostra o efeito **positivo ou negativo** de cada feature.
  - Permite entender **por que** aquele valor foi previsto.
- **Tipos de visualização:**
  - **Summary plot** → visão global
  - **Force plot** → explicação individual
  - **Waterfall plot** → decomposição da previsão
- **Uso prático:** o SHAP mostra que o cliente foi classificado como risco porque teve muitas reclamações e está há pouco tempo na empresa.

### LIME (Local Interpretable Model-agnostic Explanations)

- **O que é:** explica a decisão do modelo para **um único exemplo**, usando um modelo interpretável próximo (como uma regressão linear simples).
- **Como funciona:**
  1. Cria perturbações no ponto analisado.
  2. Treina um modelo linear local com essas variações.
  3. Estima os pesos das variáveis para aquela decisão.
- **Uso prático:** entender por que uma imagem foi classificada como "cão" ou um texto foi considerado "spam".
- **Limitações:** menos estável que o SHAP. Foca mais em "como" do que em "por quê".

### SHAP × LIME

| Critério | SHAP | LIME |
|---|---|---|
| Tipo de explicação | Local + Global | Local |
| Estabilidade | Alta | Média (pode variar) |
| Interpretação | Mais robusta | Mais leve e rápida |
| Visualização | Variada e rica | Simples (tabelas, texto) |
| Tempo de processamento | Maior | Menor |

---

## 5. Exemplos de XAI por setor

### Finanças

**Situação:** um cliente teve um pedido de empréstimo negado por um modelo de scoring baseado em XGBoost.

**Explicação com SHAP** — variáveis que mais contribuíram para a negativa:

- Renda mensal baixa (−20 pontos)
- Histórico de inadimplência (−35 pontos)
- Tempo de emprego < 6 meses (−10 pontos)

**Impacto:** ajuda o cliente a entender o que precisa melhorar para ser aprovado no futuro, e a instituição cumpre a exigência regulatória de transparência.

### Varejo / streaming

**Situação:** um cliente foi classificado como alto risco de churn em uma plataforma de streaming.

**Explicação com LIME ou Feature Importance** — principais variáveis:

- Tempo sem assistir nenhum conteúdo > 30 dias
- Não interagiu com sugestões personalizadas
- Cancelou uma renovação automática anterior

**Impacto:** a plataforma aciona uma oferta personalizada e comunica com clareza:

> "Notamos que você não consome conteúdo há um tempo. Usuários com esse padrão normalmente deixam a plataforma, por isso estamos oferecendo um benefício especial."

### Saúde

**Situação:** uma IA hospitalar gera um alerta de risco de sepse em um paciente internado.

**Explicação com SHAP** — variáveis que mais contribuíram:

- Frequência cardíaca elevada
- Temperatura corporal acima de 38,5 °C
- Contagem de leucócitos alta
- Pressão arterial baixa

**Impacto:** um painel com visualização SHAP mostra o impacto individual de cada indicador. O médico vê que a IA disparou o alarme por alterações rápidas nos sinais vitais combinadas com exames laboratoriais anormais — o que aumenta a confiança na ferramenta e permite ação clínica rápida e justificada.

### RH

**Situação:** um modelo de IA não selecionou um candidato para a próxima etapa.

**Explicação com LIME** — variáveis que mais contribuíram:

- Falta de experiência na ferramenta-chave
- Desalinhamento com a pontuação de fit cultural
- Nota técnica abaixo da média nas provas online

**Impacto:** com feedback automatizado, a empresa mostra onde estão as lacunas e recomenda o que estudar. Traz transparência ao processo seletivo, ajuda a evitar viés oculto e melhora a percepção do candidato.

---

## 6. Como comunicar explicações para o time de negócio

- **Evite termos técnicos** (shapley, log-odds, etc.).
- **Traduza para a linguagem do negócio:** "O cliente X foi classificado como risco alto porque teve atraso recente e tem baixo histórico de compras."
- **Crie storytelling com gráficos simples.**
- **Use heatmaps, rankings e frases** do tipo "as 3 variáveis mais relevantes foram…".

---

## 7. Cuidados ao usar XAI

- ❏ **Explicabilidade não é justificativa** → pode gerar falsa confiança.
- ❏ **Importância ≠ causalidade** → uma variável muito usada pelo modelo não é necessariamente a causa do fenômeno (veja [causalidade-vieses.md](causalidade-vieses.md)).
- ❏ **Ferramentas diferentes geram interpretações diferentes** → SHAP e LIME podem discordar.
- ❏ **XAI não substitui entender o problema de negócio.**

---

## 8. Checklist para aplicar XAI no seu projeto

- ○ Seu modelo é complexo?
- ○ O negócio exige explicações?
- ○ Há impacto direto na decisão?

Se a resposta for sim para as três, XAI deixa de ser um extra e passa a ser parte da entrega.
