# Distribuições Estatísticas na Prática

> As seis distribuições que mais aparecem na análise de dados — Normal, Exponencial, Poisson, Binomial, Uniforme e Gama — com a ideia por trás de cada uma, onde ela aparece no negócio e o que muda no resultado quando se escolhe a errada.
>
> Antes: [estatistica-para-analise.md](estatistica-para-analise.md)

---

## 1. O que são distribuições

Distribuições são o jeito da estatística mostrar **como os dados se comportam**.

Uma distribuição mostra **quantas vezes cada valor aparece**. É como contar quantas pessoas têm cada altura em uma turma: só de olhar a contagem, já se tem uma ideia do "formato" dos dados.

### Por que isso importa

1. **Escolher testes estatísticos adequados** → cada teste assume um formato de dado.
2. **Simular cenários realistas** → simulação com a distribuição errada gera cenário impossível.
3. **Calcular probabilidades corretas** → a chance de um valor depende do formato da curva.
4. **Evitar alarmes falsos ou conclusões erradas** → o que é "outlier" em uma distribuição é rotina em outra.

---

## 2. Distribuição Normal — a curva do sino

Aparece em quase tudo: salários, alturas, notas, tempos de entrega.

**Características:**

- A maioria dos dados está **no meio**.
- **Poucos dados nos extremos**.
- É **simétrica** em torno da média.

**Onde aparece:**

- Altura de pessoas
- Notas de provas
- Salários em empresas grandes

**Fórmula de densidade** — os elementos que a compõem:

| Símbolo | O que é |
|---|---|
| `x` | o valor cuja probabilidade de aparecer se quer saber |
| `μ` (mi) | a média dos dados — onde a curva é mais alta |
| `σ` (sigma) | o desvio padrão — o quanto os dados estão espalhados |
| `e` | número de Euler (≈ 2,718), aparece por se tratar de crescimento natural |

**Impacto no output:**

- Pode-se usar **z-score**, **intervalo de confiança** e **testes t**.
- Se os dados forem assim, é possível **generalizar melhor** as conclusões para a população.

### O que é uma função de densidade?

Uma **função de densidade de probabilidade (FDP)** é o jeito matemático de responder:

> "Quão provável é encontrar um valor próximo de *x* nesse conjunto de dados?"

Ela **não** dá a probabilidade de um valor exato (não faz sentido perguntar a chance de alguém ter exatamente 1,73000…m), e sim:

> "Qual a chance de estar **entre** 1,72 m e 1,74 m?"

Resumindo: a função de densidade desenha a curva dos dados contínuos e mostra **onde os dados se concentram**. Quanto mais alta a curva em um ponto, mais provável encontrar valores por ali.

### A regra 68–95–99,7

Imagine medir a altura das pessoas de uma empresa: média de **1,70 m** e desvio padrão de **0,10 m**. A régua da curva normal diz:

| Faixa | Intervalo | Cobertura |
|---|---|---|
| ±1σ da média | 1,60 m a 1,80 m | ≈ **68%** das pessoas |
| ±2σ da média | 1,50 m a 1,90 m | ≈ **95%** das pessoas |
| ±3σ da média | 1,40 m a 2,00 m | ≈ **99,7%** das pessoas |

> É daí que vem o "95% de confiança": dois desvios padrão em torno da média cobrem quase tudo o que é comportamento normal. O que cai fora merece investigação.

---

## 3. Distribuição Exponencial — o tempo entre eventos

Responde: **quanto tempo demora até algo acontecer**. Não é simétrica — tem cauda longa para um dos lados.

**Características:**

- **Queda rápida** no começo.
- **Muitos casos com pouco tempo**.
- **Alguns casos demoram muito** (a cauda).

**Onde aparece:**

- Tempo entre chamadas em um call center
- Tempo até um clique no site
- Tempo até o próximo pedido de compra

**Elementos da fórmula:**

