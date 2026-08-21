# Caso Prático — Prevendo o Churn de um SaaS

> O caso que junta tudo: cenário de negócio, dicionário das variáveis, o que a EDA revelou e o plano de modelagem — do pré-processamento à explicação das previsões com XAI.
>
> Antes: [modelos-machine-learning.md](modelos-machine-learning.md) · [engenharia-variaveis-features.md](engenharia-variaveis-features.md) · [explainable-ai.md](explainable-ai.md)

---

## 1. Cenário

Você é analista de dados em uma empresa **SaaS** que oferece planos mensais de assinatura. A diretoria está preocupada com o aumento da taxa de cancelamento (**churn**) e quer prever quais clientes estão mais propensos a sair — e entender o porquê.

**Objetivo:** prever o churn de clientes e gerar **insights acionáveis** sobre os principais fatores que influenciam essa saída.

> Repare que são dois entregáveis diferentes: a **previsão** (quem vai sair) e a **explicação** (por que vai sair). Um modelo que acerta muito, mas não explica nada, resolve metade do pedido.

---

## 2. Contexto do negócio

A empresa oferece três tipos de plano: **Basic**, **Standard** e **Premium**. Os clientes acessam a plataforma via navegador e interagem com funcionalidades, suporte e e-mails. A meta da área de dados é prever o risco de cancelamento com base no **comportamento** e no **perfil** do cliente.

---

## 3. Variáveis disponíveis

| Variável | Descrição |
|---|---|
| `id_cliente`, `codigo_cliente`, `constante` | Identificadores e coluna constante — **irrelevantes para modelagem** |
| `idade` | 18 a 69 anos |
| `tempo_de_contrato_meses` | 1 a 59 meses |
| `frequencia_uso_mensal` | 0 a 29 acessos por mês |
| `ultimo_login_dias` | 0 a 59 dias desde o último acesso |
| `suporte_chamados_abertos` | Número de chamados (Poisson, média ≈ 2) |
| `uso_funcionalidades_premium` | Proporção de 0 a 1 de uso de recursos pagos |
| `interacao_emails_marketing` | 0 a 9 interações |
| `plano` | Basic, Standard ou Premium |
| `pagamento_em_dia` | 1 = sim, 0 = não |
| `avaliacao_satisfacao` | Nota de 1,0 a 5,0 (simétrica em torno de 3,5) |
| `regiao` | Sul, Sudeste, Centro-Oeste, Norte ou Nordeste |
| `tempo_total_login_horas` | Média ≈ 50 h por mês |
| `navegador_usado` | Chrome, Firefox, Safari ou Edge |
| `hora_ultimo_acesso` | 0 a 23 |
| `churn` | **0 = cliente ativo, 1 = cliente cancelou** (variável alvo) |

> As distribuições declaradas já dizem muito: `suporte_chamados_abertos` segue uma **Poisson** (contagem de eventos) e `tempo_total_login_horas` segue uma **exponencial** — o que muda a leitura dos outliers. Veja [distribuicoes-estatisticas.md](distribuicoes-estatisticas.md).

---

## 4. EDA inicial

1. Cerca de **80%** dos clientes permaneceram ativos (`churn = 0`) e **20%** cancelaram (`churn = 1`).
2. Há um **leve desequilíbrio de classes (4:1)**. É importante lembrar disso ao modelar — balancear amostras ou usar métricas além da acurácia.
3. As variáveis mostram amplitude razoável (nenhum viés extremo), mas `pagamento_em_dia` já aparece como candidata a preditor forte. A distribuição exponencial de `tempo_total_login_horas` indica que há **muitos usuários de baixa atividade e poucos de alta atividade**.

> **Por que acurácia não serve aqui:** com 80% de clientes ativos, um modelo que chuta "ninguém cancela" acerta 80% das vezes e não serve para nada. As métricas certas são **AUC**, **F1**, **precision** e **recall**.

---

## 5. EDA detalhada

1. **Nenhum valor faltante** → o pré-processamento não exige imputação.
2. **Principais preditores univariados de churn:**
   - Não pagamento em dia (inadimplência)
   - Maior número de dias sem login
   - Baixa frequência de uso mensal
   - Baixo uso de funcionalidades premium
   - Avaliação de satisfação baixa
   - Plano mais simples (Basic) churna mais
3. **Variáveis removíveis:** `id_cliente` e `constante`.
4. **Multicolinearidade leve** entre `tempo_total_login_horas` e `frequencia_uso_mensal` → avaliar manter apenas a mais forte.
5. **Categorias com pouco impacto** (ex.: navegador) podem ser combinadas ou excluídas se não melhorarem o modelo.

---

## 6. Próximos passos

### 1. Pré-processamento

Remover colunas irrelevantes, codificar as categóricas (One-Hot ou LabelEncoder) e verificar correlação.

### 2. Feature Engineering

Criar variáveis que traduzam comportamento: `uso_total`, `suporte_freq`, faixas (`bin_…`) e afins. As técnicas estão em [engenharia-variaveis-features.md](engenharia-variaveis-features.md).

### 3. Feature Selection

Usar **VIF** (para colinearidade) e **SelectKBest** ou **RFE** para escolher as variáveis mais relevantes.

### 4. Treinamento comparativo

| Modelo | Por que entra na comparação |
|---|---|
| **Regressão Logística** | Simples e interpretável — a linha de base |
| **Random Forest** | Lida bem com não linearidade e variáveis mistas |
| **XGBoost** | Alta performance em cenários de risco |
| **SVM** (ou outro algoritmo de sua escolha) | Alternativa para comparar fronteiras de decisão |

### 5. Avaliação

Validação cruzada com **AUC**, **F1** e **precision/recall** — nunca acurácia isolada, pelo desequilíbrio de classes.

### 6. XAI

Aplicar **SHAP** e/ou **LIME** para explicar as previsões e extrair insights acionáveis. Exemplo do tipo de frase a que se quer chegar:

> "Inadimplência + 30 dias sem login → 90% de chance de churn."

É essa frase — e não a métrica do modelo — que a diretoria consegue transformar em ação. Detalhes em [explainable-ai.md](explainable-ai.md).

---

## 7. O que este caso amarra

| Etapa do caso | Conteúdo relacionado |
|---|---|
| Definir a métrica de churn e a meta | [metas-indicadores.md](metas-indicadores.md) · [kpis-areas-negocio.md](kpis-areas-negocio.md) |
| Ler as distribuições das variáveis | [distribuicoes-estatisticas.md](distribuicoes-estatisticas.md) |
| Testar se um grupo churna mais que outro | [hipoteses-formular-testar.md](hipoteses-formular-testar.md) · [valor-p.md](valor-p.md) |
| Não confundir preditor com causa | [causalidade-vieses.md](causalidade-vieses.md) |
| Escolher o algoritmo | [modelos-machine-learning.md](modelos-machine-learning.md) |
| Construir as variáveis | [engenharia-variaveis-features.md](engenharia-variaveis-features.md) |
| Explicar a previsão | [explainable-ai.md](explainable-ai.md) |
