/*
  Miau.py — as fases.

  Cada fase tem:
    titulo, conceito   o que aparece no topo e no menu
    texto              a explicação (HTML)
    inicial            o código que já vem no editor
    mapas              um ou mais tabuleiros: o código precisa funcionar em TODOS
                       ('#' parede, 'P' peixe, 'G' gato, '.' chão)
                       direcao: para onde o gato olha no começo (padrão: leste)
                       variaveis: nomes que já existem quando o código roda
                       fala: o que o gato precisa miar no fim
    requisitos         regras sobre o código (conferidas pelo motor.py)
    modulo             true = as funções só existem dentro do módulo `gato`
    solucao            uma solução possível (o jogo mostra depois de 3 tentativas)

  As soluções são testadas com:  python3 jogos/miau-py/verificar.py
*/
const NIVEIS = [
  {
    titulo: 'Primeiros passos',
    conceito: 'Chamar funções',
    texto: `
      <p>O gato está com fome. Leve-o até o peixe e pegue o peixe.</p>
      <p>Você manda no gato <strong>chamando funções</strong>: o nome, e entre parênteses o que a função precisa saber.</p>
      <ul>
        <li><code>andar(3)</code> anda 3 casas para a frente (só <code>andar()</code> anda 1)</li>
        <li><code>pegar()</code> pega o peixe da casa onde o gato está</li>
      </ul>
      <p>Uma instrução por linha. O Python executa de cima para baixo.</p>`,
    inicial: 'andar(1)\n',
    mapas: [{ linhas: ['G...P'] }],
    requisitos: [],
    solucao: 'andar(4)\npegar()\n',
  },
  {
    titulo: 'Virando a esquina',
    conceito: 'Sequência de instruções',
    texto: `
      <p>Agora o caminho tem curvas. O gato só anda para onde está olhando.</p>
      <ul>
        <li><code>virar_direita()</code> e <code>virar_esquerda()</code> giram o gato sem sair do lugar</li>
      </ul>
      <p>A <strong>ordem</strong> importa: virar e depois andar não é o mesmo que andar e depois virar.</p>`,
    inicial: 'andar(2)\nvirar_direita()\n',
    mapas: [{ linhas: ['G..#P', '##.#.', '##...'] }],
    requisitos: [],
    solucao: 'andar(2)\nvirar_direita()\nandar(2)\nvirar_esquerda()\nandar(2)\nvirar_esquerda()\nandar(2)\npegar()\n',
  },
  {
    titulo: 'Corredor de peixes',
    conceito: 'Laço for',
    texto: `
      <p>Seis peixes enfileirados. Daria para escrever <code>andar()</code> e <code>pegar()</code> seis vezes cada… mas o desafio é fazer em <strong>até 3 linhas</strong>.</p>
      <p>O <code>for</code> repete um bloco de código:</p>
      <pre>for vez in range(3):
    miar()</pre>
      <p><code>range(3)</code> gera 0, 1 e 2: o bloco roda 3 vezes. As linhas que se repetem ficam <strong>4 espaços para a direita</strong> (o recuo), logo abaixo dos dois-pontos.</p>`,
    inicial: 'for vez in range(1):\n    andar()\n',
    mapas: [{ linhas: ['GPPPPPP'] }],
    requisitos: [
      { tipo: 'usa', no: 'for', texto: 'Usar um laço for' },
      { tipo: 'max_linhas', n: 3, texto: 'No máximo 3 linhas de código' },
    ],
    solucao: 'for vez in range(6):\n    andar()\n    pegar()\n',
  },
  {
    titulo: 'A escada',
    conceito: 'Criando funções (def)',
    texto: `
      <p>Cada degrau da escada é igual: andar, virar para cima, andar, pegar o peixe e virar de volta.</p>
      <p>Quando um pedaço de código se repete, dê um <strong>nome</strong> a ele com <code>def</code>:</p>
      <pre>def dar_uma_volta():
    virar_direita()
    virar_direita()
    virar_direita()
    virar_direita()

dar_uma_volta()</pre>
      <p>O <code>def</code> só <em>ensina</em> a receita; ela roda quando você <strong>chama</strong> a função pelo nome.</p>`,
    inicial: 'def subir_degrau():\n    andar()\n\n',
    mapas: [{ linhas: ['####P', '###P.', '##P.#', '#P.##', 'G.###'] }],
    requisitos: [
      { tipo: 'funcao', nome: 'subir_degrau', texto: 'Criar a função subir_degrau' },
    ],
    solucao:
      'def subir_degrau():\n    andar()\n    virar_esquerda()\n    andar()\n    pegar()\n    virar_direita()\n\nfor degrau in range(4):\n    subir_degrau()\n',
  },
  {
    titulo: 'A volta no tapete',
    conceito: 'Funções com parâmetro',
    texto: `
      <p>O gato contorna o tapete pegando um peixe em cada casa. Os lados têm tamanhos diferentes: 4, 2, 4 e 1.</p>
      <p>Uma função pode receber um valor, o <strong>parâmetro</strong>, e usá-lo como uma variável:</p>
      <pre>def miar_varias(vezes):
    for i in range(vezes):
        miar()

miar_varias(2)
miar_varias(5)</pre>
      <p>Crie uma função que percorre <strong>um lado</strong> de tamanho qualquer e depois vira à direita.</p>`,
    inicial: 'def lado(tamanho):\n    pass\n\n',
    mapas: [{ linhas: ['GPPPP', 'P###P', 'PPPPP'] }],
    requisitos: [
      { tipo: 'funcao_com_parametro', texto: 'Criar uma função com parâmetro' },
    ],
    solucao:
      'def lado(tamanho):\n    for passo in range(tamanho):\n        andar()\n        pegar()\n    virar_direita()\n\nlado(4)\nlado(2)\nlado(4)\nlado(1)\n',
  },
  {
    titulo: 'O módulo gato',
    conceito: 'Importação',
    texto: `
      <p>Nesta fase as funções do gato não estão soltas: elas moram no <strong>módulo</strong> <code>gato</code>. Sem importar, <code>andar()</code> dá <code>NameError</code>.</p>
      <p>Escolha a forma de importar que preferir:</p>
      <pre>import gato
gato.andar()

import gato as g
g.andar()

from gato import andar, pegar
andar()</pre>
      <p>O <code>import gato</code> traz o nome do módulo e você usa o ponto; o <code>from gato import ...</code> traz as funções direto. Evite <code>from gato import *</code>: funciona, mas esconde de onde cada nome veio.</p>`,
    inicial: '# importe o módulo gato aqui\n\n',
    modulo: true,
    mapas: [{ linhas: ['GPP', '##P'] }],
    requisitos: [{ tipo: 'usa', no: 'import', texto: 'Importar do módulo gato' }],
    solucao: 'import gato as g\n\ng.andar()\ng.pegar()\ng.andar()\ng.pegar()\ng.virar_direita()\ng.andar()\ng.pegar()\n',
  },
  {
    titulo: 'Até a parede',
    conceito: 'Laço while',
    texto: `
      <p>O peixe está no fim do corredor, encostado na parede. Mas atenção: o código roda em <strong>três corredores de tamanhos diferentes</strong>, então <code>andar(5)</code> não serve para todos.</p>
      <p>O <code>while</code> repete <em>enquanto</em> uma condição for verdadeira:</p>
      <pre>while not parede_a_frente():
    andar()</pre>
      <p><code>parede_a_frente()</code> devolve <code>True</code> ou <code>False</code>, e o <code>not</code> inverte o valor. Funções que devolvem um valor e não fazem o gato se mexer são <strong>sensores</strong>.</p>`,
    inicial: 'while not parede_a_frente():\n    pass\n',
    mapas: [{ linhas: ['G....P'] }, { linhas: ['G..P'] }, { linhas: ['G.......P'] }],
    requisitos: [{ tipo: 'usa', no: 'while', texto: 'Usar um laço while' }],
    solucao: 'while not parede_a_frente():\n    andar()\npegar()\n',
  },
  {
    titulo: 'Peixe sim, peixe não',
    conceito: 'Condicional if',
    texto: `
      <p>Agora nem toda casa tem peixe, e cada mapa tem os peixes num lugar. Se o gato chamar <code>pegar()</code> onde não há peixe, ele se atrapalha.</p>
      <p>O <code>if</code> decide se um bloco roda:</p>
      <pre>if tem_peixe():
    pegar()</pre>
      <p>O corredor tem sempre 8 casas depois do gato.</p>`,
    inicial: 'for passo in range(8):\n    andar()\n',
    mapas: [{ linhas: ['G.P.PP..P'] }, { linhas: ['GP.....PP'] }, { linhas: ['G..P..P..'] }],
    requisitos: [{ tipo: 'usa', no: 'if', texto: 'Usar um if' }],
    solucao: 'for passo in range(8):\n    andar()\n    if tem_peixe():\n        pegar()\n',
  },
  {
    titulo: 'Contando peixes',
    conceito: 'Variáveis e f-strings',
    texto: `
      <p>Mesmo corredor de 8 casas. No fim, o gato precisa dizer quantos peixes pegou, exatamente assim: <code>Peguei 3 peixes</code> (o número muda em cada mapa).</p>
      <p>Uma <strong>variável</strong> guarda um valor que pode mudar:</p>
      <pre>total = 0
total = total + 1   # ou total += 1</pre>
      <p>E uma <strong>f-string</strong> põe o valor dentro do texto:</p>
      <pre>miar(f"Tenho {total} amigos")</pre>`,
    inicial: 'total = 0\n\nfor passo in range(8):\n    andar()\n\nmiar("Peguei peixes")\n',
    mapas: [
      { linhas: ['G.P.PP..P'], fala: 'Peguei 4 peixes' },
      { linhas: ['GP......P'], fala: 'Peguei 2 peixes' },
      { linhas: ['GPP.PP.PP'], fala: 'Peguei 6 peixes' },
    ],
    requisitos: [{ tipo: 'usa', no: 'fstring', texto: 'Usar uma f-string' }],
    solucao:
      'total = 0\n\nfor passo in range(8):\n    andar()\n    if tem_peixe():\n        pegar()\n        total += 1\n\nmiar(f"Peguei {total} peixes")\n',
  },
  {
    titulo: 'O mapa do tesouro',
    conceito: 'Listas',
    texto: `
      <p>Alguém deixou um mapa: a variável <code>rota</code> já existe e é uma <strong>lista</strong> com quantos passos andar antes de cada peixe. Depois de cada peixe, o gato vira à direita.</p>
      <pre>rota = [3, 2, 3, 1]   # só um exemplo: cada mapa tem a sua</pre>
      <p>O <code>for</code> também percorre uma lista, um item por volta:</p>
      <pre>for numero in [10, 20, 30]:
    print(numero)</pre>
      <p>Use a <code>rota</code> no seu código: ela é diferente em cada mapa.</p>`,
    inicial: 'print(rota)\n',
    mapas: [
      { linhas: ['G..P', 'P##.', 'P..P'], variaveis: { rota: [3, 2, 3, 1] } },
      { linhas: ['G.P', '##.', '##.', '##.', '#PP'], variaveis: { rota: [2, 4, 1] } },
    ],
    requisitos: [
      { tipo: 'usa', no: 'for', texto: 'Usar um for' },
      { tipo: 'usa_nome', nome: 'rota', texto: 'Usar a variável rota' },
    ],
    solucao: 'for passos in rota:\n    andar(passos)\n    pegar()\n    virar_direita()\n',
  },
  {
    titulo: 'O bilhete',
    conceito: 'Strings',
    texto: `
      <p>Agora o mapa é um bilhete: a variável <code>instrucoes</code> é um texto em que cada letra é uma ordem.</p>
      <ul>
        <li><code>A</code> andar · <code>D</code> virar à direita · <code>E</code> virar à esquerda · <code>P</code> pegar</li>
      </ul>
      <p>Uma string funciona como uma lista de letras, e o <code>for</code> passa por cada uma:</p>
      <pre>for letra in "oi":
    print(letra)</pre>
      <p>Para escolher entre várias opções, use <code>if</code>, <code>elif</code> e, se quiser, <code>else</code>.</p>`,
    inicial: 'for letra in instrucoes:\n    if letra == "A":\n        andar()\n',
    mapas: [
      { linhas: ['G.P', '##P'], variaveis: { instrucoes: 'AAPDAP' } },
      { linhas: ['##P', '##.', 'GPP'], variaveis: { instrucoes: 'APAPEAAP' } },
    ],
    requisitos: [
      { tipo: 'usa', no: 'for', texto: 'Usar um for' },
      { tipo: 'usa_nome', nome: 'instrucoes', texto: 'Ler a variável instrucoes' },
    ],
    solucao:
      'for letra in instrucoes:\n    if letra == "A":\n        andar()\n    elif letra == "D":\n        virar_direita()\n    elif letra == "E":\n        virar_esquerda()\n    elif letra == "P":\n        pegar()\n',
  },
  {
    titulo: 'Sem if nenhum',
    conceito: 'Dicionários',
    texto: `
      <p>O mesmo bilhete, mas agora <strong>sem usar if</strong>.</p>
      <p>Um <strong>dicionário</strong> liga chaves a valores:</p>
      <pre>cores = {"A": "azul", "V": "verde"}
print(cores["V"])   # verde</pre>
      <p>E em Python uma função também é um valor: dá para guardá-la num dicionário <em>sem os parênteses</em> e chamá-la depois.</p>
      <pre>acao = miar     # guarda a função
acao()          # chama</pre>`,
    inicial: 'comandos = {\n    "A": andar,\n}\n\n',
    mapas: [
      { linhas: ['GP.P#', '###.#', '###PP'], variaveis: { instrucoes: 'APAAPDAAPEAP' } },
      { linhas: ['G..', 'P#.', 'PPP'], variaveis: { instrucoes: 'AADAAPDAPAPDAP' } },
    ],
    requisitos: [
      { tipo: 'usa', no: 'dict', texto: 'Usar um dicionário' },
      { tipo: 'nao_usa', no: 'if', texto: 'Não usar if' },
    ],
    solucao:
      'comandos = {\n    "A": andar,\n    "D": virar_direita,\n    "E": virar_esquerda,\n    "P": pegar,\n}\n\nfor letra in instrucoes:\n    comandos[letra]()\n',
  },
  {
    titulo: 'O labirinto',
    conceito: 'Desafio final',
    texto: `
      <p>O peixe está escondido no fim de um labirinto, e o código precisa funcionar nos <strong>dois</strong> labirintos.</p>
      <p>Uma estratégia clássica é a <strong>regra da mão direita</strong>: ande sempre com a mão encostada na parede da direita. A cada passo:</p>
      <ol>
        <li>vire à direita;</li>
        <li>enquanto houver parede na frente, vire à esquerda;</li>
        <li>ande uma casa.</li>
      </ol>
      <p>Repita até achar o peixe. Junte tudo o que você aprendeu: <code>while</code>, sensores e, se quiser, uma função.</p>`,
    inicial: 'while not tem_peixe():\n    pass\n',
    mapas: [
      { linhas: ['G.#....', '#.#.##.', '#...#..', '###.#.#', 'P.....#'] },
      { linhas: ['G....#P', '####.#.', '.....#.', '.#####.', '.......'] },
    ],
    requisitos: [{ tipo: 'usa', no: 'while', texto: 'Usar um while' }],
    solucao:
      'while not tem_peixe():\n    virar_direita()\n    while parede_a_frente():\n        virar_esquerda()\n    andar()\npegar()\n',
  },
];

if (typeof module !== 'undefined') module.exports = NIVEIS;
