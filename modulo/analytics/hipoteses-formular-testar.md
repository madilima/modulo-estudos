# Hipóteses — Como Formular e Testar

> O que é hipótese nula e alternativa, como transformar uma pergunta de negócio em hipótese testável, quando o teste é unicaudal ou bicaudal e quais erros mais aparecem na formulação.
>
> Antes: [estatistica-para-analise.md](estatistica-para-analise.md) · Depois: [valor-p.md](valor-p.md)

---

## 1. Por que aprender sobre hipóteses

Toda tomada de decisão baseada em dados começa com uma pergunta. E essa pergunta, para virar análise, precisa virar **hipótese**.

Sem hipótese definida antes, o que acontece é o pior cenário da análise: olhar os dados, encontrar qualquer coisa que chame atenção e transformar aquilo em conclusão.

---

## 2. O que é uma hipótese

Uma hipótese é uma **afirmação testável sobre uma população**.

> Exemplo: "A campanha A gera mais cliques que a campanha B."

Toda hipótese precisa ser **clara, objetiva e mensurável**. Se não dá para dizer com um dado se ela é sustentada ou não, ela não é hipótese — é opinião.

---

## 3. Hipótese nula (H₀) e alternativa (H₁)

- **H₀ (nula)** → a afirmação de que **não existe** efeito, diferença ou relação.
- **H₁ (alternativa)** → a afirmação que se quer testar, indicando a **existência** de um efeito, diferença ou relação.

**Exemplo:**

- **H₀:** A campanha A tem a mesma taxa de cliques que a campanha B.
- **H₁:** A campanha A tem uma taxa de cliques diferente da campanha B.

### A analogia do tribunal

H₀ é a **presunção de inocência**. Só se pode rejeitá-la com evidências suficientes.

- **H₀:** "A pessoa é inocente."
- **H₁:** "A pessoa é culpada."

Você só rejeita H₀ se os dados (as provas) forem fortes o bastante.

| H₀ | H₁ |
|---|---|
| A situação padrão, sem efeito | A mudança que queremos verificar |

---

## 4. Como aparece na prática

Você quer saber se uma nova política de desconto aumentou o ticket médio de compras no e-commerce:

- **H₀:** O ticket médio não mudou (é igual ao de antes da política).
- **H₁:** O ticket médio mudou.

Se você usar um teste t e encontrar um **valor-p < 0,05**, pode dizer que há evidência suficiente para **rejeitar H₀**. Isso **não garante** que H₁ é verdadeira, mas indica que a mudança observada não parece ser fruto do acaso.

> ❗ **Importante:** você nunca "prova" H₀ nem H₁. Você **rejeita** ou **não rejeita** H₀.
>
> Se não houver evidência, você não rejeita H₀. Mas isso não quer dizer que H₀ seja verdadeira — talvez só faltem dados.

---

## 5. O erro mais comum: inverter a lógica

Um e-commerce quer testar se um cupom de desconto de R$ 20 está aumentando o número de vendas. A pergunta chega ao time de dados assim:

> "O cupom de R$ 20 está funcionando?"

**Formulação errada (comum em quem está começando):**

- ❌ **H₀:** O cupom de R$ 20 aumenta as vendas
- ❌ **H₁:** O cupom de R$ 20 não aumenta as vendas

**O erro:** a hipótese nula deve representar o **estado padrão** — ou seja, que **não há diferença**. Colocar o efeito esperado como H₀ inverte a lógica do teste estatístico: o teste passa a exigir evidência para provar que o cupom **não** funciona, que é o contrário do que se quer.

**Formulação correta:**

- ✅ **H₀:** O cupom não altera o número de vendas.
- ✅ **H₁:** O cupom aumenta o número de vendas.

---

## 6. Passo a passo para formular

1. **Parta de uma pergunta de negócio clara.**
2. **Identifique as variáveis envolvidas.**
3. **Defina H₀ e H₁ de forma mensurável.**

**Exemplo:**

- **Pergunta:** "Clientes com plano premium compram mais?"
- **H₀:** Não há diferença no valor de compra entre os planos.
- **H₁:** O plano premium tem maior valor de compra médio.

### Mais três exemplos, por área

**Marketing — a nova campanha aumentou as vendas?**

- **H₀:** A média de vendas com a nova campanha é igual à da anterior.
- **H₁:** A média de vendas com a nova campanha é maior que a da anterior.

**RH — funcionários com mais tempo de casa estão mais satisfeitos?**

- **H₀:** O tempo de casa não influencia o nível de satisfação.
- **H₁:** Quanto maior o tempo de casa, maior a satisfação.

**Produto — a mudança no app reduziu o tempo de carregamento?**

- **H₀:** O tempo de carregamento é o mesmo após a mudança.
- **H₁:** O tempo de carregamento é menor após a mudança.

---

## 7. Tipos de hipótese: unicaudal e bicaudal

**Unicaudal** — quando o interesse é saber se um grupo é **maior** ou **menor**:

- **Pergunta:** "A nova campanha aumentou as vendas?"
- **H₀:** A média de vendas nova é menor ou igual à antiga.
- **H₁:** A média de vendas nova é maior.

**Bicaudal** — quando só se quer saber se é **diferente**:

- **Pergunta:** "A nova embalagem afeta a média de vendas?"
- **H₀:** A média de vendas é igual antes e depois da mudança.
- **H₁:** A média de vendas é diferente (pode ser maior ou menor).

> A escolha entre uma e outra deve ser feita **antes** de ver o resultado. Trocar de unicaudal para bicaudal depois de olhar os dados é uma forma de manipular o teste a seu favor.

---

## 8. A hipótese define o teste

O tipo de comparação determina qual teste estatístico aplicar:

| Pergunta | Teste |
|---|---|
| Diferença de médias entre dois grupos? | **Teste t** |
| Três ou mais grupos? | **ANOVA** |
| Proporções? | **Teste qui-quadrado** (ou teste z para proporções) |

---

## 9. Cuidados ao formular

- **Hipóteses muito genéricas ou subjetivas** → "o site melhorou" não é testável.
- **Falta de definição de métrica clara** → sem métrica, cada um mede uma coisa.
- **Comparar grupos com tamanhos muito diferentes** → a comparação fica instável.
- **Testar muitas hipóteses ao mesmo tempo** → infla a chance de erro: testando 20 hipóteses com α = 0,05, espera-se 1 "descoberta" falsa só por acaso.

---

## 10. Atividade prática

### Pergunta A — a nova página de produto aumentou a taxa de cliques?

- **H₀:** A nova página tem a mesma taxa de cliques que a anterior.
- **H₁:** A nova página tem uma taxa de cliques **maior** do que a anterior.
- **Tipo:** **Unicaudal** (a direção esperada é "maior").

### Pergunta B — existe diferença no ticket médio entre clientes do Plano A e do Plano B?

- **H₀:** O ticket médio dos clientes dos planos A e B é igual.
- **H₁:** O ticket médio dos clientes dos planos A e B é diferente.
- **Tipo:** **Bicaudal** (a direção não é definida previamente).

### Pergunta C — depois do treinamento, os funcionários estão menos tempo ociosos?

- **H₀:** O tempo médio de ociosidade não diminuiu após o treinamento.
- **H₁:** O tempo médio de ociosidade diminuiu após o treinamento.
- **Tipo:** **Unicaudal** (espera-se uma redução).

---

## 11. Conclusão

Formular bem uma hipótese evita erros e economiza tempo: define qual dado coletar, qual teste aplicar e qual resultado responde à pergunta. O passo seguinte é medir a força da evidência — o [valor-p](valor-p.md).
