# Gráficos, visualização e dashboards

> Por que a visualização é parte do trabalho (e não um enfeite no fim), o que o cérebro lê bem num gráfico, como escolher entre dispersão, histograma e boxplot, dicas e um checklist para montar dashboards, o *data-ink ratio* de Edward Tufte, os princípios ACCENT de D. A. Burn e as regras gerais para não enganar quem lê.
>
> **Na prática:** cada dica deste resumo aparece aplicada, com o gráfico ruim ao lado do bom, no notebook [`python-para-dados/visualizacao/Visualizacao_e_dashboards_Churn.ipynb`](../python-para-dados/visualizacao/Visualizacao_e_dashboards_Churn.ipynb).
>
> **Para praticar:** [quiz com 10 questões comentadas](quiz_visualizacao_dashboards.md) · [caso do dashboard de campanhas de marketing](caso-dashboard-marketing.md).

---

## 1. Por que visualizar

Na ciência de dados, o caminho é transformar **dados** em **informação** e depois em **conhecimento**. A visualização é a etapa em que esse conhecimento chega a outra pessoa. Sem ela a análise pode estar certa e mesmo assim não servir para nada: não há como mostrar o resultado, contar a história nem convencer alguém a agir.

Um bom gráfico responde a **uma pergunta** só. Antes de escolher o tipo de gráfico, escreva a pergunta:

| Pergunta | Gráfico que costuma responder |
|---|---|
| Quanto cada categoria tem? | barras (horizontais se os nomes forem longos), ordenadas |
| Como mudou ao longo do tempo? | linha |
| Como os valores se distribuem? | histograma ou boxplot |
| Duas variáveis andam juntas? | dispersão (*scatter*) |
| Como uma tabela cruzada se comporta? | mapa de calor (*heatmap*) |
| Qual é o número que importa? | o próprio número, grande, sem gráfico |

---

## 2. A capacidade de percepção do cérebro

Um gráfico transforma números em **formas**: a altura de uma barra, o ângulo de uma fatia, a área de um círculo, a intensidade de uma cor. Quem lê faz o caminho de volta e estima o número a partir da forma. Esse caminho de volta tem precisões muito diferentes conforme a forma escolhida.

William Cleveland e Robert McGill mediram isso em experimentos (*Graphical Perception*, 1984) e chegaram a uma escala, da leitura mais precisa para a menos precisa:

| | Como o valor é desenhado | Onde aparece |
|---|---|---|
| 1 | **Posição em uma escala comum** | barras ou pontos lado a lado sobre o mesmo eixo; gráfico de dispersão |
| 2 | **Posição em escalas não alinhadas** | painéis separados com a mesma escala (pequenos múltiplos) |
| 3 | **Comprimento, direção e ângulo** | segmentos do meio de uma barra empilhada, inclinação de uma linha, fatias de pizza |
| 4 | **Área** | bolhas, mapas de árvore (*treemap*) |
| 5 | **Volume, curvatura** | gráficos 3D, curvas |
| 6 | **Sombreamento, saturação** | mapas de calor, mapas coloridos |

O que isso muda na prática:

- **O que precisa ser comparado com precisão vai para o topo da escala.** Barras começando no zero e pontos sobre o mesmo eixo são a escolha mais segura.
- **A pizza usa ângulo e área (itens 3 e 4).** Por isso ela perde para as barras quando os valores são parecidos.
- **O 3D acrescenta volume (item 5)**, uma das leituras menos precisas, sem acrescentar dado.
- **Cor e saturação (item 6) mostram o padrão geral, não o valor.** Num mapa de calor, o olho acha rápido onde está "mais escuro", mas não sabe dizer quanto vale. Quando o valor importa, ele vai escrito na célula.

Os três gráficos mais comuns usam a escala de jeitos diferentes:

- **Barras:** posição e comprimento sobre uma escala comum, a leitura mais precisa para comparar categorias.
- **Setores (pizza):** ângulo e área, bons só para mostrar uma parte grande contra o resto ("quase metade das filiais é do RS"), com poucas fatias.
- **Dispersão:** posição em duas escalas ao mesmo tempo, o jeito de ver se duas variáveis andam juntas. Uma **matriz de dispersão** (todos os pares de variáveis lado a lado) mostra todas as relações de uma vez.

