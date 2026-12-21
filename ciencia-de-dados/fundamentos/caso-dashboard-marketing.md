# Caso Prático — O dashboard de campanhas de um e-commerce

> Uma reunião simulada com a gerente de marketing: como sair de um painel confuso para um que responde às perguntas do negócio, como justificar cada escolha e como validar um protótipo antes de implementar.
>
> Antes: [visualizacao-graficos-dashboards.md](visualizacao-graficos-dashboards.md) · [kpis-areas-negocio.md](kpis-areas-negocio.md) · [causalidade-vieses.md](causalidade-vieses.md)

---

## 1. Cenário

A empresa lançou várias campanhas digitais, mas os dashboards são confusos, cheios de gráficos coloridos e pouco úteis para análise. A gerente quer saber:

- a campanha deu certo e trouxe retorno?
- quais categorias venderam mais?
- onde está o maior engajamento?
- houve impacto real nas vendas?
- como as campanhas se comparam?

**Papel:** cientista de dados. **Objetivo:** explicar como melhorar as visualizações e justificar as escolhas.

> O problema não é falta de dados. O painel mostra muita coisa e não responde ao que ela precisa decidir. Por isso, o ponto de partida são as perguntas, e não os gráficos.

---

## 2. Uma visualização para cada pergunta

| Pergunta | O que mostrar | Por quê |
|---|---|---|
| Deu certo? Trouxe retorno? | ROI, conversão e custo por aquisição **ao lado da meta** | Um número sozinho não diz se o resultado foi bom ou ruim |
| Houve impacto nas vendas? | Linha do tempo com o período da campanha marcado e o ano anterior como referência | Ajuda a separar o efeito da campanha de uma alta sazonal |
| Qual categoria vendeu mais? | Barras horizontais, da maior para a menor | Comparamos comprimentos melhor do que ângulos |
| Onde há mais engajamento? | Barras por canal, com cliques e interações separados | Um clique costuma indicar mais intenção de compra do que uma curtida |
| Como as campanhas se comparam? | Barras com o ROI de cada uma, na mesma escala, com a linha da meta | A escala comum é a leitura mais precisa |

---

## 3. Organização e design

- **Canto superior esquerdo:** os indicadores principais, onde a leitura começa.
- **Centro:** a evolução das vendas.
- **Embaixo:** as comparações por categoria e por canal.
- **Filtros ou segunda página:** os detalhes.
- **Limpeza:** sem 3D, fundos e enfeites (*data-ink ratio*).
- **Cor:** tons neutros e uma cor de destaque só para o que exige atenção.

---

## 4. O protótipo, em três etapas

1. **Esboço da tela, sem dados.** Confirma o que aparece e em que posição. Mudar algo nessa fase é rápido e barato.
2. **Protótipo com dados reais.** Usa uma campanha encerrada, cujo resultado a gerente já conhece, para conferir se o painel conta a história certa.
3. **Teste com quem vai usar.** Abrir o painel sem explicar nada e pedir respostas: a campanha bateu a meta? Qual categoria vendeu mais? Qual canal engajou mais? Se a resposta demora, o problema está no painel.

Só depois da aprovação ele vai para o sistema, com as fontes de dados e a frequência de atualização definidas.

---

## 5. Quando mais de um time usa o painel

A gerente contou que os times de performance e financeiro também vão usar. Colocar tudo em uma tela traria de volta o painel poluído. A saída é **uma base de dados única, com uma visão para cada uso**:

| Visão | Para quem | O que mostra |
|---|---|---|
| Geral | Gerente de marketing | ROI e conversão contra a meta, evolução das vendas, melhores categorias |
| Performance | Time de performance | Cliques, interações, conversão e custo por aquisição, por canal e campanha |
| Financeira | Financeiro | Investimento previsto e realizado, receita, margem e ROI |

**As definições vêm antes das telas.** Se o financeiro calcula o ROI com a margem e o marketing com a receita, cada um chega à reunião com um número diferente.

Um exemplo inventado: uma campanha de R$ 10 mil gerou R$ 40 mil em receita e R$ 15 mil em margem.

| Cálculo | Conta | ROI |
|---|---|---|
| Com a receita | (40 − 10) ÷ 10 | 300% |
| Com a margem | (15 − 10) ÷ 10 | 50% |

A campanha é a mesma, mas a conclusão muda bastante.

---

## 6. O cuidado com a Black Friday

A campanha escolhida para o protótipo foi a da Black Friday: tem muitos dados, mas as vendas sobem nessa época **mesmo sem campanha**. Para não atribuir a ela um efeito que não é dela:

- comparar com a **Black Friday do ano anterior**, e não com um mês comum;
- olhar as **semanas antes e depois**, para ver se houve venda nova ou só compra antecipada;
- acompanhar a **margem**, por causa dos descontos;
- se possível, comparar com um **grupo que não viu a campanha**, a evidência mais forte de impacto.

---

## 7. Perguntas difíceis e como responder

**"Mas os gráficos coloridos não são mais bonitos?"**
A cor funciona melhor quando tem significado. Se tudo é colorido, nada se destaca.

**"Posso manter o gráfico de pizza?"**
Sim, com poucas categorias e quando basta uma ideia geral. Para comparar com precisão, barras.

**"Se as vendas subiram, foi por causa da campanha?"**
Não necessariamente. Pode ter sido a época do ano ou uma promoção. É preciso uma comparação justa antes de concluir.

---

## 8. O que levar deste caso

- [ ] Comecei pelas **perguntas** de quem vai usar, e não pelos gráficos?
- [ ] Todo indicador tem uma **meta ou referência** ao lado?
- [ ] As **definições** (ROI, engajamento) foram combinadas entre os times?
- [ ] Cada público tem a **sua visão**, com a mesma base de dados?
- [ ] O protótipo foi **testado** com quem vai decidir com ele?
- [ ] Separei o efeito da campanha da **sazonalidade**?
