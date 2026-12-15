/**
 * gerar-dados.mjs
 *
 * Lê os arquivos reais do repositório `formacao` e gera tudo o que o site
 * consome: `src/dados/indice.json` (perfil, tópicos, trechos de código,
 * projetos e a ficha de cada texto) e um `src/dados/textos/<apelido>.json`
 * por leitura, já com o markdown convertido em HTML e o código realçado.
 *
 * Nada aqui inventa conteúdo: cada trecho exibido no site é recortado de um
 * arquivo que existe no repositório, seja por intervalo de linhas (.js, .java,
 * .py) ou por bloco de código markdown (.md).
 *
 * Uso:
 *     npm run dados
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { Marked } from "marked";
import { createHighlighter } from "shiki";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(__dirname, "..", "..");
const SAIDA = path.join(__dirname, "..", "src", "dados", "indice.json");
// ---------------------------------------------------------------------------
// Extração de trechos
// ---------------------------------------------------------------------------

/** Lê um arquivo do repositório e devolve suas linhas. */
function lerLinhas(arquivo) {
  const completo = path.join(RAIZ, arquivo);
  return fs.readFileSync(completo, "utf8").replace(/\r\n/g, "\n").split("\n");
}

/** Remove a indentação comum a todas as linhas, para o código não nascer torto. */
function desindentar(linhas) {
  const comConteudo = linhas.filter((linha) => linha.trim() !== "");
  if (comConteudo.length === 0) return linhas;

  const menorIndentacao = comConteudo.reduce((menor, linha) => {
    const espacos = linha.match(/^[ \t]*/)[0].length;
    return Math.min(menor, espacos);
  }, Infinity);

  return linhas.map((linha) => linha.slice(menorIndentacao));
}

/** Tira linhas em branco do começo e do fim. */
function aparar(linhas) {
  const copia = [...linhas];
  while (copia.length && copia[0].trim() === "") copia.shift();
  while (copia.length && copia[copia.length - 1].trim() === "") copia.pop();
  return copia;
}

/** Recorta um intervalo de linhas (1-indexado, inclusivo) de um arquivo. */
function recortarLinhas(arquivo, inicio, fim) {
  const linhas = lerLinhas(arquivo).slice(inicio - 1, fim);
  return aparar(desindentar(linhas)).join("\n");
}

/** Recorta o N-ésimo bloco de código (```) de um arquivo markdown. */
function recortarBloco(arquivo, indice) {
  const linhas = lerLinhas(arquivo);
  const blocos = [];
  let dentro = false;
  let atual = [];

  for (const linha of linhas) {
    if (linha.trimStart().startsWith("```")) {
      if (dentro) {
        blocos.push(atual);
        atual = [];
      }
      dentro = !dentro;
      continue;
    }
    if (dentro) atual.push(linha);
  }

  if (!blocos[indice]) {
    throw new Error("Bloco " + indice + " nao existe em " + arquivo);
  }
  return aparar(desindentar(blocos[indice])).join("\n");
}

// Nomes de linguagem usados nos arquivos → linguagens que o realce conhece.
const LINGUAGENS = {
  js: "javascript",
  javascript: "javascript",
  ts: "javascript",
  java: "java",
  cpp: "cpp",
  "c++": "cpp",
  c: "cpp",
  py: "python",
  python: "python",
  sql: "sql",
  html: "html",
  bash: "texto",
  sh: "texto",
  "": "texto",
};

/**
 * Varre um arquivo markdown e transforma cada bloco de código em um trecho,
 * usando os títulos acima dele como nome. Serve para arquivos que são uma
 * coleção de soluções — o do LeetCode, por exemplo, onde cada `##` é um
 * problema e cada `###` é a linguagem da solução.
 */
