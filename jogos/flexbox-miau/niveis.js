/*
  Flexbox Miau — níveis

  Cada nível tem:
  - titulo: aparece no menu de níveis
  - instrucoes: HTML. [[nome]] vira um botão que mostra os valores da propriedade
    e `texto` vira <code>texto</code>
  - gatos: cores dos gatos na ordem do HTML. Cada gato tem um novelo da mesma cor.
  - blocos: o código mostrado no editor. As declarações de `fixo` já vêm escritas e
    valem para os gatos e para os novelos. O bloco com `editavel: true` recebe o que
    você digita (nos gatos) e a `solucao` (nos novelos).
  - linhas: altura inicial da área de digitação (padrão: 1)
*/

const L = 'laranja';
const C = 'cinza';
const P = 'preto';

const PROPRIEDADES = {
  'justify-content': {
    onde: 'Vai no container. Distribui os itens no eixo principal (na horizontal, quando a direção é row).',
    valores: [
      ['flex-start', 'junta os itens no começo'],
      ['flex-end', 'junta os itens no final'],
      ['center', 'junta os itens no meio'],
      ['space-between', 'espaço igual entre os itens; o primeiro e o último encostam nas bordas'],
      ['space-around', 'espaço igual em volta de cada item'],
      ['space-evenly', 'o mesmo espaço entre os itens e entre eles e as bordas'],
    ],
  },
  'align-items': {
    onde: 'Vai no container. Alinha os itens no eixo transversal (na vertical, quando a direção é row).',
    valores: [
      ['flex-start', 'alinha os itens no começo'],
      ['flex-end', 'alinha os itens no final'],
      ['center', 'alinha os itens no meio'],
      ['baseline', 'alinha pela linha de base do texto'],
      ['stretch', 'estica os itens que não têm tamanho fixo'],
    ],
  },
  'flex-direction': {
    onde: 'Vai no container. Define a direção do eixo principal.',
    valores: [
      ['row', 'em linha, da esquerda para a direita (padrão)'],
      ['row-reverse', 'em linha, da direita para a esquerda'],
      ['column', 'em coluna, de cima para baixo'],
      ['column-reverse', 'em coluna, de baixo para cima'],
    ],
  },
  order: {
    onde: 'Vai no item. Muda a posição do item na fila sem mexer no HTML.',
    valores: [
      ['0', 'valor padrão de todos os itens'],
      ['1, 2, 3…', 'manda o item para depois dos que têm valor menor'],
      ['-1, -2…', 'manda o item para antes dos que têm valor maior'],
    ],
  },
  'align-self': {
    onde: 'Vai no item. Funciona como o align-items, mas só para esse item.',
    valores: [
      ['auto', 'segue o align-items do container (padrão)'],
      ['flex-start', 'alinha o item no começo'],
      ['flex-end', 'alinha o item no final'],
      ['center', 'alinha o item no meio'],
      ['baseline', 'alinha pela linha de base do texto'],
      ['stretch', 'estica o item, se ele não tiver tamanho fixo'],
    ],
  },
  'flex-wrap': {
    onde: 'Vai no container. Decide se os itens podem quebrar para novas linhas.',
    valores: [
      ['nowrap', 'todos na mesma linha, mesmo apertados (padrão)'],
      ['wrap', 'quebra para uma nova linha quando não cabe'],
      ['wrap-reverse', 'quebra, com as linhas na ordem inversa'],
    ],
  },
  'flex-flow': {
    onde: 'Vai no container. Atalho para flex-direction e flex-wrap ao mesmo tempo.',
    valores: [
      ['row wrap', 'em linha, quebrando linhas'],
      ['column wrap', 'em coluna, quebrando colunas'],
      ['<direção> <quebra>', 'qualquer combinação dos valores das duas propriedades'],
    ],
  },
  'align-content': {
    onde: 'Vai no container. Distribui as linhas quando há mais de uma. Com uma linha só, não faz nada.',
    valores: [
      ['flex-start', 'junta as linhas no começo'],
      ['flex-end', 'junta as linhas no final'],
      ['center', 'junta as linhas no meio'],
      ['space-between', 'espaço igual entre as linhas; a primeira e a última encostam nas bordas'],
      ['space-around', 'espaço igual em volta de cada linha'],
      ['space-evenly', 'o mesmo espaço entre as linhas e entre elas e as bordas'],
      ['stretch', 'estica as linhas para ocupar o espaço todo (padrão)'],
    ],
  },
  gap: {
    onde: 'Vai no container. Espaço fixo entre os itens, mas não entre os itens e as bordas.',
    valores: [
      ['20px', 'o mesmo espaço entre linhas e entre colunas'],
      ['10px 30px', 'primeiro o espaço entre linhas, depois entre colunas'],
      ['row-gap, column-gap', 'propriedades separadas para cada direção'],
    ],
  },
  'row-gap': {
    onde: 'Vai no container. Espaço entre as linhas (quando os itens quebram de linha).',
    valores: [['10px, 2rem, 5%…', 'qualquer medida']],
  },
  'column-gap': {
    onde: 'Vai no container. Espaço entre as colunas, ou seja, entre um item e o do lado.',
    valores: [['10px, 2rem, 5%…', 'qualquer medida']],
  },
};