---

## 3. Escolhendo o gráfico: dispersão e distribuição

### Dispersão: a relação entre duas variáveis

Cada ponto é um registro, com uma variável no eixo x e outra no eixo y. Se os pontos formam uma faixa inclinada, as duas variáveis andam juntas; se formam uma nuvem sem direção, não.

Dá para colocar mais informação no mesmo gráfico:

- **Bolhas (*bubble chart*): a terceira dimensão.** O tamanho do ponto representa uma terceira variável. Como área está no 4º lugar da escala de percepção, o tamanho serve para dar a ordem de grandeza (grande, médio, pequeno), não o valor exato. E o que deve ser proporcional ao valor é a **área** da bolha, não o raio: dobrar o raio quadruplica a área e exagera a diferença.
- **Cor: a categoria.** Cada grupo ganha uma cor, para ver se os grupos ocupam regiões diferentes do gráfico. Funciona bem com até três ou quatro categorias, sempre com legenda ou rótulo. Com muitos pontos sobrepostos, use transparência.
- **Matriz de dispersão:** uma grade com a dispersão de todos os pares de variáveis. É a forma rápida de procurar relações numa base nova.

### Distribuição: histograma e boxplot

Para entender **uma** variável numérica (onde os valores se concentram, quanto variam, se há valores estranhos):

- **Histograma.** Divide os valores em faixas e mostra quantos registros caem em cada uma. Revela a **forma** da distribuição: simétrica, assimétrica, com dois picos. O número de faixas muda a leitura: poucas escondem detalhes, muitas viram ruído.
- **Boxplot.** Resume a distribuição em cinco números: a caixa vai do 1º ao 3º quartil, a linha no meio é a mediana, os "bigodes" vão até 1,5 vez a altura da caixa e os pontos soltos além deles são possíveis **outliers**. É ótimo para **comparar grupos** lado a lado. Mas ele esconde a forma: uma variável com dois picos e outra com um pico só podem ter boxplots parecidos. Por isso vale olhar também o histograma.

---

## 4. Dicas para criar dashboards

Um dashboard junta vários indicadores numa tela só, para alguém acompanhar e decidir. Oito perguntas para fazer antes de publicar:

1. **Comparado ao quê?** Um número sozinho não diz nada. "21% dos clientes saíram" só ganha sentido ao lado da meta, do mês anterior ou da média do setor. Todo indicador precisa de uma referência.
2. **Bom ou ruim?** Quem olha tem de saber na hora se o valor é bom ou ruim, sem fazer conta. Uma seta, uma cor de status ou um texto ("acima da meta") resolvem. Se a cor for usada, ela vem acompanhada de ícone ou rótulo, para quem não distingue cores.
3. **Métricas corretas?** O indicador responde à pergunta do negócio? Contagem ou taxa? Média ou mediana? E a amostra é grande o bastante? Uma taxa de 50% calculada sobre 2 clientes não é um achado.
4. **Tema.** Um dashboard tem uma identidade só: mesma fonte, mesmas cores para as mesmas coisas, mesmo estilo de gráfico. Se "Rio Grande do Sul" é azul num gráfico, é azul em todos.
5. **Tamanho e resolução.** Pense na tela em que ele vai ser visto (monitor, celular, telão de reunião). O essencial cabe sem rolagem, e os textos continuam legíveis no tamanho real.
6. **Melhores e piores.** Destaque os extremos: os maiores, os menores, o que mais cresceu. Ordenar as barras já faz metade do trabalho.
7. **Excesso ou falta de níveis.** O nível de detalhe certo depende de quem lê. A diretoria quer o total por região; a operação quer o detalhe por loja. Detalhe demais esconde a mensagem; de menos, não deixa agir.
8. **Proporção.** A escala não pode distorcer. Em gráfico de barras o eixo começa no zero, e áreas e alturas devem ser proporcionais aos valores.

---

## 5. Edward Tufte e o *data-ink ratio*

Edward Tufte, estatístico e autor de *The Visual Display of Quantitative Information*, propôs olhar para a **tinta** de um gráfico:

> **data-ink ratio** = tinta usada para mostrar dados ÷ tinta total do gráfico

A ideia é que quase toda a tinta sirva para mostrar dados. Títulos, eixos e rótulos podem e devem existir, mas na medida certa. O que não informa nada sai:

