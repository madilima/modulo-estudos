/*
  Miau.py — as fases.

  Cada fase tem:
    id                 nome fixo da fase (o progresso salvo usa o id, não a posição)
    titulo, conceito   o que aparece no topo e no menu
    texto              a explicação (HTML)
    inicial            o código que já vem no editor
    mapas              um ou mais tabuleiros: o código precisa funcionar em TODOS
                       ('#' parede, 'P' peixe, 'G' gato, '.' chão)
                       direcao: para onde o gato olha no começo (padrão: leste)
                       variaveis: nomes que já existem quando o código roda
                       fala: o que o gato precisa miar no fim
                       final: [x, y] da caminha, onde o gato precisa terminar
    requisitos         regras sobre o código (conferidas pelo motor.py)
    modulo             true = as funções só existem dentro do módulo `gato`
    solucao            uma solução possível (o jogo mostra depois de 3 tentativas)

  As soluções são testadas com:  python3 jogos/miau-py/verificar.py
*/
const NIVEIS = [
  {
    id: 'primeiros-passos',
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
    id: 'virando-a-esquina',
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
    id: 'corredor-de-peixes',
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
    id: 'a-escada',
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
    id: 'volta-no-tapete',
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
    id: 'modulo-gato',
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
    id: 'ate-a-parede',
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
    id: 'peixe-sim-peixe-nao',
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
    id: 'peixe-a-vista',
    titulo: 'Peixe à vista?',
    conceito: 'Operadores lógicos (and, or, not)',
    texto: `
      <p>Agora nem todo corredor tem peixe. O gato anda até achar um peixe <strong>ou</strong> até chegar na parede, e então avisa: <code>Achei!</code> se pegou um peixe, <code>Nada aqui</code> se não havia nenhum.</p>
      <p>Para juntar condições:</p>
      <ul>
        <li><code>a and b</code>: verdadeiro se <strong>as duas</strong> forem verdadeiras</li>
        <li><code>a or b</code>: verdadeiro se <strong>pelo menos uma</strong> for</li>
        <li><code>not a</code>: inverte</li>
      </ul>
      <p>"Continue enquanto não tem peixe <em>e</em> não tem parede" é o mesmo que "continue enquanto não for verdade que tem peixe <em>ou</em> parede". As duas formas valem.</p>`,
    inicial: 'while not tem_peixe():\n    andar()\n',
    mapas: [
      { linhas: ['G...P..'], fala: 'Achei!' },
      { linhas: ['G.....'], fala: 'Nada aqui' },
      { linhas: ['G.....P'], fala: 'Achei!' },
    ],
    requisitos: [{ tipo: 'usa', no: 'logico', texto: 'Usar and ou or' }],
    solucao:
      'while not tem_peixe() and not parede_a_frente():\n    andar()\n\nif tem_peixe():\n    pegar()\n    miar("Achei!")\nelse:\n    miar("Nada aqui")\n',
  },
  {
    id: 'contando-peixes',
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
    id: 'o-gato-confuso',
    titulo: 'O gato confuso',
    conceito: 'Escopo de variáveis (conserte o código)',
    texto: `
      <p>Esta fase é diferente: o código já está escrito, mas <strong>tem um bug</strong>. Rode e leia o erro.</p>
      <p>Uma variável criada <strong>fora</strong> de uma função pode ser lida lá dentro, mas, se a função tentar <strong>mudar</strong> o valor (<code>total += 1</code>), o Python entende que é uma variável nova, só da função, que ainda não tem valor: <code>UnboundLocalError</code>.</p>
      <p>Existe o comando <code>global</code>, mas o jeito limpo é a função <strong>devolver</strong> quanto pescou e quem chamou fazer a soma:</p>
      <pre>def ponto():
    return 1

placar = 0
placar += ponto()</pre>`,
    inicial:
      'total = 0\n\ndef pescar():\n    if tem_peixe():\n        pegar()\n        total += 1\n\nfor passo in range(8):\n    andar()\n    pescar()\n\nmiar(f"Peguei {total} peixes")\n',
    mapas: [
      { linhas: ['GP.P.P..P'], fala: 'Peguei 4 peixes' },
      { linhas: ['G.....PP.'], fala: 'Peguei 2 peixes' },
    ],
    requisitos: [
      { tipo: 'usa', no: 'return', texto: 'Devolver o valor com return' },
      { tipo: 'nao_usa', no: 'global', texto: 'Não usar global' },
    ],
    solucao:
      'total = 0\n\ndef pescar():\n    if tem_peixe():\n        pegar()\n        return 1\n    return 0\n\nfor passo in range(8):\n    andar()\n    total += pescar()\n\nmiar(f"Peguei {total} peixes")\n',
  },
  {
    id: 'ida-e-volta',
    titulo: 'Ida e volta',
    conceito: 'Funções que devolvem valor (return)',
    texto: `
      <p>O peixe está no fim do corredor, e depois de pegá-lo o gato precisa <strong>voltar para a caminha</strong>. Cada mapa tem um corredor de tamanho diferente.</p>
      <p>Para voltar, o gato precisa saber quantos passos deu. Uma função pode <strong>devolver</strong> um valor com <code>return</code>, e quem chamou guarda esse valor numa variável:</p>
      <pre>def dobro(numero):
    return numero * 2

resultado = dobro(4)   # resultado vale 8</pre>
      <p>Para dar meia-volta, vire duas vezes para o mesmo lado.</p>`,
    inicial:
      'def ate_a_parede():\n    passos = 0\n    while not parede_a_frente():\n        andar()\n    return passos\n\n',
    mapas: [
      { linhas: ['G....P'], final: [0, 0] },
      { linhas: ['G..P'], final: [0, 0] },
      { linhas: ['G.......P'], final: [0, 0] },
    ],
    requisitos: [{ tipo: 'usa', no: 'return', texto: 'Usar return' }],
    solucao:
      'def ate_a_parede():\n    passos = 0\n    while not parede_a_frente():\n        andar()\n        passos += 1\n    return passos\n\nida = ate_a_parede()\npegar()\nvirar_direita()\nvirar_direita()\nandar(ida)\n',
  },
  {
    id: 'mapa-do-tesouro',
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
    id: 'dois-bilhetes',
    titulo: 'Dois bilhetes',
    conceito: 'Percorrendo duas listas com zip',
    texto: `
      <p>Agora são duas listas que andam juntas: <code>passos</code> diz quanto andar até cada peixe, e <code>curvas</code> diz para que lado virar depois de pegá-lo (<code>"D"</code> direita, <code>"E"</code> esquerda).</p>
      <p>O <code>zip</code> junta as listas par a par, e o <code>for</code> recebe os dois valores de uma vez:</p>
      <pre>nomes = ["Ana", "Bia"]
idades = [20, 31]
for nome, idade in zip(nomes, idades):
    print(nome, idade)</pre>`,
    inicial: 'print(passos)\nprint(curvas)\n',
    mapas: [
      { linhas: ['G.P##', '##.##', '##P.P'], variaveis: { passos: [2, 2, 2], curvas: ['D', 'E', 'D'] } },
      { linhas: ['####', '####', 'P..P', 'G..P'], variaveis: { passos: [3, 1, 3], curvas: ['E', 'E', 'D'] } },
    ],
    requisitos: [{ tipo: 'chama', nome: 'zip', texto: 'Usar zip' }],
    solucao:
      'for n, curva in zip(passos, curvas):\n    andar(n)\n    pegar()\n    if curva == "D":\n        virar_direita()\n    else:\n        virar_esquerda()\n',
  },
  {
    id: 'tapete-cheio',
    titulo: 'O tapete cheio',
    conceito: 'Laços aninhados',
    texto: `
      <p>O tapete inteiro está coberto de peixes: 3 fileiras de 5 casas. O gato percorre em zigue-zague: vai pela primeira fileira, desce, volta pela segunda, desce, vai pela terceira.</p>
      <p>Um laço pode ficar <strong>dentro</strong> de outro. O de dentro roda inteiro a cada volta do de fora:</p>
      <pre>for linha in range(2):
    for coluna in range(3):
        print(linha, coluna)
# 0 0, 0 1, 0 2, 1 0, 1 1, 1 2</pre>
      <p>Para descer, ora o gato vira à direita, ora à esquerda: o resto da divisão (<code>linha % 2</code>) diz se a fileira é par ou ímpar.</p>`,
    inicial: 'for linha in range(3):\n    pass\n',
    mapas: [{ linhas: ['GPPPP', 'PPPPP', 'PPPPP'] }],
    requisitos: [{ tipo: 'laco_aninhado', texto: 'Um laço dentro de outro' }],
    solucao:
      'for linha in range(3):\n    for passo in range(4):\n        andar()\n        pegar()\n    if linha < 2:\n        if linha % 2 == 0:\n            virar_direita()\n            andar()\n            pegar()\n            virar_direita()\n        else:\n            virar_esquerda()\n            andar()\n            pegar()\n            virar_esquerda()\n',
  },
  {
    id: 'o-bilhete',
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
    id: 'caminho-de-volta',
    titulo: 'O caminho de volta',
    conceito: 'Listas como pilha (append e pop)',
    texto: `
      <p>O bilhete <code>instrucoes</code> leva até o peixe (<code>A</code> andar, <code>D</code> direita, <code>E</code> esquerda). Depois de pegá-lo, o gato precisa voltar para a caminha <strong>pelo mesmo caminho</strong>.</p>
      <p>A volta é o caminho ao contrário: o último movimento é desfeito primeiro. Para isso, guarde cada movimento numa lista e tire do fim, como uma pilha de pratos:</p>
      <pre>pilha = []
pilha.append("a")
pilha.append("b")
print(pilha.pop())   # b (o último que entrou)
print(pilha.pop())   # a</pre>
      <p>Depois de dar meia-volta, cada <code>A</code> continua sendo andar, mas as curvas se invertem: o que era direita vira esquerda.</p>`,
    inicial: 'caminho = []\n\nfor letra in instrucoes:\n    pass\n',
    mapas: [
      { linhas: ['G..#', '##.#', '##.P'], variaveis: { instrucoes: 'AADAAEA' }, final: [0, 0] },
      { linhas: ['####', '#..P', '#.##', 'G.##'], variaveis: { instrucoes: 'AEAADAA' }, final: [0, 3] },
    ],
    requisitos: [
      { tipo: 'metodo', nome: 'append', texto: 'Usar append' },
      { tipo: 'metodo', nome: 'pop', texto: 'Usar pop' },
    ],
    solucao:
      'caminho = []\n\nfor letra in instrucoes:\n    if letra == "A":\n        andar()\n    elif letra == "D":\n        virar_direita()\n    else:\n        virar_esquerda()\n    caminho.append(letra)\n\npegar()\nvirar_direita()\nvirar_direita()\n\nwhile caminho:\n    letra = caminho.pop()\n    if letra == "A":\n        andar()\n    elif letra == "D":\n        virar_esquerda()\n    else:\n        virar_direita()\n',
  },
  {
    id: 'sem-if-nenhum',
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
    id: 'lista-de-pesca',
    titulo: 'Lista de pesca',
    conceito: 'enumerate e list comprehension',
    texto: `
      <p>O sensor <code>tem_peixe()</code> quebrou! Mas a variável <code>corredor</code> tem o desenho do corredor: <code>"G..P.P"</code> quer dizer que há peixes nas posições 3 e 5.</p>
      <p>O <code>enumerate</code> devolve a posição junto com cada item:</p>
      <pre>for i, letra in enumerate("GP."):
    print(i, letra)   # 0 G, 1 P, 2 .</pre>
      <p>E uma <strong>list comprehension</strong> monta uma lista numa linha só, com filtro:</p>
      <pre>pares = [n for n in range(10) if n % 2 == 0]
# [0, 2, 4, 6, 8]</pre>
      <p>Monte a lista das posições dos peixes e ande de um para o outro.</p>`,
    inicial: 'print(corredor)\nprint(list(enumerate(corredor)))\n',
    mapas: [
      { linhas: ['G..P.P...P'], variaveis: { corredor: 'G..P.P...P' } },
      { linhas: ['GP..P'], variaveis: { corredor: 'GP..P' } },
    ],
    requisitos: [
      { tipo: 'usa', no: 'listcomp', texto: 'Usar uma list comprehension' },
      { tipo: 'chama', nome: 'enumerate', texto: 'Usar enumerate' },
      { tipo: 'nao_usa_nome', nome: 'tem_peixe', texto: 'Não usar tem_peixe()' },
    ],
    solucao:
      'posicoes = [i for i, casa in enumerate(corredor) if casa == "P"]\n\nonde = 0\nfor posicao in posicoes:\n    andar(posicao - onde)\n    pegar()\n    onde = posicao\n',
  },
  {
    id: 'o-cardapio',
    titulo: 'O cardápio',
    conceito: 'Tuplas, sorted e lambda',
    texto: `
      <p>A variável <code>peixes</code> é uma lista de <strong>tuplas</strong>: o nome do peixe e a casa onde ele está. A lista está fora de ordem! O gato pega do mais perto para o mais longe e, a cada peixe, mia o nome dele.</p>
      <pre>peixes = [("salmão", 6), ("sardinha", 2), ("atum", 4)]   # exemplo</pre>
      <p>Uma tupla é como uma lista que não muda, e dá para desempacotar: <code>nome, casa = ("atum", 4)</code>.</p>
      <p>O <code>sorted</code> devolve uma lista ordenada, e o <code>key</code> diz <strong>pelo quê</strong> ordenar. Uma <code>lambda</code> é uma função pequena, de uma linha só:</p>
      <pre>notas = [("Ana", 9), ("Bia", 7)]
sorted(notas, key=lambda item: item[1])
# [("Bia", 7), ("Ana", 9)]</pre>`,
    inicial: 'print(peixes)\n',
    mapas: [
      {
        linhas: ['G.P.P.P'],
        variaveis: { peixes: [['salmão', 6], ['sardinha', 2], ['atum', 4]] },
        fala: 'salmão',
      },
      {
        linhas: ['GP..P...P'],
        variaveis: { peixes: [['tilápia', 8], ['pacu', 1], ['dourado', 4]] },
        fala: 'tilápia',
      },
    ],
    requisitos: [
      { tipo: 'chama', nome: 'sorted', texto: 'Usar sorted' },
      { tipo: 'usa', no: 'lambda', texto: 'Usar uma lambda' },
    ],
    solucao:
      'onde = 0\nfor nome, casa in sorted(peixes, key=lambda peixe: peixe[1]):\n    andar(casa - onde)\n    pegar()\n    miar(nome)\n    onde = casa\n',
  },
  {
    id: 'sem-medo-de-bater',
    titulo: 'Sem medo de bater',
    conceito: 'try / except e break',
    texto: `
      <p>Desta vez o sensor <code>parede_a_frente()</code> está desligado. O gato vai ter que andar até <strong>bater</strong> na parede, sem deixar o programa quebrar.</p>
      <p>Quando o gato bate, <code>andar()</code> lança a exceção <code>Parede</code>. O <code>try</code> tenta um bloco, e o <code>except</code> trata o erro em vez de parar o programa:</p>
      <pre>try:
    numero = int("abc")
except ValueError:
    print("Isso não é um número")</pre>
      <p>E o <code>break</code> sai de um laço na hora, mesmo de um <code>while True</code>.</p>`,
    inicial: 'while True:\n    andar()\n',
    mapas: [{ linhas: ['G...P'] }, { linhas: ['G......P'] }, { linhas: ['GP'] }],
    requisitos: [
      { tipo: 'usa', no: 'try', texto: 'Usar try / except' },
      { tipo: 'usa', no: 'break', texto: 'Usar break' },
      { tipo: 'nao_usa_nome', nome: 'parede_a_frente', texto: 'Não usar parede_a_frente()' },
    ],
    solucao: 'while True:\n    try:\n        andar()\n    except Parede:\n        break\npegar()\n',
  },
  {
    id: 'o-pescador',
    titulo: 'O pescador',
    conceito: 'Classes e objetos',
    texto: `
      <p>Corredor de 8 casas com peixes espalhados, e no fim o gato diz quantos pegou (<code>Peguei 3 peixes</code>), como na fase das f-strings. Agora, com uma <strong>classe</strong>.</p>
      <p>Uma classe é um molde: junta dados (<strong>atributos</strong>) e o que se faz com eles (<strong>métodos</strong>). Cada objeto criado com ela tem os próprios dados, acessados por <code>self</code>:</p>
      <pre>class Contador:
    def __init__(self):
        self.valor = 0

    def somar(self):
        self.valor += 1

c = Contador()
c.somar()
print(c.valor)   # 1</pre>
      <p>Crie uma classe <code>Pescador</code> que guarda o total e tem um método que pega o peixe, se houver.</p>`,
    inicial: 'class Pescador:\n    def __init__(self):\n        self.total = 0\n\n',
    mapas: [
      { linhas: ['G.P.PP..P'], fala: 'Peguei 4 peixes' },
      { linhas: ['G..P....P'], fala: 'Peguei 2 peixes' },
      { linhas: ['GPPP.P.PP'], fala: 'Peguei 6 peixes' },
    ],
    requisitos: [
      { tipo: 'usa', no: 'class', texto: 'Criar uma classe' },
      { tipo: 'usa_nome', nome: 'self', texto: 'Usar self' },
    ],
    solucao:
      'class Pescador:\n    def __init__(self):\n        self.total = 0\n\n    def pescar(self):\n        if tem_peixe():\n            pegar()\n            self.total += 1\n\npescador = Pescador()\nfor passo in range(8):\n    andar()\n    pescador.pescar()\n\nmiar(f"Peguei {pescador.total} peixes")\n',
  },
  {
    id: 'escada-sem-fim',
    titulo: 'A escada sem fim',
    conceito: 'Recursão',
    texto: `
      <p>A escada voltou, mas cada mapa tem um número diferente de degraus. No topo, depois de pegar o último peixe e virar, o gato fica de frente para a parede.</p>
      <p>Uma função pode <strong>chamar a si mesma</strong>: é a recursão. Ela precisa de uma condição para parar, senão chama a si mesma para sempre:</p>
      <pre>def contagem(n):
    if n == 0:
        print("Já!")
    else:
        print(n)
        contagem(n - 1)

contagem(3)   # 3, 2, 1, Já!</pre>
      <p>Faça <code>subir()</code> subir um degrau e, se ainda houver escada, chamar <code>subir()</code> de novo.</p>`,
    inicial: 'def subir():\n    andar()\n\nsubir()\n',
    mapas: [
      { linhas: ['###P', '##P.', '#P.#', 'G.##'] },
      { linhas: ['####P', '###P.', '##P.#', '#P.##', 'G.###'] },
      { linhas: ['#####P', '####P.', '###P.#', '##P.##', '#P.###', 'G.####'] },
    ],
    requisitos: [{ tipo: 'recursao', texto: 'Uma função que chama a si mesma' }],
    solucao:
      'def subir():\n    andar()\n    virar_esquerda()\n    andar()\n    pegar()\n    virar_direita()\n    if not parede_a_frente():\n        subir()\n\nsubir()\n',
  },
  {
    id: 'o-labirinto',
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