function trechosDoMarkdown(arquivo, opcoes) {
  const config = opcoes || {};
  const linhas = lerLinhas(arquivo);
  const trechos = [];

  let titulo = "";
  let subtitulo = "";
  let bloco = 0;
  let i = 0;

  while (i < linhas.length) {
    const linha = linhas[i];

    const nivel2 = linha.match(/^ {0,3}## +(.*)$/);
    if (nivel2) {
      titulo = limpar(nivel2[1]);
      subtitulo = "";
      i += 1;
      continue;
    }

    const nivel3 = linha.match(/^ {0,3}### +(.*)$/);
    if (nivel3) {
      subtitulo = limpar(nivel3[1]);
      i += 1;
      continue;
    }

    if (!/^\s*```/.test(linha)) {
      i += 1;
      continue;
    }

    const marcado = linha.trim().replace(/^```/, "").trim().toLowerCase();
    const corpo = [];

    i += 1;
    while (i < linhas.length && !/^\s*```/.test(linhas[i])) {
      corpo.push(linhas[i]);
      i += 1;
    }
    i += 1;
    bloco += 1;

    const codigo = aparar(desindentar(corpo)).join("\n");
    if (!codigo) continue;

    const linguagem = LINGUAGENS[marcado] || marcado || "texto";
    if (config.linguagens && config.linguagens.indexOf(linguagem) === -1) continue;

    trechos.push({
      titulo: titulo || path.basename(arquivo, ".md"),
      nota: subtitulo ? "Solução em " + subtitulo : config.nota || "",
      linguagem,
      arquivo,
      referencia: "bloco " + bloco,
      codigo,
    });
  }

  return trechos;
}

/** Resolve um trecho descrito no manifesto para o formato usado pelo site. */
function montarTrecho(trecho) {
  const codigo =
    trecho.bloco !== undefined
      ? recortarBloco(trecho.arquivo, trecho.bloco)
      : recortarLinhas(trecho.arquivo, trecho.linhas[0], trecho.linhas[1]);

  const referencia =
    trecho.bloco !== undefined
      ? "bloco " + (trecho.bloco + 1)
      : "linhas " + trecho.linhas[0] + "–" + trecho.linhas[1];

  return {
    titulo: trecho.titulo,
    nota: trecho.nota,
    linguagem: trecho.linguagem,
    arquivo: trecho.arquivo,
    referencia,
    codigo,
  };
}

// ---------------------------------------------------------------------------
// Manifesto: o conteúdo do site, tópico por tópico
// ---------------------------------------------------------------------------

const perfil = {
  nome: "Maria Pereira",
  nomeCompleto: "Maria Eduarda Lima Pereira",
  papel: "Desenvolvimento & Dados",
  bio: "Tenho 23 anos, moro no Rio Grande do Sul e estudo Análise e Desenvolvimento de Sistemas na UNISINOS. Trabalho com JavaScript, TypeScript, React e Java, com interesse forte em front-end e design. Estudo com um método simples: cada assunto vira um resumo escrito com as minhas palavras e, logo depois, um projeto que roda e tem teste.",
  github: "https://github.com/madilima",
  linkedin: "https://www.linkedin.com/in/madi-pereira",
  portfolio: "https://madu.dev",
  email: "madulpereira28@gmail.com",
  repositorio: "formacao",
};

const topicos = [
  {
    id: "big-data",
    numero: "01",
    titulo: "Big Data",
    subtitulo: "Volume, velocidade, variedade",
    descricao:
      "Fundamentos de Big Data: os 5 V's, a natureza dos dados (estruturados, semi e não estruturados), mineração, o caminho coleta → tratamento → análise e a relação com IA, Machine Learning e Deep Learning.",
    destaques: ["5 V's", "Data Mining", "Pipeline de dados", "IA · ML · DL", "Visualização"],
    pastas: ["big_data/"],
    projetos: [],
    trechos: [
      {
        titulo: "Do dado bruto ao resultado de negócio",
        nota: "O caminho que um dado percorre até virar decisão — o resumo visual do módulo.",
        linguagem: "texto",
        arquivo: "big_data/big_data_fundamentos.md",
        bloco: 0,
      },
      {
        titulo: "Hierarquia IA → ML → Deep Learning",
        nota: "Cada camada é um subconjunto da anterior, e não um sinônimo dela.",
        linguagem: "texto",
        arquivo: "big_data/big_data_fundamentos.md",
        bloco: 2,
      },
      {
        titulo: "Pipeline de visualização de dados",
        nota: "Do ambiente físico até a percepção humana, com retroalimentação.",
        linguagem: "texto",
        arquivo: "big_data/big_data_fundamentos.md",
        bloco: 3,
      },
    ],
  },

  {
    id: "analytics",
    numero: "02",
    titulo: "Data Analytics",
    subtitulo: "Da pergunta ao insight",
    descricao:
      "A trilha completa de análise de dados: entender o problema, coletar, tratar, explorar e comunicar. Inclui estatística aplicada, limpeza de bases sujas e modelos preditivos.",
    destaques: ["Análise exploratória", "Outliers", "Correlação", "Regressão", "Clusterização"],
    pastas: ["analytics/", "analytics/python/transformando_dados_em_insights/"],
    projetos: [
      {
        nome: "Desafio TechStore",
        descricao: "Análise de vendas de ponta a ponta: leitura do CSV, receita por produto e gráficos.",
        caminho: "analytics/python/python_desafio_coletando_dados/analise_vendas_techstore.py",
        tecnologias: ["Python", "pandas", "matplotlib"],
      },
      {
        nome: "Desafio Shoply",
        descricao: "Base de pedidos de e-commerce explorada em notebook, do carregamento às conclusões.",
        caminho: "analytics/python/python_desafio_shoply/desafio_de_dados_shoply.ipynb",
        tecnologias: ["Jupyter", "pandas"],
      },
      {
        nome: "Tratando dados de clientes",
        descricao: "Limpeza de uma base suja: nulos, duplicatas, tipos e padronização de texto.",
        caminho: "analytics/python/python_desafio_tratando_dados/tratamento_dados_gabarito.py",
        tecnologias: ["Python", "pandas"],
      },
      {
        nome: "Churn de SaaS — dados em insights",
        descricao: "Caso completo com testes estatísticos, regressão e árvores para prever cancelamento.",
        caminho: "analytics/python/python_desafio_transformando_dados_em_insights/gabarito.py",
        tecnologias: ["Python", "scikit-learn"],
      },
    ],
    trechos: [
      {
        titulo: "Receita total do TechStore",
        nota: "Leitura do CSV e exploração inicial: o começo de toda análise.",
        linguagem: "python",
        arquivo: "analytics/python/python_desafio_coletando_dados/analise_vendas_techstore.py",
        linhas: [10, 33],
      },
      {
        titulo: "Limpando uma base de clientes",
        nota: "Antes de analisar, é preciso poder confiar no dado.",
        linguagem: "python",
        arquivo: "analytics/python/python_desafio_tratando_dados/tratamento_dados_gabarito.py",
        linhas: [11, 38],
      },
    ],
  },

  {
    id: "python",
    numero: "03",
    titulo: "Python",
    subtitulo: "Fundamentos, pandas e NumPy",
    descricao:
      "Do primeiro print às estruturas de dados, funções e módulos — e depois a dupla pandas + NumPy, que é onde o Python vira ferramenta de análise.",
    destaques: ["Listas e dicionários", "Funções", "List comprehension", "DataFrames", "Arrays"],
    pastas: [
      "analytics/python/python_fundamentos/",
      "analytics/python/python_estrutura_de_dados/",
      "analytics/python/python_funcoes_modulos/",
      "analytics/python/python_pandas/",
      "analytics/python/python_numpy/",
    ],
    projetos: [
      {
        nome: "To-Do List (terminal)",
        descricao: "Lista de tarefas em Python puro: adicionar, concluir, salvar e carregar de JSON.",
        caminho: "analytics/python/todo-list-python.py",
        tecnologias: ["Python"],
      },
      {
        nome: "To-Do List (web)",
        descricao: "A mesma lógica do terminal, agora servida por Flask com templates.",
        caminho: "web/python/app.py",
        tecnologias: ["Python", "Flask"],
      },
      {
        nome: "Mini projeto pandas + NumPy",
        descricao: "Cruzamento de vendas e produtos para responder perguntas de negócio.",
        caminho: "analytics/python/python_mini_projeto_pandas_numpy/projeto_pandas_np.ipynb",
        tecnologias: ["Jupyter", "pandas", "NumPy"],
      },
    ],
    trechos: [
      {
        titulo: "To-Do List em Flask",
        nota: "As mesmas funções do programa de terminal, agora respondendo ao navegador.",
        linguagem: "python",
        arquivo: "web/python/app.py",
        linhas: [12, 46],
      },
      {
        titulo: "pandas na prática",
        nota: "Trecho do resumo de pandas: leitura e inspeção de um DataFrame.",
        linguagem: "python",
        arquivo: "analytics/python/pandas.md",
        bloco: 4,
      },
      {
        titulo: "NumPy: arrays de verdade",
        nota: "Operações vetorizadas — o motivo de o NumPy existir.",
        linguagem: "python",
        arquivo: "analytics/python/numpy.md",
        bloco: 4,
      },
    ],
  },

  {
    id: "orientacao-objetos",
    numero: "04",
    titulo: "Orientação a Objetos",
    subtitulo: "Sete projetos em Java",
    descricao:
      "Os quatro pilares aplicados em projetos que crescem em dificuldade: de uma calculadora com testes até uma arena de batalha Pokémon com estratégias, itens e matriz de efetividade.",
    destaques: ["Abstração", "Encapsulamento", "Herança", "Polimorfismo", "Interfaces", "JUnit"],
    pastas: ["modulo/orientacao-objetos/", "module/OO/"],
    projetos: [
      {
        nome: "1º projeto — Calculadora",
        descricao: "Primeiro contato com classes, métodos e testes automatizados.",
        caminho: "modulo/orientacao-objetos/primeiro_projeto/",
        tecnologias: ["Java", "JUnit"],
      },
      {
        nome: "2º projeto — Batalha Ninja",
        descricao: "Ninjas, jutsus e uma batalha por turnos para exercitar estado e regras.",
        caminho: "modulo/orientacao-objetos/segundo_projeto/",
        tecnologias: ["Java"],
      },
      {
        nome: "3º projeto — Clube de futebol",
        descricao: "Jogadores por posição e negociação: herança e polimorfismo em um domínio real.",
        caminho: "modulo/orientacao-objetos/terceiro_projeto/",
        tecnologias: ["Java"],
      },
      {
        nome: "4º projeto — Nave e planetas",
        descricao: "Recursos, prioridades e enums governando uma missão espacial.",
        caminho: "modulo/orientacao-objetos/quarto_projeto/",
        tecnologias: ["Java", "enum"],
      },
      {
        nome: "5º projeto — Veículos militares",
        descricao: "Classe abstrata e interfaces de habilitação decidindo quem pode pilotar o quê.",
        caminho: "modulo/orientacao-objetos/quinto_projeto/",
        tecnologias: ["Java", "BigDecimal"],
      },
      {
        nome: "6º projeto — Dicionário bidirecional",
        descricao: "Dois mapas, exceção própria e encapsulamento levado a sério.",
        caminho: "modulo/orientacao-objetos/sexto_projeto/",
        tecnologias: ["Java", "Map"],
      },
      {
        nome: "7º projeto — Arena Pokémon",
        descricao: "O maior deles: tipos, movimentos, itens, sorteio injetável e testes por toda parte.",
        caminho: "modulo/orientacao-objetos/setimo_projeto/",
        tecnologias: ["Java", "JUnit", "Strategy"],
      },
    ],
    trechos: [
      {
        titulo: "Pokemon — a classe base da arena",
        nota: "Atributos privados, vida com limites e a aleatoriedade injetada para poder testar.",
        linguagem: "java",
        arquivo: "modulo/orientacao-objetos/setimo_projeto/main/java/batalha/Pokemon.java",
        linhas: [18, 45],
      },
      {
        titulo: "Veículo — classe abstrata",
        nota: "O que todo veículo tem em comum fica aqui; o que muda vira método abstrato.",
        linguagem: "java",
        arquivo: "modulo/orientacao-objetos/quinto_projeto/Veiculo.java",
        linhas: [5, 28],
      },
      {
        titulo: "Dicionário — encapsulamento na prática",
        nota: "Dois mapas privados, dois métodos públicos: o resto é detalhe de implementação.",
        linguagem: "java",
        arquivo: "modulo/orientacao-objetos/sexto_projeto/Dicionario.java",
        linhas: [25, 45],
      },
      {
        titulo: "Interfaces — implementando um contrato",
        nota: "Exemplo da aula: um celular que também é câmera.",
        linguagem: "java",
        arquivo: "modulo/orientacao-objetos/aula17-interfaces.md",
        bloco: 3,
      },
    ],
  },

  {
    id: "banco-de-dados",
    numero: "05",
    titulo: "Banco de Dados",
    subtitulo: "SQL, joins e uma investigação",
    descricao:
      "Modelagem, consultas e relacionamentos em SQL — terminando em uma tarefa final que usa consultas para descobrir quem roubou uma carga de vinho.",
    destaques: ["SELECT", "JOIN", "GROUP BY", "Subqueries", "Transações"],
    pastas: ["modulo/banco_dados/", "module/database/"],
    projetos: [
      {
        nome: "Tarefa final — o roubo do vinho",
        descricao: "Uma investigação inteira conduzida por consultas SQL, com a explicação de cada passo.",
        caminho: "modulo/banco_dados/tarefa_final/tarefa-final-SQL.md",
        tecnologias: ["PostgreSQL", "Postbird"],
      },
      {
        nome: "SQLite no Google Colab",
        descricao: "Banco relacional dentro do notebook: criação, queries e JOINs.",
        caminho: "analytics/python/coletando_os_dados/",
        tecnologias: ["SQLite", "Python"],
      },
    ],
    trechos: [
      {
        titulo: "Quem mais comprou vinho",
        nota: "A consulta que expôs a receptadora: agrupamento, HAVING e um recorte de 6 meses.",
        linguagem: "sql",
        arquivo: "modulo/banco_dados/tarefa_final/tarefa-final-SQL.md",
        bloco: 0,
      },
      {
        titulo: "IN versus EXISTS",
        nota: "Subquery aninhada: EXISTS para quando basta saber que existe pelo menos uma linha.",
        linguagem: "sql",
        arquivo: "modulo/banco_dados/subqueries.md",
        bloco: 2,
      },
      {
        titulo: "Funções de grupo",
        nota: "Agregação com GROUP BY — a base de qualquer relatório.",
        linguagem: "sql",
        arquivo: "modulo/banco_dados/funcao-grupo.md",
        bloco: 4,
      },
    ],
  },

  {
    id: "javascript",
    numero: "06",
    titulo: "JavaScript",
    subtitulo: "Cinco projetos testados",
    descricao:
      "Funções, arrays, objetos, classes, módulos e consumo de API — sempre com testes. Cada projeto isola um assunto novo e reaproveita o anterior.",
    destaques: ["Arrays", "Programação funcional", "Classes", "Módulos", "Jest", "API"],
    pastas: ["modulo/javascript/", "modulo/javascript/projetos/"],
    projetos: [
      {
        nome: "Calculadora",
        descricao: "Uma função que acumula operações sobre uma lista de valores, com o caso inválido tratado.",
        caminho: "modulo/javascript/projetos/calculadora/",
        tecnologias: ["JavaScript", "Jest"],
      },
      {
        nome: "Super Array",
        descricao: "Reimplementação de push, pop, forEach, map e filter sem usar nenhum método nativo.",
        caminho: "modulo/javascript/projetos/super_array/",
        tecnologias: ["JavaScript", "Classes"],
      },
      {
        nome: "Films Array",
        descricao: "Filtros e buscas sobre um catálogo de séries usando filter, map, some e reduce.",
        caminho: "modulo/javascript/projetos/films_array/",
        tecnologias: ["JavaScript", "API"],
      },
      {
        nome: "Poke",
        descricao: "Pokémon imutáveis: subir de level e evoluir sempre devolvendo um objeto novo.",
        caminho: "modulo/javascript/projetos/poke/",
        tecnologias: ["JavaScript", "Imutabilidade"],
      },
      {
        nome: "Corrida Maluca",
        descricao: "Projeto final: domínio separado da API, rodadas puras e narração da corrida.",
        caminho: "modulo/javascript/projetos/corrida_maluca/",
        tecnologias: ["JavaScript", "Jest", "HTTP"],
      },
    ],
    trechos: [
      {
        titulo: "Super Array — push e pop na mão",
        nota: "Sem método nativo: só índice e length, como a linguagem faz por baixo.",
        linguagem: "javascript",
        arquivo: "modulo/javascript/projetos/super_array/src/super-array.js",
        linhas: [1, 37],
      },
      {
        titulo: "Poke — evoluir sem mutar",
        nota: "Cada operação devolve um objeto novo; a lista original nunca é tocada.",
        linguagem: "javascript",
        arquivo: "modulo/javascript/projetos/poke/src/pokemon.js",
        linhas: [11, 40],
      },
      {
        titulo: "Corrida Maluca — uma rodada",
        nota: "Todos jogam olhando o mesmo estado inicial, então ninguém leva vantagem pela ordem.",
        linguagem: "javascript",
        arquivo: "modulo/javascript/projetos/corrida_maluca/src/dominio/corrida.js",
        linhas: [1, 40],
      },
      {
        titulo: "Films Array — funcional puro",
        nota: "filter, map e some resolvendo buscas de catálogo sem um único for.",
        linguagem: "javascript",
        arquivo: "modulo/javascript/projetos/films_array/src/metodos.js",
        linhas: [1, 39],
      },
      {
        titulo: "Calculadora — acumulador",
        nota: "A conta começa no primeiro valor e vai acumulando os demais.",
        linguagem: "javascript",
        arquivo: "modulo/javascript/projetos/calculadora/index.js",
        linhas: [1, 30],
      },
    ],
  },

  {
    id: "html-css",
    numero: "07",
    titulo: "HTML & CSS",
    subtitulo: "Páginas construídas do zero",
    descricao:
      "Estrutura semântica, formulários, imagens e layout com Flexbox — praticados em páginas completas, de uma ficha de filme a um site institucional de três páginas.",
    destaques: ["Semântica", "Flexbox", "Formulários", "Responsivo"],
    pastas: ["modulo/HTML/", "modulo/HTML/atividades/"],
    projetos: [
      {
        nome: "Página Lorem",
        descricao: "Site de três páginas (home, sobre, contato) com CSS organizado por página.",
        caminho: "modulo/HTML/atividades/pagina_lorem/",
        tecnologias: ["HTML", "CSS"],
      },
      {
        nome: "Ficha de filme",
        descricao: "Página sobre um filme favorito, com versão comentada para estudo.",
        caminho: "modulo/HTML/atividades/filme/",
        tecnologias: ["HTML", "CSS"],
      },
      {
        nome: "Post de Instagram",
        descricao: "Reprodução da interface de um post, treinando alinhamento e ícones.",
        caminho: "modulo/HTML/atividades/post_instagram/",
        tecnologias: ["HTML", "CSS"],
      },
      {
        nome: "Livro & Elden Ring",
        descricao: "Páginas temáticas de conteúdo, incluindo um teste visual automatizado.",
        caminho: "modulo/HTML/atividades/livro/",
        tecnologias: ["HTML", "CSS", "Node"],
      },
    ],
    trechos: [
      {
        titulo: "O esqueleto de toda página",
        nota: "O boilerplate que todo documento HTML precisa ter.",
        linguagem: "html",
        arquivo: "modulo/HTML/resumo.md",
        bloco: 0,
      },
    ],
  },

  {
    id: "algoritmos",
    numero: "08",
    titulo: "Algoritmos",
    subtitulo: "LeetCode em Java e C++",
    descricao:
      "Problemas clássicos resolvidos e explicados: escolha da estrutura, complexidade e a mesma solução escrita em duas linguagens.",
    destaques: ["Hash map", "Dois ponteiros", "Complexidade", "Java", "C++"],
    pastas: ["leetcode/"],
    projetos: [],
    trechos: [],
    // Aqui não faz sentido escolher a dedo: toda solução resolvida vira um
    // trecho, com o nome do problema tirado do título da seção.
    trechosDeArquivos: [
      { arquivo: "leetcode/solucoes_leetcode.md" },
      { arquivo: "leetcode/solucoes_leetcode_java.md", nota: "Solução em Java" },
    ],
  },

  {
    id: "fundamentos",
    numero: "09",
    titulo: "Fundamentos da Web",
    subtitulo: "O que sustenta o resto",
    descricao:
      "Como a internet funciona por baixo dos panos, o papel do front e do back, o terminal e o Git — os conceitos que reaparecem em todos os outros tópicos.",
    destaques: ["Cliente e servidor", "HTTP", "React", "Spring & Flask", "Git", "Terminal"],
    pastas: ["Claude/resumos/"],
    projetos: [],
    trechos: [],
  },
  {
    id: "tcc",
    numero: "10",
    titulo: "TCC — The Cresims",
    subtitulo: "Um jogo de vida no terminal",
    descricao:
      "O trabalho de conclusão: The Cresims, um jogo interativo de console em Node.js inspirado em The Sims. Cada personagem tem vida útil, energia, habilidades, carreira e relacionamentos que evoluem com a passagem do tempo — e tudo é jogado por menus no terminal.",
    destaques: ["Node.js", "node:test", "Passagem de tempo", "Menus no terminal", "CI"],
    pastas: ["tcc/"],
    projetos: [
      {
        nome: "Relacionamentos do Cresim",
        descricao:
          "Requisito 05: interações entre personagens que somam ou tiram pontos e mudam o nível do relacionamento — de inimizade a amor.",
        caminho: "tcc/cresim/relacionamentoCresim.js",
        tecnologias: ["JavaScript", "Node.js"],
      },
      {
        nome: "Energia do Cresim",
        descricao:
          "Requisito 02: dormir e tirar soneca recuperam energia em blocos de tempo, com bônus por bloco extra e desconto na vida do personagem.",
        caminho: "tcc/cresim/Energiacresim.js",
        tecnologias: ["JavaScript", "Node.js"],
      },
    ],
    trechos: [
      {
        arquivo: "tcc/cresim/relacionamentoCresim.js",
        linhas: [34, 48],
        titulo: "O nível do relacionamento sai dos pontos",
        nota: "Toda interação soma ou subtrai pontos; a faixa em que o total cai define o que o personagem pode fazer em seguida.",
        linguagem: "js",
      },
      {
        arquivo: "tcc/cresim/Energiacresim.js",
        linhas: [12, 22],
        titulo: "As constantes que regem o sono",
        nota: "Energia máxima, duração do bloco de sono e o bônus por bloco extra — as regras do requisito em cinco números.",
        linguagem: "js",
      },
    ],
  },
];

// Projetos publicados fora da pasta formacao, com o que está no ar.
// A lista veio do portfólio (madu.dev) e dos repositórios do GitHub.
const publicados = [
  {
    apelido: "hairday",
    nome: "HairDay",
    descricao:
      "Simulador de agendamento de horários, feito para treinar manipulação de DOM e estado sem framework.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    repositorio: "https://github.com/madilima/hairday",
    site: "http://dayforhair.madu.dev",
  },
  {
    apelido: "convert",
    nome: "Convert",
    descricao: "Conversor de moedas estrangeiras para real, com cotação e formatação de valores.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    repositorio: "https://github.com/madilima/convert",
    site: "https://convert.madu.dev",
  },
  {
    apelido: "refund-system",
    nome: "Refund System",
    descricao:
      "Aplicação de reembolsos com autenticação, criação de pedidos e acompanhamento das respostas.",
    tecnologias: ["TypeScript", "ReactJS", "Tailwind"],
    repositorio: "https://github.com/madilima/refund-system",
    site: "https://refundsystem.madu.dev",
  },
  {
    apelido: "vscode-portfolio",
    nome: "VSCode Portfolio",
    descricao: "Meu portfólio pessoal, com a interface inspirada no editor: arquivos, abas e explorador.",
    tecnologias: ["TypeScript", "ReactJS", "Tailwind"],
    repositorio: "https://github.com/madilima/vscode-portfolio",
    site: "https://madu.dev",
  },
  {
    apelido: "refund-system-backend",
    nome: "Refund System — API",
    descricao: "Backend das solicitações de reembolso: envio de comprovantes e retorno das respostas.",
    tecnologias: ["TypeScript", "Node.js", "Express"],
    repositorio: "https://github.com/madilima/refund-system-backend",
    site: null,
  },
  {
    apelido: "rocketlog",
    nome: "RocketLog",
    descricao: "API de entregas com perfis de vendedor e cliente, envios e rastreio por status.",
    tecnologias: ["TypeScript", "Node.js", "Express"],
    repositorio: "https://github.com/madilima/rocketlog",
    site: null,
  },
  {
    apelido: "support-ticket",
    nome: "Support Ticket",
    descricao: "API de chamados de suporte: abertura, atualização, filtro por status e encerramento.",
    tecnologias: ["JavaScript", "Node.js", "Express"],
    repositorio: "https://github.com/madilima/support-ticket",
    site: null,
  },
  {
    apelido: "gestao-vagas",
    nome: "Gestão de Vagas",
    descricao:
      "API para criar, atualizar, listar e remover vagas de emprego — o mesmo Java dos projetos de OO, agora com Spring.",
    tecnologias: ["Java", "Spring"],
    repositorio: "https://github.com/madilima/gestao_vagas",
    site: null,
  },
  {
    apelido: "senhor-dos-aneis",
    nome: "Senhor dos Anéis",
    descricao: "Simulador de batalhas orientado a objetos: personagens, raças, classes e regras de combate.",
    tecnologias: ["Java", "Orientação a Objetos"],
    repositorio: "https://github.com/madilima/senhor-dos-aneis",
    site: null,
  },
];

// Outros repositórios públicos, listados de forma compacta.
const repositorios = [
  { nome: "pokemon", linguagem: "JavaScript", nota: "Batalha Pokémon no navegador." },
  { nome: "refund", linguagem: "JavaScript", nota: "Primeira versão do reembolso." },
  { nome: "front_gestao_vagas", linguagem: "Java", nota: "Front da gestão de vagas." },
  { nome: "API-restaurant", linguagem: "TypeScript", nota: "API de restaurante." },
  { nome: "gallery-plus", linguagem: "TypeScript", nota: "Galeria de fotos." },
  { nome: "pizzashop-web", linguagem: "TypeScript", nota: "Painel de pedidos." },
  { nome: "keras-tensorflow", linguagem: "Jupyter", nota: "Redes neurais na prática." },
  { nome: "portal-noticias", linguagem: "HTML", nota: "Portal de notícias." },
  { nome: "projeto-travelgram-css", linguagem: "HTML", nota: "Layout de viagens." },
  { nome: "filme-html", linguagem: "HTML", nota: "Página sobre um filme." },
  { nome: "zingen", linguagem: "CSS", nota: "Página de letras de música." },
  { nome: "patins-animation", linguagem: "CSS", nota: "Animação em CSS puro." },
  { nome: "filme-recomendacao", linguagem: "CSS", nota: "Recomendação de filmes." },
  { nome: "banco", linguagem: "Java", nota: "Exercício de conta bancária." },
];

// ---------------------------------------------------------------------------
// Descoberta dos textos de estudo (.md)
// ---------------------------------------------------------------------------

// Onde cada pasta do repositório entra no site. A primeira regra que casar
// com o começo do caminho vence, então as mais específicas vêm antes.
const REGRAS = [
  ["analytics/python/", "python"],
  ["analytics/", "analytics"],
  ["big_data/", "big-data"],
  ["Claude/resumos/modulo/", "orientacao-objetos"],
  ["Claude/resumos/", "fundamentos"],
  ["leetcode/", "algoritmos"],
  ["tcc/", "tcc"],
  ["modulo/HTML/", "html-css"],
  ["modulo/banco_dados/", "banco-de-dados"],
  ["modulo/javascript/", "javascript"],
  ["modulo/orientacao-objetos/", "orientacao-objetos"],
];

// Pastas que o site ignora. `module/` é a versão antiga de `modulo/` — o commit
// "Trocando pastas" moveu o conteúdo, e os arquivos que ficaram para trás estão
// menores e desatualizados. Indexar as duas mostraria tudo em dobro.
const IGNORAR = [".git", "node_modules", "site", "portfolio", "module"];

// Arquivos que abrem a lista do tópico, por serem a porta de entrada do assunto.
const PRIMEIROS = ["resumo.md", "introducao.md", "OO.md", "aula0.md", "tcc-escopo.md"];

// Os gráficos que o notebook guarda em base64 são gravados como .png de
// verdade em assets/conteudo/imagens/. Embutir o base64 no texto inflaria cada
// arquivo em vários MB e o navegador teria de baixar tudo antes de mostrar a
// primeira linha; como arquivo, a imagem carrega sozinha e só quando aparece.
const LIMITE_IMAGEM = 1024 * 1024;
const LIMITE_LINHAS_SAIDA = 30;

const PASTA_PUBLICA = path.join(__dirname, "..", "public", "conteudo");
const PASTA_IMAGENS = path.join(PASTA_PUBLICA, "imagens");
const PASTA_ANEXOS = path.join(PASTA_PUBLICA, "arquivos");
const PASTA_TEXTOS = path.join(__dirname, "..", "public", "textos");
const PASTA_TOPICOS = path.join(__dirname, "..", "public", "topicos");

/** Esvazia as pastas geradas. Roda antes de qualquer leitura ser montada. */
function prepararPastas() {
  fs.rmSync(PASTA_PUBLICA, { recursive: true, force: true });
  fs.rmSync(PASTA_TEXTOS, { recursive: true, force: true });
  fs.rmSync(PASTA_TOPICOS, { recursive: true, force: true });
  fs.mkdirSync(PASTA_IMAGENS, { recursive: true });
  fs.mkdirSync(PASTA_ANEXOS, { recursive: true });
  fs.mkdirSync(PASTA_TEXTOS, { recursive: true });
  fs.mkdirSync(PASTA_TOPICOS, { recursive: true });
}

/** Caminha pelo repositório devolvendo todo .md e todo .ipynb encontrado. */
function listarTextos(pasta) {
  const base = pasta || "";
  const completo = path.join(RAIZ, base);

  return fs.readdirSync(completo, { withFileTypes: true }).reduce((lista, item) => {
    if (IGNORAR.indexOf(item.name) !== -1) return lista;

    const relativo = base ? base + "/" + item.name : item.name;

    if (item.isDirectory()) return lista.concat(listarTextos(relativo));
    if (/\.(md|ipynb)$/i.test(item.name)) lista.push(relativo);

    return lista;
  }, []);
}

/** Junta o `source` de uma célula, que o formato guarda como lista de linhas. */
function juntar(fonte) {
  return Array.isArray(fonte) ? fonte.join("") : String(fonte || "");
}

/** Corta uma saída longa, avisando quantas linhas ficaram de fora. */
function limitarSaida(texto) {
  const linhas = texto.replace(/\s+$/, "").split("\n");
  if (linhas.length <= LIMITE_LINHAS_SAIDA) return linhas.join("\n");

  return (
    linhas.slice(0, LIMITE_LINHAS_SAIDA).join("\n") +
    "\n… (+" +
    (linhas.length - LIMITE_LINHAS_SAIDA) +
    " linhas)"
  );
}

/**
 * Converte um notebook em markdown, para ele passar pelo mesmo caminho dos
 * resumos: célula de texto vira texto, célula de código vira bloco de código,
 * e a saída da execução (inclusive os gráficos) vem logo abaixo.
 */
function notebookParaMarkdown(caminho, apelido) {
  const notebook = JSON.parse(fs.readFileSync(path.join(RAIZ, caminho), "utf8"));
  const partes = [];
  const imagens = {};
  let contador = 0;

  (notebook.cells || []).forEach((celula) => {
    const fonte = juntar(celula.source).replace(/\s+$/, "");

    if (celula.cell_type === "markdown") {
      // O Colab aceita `#Titulo` sem espaço; o markdown de verdade, não.
      if (fonte) partes.push(fonte.replace(/^( {0,3}#{1,6})([^#\s])/gm, "$1 $2"));
      return;
    }

    if (celula.cell_type !== "code") return;

    if (fonte) partes.push("```python\n" + fonte + "\n```");

    const saidas = [];
    const graficos = [];

    (celula.outputs || []).forEach((saida) => {
      if (saida.output_type === "stream") {
        saidas.push(juntar(saida.text));
        return;
      }

      if (saida.output_type === "error") {
        saidas.push((saida.traceback || []).join("\n").replace(/\u001b\[[0-9;]*m/g, ""));
        return;
      }

      const dados = saida.data || {};

      if (dados["image/png"]) {
        const base64 = juntar(dados["image/png"]).replace(/\s/g, "");
        const bytes = Buffer.from(base64, "base64");

        if (bytes.length > LIMITE_IMAGEM) {
          graficos.push("![Gráfico grande demais para o site](#ausente)");
          return;
        }

        contador += 1;
        const nome = apelido + "-" + String(contador).padStart(2, "0") + ".png";
        fs.writeFileSync(path.join(PASTA_IMAGENS, nome), bytes);

        const referencia = "imagens/" + nome;
        imagens[referencia] = "conteudo/" + referencia;
        graficos.push("![Gráfico gerado no notebook](" + referencia + ")");
        return;
      }

      if (dados["text/plain"]) saidas.push(juntar(dados["text/plain"]));
    });

    const texto = limitarSaida(saidas.join("\n"));
    if (texto.trim()) partes.push("```saida\n" + texto + "\n```");

    graficos.forEach((grafico) => partes.push(grafico));
  });

  return { markdown: partes.join("\n\n"), imagens };
}

/** Identificador curto e estável usado na URL da página de leitura. */
function gerarApelido(caminho) {
  return caminho
    .replace(/\.(md|ipynb)$/i, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

/** Tira a marcação de uma linha para poder usá-la como texto puro. */
function limpar(linha) {
  return linha
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^>\s*/, "")
    .trim();
}

/** Título do arquivo: o primeiro `# ` ou, na falta dele, o nome do arquivo. */
function tituloDe(linhas, caminho) {
  // Exige espaco depois do #: ha arquivos com tabelas escritas com tabulacao
  // (`#<TAB>Pergunta`) que nao sao titulo nenhum.
  const cabecalho = linhas.find((linha) => /^ {0,3}#{1,6} +\S/.test(linha));
  if (cabecalho) return limpar(cabecalho.replace(/^ *#+ +/, ""));

  return path
    .basename(caminho)
    .replace(/\.(md|ipynb)$/i, "")
    .replace(/[-_]/g, " ")
    .replace(/^\w/, (letra) => letra.toUpperCase());
}

/**
 * A chamada que aparece no feed e nas listas. Quase todo resumo do
 * repositório abre com uma citação (`> …`) dizendo do que ele trata — quando
 * ela existe, é a melhor descrição possível. Sem citação, vale o primeiro
 * parágrafo de verdade.
 */
function resumoDe(linhas) {
  let dentroDeCodigo = false;
  let dentroDaAbertura = true;
  let citacao = "";
  let paragrafo = "";

  for (const linha of linhas) {
    if (linha.trimStart().startsWith("```")) {
      dentroDeCodigo = !dentroDeCodigo;
      continue;
    }
    if (dentroDeCodigo) continue;

    const bruto = linha.trim();
    if (!bruto) continue;

    // A abertura termina no primeiro subtítulo: citação daí para baixo já é
    // observação de uma seção, e não a descrição do texto.
    if (/^#{2,6} +\S/.test(bruto)) dentroDaAbertura = false;
    if (/^#{1,6} +\S/.test(bruto)) continue;
    if (/^([-*_]){2,}$/.test(bruto)) continue;
    if (bruto.startsWith("|")) continue;

    const texto = limpar(bruto);
    if (!texto) continue;

    if (bruto.startsWith(">")) {
      if (dentroDaAbertura && !citacao && texto.length > 30) citacao = texto;
      continue;
    }

    if (/^([-*+]|\d+[.)])\s/.test(bruto)) continue;
    if (!paragrafo && texto.length > 30) paragrafo = texto;

    if (citacao && paragrafo) break;
  }

  const escolhido = citacao || paragrafo;

  return escolhido.length > 180 ? escolhido.slice(0, 177).trimEnd() + "…" : escolhido;
}

/**
 * Resolve as imagens citadas no texto. As que existem viram um caminho
 * relativo à pasta `site/`; as que não existem viram null, e a página de
 * leitura mostra um aviso no lugar de uma imagem quebrada.
 */
function mapearImagens(markdown, caminho) {
  const mapa = {};
  const pasta = path.posix.dirname(caminho);
  const regex = /!\[[^\]]*\]\(([^)\s]+)/g;
  let achado;

  while ((achado = regex.exec(markdown)) !== null) {
    const referencia = achado[1];

    // Endereços externos e imagens embutidas (data:) passam direto.
    if (/^(https?:|data:)/i.test(referencia)) {
      mapa[referencia] = referencia;
      continue;
    }

    const relativo = path.posix.join(pasta, referencia);
    mapa[referencia] = copiarAnexo(relativo);
  }

  return mapa;
}

/** Lê um .md ou um .ipynb e devolve tudo o que o site precisa saber sobre ele. */
function montarLeitura(caminho) {
  const notebook = /\.ipynb$/i.test(caminho);

  const apelido = gerarApelido(caminho);

  const convertido = notebook
    ? notebookParaMarkdown(caminho, apelido)
    : {
        markdown: fs.readFileSync(path.join(RAIZ, caminho), "utf8").replace(/\r\n/g, "\n"),
        imagens: null,
      };

  const markdown = convertido.markdown;
  const linhas = markdown.split("\n");
  const palavras = markdown.split(/\s+/).filter(Boolean).length;

  return {
    apelido,
    caminho,
    formato: notebook ? "notebook" : "markdown",
    titulo: tituloDe(linhas, caminho),
    resumo: resumoDe(linhas),
    palavras,
    minutos: Math.max(1, Math.round(palavras / 200)),
    secoes: linhas.filter((linha) => /^ {0,3}## +\S/.test(linha)).length,
    markdown,
    imagens: convertido.imagens || mapearImagens(markdown, caminho),
  };
}

/** Ordena: portas de entrada primeiro, depois ordem natural (aula2 antes de aula10). */
function comparar(a, b) {
  const peso = (leitura) =>
    PRIMEIROS.indexOf(path.basename(leitura.caminho)) === -1 ? 1 : 0;
  const diferenca = peso(a) - peso(b);
  if (diferenca !== 0) return diferenca;

  return a.caminho.localeCompare(b.caminho, "pt-BR", { numeric: true });
}

/** Distribui todos os .md do repositório entre os tópicos. */
function distribuirLeituras() {
  const porTopico = {};
  const foraDeCasa = [];

  listarTextos()
    .map(montarLeitura)
    .forEach((leitura) => {
      const regra = REGRAS.find((par) => leitura.caminho.indexOf(par[0]) === 0);

      if (!regra) {
        foraDeCasa.push(leitura.caminho);
        return;
      }

      (porTopico[regra[1]] = porTopico[regra[1]] || []).push(leitura);
    });

  Object.keys(porTopico).forEach((id) => porTopico[id].sort(comparar));

  return { porTopico, foraDeCasa };
}// ---------------------------------------------------------------------------
// Arquivos citados pelos textos
// ---------------------------------------------------------------------------

/**
 * Imagens e anexos que os resumos citam moram junto do .md, fora da pasta do
 * site. Como o app é servido a partir de `public/`, o arquivo é copiado para
 * lá com um nome achatado (a pasta vira parte do nome, para nada colidir).
 */
function copiarAnexo(relativo) {
  const origem = path.join(RAIZ, relativo);
  if (!fs.existsSync(origem)) return null;

  const nome = relativo.replace(/[^a-zA-Z0-9.-]+/g, "-").toLowerCase();
  fs.copyFileSync(origem, path.join(PASTA_ANEXOS, nome));

  return "conteudo/arquivos/" + nome;
}

// ---------------------------------------------------------------------------
// Datas: quando cada texto foi mexido pela última vez
// ---------------------------------------------------------------------------

/**
 * O feed da página inicial é cronológico, então cada texto precisa de uma
 * data. Ela sai de um único `git log` (um processo, não um por arquivo); o
 * que ainda não foi commitado cai na data de modificação do arquivo.
 */
function datasDoGit() {
  const mapa = {};

  try {
    const saida = execFileSync(
      "git",
      ["log", "--name-only", "--no-renames", "--date=iso-strict", "--pretty=format:@%aI"],
      { cwd: RAIZ, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
    );

    let data = null;

    saida.split("\n").forEach((linha) => {
      if (linha.startsWith("@")) {
        data = linha.slice(1);
        return;
      }
      const arquivo = linha.trim();
      // O log vem do mais novo para o mais antigo: a primeira data vista é a
      // última alteração daquele arquivo.
      if (arquivo && data && !mapa[arquivo]) mapa[arquivo] = data;
    });
  } catch {
    console.log("git indisponível — as datas vêm da modificação dos arquivos.");
  }

  return mapa;
}

function dataDe(caminho, mapa) {
  if (mapa[caminho]) return mapa[caminho];

  try {
    return fs.statSync(path.join(RAIZ, caminho)).mtime.toISOString();
  } catch {
    return new Date().toISOString();
  }
}

// ---------------------------------------------------------------------------
// Markdown -> HTML, com o código realçado ainda na geração
// ---------------------------------------------------------------------------

// As linguagens que aparecem nos arquivos do repositório. O que não estiver
// aqui é mostrado sem realce, em vez de derrubar a geração.
const LINGUAGENS_SHIKI = {
  js: "javascript",
  jsx: "javascript",
  javascript: "javascript",
  ts: "typescript",
  tsx: "tsx",
  typescript: "typescript",
  json: "json",
  java: "java",
  py: "python",
  python: "python",
  sql: "sql",
  html: "html",
  css: "css",
  bash: "bash",
  sh: "bash",
  shell: "bash",
  cpp: "cpp",
  c: "c",
  yaml: "yaml",
  yml: "yaml",
  md: "markdown",
  markdown: "markdown",
};

const TEMA = "vitesse-dark";

function apelidoDeTitulo(texto, usados) {
  const base =
    texto
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase() || "secao";

  usados[base] = (usados[base] || 0) + 1;

  return usados[base] === 1 ? base : base + "-" + usados[base];
}

/**
 * Monta o conversor de markdown. O realce roda aqui, na geração, e não no
 * navegador: o site entrega HTML pronto e não carrega nenhum destacador.
 */
async function montarConversor() {
  const realce = await createHighlighter({
    themes: [TEMA],
    langs: [...new Set(Object.values(LINGUAGENS_SHIKI))],
  });

  return function converter(markdown, imagens) {
    const sumario = [];
    const usados = {};

    const renderizador = {
      heading(token) {
        const nivel = token.depth;
        const texto = this.parser.parseInline(token.tokens);
        const puro = texto.replace(/<[^>]+>/g, "").trim();
        const id = apelidoDeTitulo(puro, usados);

        if (nivel === 2 || nivel === 3) sumario.push({ id, texto: puro, nivel });

        return `<h${nivel} id="${id}">${texto}</h${nivel}>\n`;
      },

      code(token) {
        const marcada = (token.lang || "").trim().split(/\s+/)[0].toLowerCase();
        const linguagem = LINGUAGENS_SHIKI[marcada];
        const rotulo = marcada === "saida" ? "saída" : marcada;

        const bloco = linguagem
          ? realce.codeToHtml(token.text, { lang: linguagem, theme: TEMA })
          : "<pre><code>" + escapar(token.text) + "</code></pre>";

        return (
          '<div class="bloco-codigo"' +
          (rotulo ? ' data-linguagem="' + escapar(rotulo) + '"' : "") +
          ">" +
          bloco +
          "</div>\n"
        );
      },

      image(token) {
        const destino = imagens && token.href in imagens ? imagens[token.href] : token.href;

        if (!destino) {
          return '<p class="imagem-ausente">Imagem não encontrada no repositório</p>';
        }

        return (
          '<img src="' +
          escapar(destino) +
          '" alt="' +
          escapar(token.text || "") +
          '" loading="lazy" />'
        );
      },

      link(token) {
        const destino = token.href || "";
        // Links entre resumos (`outro-texto.md`) viram rota interna de leitura.
        const interno = /^[^/#:]+\.(md|ipynb)$/i.test(destino);
        const endereco = interno ? "#/leitura/" + gerarApelido(destino) : destino;
        const externo = /^https?:/i.test(endereco);

        return (
          '<a href="' +
          escapar(endereco) +
          '"' +
          (externo ? ' target="_blank" rel="noreferrer"' : "") +
          ">" +
          this.parser.parseInline(token.tokens) +
          "</a>"
        );
      },
    };

    const conversor = new Marked({ gfm: true, breaks: false });
    conversor.use({ renderer: renderizador });

    const html = conversor.parse(markdown);

    return { html, sumario };
  };
}

function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---------------------------------------------------------------------------
// Prints dos projetos publicados
// ---------------------------------------------------------------------------

const FORMATOS = [".png", ".jpg", ".jpeg", ".webp", ".avif"];

/**
 * Procura um print para o projeto em `public/prints/`. Basta salvar a imagem
 * com o apelido do projeto (hairday.png, convert.jpg…): o cartão passa a
 * mostrar a imagem no lugar do padrão. Sem arquivo, devolve null.
 */
function acharPrint(apelido) {
  const pasta = path.join(__dirname, "..", "public", "prints");
  if (!fs.existsSync(pasta)) return null;

  const encontrado = FORMATOS.map((formato) => apelido + formato).find((nome) =>
    fs.existsSync(path.join(pasta, nome))
  );

  return encontrado ? "prints/" + encontrado : null;
}

// ---------------------------------------------------------------------------
// Geração
// ---------------------------------------------------------------------------

async function gerar() {
  prepararPastas();

  const converter = await montarConversor();
  const datas = datasDoGit();
  const { porTopico, foraDeCasa } = distribuirLeituras();

  const topicosResolvidos = topicos.map((topico) => {
    // Os trechos de código pesam mais que todo o resto do índice somado, e só
    // aparecem na página do tópico: cada tópico leva os seus para um arquivo
    // próprio, buscado quando aquela página abre.
    const trechos = topico.trechos
      .map(montarTrecho)
      .concat(
        (topico.trechosDeArquivos || []).reduce(
          (lista, fonte) => lista.concat(trechosDoMarkdown(fonte.arquivo, fonte)),
          []
        )
      )
      .map(({ codigo, ...trecho }) => ({
        ...trecho,
        html: converter("```" + (trecho.linguagem || "") + "\n" + codigo + "\n```").html,
      }));

    fs.writeFileSync(
      path.join(PASTA_TOPICOS, topico.id + ".json"),
      JSON.stringify({ id: topico.id, trechos }),
      "utf8"
    );

    return {
      ...topico,
      trechos: undefined,
      trechosDeArquivos: undefined,
      qtdeTrechos: trechos.length,
      // Na listagem entra só a ficha do texto; o HTML inteiro vai para o
      // arquivo separado em public/textos/.
      materiais: (porTopico[topico.id] || []).map((leitura) => ({
        apelido: leitura.apelido,
        caminho: leitura.caminho,
        formato: leitura.formato,
        titulo: leitura.titulo,
        resumo: leitura.resumo,
        palavras: leitura.palavras,
        minutos: leitura.minutos,
        secoes: leitura.secoes,
        atualizadoEm: dataDe(leitura.caminho, datas),
      })),
    };
  });

  // Cada texto vira um arquivo próprio: a página de leitura carrega só o que
  // for aberto, em vez de baixar o repositório inteiro de uma vez.
  Object.keys(porTopico).forEach((id) => {
    porTopico[id].forEach((leitura) => {
      const { html, sumario } = converter(leitura.markdown, leitura.imagens);

      fs.writeFileSync(
        path.join(PASTA_TEXTOS, leitura.apelido + ".json"),
        JSON.stringify({
          apelido: leitura.apelido,
          caminho: leitura.caminho,
          topico: id,
          titulo: leitura.titulo,
          resumo: leitura.resumo,
          minutos: leitura.minutos,
          palavras: leitura.palavras,
          atualizadoEm: dataDe(leitura.caminho, datas),
          sumario,
          html,
        }),
        "utf8"
      );
    });
  });

  if (foraDeCasa.length > 0) {
    console.log("Sem tópico (nenhuma regra casou):\n  " + foraDeCasa.join("\n  "));
  }

  // Datas dos arquivos que aparecem no feed sem serem textos (os exemplos
  // de código recortados de projetos reais).
  const datasDeExemplos = {};
  topicos.forEach((topico) =>
    topico.projetos.forEach((projeto) => {
      datasDeExemplos[projeto.caminho] = dataDe(projeto.caminho, datas);
    })
  );

  const dados = {
    geradoEm: new Date().toISOString().slice(0, 10),
    datas: datasDeExemplos,
    perfil,
    topicos: topicosResolvidos,
    publicados: publicados.map((projeto) => ({
      ...projeto,
      print: acharPrint(projeto.apelido),
    })),
    repositorios,
  };

  fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
  fs.writeFileSync(SAIDA, JSON.stringify(dados), "utf8");

  const somar = (campo) => topicosResolvidos.reduce((soma, t) => soma + t[campo].length, 0);

  console.log(
    "indice.json gerado: " +
      topicosResolvidos.length +
      " tópicos, " +
      topicosResolvidos.reduce((soma, t) => soma + t.qtdeTrechos, 0) +
      " trechos, " +
      somar("projetos") +
      " projetos, " +
      somar("materiais") +
      " textos."
  );
}

await gerar();