| Símbolo | O que é |
|---|---|
| `x` | o tempo até o próximo evento acontecer |
| `λ` (lambda) | a taxa de ocorrência média por unidade de tempo |
| `e^(−λx)` | controla o quanto a probabilidade decai com o tempo |

---

## 4. Distribuição de Poisson — contando eventos raros

Usada quando se quer saber **quantas vezes** uma coisa vai acontecer em certo intervalo de tempo ou espaço:

- Quantos carros passam por um pedágio em 1 hora?
- Quantos pedidos chegam por minuto?
- Quantos comentários um post recebe por hora?

**Características:**

- **Números inteiros** (0, 1, 2, 3…) — é uma distribuição **discreta**.
- **Eventos independentes** entre si.
- Foco em **volume dentro de janelas fixas**.

**Elementos da fórmula:**

| Símbolo | O que é |
|---|---|
| `k` | número de eventos que se quer calcular (ex.: 2 chamadas por minuto) |
| `λ` | número médio de eventos por intervalo (ex.: média de 5 chamadas por minuto) |
| `e^(−λ)` | ajusta a distribuição para que a soma das probabilidades seja 1 |
| `λ^k` | a taxa elevada ao número de eventos |
| `k!` | o fatorial do número de eventos (o "peso" da ocorrência) |

**Impacto no output:**

- Testes como **Qui-quadrado** ou modelos de **Poisson** são os indicados.
- Aplicar um modelo normal aqui **subestima outliers**, **ignora os zeros** e pode gerar insights falsos.

---

## 5. Distribuição Binomial — quantos sucessos em n tentativas

Responde: **quantas vezes algo dá certo em várias tentativas?**

**Onde aparece:**

- Conversão de leads (quantos compram?)
- E-mails abertos (quantos clicam?)
- Testes A/B (quantos convertem?)

- ✅ Útil para prever quantos sucessos esperar em uma campanha.
- ❌ Tratar esses dados como normais leva a **intervalos de confiança errados**.

**Elementos da fórmula:**

| Símbolo | O que é |
|---|---|
| `n` | número de tentativas |
| `p` | probabilidade de sucesso em cada tentativa |
| `x` | número de sucessos desejados |

### Exemplo 1 — moeda

Você joga uma moeda 10 vezes e quer saber: "qual a chance de cair exatamente 0, 1, 2, …, até 10 caras?"

- **Eixo X:** número de caras (de 0 a 10)
- **Eixo Y:** probabilidade de cada quantidade acontecer

Cada barra mostra a chance de obter aquele número exato de caras em 10 lançamentos.

> O formato do gráfico fica parecido com a curva normal quando o número de tentativas é maior e a probabilidade é equilibrada (p ≈ 0,5).

### Exemplo 2 — leads

Você tem 20 leads e quer saber: "qual a chance de exatamente 0, 1, 2, …, até 20 pessoas converterem?"

- **Eixo X:** número de conversões (de 0 a 20)
- **Eixo Y:** probabilidade de cada quantidade acontecer

Com uma taxa de conversão de 30%, o número mais provável de clientes que vão comprar fica **entre 4 e 8**, com o pico em **6 conversões** — a média esperada.

---

## 6. Distribuição Uniforme — todos os valores igualmente prováveis

Todos os valores dentro do intervalo têm **a mesma chance** de acontecer.

**Onde aparece:**

- Simulações
- Geração de números aleatórios
- Estoques com rotatividade similar

- ✔ Ajuda a simular cenários.
- ✔ Útil para modelos de incerteza.
- ❌ Usar a média como preditor aqui **perde o comportamento plano** — não existe um valor "mais típico".

**Elementos da fórmula:**

| Símbolo | O que é |
|---|---|
| `a` | valor mínimo do intervalo |
| `b` | valor máximo do intervalo |

---

## 7. Distribuição Gama — o tempo até vários eventos

Modela o **tempo total até que vários eventos independentes aconteçam**.

**Onde aparece:**

- Tempo até a 5ª falha de um sistema
- Tempo total que um cliente passa em uma plataforma até o churn

