# Causalidade e Vieses — Cuidado com Conclusões Precipitadas

> A diferença entre correlação e causalidade, o que são relações espúrias, os quatro vieses que mais estragam análise e um check mental rápido antes de afirmar que A causa B.
>
> Antes: [valor-p.md](valor-p.md)

---

## 1. Sorvete causa afogamento?

Esta é a parte em que se aprende que **ver duas coisas acontecendo juntas não significa que uma causou a outra**.

### A diferença entre correlação e causalidade

| Correlação | Causalidade |
|---|---|
| Duas variáveis se movem juntas | Uma provoca a outra |
| Pode ser coincidência | Envolve uma relação de causa e efeito |
| Pode ter um terceiro fator por trás | Pressupõe um mecanismo explicativo |

### Exemplo clássico

A taxa de afogamentos e o consumo de sorvete sobem juntos.

❌ A correlação é verdadeira, mas a causa é o **calor** — uma variável oculta que empurra as duas para cima ao mesmo tempo.

### Exemplo corporativo

Clientes que usam mais o app compram mais.

❌ Isso não significa que "usar o app causa aumento de compras". Pode ser que clientes mais engajados **já comprariam mais de qualquer forma** — e o uso do app seja consequência do engajamento, não causa da compra.

> A diferença é prática, não filosófica: se a causa for o app, investir em adoção do app aumenta a receita. Se a causa for o engajamento prévio, esse investimento não muda nada.

---

## 2. O que é causalidade, então?

Uma relação causal:

- **Implica dependência real** → mexer em A muda B.
- **Envolve temporalidade** → a causa vem antes do efeito.
- **Precisa de mecanismo explicativo** → existe uma história plausível de *como* A produz B.
- **Pode ser testada** com experimentos ou modelos mais robustos.

### Ferramentas de identificação de causalidade

| Ferramenta | O que faz |
|---|---|
| **Testes com grupo de controle** | Compara quem recebeu a mudança com quem não recebeu |
| **Randomização** | Sorteia quem entra em cada grupo, para que as diferenças se anulem |
| **Variáveis instrumentais** | Usa uma terceira variável que afeta a causa, mas não o efeito diretamente |
| **Diferenças em diferenças (diff-in-diff)** | Compara a variação antes/depois entre dois grupos |

---

## 3. Relações espúrias

São relações que **parecem reais**, mas são causadas por uma terceira variável ou por pura coincidência.

Quanto mais variáveis se cruza, mais correlações fortes e absurdas aparecem — é aritmética, não descoberta. Por isso um coeficiente alto isolado nunca é argumento suficiente.

**Correlação não implica causalidade.**

---

## 4. Vieses em análise de dados

Quatro que aparecem o tempo todo:

### Viés de seleção

Uma empresa avalia a satisfação dos clientes apenas entre os que respondem a uma pesquisa por e-mail.

- ❌ **Problema:** quem responde tende a ser ou muito satisfeito ou muito insatisfeito. A maioria silenciosa (neutra) fica de fora.
- 🚫 **Conclusão errada:** "Todos os nossos clientes amam ou odeiam o produto!"
- ✔ **Correto seria:** "Estamos vendo só os extremos."

### Viés de sobrevivência

Na Segunda Guerra, engenheiros queriam reforçar as partes dos aviões onde havia mais furos nos que **voltavam** das batalhas.

- ❌ **Erro:** só estavam olhando os aviões que voltaram.
- ✈ Os que caíram podiam ter sido atingidos em pontos críticos, que justamente **não aparecem** na amostra.
- 🚫 **Conclusão errada:** "Essas partes são as mais atingidas." — na verdade, são as partes onde um avião **consegue** ser atingido e ainda voltar.

### Viés de confirmação

Um gestor acredita que trabalhar de casa reduz a produtividade. Ele analisa só os casos em que o home office deu errado.

- ❌ **Problema:** ignora os dados que mostram aumento de produtividade em outras equipes.
- 🚫 **Conclusão errada:** "Home office é ineficiente."
- ✔ **Correto seria:** "Os resultados são diversos e dependem do contexto."

### Viés de omissão de variáveis relevantes

Você compara salários entre dois departamentos e nota que o de TI ganha mais.

- ❌ **Conclusão:** "TI paga mais por cultura."
- ✔ **Mas** você esqueceu de considerar nível de formação e tempo de empresa — que eram maiores na TI.
- 🚫 **Resultado:** você atribui a diferença salarial a um fator errado, e qualquer ação tomada a partir daí erra o alvo.

---

## 5. Como evitar conclusões precipitadas

- **Pergunte:** "faz sentido que isso cause aquilo?" — se não há mecanismo plausível, desconfie.
- **Busque validação cruzada** com outros dados e outras fontes.
- **Desconfie de valores-p baixos sem contexto** → significância estatística não é significância prática, e não diz nada sobre causa.

### Check de causalidade rápido (mental)

- ❏ O efeito é **consistente ao longo do tempo**?
- ❏ Há um **mecanismo plausível**?
- ❏ Existe **temporalidade** (a causa veio antes)?
- ❏ A relação **se sustenta em subgrupos** (regiões, planos, faixas etárias)?

Se as quatro respostas forem sim, a hipótese causal fica mais forte — ainda assim, o teste definitivo é um experimento controlado.

---

## 6. Conclusão

Correlação **não é** causalidade. O trabalho do analista não termina ao encontrar duas variáveis que andam juntas: começa aí. A pergunta seguinte é sempre **"o que mais poderia explicar isso?"** — e é essa pergunta que separa uma análise útil de uma coincidência bem apresentada.
