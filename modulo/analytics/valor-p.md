# Explicando o Valor-p

> O que o valor-p mede, como interpretá-lo, como calculá-lo em um caso real de campanha, o que são erro tipo I e tipo II — e, principalmente, o que o valor-p **não** diz.
>
> Antes: [hipoteses-formular-testar.md](hipoteses-formular-testar.md) · Depois: [causalidade-vieses.md](causalidade-vieses.md)

---

## 1. O que é valor-p

**Valor-p** é a probabilidade de obter um resultado tão extremo quanto o que você viu, **assumindo que a hipótese nula é verdadeira**.

É uma **medida de surpresa**: quanto menor o valor-p, mais estranho seria ver aquele dado se H₀ fosse verdadeira.

**A intuição da moeda:**

- Imagine jogar uma moeda 100 vezes. Espera-se 50% de cara.
- Se der 52% de cara, tudo bem — está dentro da variação normal.
- Mas se der **90%**?

90% de cara seria muito improvável para uma moeda honesta. Então o valor-p seria muito pequeno — e a suspeita de que a moeda não é honesta, muito grande.

---

## 2. Entendendo na prática: o tribunal

Imagine um julgamento. Um réu está sendo acusado de um crime e você é o jurado. Seu trabalho é decidir, com base nas evidências, se a pessoa deve ser considerada culpada ou inocente.

| Tribunal | Estatística |
|---|---|
| Réu inocente até que se prove o contrário | Hipótese nula (H₀): "não há efeito" |
| Réu culpado com base em evidências | Hipótese alternativa (H₁): "há um efeito" |
| Evidências apresentadas no julgamento | Valor-p: "força da evidência contra H₀" |
| Decisão do júri | Resultado do teste estatístico |

O valor-p é como a **força das evidências** apresentadas contra o réu:

**Se o valor-p for ALTO (ex.: 0,6):**

- As evidências são fracas.
- "Esses argumentos não são suficientes para condenar."
- **Veredito:** inocente → **não rejeitamos H₀**.

**Se o valor-p for MUITO BAIXO (ex.: 0,01):**

- As evidências são fortes e raras de ver por acaso.
- "Seria muito improvável ver isso se ele fosse inocente."
- **Veredito:** culpado → **rejeitamos H₀**.

---

## 3. Nível de significância (α)

O **nível de significância** é o limite definido **antes** do teste para decidir quando um valor-p é pequeno o suficiente para rejeitar H₀.

É o quanto de **risco de erro** você está disposto a aceitar ao dizer que há um efeito.

O valor mais comum é **α = 0,05** — ou seja, 5% de tolerância para errar.

- **valor-p < α** → rejeita H₀
- **valor-p ≥ α** → não rejeita H₀

> Definir o α depois de ver o valor-p descaracteriza o teste. O limite é combinado antes, como a regra de um jogo.

---

## 4. Aplicando com hipóteses

A empresa lançou uma nova campanha e quer saber se a taxa de conversão aumentou.

- **H₀:** A taxa de conversão da nova campanha é igual à da anterior.
- **H₁:** A nova campanha aumentou a taxa de conversão.

**Resultado do teste: valor-p = 0,02**

- Como **0,02 < 0,05**, há evidência estatística moderada contra H₀.
- **Rejeitamos H₀**: é provável que a nova campanha tenha realmente aumentado a conversão.

---

## 5. Exemplo prático: comparando duas campanhas

**Campanha A: 4% de conversão. Campanha B: 6%.** Essa diferença é sorte ou é real?

- **H₀:** A taxa de conversão da Campanha A é igual à da Campanha B.
- **H₁:** A taxa de conversão da Campanha A é diferente da da Campanha B.

Se o valor-p for < 0,05, significa que seria muito raro observar essa diferença de 2 pontos percentuais por acaso, assumindo H₀ verdadeira → **rejeitamos H₀**.

### Como calcular o valor-p, passo a passo

**Cenário:**

- Campanha A: 4% de conversão (40 de 1.000 pessoas)
- Campanha B: 6% de conversão (60 de 1.000 pessoas)
- Pergunta: essa diferença de 2 pontos percentuais é real ou pode ter sido sorte?

**Passo 1 — Definir as hipóteses**

- H₀: as taxas de conversão são iguais
- H₁: as taxas de conversão são diferentes

**Passo 2 — Escolher o teste estatístico**

Estamos comparando **duas proporções** → o teste certo é o **teste z para duas proporções**.

**Passo 3 — Calcular**

Proporções:

- p₁ = 0,04 (Campanha A)
- p₂ = 0,06 (Campanha B)
- p̂ (proporção combinada) = (40 + 60) / (1.000 + 1.000) = **0,05**

Erro padrão e estatística z:

```
EP = √( p̂ · (1 − p̂) · (1/n₁ + 1/n₂) )
   = √( 0,05 · 0,95 · (1/1000 + 1/1000) ) ≈ 0,00975

z  = (p₁ − p₂) / EP
   = (0,04 − 0,06) / 0,00975 ≈ −2,05
```

**Passo 4 — Encontrar o valor-p**

- Como é um teste **bicaudal**, olhamos a área das duas caudas:

```
valor-p = 2 · P(Z < −|z|)
```

- Para z ≈ −2,05 → **valor-p ≈ 0,04**

**Conclusão:** como 0,04 < 0,05, **rejeitamos H₀**. A diferença entre as campanhas provavelmente não foi por acaso.

**Interpretação:** o z indica **quantos desvios padrão** a diferença observada está afastada do que seria esperado sob H₀. Aqui, a diferença está a cerca de **2,05 desvios padrão** de distância do esperado se não houvesse diferença real.

> **Z e valor-p estão conectados:** o valor-p é a área sob a curva normal correspondente ao z. Quanto mais extremo o z, menor o valor-p e mais evidência contra H₀.

---

## 6. Erro tipo I e erro tipo II

|  | H₀ é verdadeira | H₀ é falsa |
|---|---|---|
| **Você rejeita H₀** | ❌ Erro tipo I (falso positivo) | ✅ Acertou (detectou o efeito) |
| **Você não rejeita H₀** | ✅ Acertou (não há efeito real) | ❌ Erro tipo II (falso negativo) |

Traduzindo para o tribunal:

| Tipo de erro | O que aconteceu | O que você concluiu | Resultado final |
|---|---|---|---|
| **Erro tipo I** | A pessoa era inocente | Você disse que era culpada | ❌ Condenou um inocente (falso positivo) |
| **Erro tipo II** | A pessoa era culpada | Você disse que era inocente | ❌ Deixou um culpado escapar (falso negativo) |

No trabalho com dados:

- **Erro tipo I (α)** → você conclui que há um efeito, mas era só sorte.
  *Ex.: concluir que uma campanha funcionou quando não funcionou.*
- **Erro tipo II (β)** → você acha que não tem efeito, mas ele existe.
  *Ex.: descartar uma campanha ótima por não enxergar o efeito.*

O valor-p está ligado ao **erro tipo I**: ao definir α = 0,05, você está aceitando errar 5 vezes em 100 mesmo quando H₀ é verdadeira.

---

## 7. Interpretando criticamente

**O que o valor-p realmente mostra:**

- A probabilidade de observar os dados (ou algo mais extremo) **assumindo que H₀ é verdadeira**.
- Uma **medida de evidência contra** a hipótese nula — não uma prova absoluta.

**O que o valor-p NÃO mostra:**

- ❌ **Não** é a chance de a hipótese nula estar errada. (valor-p ≠ probabilidade de H₀ ser falsa)
- ❌ **Não** é o tamanho do efeito. Um p muito baixo com amostra gigante pode acompanhar uma diferença irrelevante para o negócio.
- ❌ **Não** é garantia de replicabilidade. Repetir o experimento pode dar outro resultado.

> Decisões importantes não devem se basear só em valor-p. Olhe também o **tamanho do efeito** e o **intervalo de confiança**.

---

## 8. Exemplo: treinamento de pessoas

**Objetivo:** avaliar se o novo treinamento aumentou a nota média no teste final.

- 10 colaboradores
- Notas **antes**: `[68, 72, 70, 75, 65, 80, 69, 74, 71, 73]`
- Notas **depois**: `[72, 76, 74, 79, 69, 82, 70, 78, 75, 76]`

- **H₀:** A média das notas não mudou após o treinamento.
- **H₁:** A média das notas aumentou após o treinamento.
- **Teste:** teste t **pareado** (antes e depois, mesmas pessoas).

**Valor-p: 0,081**

**Conclusão:** como 0,081 > 0,05 → **não rejeitamos H₀**. Não há evidência suficiente para afirmar que o treinamento aumentou a média de desempenho. Pode ter sido sorte, ou o efeito pode ser leve demais para uma amostra de 10 pessoas.

> Repare: as notas subiram em quase todo mundo, e mesmo assim o teste não deu significativo. Com amostra pequena, é preciso um efeito grande para vencer o acaso — o que não é o mesmo que dizer que o treinamento não funcionou.

---

## 9. Checklist antes de confiar no valor-p

- ✅ Você escolheu o teste certo?
- ✅ As premissas do teste foram atendidas?
- ✅ Você analisou o tamanho do efeito?
- ✅ O valor-p foi comparado com o α definido antes?
- ✅ Os dados foram coletados sem viés?

Se qualquer resposta for "não", o valor-p é apenas um número bonito sem sustentação.