const NIVEIS = [
  {
    titulo: 'justify-content',
    instrucoes: `
      <p>Boas-vindas ao Flexbox Miau! Cada gato quer brincar com o novelo de lã da mesma cor, e quem leva ele até lá é o seu CSS.</p>
      <p>O gato laranja viu um novelo do outro lado do tapete. Use [[justify-content]], que distribui os itens na horizontal. Ela aceita estes valores:</p>
      <ul>
        <li>\`flex-start\`: junta os itens no começo, à esquerda.</li>
        <li>\`flex-end\`: junta os itens no final, à direita.</li>
        <li>\`center\`: junta os itens no meio.</li>
        <li>\`space-between\`: espaço igual entre os itens, com o primeiro e o último encostados nas bordas.</li>
        <li>\`space-around\`: espaço igual em volta de cada item.</li>
        <li>\`space-evenly\`: o mesmo espaço entre os itens e entre eles e as bordas.</li>
      </ul>
      <p>Por exemplo, \`justify-content: center;\` leva o gato para o meio do tapete.</p>`,
    gatos: [L],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'justify-content: flex-end;',
  },
  {
    titulo: 'justify-content',
    instrucoes: `
      <p>Agora são dois gatos, e os novelos estão juntinhos no meio do tapete. Use [[justify-content]] de novo.</p>
      <p>Esqueceu algum valor? Clique no nome da propriedade para ver a lista.</p>`,
    gatos: [L, C],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'justify-content: center;',
  },
  {
    titulo: 'justify-content',
    instrucoes: `
      <p>Os três novelos estão espalhados, com o mesmo espaço em volta de cada um. Qual valor de [[justify-content]] faz isso?</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'justify-content: space-around;',
  },
  {
    titulo: 'justify-content',
    instrucoes: `
      <p>Agora o primeiro e o último novelo encostam nas bordas do tapete, e o do meio ficou bem no centro. Use [[justify-content]] mais uma vez.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'justify-content: space-between;',
  },
  {
    titulo: 'align-items',
    instrucoes: `
      <p>Os novelos rolaram para a parte de baixo do tapete. Para mexer na vertical, use [[align-items]]:</p>
      <ul>
        <li>\`flex-start\`: alinha os itens em cima.</li>
        <li>\`flex-end\`: alinha os itens embaixo.</li>
        <li>\`center\`: alinha os itens no meio da altura.</li>
        <li>\`baseline\`: alinha pela linha de base do texto dos itens.</li>
        <li>\`stretch\`: estica os itens até ocuparem a altura toda (só em itens sem altura fixa).</li>
      </ul>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'align-items: flex-end;',
  },
  {
    titulo: 'justify-content + align-items',
    instrucoes: `
      <p>O gato preto quer tirar uma soneca bem no meio do tapete. Combine [[justify-content]] e [[align-items]].</p>
      <p>Escreva uma propriedade por linha e termine cada uma com ponto e vírgula.</p>`,
    gatos: [P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'justify-content: center; align-items: center;',
    linhas: 2,
  },
  {
    titulo: 'justify-content + align-items',
    instrucoes: `
      <p>Os gatos precisam descer até os novelos, que estão com espaço em volta de cada um. Use [[justify-content]] e [[align-items]] juntos.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'justify-content: space-around; align-items: flex-end;',
    linhas: 2,
  },
  {
    titulo: 'flex-direction',
    instrucoes: `
      <p>Os gatos estão na ordem contrária à dos novelos! A propriedade [[flex-direction]] define a direção em que os itens são colocados:</p>
      <ul>
        <li>\`row\`: em linha, da esquerda para a direita. É o padrão.</li>
        <li>\`row-reverse\`: em linha, da direita para a esquerda.</li>
        <li>\`column\`: em coluna, de cima para baixo.</li>
        <li>\`column-reverse\`: em coluna, de baixo para cima.</li>
      </ul>
      <p>A ordem dos gatos no HTML continua a mesma. O que muda é a direção em que o flexbox os coloca.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-direction: row-reverse;',
  },
  {
    titulo: 'flex-direction',
    instrucoes: `
      <p>Os novelos estão empilhados no lado esquerdo do tapete. Use [[flex-direction]] para colocar os gatos em coluna.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-direction: column;',
  },
  {
    titulo: 'flex-direction + justify-content',
    instrucoes: `
      <p>Use [[flex-direction]] e [[justify-content]] para levar os gatos até os novelos.</p>
      <p>Atenção: quando a direção é invertida, o começo e o fim também se invertem. Com \`row-reverse\`, o \`flex-start\` fica na direita e o \`flex-end\` fica na esquerda.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-direction: row-reverse; justify-content: flex-end;',
    linhas: 2,
  },
  {
    titulo: 'eixo principal',
    instrucoes: `
      <p>O flexbox tem dois eixos. O <strong>eixo principal</strong> segue a direção dos itens, e o <strong>eixo transversal</strong> cruza com ele. [[justify-content]] sempre trabalha no eixo principal, e [[align-items]] no transversal.</p>
      <p>Com \`flex-direction: column\`, o eixo principal fica na vertical, então justify-content passa a mexer para cima e para baixo. Leve os gatos até os novelos no canto de baixo.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-direction: column; justify-content: flex-end;',
    linhas: 2,
  },
  {
    titulo: 'column-reverse',
    instrucoes: `
      <p>Os gatos precisam ficar em coluna, de baixo para cima, com o primeiro e o último encostados nas bordas do tapete. Use [[flex-direction]] e [[justify-content]].</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-direction: column-reverse; justify-content: space-between;',
    linhas: 2,
  },
  {
    titulo: 'três propriedades',
    instrucoes: `
      <p>Agora são três propriedades de uma vez: [[flex-direction]], [[justify-content]] e [[align-items]]. Repare na ordem das cores dos novelos.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-direction: row-reverse; justify-content: center; align-items: flex-end;',
    linhas: 3,
  },
  {
    titulo: 'order',
    instrucoes: `
      <p>Às vezes só um item está fora do lugar. Para isso existe [[order]], que vai no item, e não no container.</p>
      <p>Todo item começa com \`order: 0\`. Quem tem valor maior vai para o fim da fila, e quem tem valor menor vai para o começo. Vale usar números negativos.</p>
      <p>O gato cinza quer o último novelo da fila.</p>`,
    gatos: [L, C, P],
    blocos: [
      { seletor: '#tapete', fixo: ['display: flex'] },
      { seletor: '.cinza', editavel: true },
    ],
    solucao: 'order: 1;',
  },
  {
    titulo: 'order negativo',
    instrucoes: `
      <p>O gato laranja se perdeu no meio dos pretos, mas o novelo dele é o primeiro da fila. Use [[order]] com um número negativo.</p>`,
    gatos: [P, P, L, P, P],
    blocos: [
      { seletor: '#tapete', fixo: ['display: flex'] },
      { seletor: '.laranja', editavel: true },
    ],
    solucao: 'order: -1;',
  },
  {
    titulo: 'align-self',
    instrucoes: `
      <p>[[align-self]] funciona como o [[align-items]], só que para um item só. Ela aceita os mesmos valores.</p>
      <p>O gato preto quer descer até o novelo dele sem levar os outros junto.</p>`,
    gatos: [L, C, P],
    blocos: [
      { seletor: '#tapete', fixo: ['display: flex'] },
      { seletor: '.preto', editavel: true },
    ],
    solucao: 'align-self: flex-end;',
  },
  {
    titulo: 'order + align-self',
    instrucoes: `
      <p>Junte [[order]] e [[align-self]] para levar os dois gatos cinzas até os novelos deles, no fim da fila e lá embaixo.</p>`,
    gatos: [L, C, P, C, L],
    blocos: [
      { seletor: '#tapete', fixo: ['display: flex', 'align-items: flex-start'] },
      { seletor: '.cinza', editavel: true },
    ],
    solucao: 'order: 1; align-self: flex-end;',
    linhas: 2,
  },
  {
    titulo: 'flex-wrap',
    instrucoes: `
      <p>Que aperto! São gatos demais para uma linha só, e eles estão se espremendo. A propriedade [[flex-wrap]] decide se os itens podem quebrar para uma nova linha:</p>
      <ul>
        <li>\`nowrap\`: todos na mesma linha, mesmo apertados. É o padrão.</li>
        <li>\`wrap\`: os itens quebram para uma nova linha quando não cabem.</li>
        <li>\`wrap-reverse\`: também quebram, mas as linhas vão de baixo para cima.</li>
      </ul>`,
    gatos: [L, C, P, C, L, P, L, P, C, L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-wrap: wrap;',
  },
  {
    titulo: 'flex-direction + flex-wrap',
    instrucoes: `
      <p>Agora os novelos formam três colunas, uma de cada cor. Combine [[flex-direction]] e [[flex-wrap]].</p>`,
    gatos: [L, L, L, L, L, C, C, C, C, C, P, P, P, P, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-direction: column; flex-wrap: wrap;',
    linhas: 2,
  },
  {
    titulo: 'flex-flow',
    instrucoes: `
      <p>[[flex-direction]] e [[flex-wrap]] aparecem juntas com tanta frequência que existe um atalho para as duas: [[flex-flow]]. Ele recebe os dois valores separados por espaço, como em \`flex-flow: row wrap;\`.</p>
      <p>Use [[flex-flow]] para organizar os gatos em colunas.</p>`,
    gatos: [L, C, P, L, C, P, L, C, P, L],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-flow: column wrap;',
  },
  {
    titulo: 'align-content',
    instrucoes: `
      <p>Quando os itens ocupam mais de uma linha, [[align-content]] decide como essas linhas se distribuem:</p>
      <ul>
        <li>\`flex-start\`: junta as linhas em cima.</li>
        <li>\`flex-end\`: junta as linhas embaixo.</li>
        <li>\`center\`: junta as linhas no meio.</li>
        <li>\`space-between\`: espaço igual entre as linhas, com a primeira e a última encostadas nas bordas.</li>
        <li>\`space-around\`: espaço igual em volta de cada linha.</li>
        <li>\`stretch\`: estica as linhas para ocupar o espaço todo. É o padrão.</li>
      </ul>
      <p>Não confunda: [[align-items]] alinha os itens dentro de cada linha, e [[align-content]] distribui as linhas. Com uma linha só, align-content não faz nada.</p>`,
    gatos: [C, L, P, L, C, P, C, L, P, C, L, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex', 'flex-wrap: wrap'], editavel: true }],
    solucao: 'align-content: flex-start;',
  },
  {
    titulo: 'align-content',
    instrucoes: `
      <p>Agora os novelos estão todos na parte de baixo do tapete. Use [[align-content]] para juntar as linhas de gatos lá.</p>`,
    gatos: [P, L, C, L, P, C, L, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex', 'flex-wrap: wrap'], editavel: true }],
    solucao: 'align-content: flex-end;',
  },
  {
    titulo: 'align-content em colunas',
    instrucoes: `
      <p>Quando a direção é coluna, cada linha do flexbox vira uma coluna, e [[align-content]] passa a distribuí-las na horizontal.</p>
      <p>Os gatos já estão em colunas, de baixo para cima. Leve as colunas para o meio do tapete.</p>`,
    gatos: [L, P, C, L, P, C, L, P, C, L],
    blocos: [
      {
        seletor: '#tapete',
        fixo: ['display: flex', 'flex-direction: column-reverse', 'flex-wrap: wrap'],
        editavel: true,
      },
    ],
    solucao: 'align-content: center;',
  },
  {
    titulo: 'gap',
    instrucoes: `
      <p>Gato gosta de espaço pessoal. A propriedade [[gap]] coloca um espaço fixo entre os itens, mas não entre os itens e as bordas. Ela aceita medidas como \`10px\`, \`2rem\` ou \`5%\`.</p>
      <p>Deixe exatamente \`40px\` entre um gato e outro.</p>`,
    gatos: [L, C, P],
    blocos: [
      {
        seletor: '#tapete',
        fixo: ['display: flex', 'justify-content: center', 'align-items: center'],
        editavel: true,
      },
    ],
    solucao: 'gap: 40px;',
  },
  {
    titulo: 'space-evenly',
    instrucoes: `
      <p>Repare nos novelos: o espaço entre eles é exatamente igual ao espaço entre os da ponta e as bordas do tapete. Com \`space-around\`, as bordas ficariam com metade.</p>
      <p>Use o valor que distribui o espaço de forma <strong>totalmente igual</strong> em [[justify-content]].</p>`,
    gatos: [C, P, L],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'justify-content: space-evenly;',
  },
  {
    titulo: 'eixos trocados',
    instrucoes: `
      <p>Com \`flex-direction: column\`, os eixos trocam de lugar: [[justify-content]] passa a mexer na <strong>vertical</strong> e [[align-items]] na <strong>horizontal</strong>.</p>
      <p>Leve a coluna de gatos para a direita e para baixo.</p>`,
    gatos: [L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex', 'flex-direction: column'], editavel: true }],
    solucao: 'justify-content: flex-end; align-items: flex-end;',
    linhas: 2,
  },
  {
    titulo: 'align-self em coluna',
    instrucoes: `
      <p>Na coluna, [[align-self]] também passa a funcionar na horizontal. Só o gato cinza quer ir para o meio.</p>`,
    gatos: [L, C, P],
    blocos: [
      { seletor: '#tapete', fixo: ['display: flex', 'flex-direction: column'] },
      { seletor: '.cinza', editavel: true },
    ],
    solucao: 'align-self: center;',
  },
  {
    titulo: 'order em grupo',
    instrucoes: `
      <p>Os gatos pretos querem passar todos para a frente da fila. Como a regra vale para todos os \`.preto\`, um [[order]] só resolve.</p>
      <p>Repare: itens com o <strong>mesmo</strong> order continuam na ordem em que aparecem no HTML.</p>`,
    gatos: [L, P, C, P, L, P],
    blocos: [
      { seletor: '#tapete', fixo: ['display: flex'] },
      { seletor: '.preto', editavel: true },
    ],
    solucao: 'order: -1;',
  },
  {
    titulo: 'wrap-reverse',
    instrucoes: `
      <p>Gatos demais de novo, mas agora a primeira linha fica <strong>embaixo</strong> e as próximas vão subindo.</p>
      <p>Encontre o valor de [[flex-wrap]] que quebra as linhas de baixo para cima.</p>`,
    gatos: [L, C, P, L, C, P, L, C, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-wrap: wrap-reverse;',
  },
  {
    titulo: 'row-gap e column-gap',
    instrucoes: `
      <p>O [[gap]] com um valor só dá o mesmo espaço nas duas direções. Para medidas diferentes, use [[row-gap]] (entre as linhas) e [[column-gap]] (entre um gato e o do lado).</p>
      <p>Os gatos querem \`10px\` entre as linhas e \`40px\` entre as colunas.</p>`,
    gatos: [C, L, P, C, L, P],
    blocos: [
      { seletor: '#tapete', fixo: ['display: flex', 'flex-wrap: wrap', 'justify-content: center'], editavel: true },
    ],
    solucao: 'row-gap: 10px; column-gap: 40px;',
    linhas: 2,
  },
  {
    titulo: 'tudo no meio',
    instrucoes: `
      <p>Os gatos quebram em linhas e querem ficar no centro do tapete, com as linhas espalhadas por igual, inclusive em relação às bordas.</p>
      <p>Combine [[justify-content]] (cada linha no meio) com [[align-content]] (as linhas espalhadas por igual).</p>`,
    gatos: [P, C, L, P, C, L, P],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex', 'flex-wrap: wrap'], editavel: true }],
    solucao: 'justify-content: center; align-content: space-evenly;',
    linhas: 2,
  },
  {
    titulo: 'colunas que quebram',
    instrucoes: `
      <p>Agora os gatos ficam em colunas que quebram: quando uma coluna enche, começa outra ao lado. Os gatos de cada coluna ficam no meio da altura, e as colunas encostam nas duas laterais do tapete.</p>
      <p>Use [[flex-flow]], [[justify-content]] e [[align-content]]. Lembre: na coluna, os eixos estão trocados.</p>`,
    gatos: [L, C, P, L, C, P, L],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-flow: column wrap; justify-content: center; align-content: space-between;',
    linhas: 3,
  },
  {
    titulo: 'desafio final',
    instrucoes: `
      <p>Último desafio! A fila de gatos começa embaixo, à direita, e a segunda linha fica lá em cima, centralizada.</p>
      <p>Use [[flex-flow]], [[justify-content]] e [[align-content]] para levar todo mundo até os novelos.</p>`,
    gatos: [L, C, P, L, C, P, L, C],
    blocos: [{ seletor: '#tapete', fixo: ['display: flex'], editavel: true }],
    solucao: 'flex-flow: row-reverse wrap-reverse; justify-content: center; align-content: space-between;',
    linhas: 3,
  },
];