- fundo colorido, bordas e molduras;
- grades pesadas (se precisar, deixe uma grade clara e discreta);
- sombra, brilho e efeito 3D;
- legenda que repete o que o eixo já diz;
- uma cor diferente para cada barra quando a cor não significa nada.

Tufte também popularizou os **pequenos múltiplos** (*small multiples*): vários gráficos pequenos com o **mesmo desenho** e a mesma escala, um por grupo, para os olhos compararem só o que muda, os dados.

---

## 6. ACCENT, de D. A. Burn

D. A. Burn resumiu o que torna um gráfico estatístico eficaz em seis princípios, cujas iniciais em inglês formam **ACCENT**:

| Princípio | Pergunta para fazer ao gráfico |
|---|---|
| **Percepção** (*Apprehension*) | As relações entre as variáveis são percebidas corretamente, e com facilidade? |
| **Clareza** (*Clarity*) | Os elementos se distinguem uns dos outros? O mais importante tem destaque? |
| **Consistência** (*Consistency*) | Cores, símbolos e formas seguem o que o leitor já viu nos gráficos anteriores? |
| **Eficiência** (*Efficiency*) | Uma relação complexa aparece de forma simples, sem elementos sobrando? |
| **Necessidade** (*Necessity*) | O gráfico é mesmo a melhor forma? Uma tabela ou uma frase não diriam melhor? Cada elemento precisa estar ali? |
| **Veracidade** (*Truthfulness*) | Os elementos estão posicionados e dimensionados com precisão em relação à escala? |

Os princípios conversam com as dicas de dashboard: *Veracidade* é a dica de **proporção**, *Consistência* é a de **tema**, *Eficiência* e *Necessidade* são o *data-ink ratio* de Tufte, e *Percepção* é a escala de Cleveland e McGill da seção 2.

---

## 7. Dicas gerais

- **Evitar gráfico de setores (pizza).** As pessoas comparam comprimentos muito melhor do que ângulos e áreas. Com mais de três ou quatro fatias, ninguém sabe dizer qual é maior. Barras ordenadas mostram o mesmo com precisão.
- **Evitar 3D.** A perspectiva deforma: o que está na frente parece maior, e as barras do fundo ficam escondidas. O 3D não acrescenta nenhum dado.
- **Cores não ordenam valores; tons de cinza (ou de uma cor só) sim.** Ninguém sabe se verde é "mais" que laranja. Já do claro para o escuro todo mundo lê como do menor para o maior. Para mostrar intensidade, use **uma cor só**, do claro ao escuro.
- **Mostrar 20 números ou menos.** Mais do que isso vira tabela. Se o leitor precisa dos valores exatos, mostre a tabela; se precisa da tendência, mostre o gráfico com poucos rótulos.
- **Variar os dados, não o desenho.** Gráficos que vão ser comparados usam o mesmo tipo, as mesmas cores e a mesma escala. Só os dados mudam (os pequenos múltiplos de Tufte).

---

## 8. Checklist antes de publicar

O checklist da aula, em quatro partes, com o porquê de cada item.

### Parte I: tipos de elementos

- [ ] **Está usando o elemento gráfico adequado?** O tipo de gráfico segue a pergunta: barras para comparar, linha para tempo, dispersão para relação, histograma e boxplot para distribuição (seções 1 e 3).
- [ ] **Não há excesso de elementos decorativos?** Fundo, moldura, sombra, ícones e efeitos gastam tinta sem mostrar dado (Tufte, seção 5).
- [ ] **Não há mais do que 7 elementos no dashboard?** A memória de curto prazo dá conta de poucos itens por vez. Com mais de sete gráficos e indicadores, ninguém vê o conjunto; o assunto provavelmente cabe em dois painéis.

### Parte II: dados

- [ ] **Os dados estão no contexto correto?** Período, unidade e referência de comparação claros. "209 clientes saíram" muda de sentido se for em um mês ou em cinco anos.
- [ ] **Os dados não apresentam excesso de detalhes?** O nível de detalhe é o de quem vai ler (dica 7 da seção 4).
- [ ] **Os dados mais importantes estão destacados?** Uma cor de destaque, posição de honra ou número grande para o que importa; o resto em tons neutros.
- [ ] **Não há mais do que 20 instâncias (linhas) por elemento?** Um gráfico com 40 barras ou 15 linhas coloridas não se lê. Agrupe em "outros", mostre os maiores ou use uma tabela.
- [ ] **Não existe excesso de elementos não relacionados a dados?** Logotipos, textos longos, menus e enfeites competem com os números.

