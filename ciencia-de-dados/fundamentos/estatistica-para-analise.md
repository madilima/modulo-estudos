# Por que Precisamos de Estatística

> O que a estatística resolve no dia a dia de quem trabalha com dados, por que a intuição sozinha erra e onde ela aparece no trabalho de um analista.
>
> Depois: [distribuicoes-estatisticas.md](distribuicoes-estatisticas.md) · [hipoteses-formular-testar.md](hipoteses-formular-testar.md)

---

## 1. Estatística é entender o que os dados estão dizendo

Estatística é o conjunto de métodos usados para:

- **Organizar** → colocar o dado bruto em uma forma que possa ser lida.
- **Observar** → enxergar o comportamento geral, não só um caso isolado.
- **Medir** → dar um número ao que antes era impressão.
- **Interpretar** → dizer o que aquele número significa e o quanto se pode confiar nele.

Não é decorar fórmula. É o que separa "acho que melhorou" de "melhorou, e a chance disso ser acaso é pequena".

### As três divisões da estatística

| Divisão | Para que serve | Pergunta típica | Ferramentas |
|---|---|---|---|
| **Descritiva** | organizar, demonstrar e resumir dados | "Como foram as vendas do mês?" | média, mediana, desvio padrão, tabelas, gráficos |
| **Probabilística** | analisar situações sujeitas ao acaso | "Qual a chance de vender mais de 100 unidades amanhã?" | probabilidade, distribuições (Normal, Binomial, Poisson) |
| **Inferencial** | obter respostas sobre um fenômeno com dados representativos | "O que esta amostra diz sobre todos os clientes?" | intervalo de confiança, teste de hipóteses, valor-p |

As três se completam. Em uma pesquisa com 500 clientes:

1. **Descritiva** → 60% dos 500 disseram que voltariam a comprar. Isso vale só para quem respondeu.
2. **Probabilística** → outra amostra de 500 daria um número um pouco diferente. A probabilidade diz quanto ele costuma variar por acaso.
3. **Inferencial** → juntando as duas, dá para estimar que, entre **todos** os clientes, a parte que voltaria fica entre 56% e 64%, com 95% de confiança.

> ⚠️ A palavra-chave da inferência é **representativos**. Se só os clientes satisfeitos responderam, a conta sai certa e a conclusão sai errada, por maior que seja a amostra.

> 📌 As divisões são da aula de introdução à estatística da Formação Cientista de Dados. Na prática: [capítulo 7 da trilha de R](../linguagem-r/capitulos/07-estatistica.md), com a parte descritiva e a inferencial.

---

## 2. Nossa mente adora inventar padrões

O cérebro humano é bom em achar padrão — inclusive onde não existe. Duas frases típicas de reunião:

- "Na semana passada choveu e a loja vendeu mais. Foi a chuva?"
- "O total de vendas caiu porque o time mudou?"

Nos dois casos, alguém pegou duas coisas que aconteceram juntas e transformou em causa. Pode ser verdade — mas também pode ser variação normal, coincidência ou efeito de um terceiro fator que ninguém olhou.

> Esse é exatamente o terreno de [causalidade-vieses.md](causalidade-vieses.md): correlação não implica causalidade.

---

## 3. Por que a estatística importa

Porque trabalhar com dados é **lidar com incerteza**:

- **Não temos todos os dados possíveis** → trabalhamos com amostra, não com a população inteira.
- **Não conseguimos testar tudo** → o tempo e o orçamento são finitos.
- **Sempre existe um pouco de "sorte" envolvida** → duas semanas idênticas dão números diferentes só por variação natural.

A estatística é a ferramenta que mede **quanta** incerteza existe e diz se o que foi observado é grande o bastante para não ser explicado por acaso.

### A diferença na prática

| Sem estatística | Com estatística |
|---|---|
| "Acho que deu certo porque…" | "A diferença foi significativa com 95% de confiança." |
| A conclusão depende de quem fala | A conclusão pode ser conferida por outra pessoa |
| Não dá para saber o risco de errar | O risco de errar está declarado (o α do teste) |

---

## 4. Onde ela aparece no trabalho de um analista

| Situação | O que a estatística entrega |
|---|---|
| **Comparar grupos** (teste A/B, campanhas) | Dizer se a diferença entre A e B é real ou ruído |
| **Identificar padrões** (tendências, anomalias) | Separar o que é tendência do que é oscilação normal |
| **Validar hipóteses** (por que uma métrica caiu?) | Testar a explicação em vez de aceitar a primeira teoria |
| **Explicar e prever** (modelos, regressões) | Estimar o efeito de cada variável e projetar cenários |

---

## 5. O analista que domina estatística

Não precisa saber tudo de matemática para se destacar. Precisa saber usar o raciocínio:

- ✅ **Faz perguntas melhores** → "essa diferença é grande em relação à variação normal?"
- ✅ **Interpreta resultados com mais profundidade** → sabe o que um valor-p diz e o que ele não diz.
- ✅ **Identifica riscos, ruídos e erros comuns** → amostra pequena, viés de seleção, teste errado.
- ✅ **Ganha mais espaço na decisão final** → quem consegue defender o número participa da escolha.

---

## 6. Conclusão

A estatística ajuda a **ver o invisível**:

- Ela não serve para decorar fórmulas.
- Ela serve para melhorar a leitura de mundo.
- Analistas que entendem estatística pensam melhor — inclusive fora dos dados.

O caminho a partir daqui: entender **como os dados se distribuem** ([distribuicoes-estatisticas.md](distribuicoes-estatisticas.md)), aprender a **formular hipóteses** ([hipoteses-formular-testar.md](hipoteses-formular-testar.md)) e saber **medir a evidência** ([valor-p.md](valor-p.md)).