**Quando usar:**

- Quando é preciso modelar **duração acumulada**.
- Para **falhas**, **tempo total de espera** e **risco acumulado**.

**Elementos da fórmula:**

| Símbolo | O que é |
|---|---|
| `α` (alfa) | número de eventos — o parâmetro de forma |
| `β` (beta) | escala — o tempo médio entre eventos |

### Exemplo 1 — falhas de servidor

Você monitora a estabilidade de um servidor. Em média ocorre **1 falha a cada 2 dias**. A pergunta: "qual a chance de que a 3ª falha ocorra em até 6 dias?"

- **Eixo X:** tempo total até ocorrerem os eventos (dias até a 3ª falha)
- **Eixo Y:** densidade de probabilidade — onde o tempo mais provável se concentra

A curva da Gama **começa baixa, sobe e depois cai**:

- Sobe porque os primeiros tempos são muito curtos.
- Cai porque tempos muito longos são improváveis.
- O pico mostra o tempo total mais provável para que os 3 eventos ocorram.

### Exemplo 2 — tempo de uso até o abandono

O cliente realiza, em média, **4 ações** antes de abandonar o app, e o tempo médio entre cada ação é de **1,5 dia**. Pergunta: "quanto tempo um cliente permanece usando o app antes de abandonar?"

**Interpretação:**

- O tempo médio total de uso é de **6 dias**.
- A probabilidade de um cliente abandonar o app **até o 6º dia** é de aproximadamente **56,65%**.
- A curva mostra que abandonar antes de 2 dias é raro, e que a maior parte dos clientes abandona **entre 4 e 8 dias**.

---

## 8. Comparativo final

| Distribuição | Tipo | Probabilidade de quê? | Aplicação | Exemplo |
|---|---|---|---|---|
| **Normal** | Contínua | Um valor `x` aparecer | Fenômenos que se concentram em torno da média | Altura de pessoas, tempo de entrega |
| **Exponencial** | Contínua | Tempo até o próximo evento | Espera com cauda longa | Tempo até a próxima falha, clique ou pedido |
| **Poisson** | Discreta | Quantos eventos ocorrem | Contar eventos raros por tempo ou espaço fixo | Chamados por hora, falhas por linha de código |
| **Binomial** | Discreta | Número de sucessos em `n` tentativas | Ensaios com dois resultados possíveis | Conversões em leads, respostas certas em um quiz |
| **Uniforme** | Contínua | Valores igualmente prováveis entre dois limites | Simulação e sorteio | Números aleatórios entre A e B |
| **Gama** | Contínua | Tempo até vários eventos acontecerem | Duração acumulada | Tempo até 3 falhas, uso do app até o abandono |

---

## 9. Como reconhecer a distribuição dos seus dados

- **Plote o histograma** → o formato aparece na hora.
- **Veja se é simétrica** → simétrica sugere normal; assimétrica com cauda sugere exponencial ou gama.
- **Repare no contexto** → é tempo, contagem ou proporção?
  - **Contagem inteira** em janela fixa → Poisson
  - **Tempo até algo** → Exponencial (um evento) ou Gama (vários)
  - **Sucesso/fracasso em n tentativas** → Binomial

### Desafio

Qual distribuição você usaria?

| Cenário | Distribuição |
|---|---|
| 1. Tempo até o próximo pedido | Exponencial |
| 2. Quantidade de acessos por minuto | Poisson |
| 3. Tempo que uma pessoa gasta no site | Normal ou Gama, conforme o formato do histograma |

---

## 10. Conclusão

Não é preciso decorar fórmulas. É preciso entender:

- Quando a curva é **simétrica** e quando não é.
- Quando os dados são **contagem**, **tempo** ou **medida contínua**.
- O que é **normal** — e o que é **exceção**.

Escolher a distribuição certa é o que faz o teste estatístico seguinte ser válido. É a ponte entre olhar o dado e [testar uma hipótese](hipoteses-formular-testar.md).