### Parte III: painel

- [ ] **Não transcende as dimensões de uma tela?** O essencial cabe sem rolagem, no tamanho da tela em que vai ser visto.
- [ ] **Não utiliza medidas ineficientes?** Formas de mostrar um número que ocupam muito espaço e são lidas com pouca precisão: velocímetros, pizzas, rosquinhas, gráficos 3D. Um número grande com a variação ao lado diz o mesmo em menos espaço.
- [ ] **Existe um único assunto no dashboard?** Um painel de saída de clientes não mistura vendas, estoque e RH. Cada assunto tem o seu painel.
- [ ] **Está destacando a informação mais relevante nas áreas de ênfase?** A leitura começa no canto superior esquerdo e segue para a direita e para baixo. O indicador principal vai ali, não no rodapé.
- [ ] **Está mantida a proporção entre os eixos?** O slide fala em "1/6"; a recomendação clássica, de Tufte, é o gráfico ser **mais largo que alto**, perto da proporção áurea (altura 1 para largura 1,6). Gráficos esticados ou espremidos demais exageram ou achatam as inclinações.
- [ ] **Existem referências de comparação?** Meta, média, mês anterior (dica 1 da seção 4).

### Parte IV: design

- [ ] **Foi considerado o ranking de percepção do cérebro?** O que precisa ser comparado com precisão usa posição e comprimento, não área, volume ou cor (seção 2).
- [ ] **As cores escolhidas são suaves?** Tons neutros e pouco saturados para a maior parte do painel; a cor forte fica reservada para o destaque, senão tudo grita e nada se destaca.
- [ ] **Foram evitadas linhas de grade e *moiré vibration*?** Grades pesadas competem com os dados; quando necessárias, ficam claras e finas. *Moiré vibration* é o efeito de "tremor" que hachuras, listras finas e padrões repetidos causam no olho; Tufte cita como exemplo de tinta que atrapalha.
- [ ] **Foram feitas considerações sobre daltonismo?** Cerca de 8% dos homens e 0,5% das mulheres têm alguma deficiência na visão de cores, e a mais comum confunde vermelho e verde. Nunca use só a cor para dizer "bom" ou "ruim": acompanhe de ícone, sinal (+/−) ou texto, e prefira paletas testadas para daltonismo.

### Também vale conferir

- [ ] O título diz a pergunta (ou a resposta) do gráfico?
- [ ] As barras começam no zero?
- [ ] O tamanho da amostra aparece quando ela é pequena?
- [ ] O mesmo item tem a mesma cor em todos os gráficos?
- [ ] Um gráfico é mesmo melhor que uma tabela ou uma frase?

---

## 9. Mau exemplo e bom exemplo

Os problemas mais comuns de um dashboard ruim, todos do checklist:

- **assuntos misturados** num painel só, sem uma pergunta central;
- **gráficos demais**, cada um com a sua paleta, e cores fortes em tudo;
- **rosquinhas e pizzas** com muitas fatias e rótulos espalhados ao redor;
- **cor só para dizer bom ou ruim** (bolinhas vermelha, amarela e verde), sem texto nem ícone;
- **grades e hachuras** por toda parte;
- **números sem referência**: nenhum valor comparado a meta, média ou período anterior.

E o que um bom dashboard faz:

- **um assunto só**, com o indicador principal grande, no canto superior esquerdo, e a variação ao lado (seta e sinal, não só cor);
- **poucos gráficos**, cada um respondendo a uma pergunta, com o mesmo tema;
- **barras e linhas** no lugar de pizzas, ordenadas, com a referência desenhada;
- **cinza para o contexto** e uma cor de destaque só.

No notebook [`Visualizacao_e_dashboards_Churn.ipynb`](../python-para-dados/visualizacao/Visualizacao_e_dashboards_Churn.ipynb), a seção 10 monta os dois lado a lado com a base de clientes: um painel ruim, feito de propósito com cada erro da lista, e o painel bom da seção 9.
