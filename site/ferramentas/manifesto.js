/**
 * manifesto.js — o que entra no site, declarado à mão.
 *
 * Aqui não há lógica: só a descrição do conteúdo (perfil, trilhas, linguagens
 * e o que roda no playground). Quem lê os arquivos do repositório e transforma
 * isto em dados para o navegador é o `gerar-dados.js`.
 *
 * Todos os caminhos são relativos à RAIZ DO REPOSITÓRIO (modulo-estudos/).
 * Este é o conteúdo do site Caderno Tech.
 */

const perfil = {
  nome: "Maria Pereira",
  nomeCompleto: "Maria Eduarda Lima Pereira",
  papel: "Desenvolvedora de Software",
  bio: "Estudo Análise e Desenvolvimento de Sistemas na UNISINOS e trabalho com JavaScript, TypeScript, React e Java. Meu método é simples: cada assunto vira um resumo escrito com as minhas palavras e, logo depois, um projeto que roda e tem teste.",
  github: "https://github.com/madilima",
  linkedin: "https://www.linkedin.com/in/madi-pereira",
  portfolio: "https://madu.dev",
  email: "madulpereira28@gmail.com",
  repositorio: "https://github.com/madilima/modulo-estudos",
  ramo: "main",
};

// As áreas viram os filtros da página inicial.
const areas = [
  { id: "frontend", titulo: "Front-end" },
  { id: "backend", titulo: "Back-end" },
  { id: "dados", titulo: "Ciência de dados" },
  { id: "fundamentos", titulo: "Fundamentos" },
  { id: "extras", titulo: "Projetos & extras" },
  // Fica fora da lista de trilhas da página inicial: tem página própria
  // no menu lateral, "Bônus: Idiomas".
  { id: "idiomas", titulo: "Bônus: Idiomas" },
];

// ---------------------------------------------------------------------------
// Trilhas de estudo
//
// Cada trecho de código é recortado de um arquivo real, de um destes jeitos:
//   linhas: [10, 45]   intervalo de linhas (1-indexado, inclusivo)
//   bloco: 2           o terceiro bloco ``` de um arquivo .md
//   inteiro: true      o arquivo todo
// `contem` é uma trava: se o recorte não tiver aquele texto, o gerador falha
// em vez de publicar um trecho que saiu do lugar.
// ---------------------------------------------------------------------------

const topicos = [
  {
    id: "fundamentos",
    titulo: "Fundamentos da Web",
    sigla: "WEB",
    area: "fundamentos",
    subtitulo: "O que sustenta o resto",
    descricao:
      "Como a internet funciona por baixo dos panos, o papel do front e do back, o terminal e o Git: os conceitos que reaparecem em todas as outras trilhas.",
    destaques: ["Cliente e servidor", "HTTP", "Git", "Terminal", "Segurança da informação"],
    projetos: [],
    trechos: [],
  },

  {
    id: "html-css",
    titulo: "HTML & CSS",
    sigla: "HTML",
    area: "frontend",
    subtitulo: "Páginas construídas do zero",
    descricao:
      "Estrutura semântica, formulários, imagens e layout com Flexbox, praticados em seis projetos do básico ao avançado e no jogo Flexbox Miau.",
    destaques: ["Semântica", "Flexbox", "Grid", "Formulários", "Responsivo", "Acessibilidade", "Animações"],
    projetos: [
      {
        nome: "Flexbox Miau",
        descricao: "Jogo de 33 níveis para treinar flexbox: cada gato precisa chegar ao novelo da mesma cor.",
        caminho: "jogos/flexbox-miau/",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        demo: "flexbox-miau",
      },
      {
        nome: "Cartão de visita",
        descricao: "Básico: semântica, box model e estados de link num cartão de apresentação.",
        caminho: "projetos/exemplos/html-css/01-cartao-de-visita/",
        tecnologias: ["HTML", "CSS"],
        demo: "cartao-de-visita",
      },
      {
        nome: "Página de receita",
        descricao: "Básico: listas, tabela acessível, contadores do CSS e um bolo desenhado com gradientes.",
        caminho: "projetos/exemplos/html-css/02-receita/",
        tecnologias: ["HTML", "CSS"],
        demo: "receita",
      },
      {
        nome: "Landing page responsiva",
        descricao: "Intermediário: mobile first, Flexbox, cabeçalho sticky e fonte fluida com clamp().",
        caminho: "projetos/exemplos/html-css/03-landing-page/",
        tecnologias: ["HTML", "CSS", "Flexbox"],
        demo: "landing-page",
      },
      {
        nome: "Formulário de inscrição",
        descricao: "Intermediário: formulário acessível validado só com HTML, :user-invalid e :has().",
        caminho: "projetos/exemplos/html-css/04-formulario-de-inscricao/",
        tecnologias: ["HTML", "CSS", "Formulários"],
        demo: "formulario-inscricao",
      },
      {
        nome: "Painel com CSS Grid",
        descricao: "Avançado: grid-template-areas, gráfico e anel feitos em CSS e tema escuro.",
        caminho: "projetos/exemplos/html-css/05-painel-com-grid/",
        tecnologias: ["HTML", "CSS", "Grid"],
        demo: "painel-grid",
      },
      {
        nome: "Galeria moderna",
        descricao: "Avançado: scroll-snap, container queries, filtro com :has() e lightbox com :target.",
        caminho: "projetos/exemplos/html-css/06-galeria-moderna/",
        tecnologias: ["HTML", "CSS", "Container queries"],
        demo: "galeria-moderna",
      },
    ],
    trechos: [
      {
        titulo: "O esqueleto de toda página",
        nota: "O boilerplate que todo documento HTML precisa ter.",
        linguagem: "html",
        arquivo: "front-end/html-css/curso-html/resumo.md",
        bloco: 0,
        destaque: true,
      },
      {
        titulo: "Cartões responsivos sem media query",
        nota: "flex-wrap e flex-basis: os cartões ficam lado a lado quando cabem e descem quando não cabem.",
        linguagem: "css",
        arquivo: "projetos/exemplos/html-css/03-landing-page/style.css",
        linhas: [249, 264],
        contem: "flex: 1 1 260px",
      },
      {
        titulo: "Validação de formulário só com CSS",
        nota: ":user-invalid marca o campo depois que a pessoa mexeu nele, e :has() mostra a mensagem certa.",
        linguagem: "css",
        arquivo: "projetos/exemplos/html-css/04-formulario-de-inscricao/style.css",
        linhas: [131, 151],
        contem: ".campo:has(:user-invalid) .campo__erro",
      },
      {
        titulo: "Layout de painel com grid-template-areas",
        nota: "As regiões ganham nomes e o layout é desenhado com texto; no desktop, a lateral ocupa duas linhas.",
        linguagem: "css",
        arquivo: "projetos/exemplos/html-css/05-painel-com-grid/style.css",
        linhas: [68, 90],
        contem: '"lateral conteudo"',
        destaque: true,
      },
      {
        titulo: "Container query: o componente se ajusta ao próprio espaço",
        nota: "O mesmo cartão muda de layout conforme a largura do contêiner, não da tela.",
        linguagem: "css",
        arquivo: "projetos/exemplos/html-css/06-galeria-moderna/style.css",
        linhas: [330, 341],
        contem: "@container vitrine (min-width: 480px)",
      },
      {
        titulo: "Flexbox Miau: os gatos pulam em onda",
        nota: "Cada gato recebe um índice em --i, e o calc() transforma o índice em atraso.",
        linguagem: "css",
        arquivo: "jogos/flexbox-miau/estilo.css",
        linhas: [636, 648],
        contem: "animation-delay: calc(var(--i, 0) * 70ms)",
      },
    ],
  },

  {
    id: "javascript",
    titulo: "JavaScript",
    sigla: "JS",
    area: "frontend",
    subtitulo: "Cinco projetos testados",
    descricao:
      "Funções, arrays, objetos, classes, módulos e consumo de API, sempre com testes. Cada projeto isola um assunto novo e reaproveita o anterior.",
    destaques: ["Arrays", "Programação funcional", "Classes", "Módulos", "DOM e eventos", "fetch", "Jest"],
    projetos: [
      {
        nome: "Calculadora",
        descricao: "Uma função que acumula operações sobre uma lista de valores, com o caso inválido tratado.",
        caminho: "projetos/exemplos/javascript/calculadora/",
        tecnologias: ["JavaScript", "Jest"],
      },
      {
        nome: "Super Array",
        descricao: "Reimplementação de push, pop, forEach, map e filter sem usar nenhum método nativo.",
        caminho: "projetos/exemplos/javascript/super_array/",
        tecnologias: ["JavaScript", "Classes"],
      },
      {
        nome: "Films Array",
        descricao: "Filtros e buscas sobre um catálogo de séries usando filter, map, some e reduce.",
        caminho: "projetos/exemplos/javascript/films_array/",
        tecnologias: ["JavaScript", "API"],
      },
      {
        nome: "Poke",
        descricao: "Pokémon imutáveis: subir de level e evoluir sempre devolvendo um objeto novo.",
        caminho: "projetos/exemplos/javascript/poke/",
        tecnologias: ["JavaScript", "Imutabilidade"],
      },
      {
        nome: "Corrida Maluca",
        descricao: "Projeto final: domínio separado da API, rodadas puras e narração da corrida.",
        caminho: "projetos/exemplos/javascript/corrida_maluca/",
        tecnologias: ["JavaScript", "Jest", "HTTP"],
      },
      {
        nome: "Mini-apps de DOM",
        descricao: "Calculadora, cronômetro, contador, conversor de temperatura, sorteador e um jogo de adivinhação.",
        caminho: "projetos/exemplos/javascript-mini-apps/",
        tecnologias: ["JavaScript", "DOM"],
        demo: "calculadora",
      },
      {
        nome: "Lista de leitura",
        descricao: "Livros com status, filtros e busca sem acento, salvos no localStorage, com sugestões da Open Library ao digitar.",
        caminho: "front-end/javascript/navegador/projeto-lista-de-leitura/",
        tecnologias: ["JavaScript", "DOM", "fetch", "localStorage"],
        demo: "lista-de-leitura",
      },
    ],
    trechos: [
      {
        titulo: "Super Array: push e pop na mão",
        nota: "Sem método nativo: só índice e length, como a linguagem faz por baixo.",
        linguagem: "javascript",
        arquivo: "projetos/exemplos/javascript/super_array/src/super-array.js",
        linhas: [9, 36],
        contem: "this.itens[this.itens.length] = item",
        destaque: true,
      },
      {
        titulo: "Poke: evoluir sem mutar",
        nota: "Cada operação devolve um objeto novo; a lista original nunca é tocada.",
        linguagem: "javascript",
        arquivo: "projetos/exemplos/javascript/poke/src/pokemon.js",
        linhas: [33, 61],
        contem: "export function evoluir",
      },
      {
        titulo: "Corrida Maluca: uma rodada",
        nota: "Todos jogam olhando o mesmo estado inicial, então ninguém leva vantagem pela ordem.",
        linguagem: "javascript",
        arquivo: "projetos/exemplos/javascript/corrida_maluca/src/dominio/corrida.js",
        linhas: [26, 64],
        contem: "export function executarRodada",
      },
      {
        titulo: "Films Array: funcional puro",
        nota: "filter, map e some resolvendo buscas de catálogo sem um único for.",
        linguagem: "javascript",
        arquivo: "projetos/exemplos/javascript/films_array/src/metodos.js",
        linhas: [12, 39],
        contem: "export function possuiAtorNoElenco",
        destaque: true,
      },
      {
        titulo: "Flexbox Miau: a técnica FLIP",
        nota: "Mede onde o gato estava, aplica o CSS novo e anima só a diferença com element.animate().",
        linguagem: "javascript",
        arquivo: "jogos/flexbox-miau/jogo.js",
        linhas: [268, 281],
        contem: "gato.animate(",
      },
      {
        titulo: "Calculadora: acumulador",
        nota: "A conta começa no primeiro valor e vai acumulando os demais.",
        linguagem: "javascript",
        arquivo: "projetos/exemplos/javascript/calculadora/index.js",
        linhas: [15, 48],
        contem: "return resultado;",
      },
      {
        titulo: "Lista de leitura: delegação de eventos",
        nota: "Um ouvinte na lista atende todos os botões, inclusive os criados depois; closest() acha o item clicado.",
        linguagem: "javascript",
        arquivo: "front-end/javascript/navegador/projeto-lista-de-leitura/js/app.js",
        linhas: [77, 96],
        contem: 'evento.target.closest(\'[data-acao="remover"]\')',
        destaque: true,
      },
    ],
  },

  {
    id: "typescript",
    titulo: "TypeScript",
    sigla: "TS",
    area: "frontend",
    subtitulo: "JavaScript com contrato",
    descricao:
      "Onze capítulos do tsconfig aos tipos avançados: interfaces, unions e narrowing, generics, classes, utility types e como validar dados que chegam de fora. Fecha com um gerenciador de tarefas de linha de comando com testes.",
    destaques: ["Narrowing", "Unions discriminadas", "Generics", "Utility types", "Validação de dados", "node:test"],
    projetos: [
      {
        nome: "Gerenciador de tarefas (CLI)",
        descricao: "Tarefas com prioridade e prazo gravadas em JSON: regras puras, validação na fronteira, parseArgs e 9 testes com node:test.",
        caminho: "front-end/typescript/projeto-tarefas/",
        tecnologias: ["TypeScript", "Node.js", "node:test"],
      },
      {
        nome: "Biblioteca virtual",
        descricao: "Exercícios de transformação de dados tipados com filter, map e reduce: livros, leitores e autores.",
        caminho: "front-end/typescript/type-project/",
        tecnologias: ["TypeScript"],
      },
    ],
    trechos: [
      {
        titulo: "Filtrar e mapear sem perder o tipo",
        nota: "O retorno usa indexed access (Livro[\"titulo\"]): se o tipo do campo mudar, a função acompanha.",
        linguagem: "typescript",
        arquivo: "front-end/typescript/type-project/solucao/index.ts",
        linhas: [18, 30],
        contem: "export const exercicio01",
        destaque: true,
      },
      {
        titulo: "Union discriminada com checagem de exaustividade",
        nota: "O campo tipo diz qual variante é; o never no default faz uma variante nova esquecida virar erro de compilação.",
        linguagem: "typescript",
        arquivo: "front-end/typescript/exemplos/ex04-unions-narrowing.ts",
        linhas: [9, 28],
        contem: "const impossivel: never = pagamento;",
        destaque: true,
      },
      {
        titulo: "Gerenciador de tarefas: filtrar e ordenar",
        nota: "switch sobre uma union de literais e uma ordenação em cadeia com ||: pendentes, prioridade, prazo e id.",
        linguagem: "typescript",
        arquivo: "front-end/typescript/projeto-tarefas/src/tarefas.ts",
        linhas: [55, 77],
        contem: 'case "atrasadas":',
      },
    ],
    exemplos: [
      {
        arquivos: [
          {
            arquivo: "front-end/typescript/type-project/solucao/index.ts",
            titulo: "Biblioteca virtual: os exercícios resolvidos",
            nota: "Filtrar, transformar e agregar o acervo mantendo os tipos do começo ao fim.",
          },
        ],
        linguagem: "typescript",
      },
    ],
  },

  {
    id: "react",
    titulo: "React",
    sigla: "RE",
    area: "frontend",
    subtitulo: "Do básico ao intermediário",
    descricao:
      "Componentes, estado, efeitos, hooks avançados e as Actions do React 19, com um app de exemplos por capítulo e dois mini projetos completos e testados.",
    destaques: ["Componentes", "useState", "useEffect", "useReducer + Context", "React Router", "Vitest"],
    projetos: [
      {
        nome: "Exemplos por capítulo",
        descricao: "Um app com o código de cada capítulo: do JSX às Actions do React 19.",
        caminho: "front-end/react/exemplos/",
        tecnologias: ["React 19", "Vite", "TypeScript"],
      },
      {
        nome: "Mini projeto 1: Controle de Gastos",
        descricao: "Entradas e saídas com filtros, saldo e exportação para CSV; os dados ficam salvos no navegador.",
        caminho: "projetos/prontos/react-controle-gastos/",
        tecnologias: ["React", "useReducer", "Context"],
      },
      {
        nome: "Mini projeto 2: Loja com carrinho",
        descricao: "Catálogo com busca e paginação, carrinho com frete e checkout que preenche o endereço pelo CEP.",
        caminho: "projetos/prontos/react-loja/",
        tecnologias: ["React", "React Router 8", "API"],
      },
      {
        nome: "Favorite Things",
        descricao: "Página dos meus filmes, séries, jogos e livros favoritos, com styled-components, rotas por hash, tema claro/escuro e um gato em pixel art.",
        caminho: "projetos/prontos/react-favorite-things/",
        tecnologias: ["React 19", "styled-components", "Vite"],
      },
      {
        nome: "VSCode Portfolio",
        descricao: "Portfólio com a cara do VS Code: explorador, abas, realce com Shiki e troca de idioma.",
        caminho: "projetos/prontos/react-vscode-portfolio/",
        tecnologias: ["React", "TypeScript", "Tailwind"],
      },
    ],
    trechos: [
      {
        titulo: "Um roteador por hash com useSyncExternalStore",
        nota: "Favorite Things: a rota mora no navegador, e o hook liga o React ao evento hashchange.",
        linguagem: "javascript",
        arquivo: "projetos/prontos/react-favorite-things/src/router.js",
        inteiro: true,
        contem: "export function useRoute",
      },
      {
        titulo: "useLocalStorage: um useState que se salva",
        nota: "Hook personalizado com inicialização preguiçosa e sincronização por efeito.",
        linguagem: "typescript",
        arquivo: "front-end/react/exemplos/src/hooks/useLocalStorage.ts",
        inteiro: true,
        contem: "export function useLocalStorage",
        destaque: true,
      },
    ],
    exemplos: [
      {
        pasta: "front-end/react/exemplos/src/exemplos/",
        filtro: /\.(tsx|ts)$/,
        excluir: /\.test\.tsx$/,
        linguagem: "typescript",
      },
      { arquivos: ["front-end/react/exemplos/src/hooks/useBuscaCep.ts"], linguagem: "typescript" },
    ],
  },

  {
    id: "nextjs",
    titulo: "Next.js",
    sigla: "NX",
    area: "frontend",
    subtitulo: "React com servidor",
    descricao:
      "App Router, Server e Client Components, cache e streaming, Server Actions com Zod, SEO e autenticação: tudo escrito lendo a documentação da versão instalada.",
    destaques: ["App Router", "Server Components", "Cache", "Server Actions", "SEO", "Autenticação"],
    projetos: [
      {
        nome: "Exemplos por capítulo",
        descricao: "Rotas, dados com cache, actions, route handlers e tratamento de erro em um app só.",
        caminho: "front-end/nextjs/exemplos/",
        tecnologias: ["Next.js 16", "React 19", "Zod"],
      },
      {
        nome: "Mini projeto 1: Blog em Markdown",
        descricao: "Blog 100% estático: posts em Markdown, tags, busca, RSS, sitemap e imagem de compartilhamento por post.",
        caminho: "projetos/prontos/nextjs-blog/",
        tecnologias: ["Next.js", "Markdown", "SEO"],
      },
      {
        nome: "Mini projeto 2: Encurtador de links",
        descricao: "Full-stack: links curtos com apelido, painel de cliques protegido por senha e uma API JSON.",
        caminho: "projetos/prontos/nextjs-encurtador/",
        tecnologias: ["Next.js", "Zod", "SQLite"],
      },
    ],
    trechos: [
      {
        titulo: "Server Action validada com Zod",
        nota: "O navegador pode mandar qualquer coisa: a validação acontece sempre no servidor.",
        linguagem: "typescript",
        arquivo: "front-end/nextjs/exemplos/app/acoes/actions.ts",
        inteiro: true,
        contem: "export async function enviarRecado",
        destaque: true,
      },
      {
        titulo: "Route Handler: POST /api/eco",
        nota: "Uma API de um arquivo só, com JSON inválido tratado como erro 400.",
        linguagem: "typescript",
        arquivo: "front-end/nextjs/exemplos/app/api/eco/route.ts",
        inteiro: true,
        contem: "export async function POST",
      },
    ],
    exemplos: [
      {
        arquivos: [
          "front-end/nextjs/exemplos/app/rotas/[slug]/page.tsx",
          "front-end/nextjs/exemplos/app/servidor-cliente/page.tsx",
          "front-end/nextjs/exemplos/app/servidor-cliente/contador.tsx",
          "front-end/nextjs/exemplos/app/dados/page.tsx",
          "front-end/nextjs/exemplos/app/acoes/formulario-recado.tsx",
          "front-end/nextjs/exemplos/app/erro/error.tsx",
          "front-end/nextjs/exemplos/lib/recados.ts",
          "front-end/nextjs/exemplos/proxy.ts",
        ],
        linguagem: "typescript",
      },
    ],
  },

  {
    id: "angular",
    titulo: "Angular",
    sigla: "NG",
    area: "frontend",
    subtitulo: "O jeito atual: signals e zoneless",
    descricao:
      "Componentes standalone, signals, injeção de dependência, RxJS, rotas e Signal Forms, com um capítulo só de coisas úteis e dois mini projetos testados.",
    destaques: ["Signals", "@if / @for", "Serviços e DI", "RxJS", "Rotas", "Signal Forms"],
    projetos: [
      {
        nome: "Exemplos por capítulo",
        descricao: "Templates, signals, serviços, HTTP, pipes, rotas e formulários em um app navegável.",
        caminho: "front-end/angular/exemplos/",
        tecnologias: ["Angular 22", "TypeScript", "Vitest"],
      },
      {
        nome: "Mini projeto 1: Quadro Kanban",
        descricao: "Três colunas, tarefas com prioridade e prazo, limite na coluna Fazendo e exportação em JSON.",
        caminho: "projetos/prontos/angular-kanban/",
        tecnologias: ["Angular", "Signals", "localStorage"],
      },
      {
        nome: "Mini projeto 2: Helpdesk",
        descricao: "Chamados de suporte com login, painel, filtros e paginação na URL, e uma API simulada no navegador.",
        caminho: "projetos/prontos/angular-helpdesk/",
        tecnologias: ["Angular Material", "Reactive Forms"],
      },
      {
        nome: "Portfólio em Angular",
        descricao: "Meu portfólio: signals, serviço de idioma, IntersectionObserver no menu e um dragão em canvas.",
        caminho: "projetos/prontos/angular-portfolio/",
        tecnologias: ["Angular", "Signals", "Vitest"],
      },
    ],
    trechos: [
      {
        titulo: "Serviço de idioma com signal e effect",
        nota: "Portfólio em Angular: tr() lê o signal, e o effect mantém lang, título e descrição em dia.",
        linguagem: "typescript",
        arquivo: "projetos/prontos/angular-portfolio/src/app/i18n/idioma.ts",
        linhas: [27, 55],
        contem: "export class IdiomaService",
      },
      {
        titulo: "Carrinho: um store com signals",
        nota: "O signal de verdade é privado; para fora só saem leituras e valores derivados.",
        linguagem: "typescript",
        arquivo: "front-end/angular/exemplos/src/app/exemplos/carrinho.ts",
        linhas: [17, 46],
        contem: "private readonly _itens = signal",
        destaque: true,
      },
      {
        titulo: "Pipe de CPF",
        nota: "Um pipe puro de dez linhas: {{ valor | cpf }}.",
        linguagem: "typescript",
        arquivo: "front-end/angular/exemplos/src/app/compartilhado/cpf-pipe.ts",
        inteiro: true,
        contem: "@Pipe({ name: 'cpf' })",
      },
    ],
    exemplos: [
      {
        pasta: "front-end/angular/exemplos/src/app/exemplos/",
        filtro: /^[^/]+\.ts$/,
        excluir: /\.spec\.ts$|carrinho\.ts$/,
        linguagem: "typescript",
      },
    ],
  },

  {
    id: "java",
    titulo: "Java & Orientação a Objetos",
    sigla: "JV",
    area: "backend",
    subtitulo: "Nove projetos em Java",
    descricao:
      "Os quatro pilares aplicados em projetos que crescem em dificuldade: de uma calculadora com testes a um banco digital e um delivery com concorrência, passando pelo Java moderno (records, sealed, streams).",
    destaques: ["Abstração", "Encapsulamento", "Herança", "Polimorfismo", "Streams", "JUnit"],
    projetos: [
      {
        nome: "Café com Bug (jogo)",
        descricao: "30 desafios: adivinhe a saída e cace bugs de compilação, de execução e de lógica, com explicação e código corrigido.",
        caminho: "jogos/cafe-com-bug/",
        tecnologias: ["Java"],
        demo: "cafe-com-bug",
      },
      {
        nome: "1º projeto: Calculadora",
        descricao: "Primeiro contato com classes, métodos e testes automatizados.",
        caminho: "projetos/exemplos/java-oo/primeiro_projeto/",
        tecnologias: ["Java", "JUnit"],
      },
      {
        nome: "2º projeto: Batalha ninja",
        descricao: "Ninjas, jutsus e uma batalha por turnos para exercitar estado e validação.",
        caminho: "projetos/exemplos/java-oo/segundo_projeto/",
        tecnologias: ["Java", "Composição"],
      },
      {
        nome: "3º projeto: Mercado da bola",
        descricao: "Jogadores por posição e negociação: herança e polimorfismo em um domínio real.",
        caminho: "projetos/exemplos/java-oo/terceiro_projeto/",
        tecnologias: ["Java", "Herança"],
      },
      {
        nome: "4º projeto: Exploração espacial",
        descricao: "Recursos, prioridades e enums governando uma missão.",
        caminho: "projetos/exemplos/java-oo/quarto_projeto/",
        tecnologias: ["Java", "enum"],
      },
      {
        nome: "5º projeto: Army manager",
        descricao: "Classe abstrata e interfaces de habilitação decidindo quem pode pilotar o quê.",
        caminho: "projetos/exemplos/java-oo/quinto_projeto/",
        tecnologias: ["Java", "Interfaces"],
      },
      {
        nome: "6º projeto: Dicionário",
        descricao: "Dois mapas, exceção própria e encapsulamento levado a sério.",
        caminho: "projetos/exemplos/java-oo/sexto_projeto/",
        tecnologias: ["Java", "Map"],
      },
      {
        nome: "7º projeto: Batalha Pokémon",
        descricao: "Tipos, movimentos, itens, sorteio injetável e testes por toda parte.",
        caminho: "projetos/exemplos/java-oo/setimo_projeto/",
        tecnologias: ["Java", "JUnit", "Strategy"],
      },
      {
        nome: "8º projeto: Banco digital",
        descricao: "sealed, records, BigDecimal, exceções de negócio, arquivos CSV e Streams.",
        caminho: "projetos/exemplos/java-oo/oitavo_projeto/",
        tecnologias: ["Java 25", "Maven", "Streams"],
      },
      {
        nome: "9º projeto: Delivery de restaurante",
        descricao: "Strategy, Repository e pedidos processados em paralelo com virtual threads.",
        caminho: "projetos/exemplos/java-oo/nono_projeto/",
        tecnologias: ["Java 25", "Concorrência", "JUnit"],
      },
    ],
    trechos: [
      {
        titulo: "Pokemon: a classe base da arena",
        nota: "Atributos privados, vida com limites e a aleatoriedade injetada para poder testar.",
        linguagem: "java",
        arquivo: "projetos/exemplos/java-oo/setimo_projeto/main/java/batalha/Pokemon.java",
        linhas: [18, 43],
        contem: "public abstract class Pokemon",
        destaque: true,
      },
      {
        titulo: "Veículo: classe abstrata",
        nota: "O que todo veículo tem em comum fica aqui; o que muda vira método abstrato.",
        linguagem: "java",
        arquivo: "projetos/exemplos/java-oo/quinto_projeto/Veiculo.java",
        linhas: [5, 28],
        contem: "public abstract boolean tripulacaoValida();",
      },
      {
        titulo: "Dicionário: encapsulamento na prática",
        nota: "Dois mapas privados, dois métodos públicos: o resto é detalhe de implementação.",
        linguagem: "java",
        arquivo: "projetos/exemplos/java-oo/sexto_projeto/Dicionario.java",
        linhas: [24, 47],
        contem: "public Dicionario()",
      },
      {
        titulo: "Interfaces: implementando um contrato",
        nota: "Exemplo da aula: um celular que também é câmera.",
        linguagem: "java",
        arquivo: "java/orientacao-a-objetos/aula17-interfaces.md",
        bloco: 3,
      },
    ],
    exemplos: [
      { pasta: "java/fundamentos/exemplos/", filtro: /^Cap\d+.*\.java$/, linguagem: "java" },
    ],
  },

  {
    id: "go",
    titulo: "Go",
    sigla: "GO",
    area: "backend",
    subtitulo: "Simples, compilado e concorrente",
    descricao:
      "Tipos, slices, structs e interfaces implícitas, erros como valores, testes e concorrência com goroutines e canais, fechando com uma CLI de análise de logs e uma API REST.",
    destaques: ["Slices e maps", "Interfaces", "Erros", "Goroutines", "Generics", "net/http"],
    projetos: [
      {
        nome: "Exemplos por capítulo",
        descricao: "Doze programas que rodam: de um olá mundo a um servidor HTTP com desligamento gracioso.",
        caminho: "back-end/go/exemplos/",
        tecnologias: ["Go 1.27"],
      },
      {
        nome: "Mini projeto 1: Analisador de Logs",
        descricao: "CLI que lê logs de acesso em paralelo e mostra erros, rotas lentas (p95, p99) e quem exagera nas requisições.",
        caminho: "projetos/prontos/go-analisador-logs/",
        tecnologias: ["Go", "CLI", "Concorrência"],
      },
      {
        nome: "Mini projeto 2: API REST de Biblioteca",
        descricao: "Livros, leitores e empréstimos com prazo, renovação e multa, só com a biblioteca padrão do Go.",
        caminho: "projetos/prontos/go-api-biblioteca/",
        tecnologias: ["Go", "net/http", "REST"],
      },
    ],
    trechos: [
      {
        titulo: "Validar CPF: o padrão valor, error",
        nota: "Funções pequenas que devolvem o resultado e o motivo da falha, sem exceções.",
        linguagem: "go",
        arquivo: "back-end/go/exemplos/ex04-cpf/main.go",
        linhas: [26, 57],
        contem: "func digitoVerificador",
        destaque: true,
      },
    ],
    exemplos: [{ pasta: "back-end/go/exemplos/", filtro: /^ex\d+[^/]*\/main\.go$/, linguagem: "go" }],
  },

  {
    id: "cobol",
    titulo: "COBOL",
    sigla: "CBL",
    area: "backend",
    subtitulo: "O batch que move os bancos",
    descricao:
      "Estrutura do programa, PIC e níveis, aritmética com ROUNDED, arquivos sequenciais e indexados, copybooks e balance line, com dois batches no estilo do mercado: folha de pagamento e processamento bancário.",
    destaques: ["PIC e níveis", "COMPUTE", "PERFORM", "Arquivos", "Copybooks", "JCL · DB2 · CICS"],
    projetos: [
      {
        nome: "Exemplos por capítulo",
        descricao: "Onze programas compilados com GnuCOBOL, do hello world ao SORT.",
        caminho: "back-end/cobol/exemplos/",
        tecnologias: ["GnuCOBOL 3.2"],
      },
      {
        nome: "Mini projeto 1: Folha de Pagamento",
        descricao: "Batch que calcula horas extras, INSS e IRRF, emite a folha por departamento e gera a remessa do banco.",
        caminho: "projetos/prontos/cobol-folha-pagamento/",
        tecnologias: ["COBOL", "Arquivos", "Relatório"],
      },
      {
        nome: "Mini projeto 2: Processamento Bancário",
        descricao: "Batch noturno de um banco: aplica os movimentos do dia nas contas com balance line e gera extrato e rejeitados.",
        caminho: "projetos/prontos/cobol-processamento-bancario/",
        tecnologias: ["COBOL", "Copybooks", "Balance line"],
      },
    ],
    trechos: [
      {
        titulo: "Tabela Price em um COMPUTE",
        nota: "PMT = PV * i / (1 - (1 + i) ** -n), com ROUNDED cuidando dos centavos.",
        linguagem: "cobol",
        arquivo: "back-end/cobol/exemplos/ex04-financiamento.cbl",
        linhas: [31, 48],
        contem: "COMPUTE WS-PARCELA ROUNDED",
        destaque: true,
      },
    ],
    exemplos: [{ pasta: "back-end/cobol/exemplos/", filtro: /^ex\d+[^/]*\.cbl$/, linguagem: "cobol" }],
  },

  {
    id: "banco-de-dados",
    titulo: "Banco de Dados",
    sigla: "SQL",
    area: "backend",
    subtitulo: "SQL, joins e uma investigação",
    descricao:
      "Modelagem, consultas e relacionamentos em SQL, uma tarefa final que usa consultas para descobrir quem roubou uma carga de vinho e um módulo intermediário com CTEs, window functions, índices e SQL seguro dentro de um programa.",
    destaques: ["JOIN", "GROUP BY", "CTE", "Window functions", "Índices e EXPLAIN", "Transações"],
    projetos: [
      {
        nome: "Tarefa final: o roubo do vinho",
        descricao: "Uma investigação inteira conduzida por consultas SQL, com a explicação de cada passo.",
        caminho: "back-end/banco-de-dados/tarefa_final/tarefa-final-SQL.md",
        tecnologias: ["PostgreSQL", "Postbird"],
      },
    ],
    trechos: [
      {
        titulo: "Quem mais comprou vinho",
        nota: "A consulta que expôs a receptadora: agrupamento, HAVING e um recorte de 6 meses.",
        linguagem: "sql",
        arquivo: "back-end/banco-de-dados/tarefa_final/tarefa-final-SQL.md",
        bloco: 0,
        destaque: true,
      },
      {
        titulo: "IN versus EXISTS",
        nota: "Subquery aninhada: EXISTS para quando basta saber que existe pelo menos uma linha.",
        linguagem: "sql",
        arquivo: "back-end/banco-de-dados/subqueries.md",
        bloco: 2,
      },
      {
        titulo: "Funções de grupo",
        nota: "Agregação com GROUP BY, a base de qualquer relatório.",
        linguagem: "sql",
        arquivo: "back-end/banco-de-dados/funcao-grupo.md",
        bloco: 4,
      },
      {
        titulo: "Top 1 de cada grupo",
        nota: "ROW_NUMBER com PARTITION BY numera dentro de cada categoria; a subquery em volta filtra a posição 1.",
        linguagem: "sql",
        arquivo: "back-end/banco-de-dados/intermediario/02-window-functions.md",
        bloco: 4,
        contem: "PARTITION BY categoria ORDER BY SUM(valor) DESC",
        destaque: true,
      },
      {
        titulo: "CTE recursiva: o organograma",
        nota: "Parte de quem não tem chefe e, a cada rodada, acrescenta quem responde a alguém já encontrado.",
        linguagem: "sql",
        arquivo: "back-end/banco-de-dados/intermediario/01-case-coalesce-e-cte.md",
        bloco: 9,
        contem: "WITH RECURSIVE hierarquia",
      },
    ],
  },

  {
    id: "python",
    titulo: "Python",
    sigla: "PY",
    area: "backend",
    subtitulo: "A linguagem, do print às classes",
    descricao:
      "Python como linguagem de programação: variáveis, condicionais, laços, estruturas de dados, funções, módulos, tratamento de erros, arquivos e classes. Depois, do script ao projeto: ambiente virtual, tipos, dataclasses, geradores, decoradores e testes com pytest.",
    destaques: ["Listas e dicionários", "Funções", "Classes", "Dataclasses", "Geradores e decoradores", "pytest"],
    projetos: [
      {
        nome: "Miau.py (jogo)",
        descricao: "24 fases em que o seu código Python leva o gato até os peixes: for, def, import, while, if, return, listas, dicionários, try/except, classes e recursão.",
        caminho: "jogos/miau-py/",
        tecnologias: ["Python", "Pyodide"],
        demo: "miau-py",
      },
      {
        nome: "To-Do List (terminal)",
        descricao: "Lista de tarefas em Python puro: adicionar, concluir, salvar e carregar de JSON.",
        caminho: "python/todo-list-python.py",
        tecnologias: ["Python"],
      },
      {
        nome: "To-Do List (web)",
        descricao: "A mesma lógica do terminal, agora servida por Flask com templates.",
        caminho: "projetos/exemplos/python-flask-todo-list/app.py",
        tecnologias: ["Python", "Flask"],
      },
      {
        nome: "Controle de gastos (CLI)",
        descricao: "Gastos em CSV com resumo do mês por categoria: pacote em src/, dataclass imutável, Decimal, argparse, mypy --strict e 15 testes com pytest.",
        caminho: "python/do-script-ao-projeto/projeto-gastos/",
        tecnologias: ["Python", "pytest", "uv"],
      },
    ],
    trechos: [
      {
        titulo: "To-Do List em Flask",
        nota: "As mesmas funções do programa de terminal, agora respondendo ao navegador.",
        linguagem: "python",
        arquivo: "projetos/exemplos/python-flask-todo-list/app.py",
        linhas: [27, 51],
        contem: "def adicionar_tarefa",
      },
      {
        titulo: "Controle de gastos: validar o que vem como texto",
        nota: "Um @classmethod converte e valida cada campo, e transforma o erro técnico numa mensagem para quem usa.",
        linguagem: "python",
        arquivo: "python/do-script-ao-projeto/projeto-gastos/src/gastos/modelo.py",
        linhas: [36, 52],
        contem: "def de_textos",
        destaque: true,
      },
    ],
  },

  {
    id: "python-dados",
    titulo: "Python para Dados",
    sigla: "PD",
    area: "dados",
    subtitulo: "pandas, NumPy e análise",
    descricao:
      "Onde o Python vira ferramenta de análise: coletar, tratar e transformar dados com pandas e NumPy, até chegar em gráficos e insights. Os notebooks aparecem com código, saída e gráficos.",
    destaques: ["DataFrames", "Arrays", "Limpeza de dados", "Gráficos", "Insights"],
    projetos: [
      {
        nome: "Mini projeto pandas + NumPy",
        descricao: "Cruzamento de vendas e produtos para responder perguntas de negócio.",
        caminho: "ciencia-de-dados/python-para-dados/desafios/mini-projeto-pandas-numpy/projeto_pandas_np.ipynb",
        tecnologias: ["Jupyter", "pandas", "NumPy"],
      },
      {
        nome: "Desafio TechStore",
        descricao: "Análise de vendas de ponta a ponta: leitura do CSV, receita por produto e gráficos.",
        caminho: "ciencia-de-dados/python-para-dados/desafios/coletando-dados/analise_vendas_techstore.py",
        tecnologias: ["Python", "pandas", "matplotlib"],
      },
      {
        nome: "Desafio Shoply",
        descricao: "Base de pedidos de e-commerce explorada em notebook, do carregamento às conclusões.",
        caminho: "ciencia-de-dados/python-para-dados/desafios/shoply/desafio_de_dados_shoply.ipynb",
        tecnologias: ["Jupyter", "pandas"],
      },
      {
        nome: "Churn de SaaS: dados em insights",
        descricao: "Caso completo com testes estatísticos, regressão e árvores para prever cancelamento.",
        caminho: "ciencia-de-dados/python-para-dados/desafios/transformando-dados-em-insights/gabarito.py",
        tecnologias: ["Python", "scikit-learn"],
      },
    ],
    trechos: [
      {
        titulo: "pandas na prática",
        nota: "Um DataFrame criado a partir de um dicionário de listas, a forma mais comum.",
        linguagem: "python",
        arquivo: "ciencia-de-dados/python-para-dados/resumos/pandas.md",
        bloco: 7,
        contem: "pd.DataFrame",
        destaque: true,
      },
      {
        titulo: "NumPy: arrays de verdade",
        nota: "Operações vetorizadas, o motivo de o NumPy existir.",
        linguagem: "python",
        arquivo: "ciencia-de-dados/python-para-dados/resumos/numpy.md",
        bloco: 11,
        contem: "np.array",
      },
      {
        titulo: "Receita total do TechStore",
        nota: "Leitura do CSV, exploração inicial e a receita total: o começo de toda análise.",
        linguagem: "python",
        arquivo: "ciencia-de-dados/python-para-dados/desafios/coletando-dados/analise_vendas_techstore.py",
        linhas: [10, 41],
        contem: "receita_total",
      },
      {
        titulo: "Limpando uma base de clientes",
        nota: "Valores ausentes preenchidos pela mediana: antes de analisar, é preciso poder confiar no dado.",
        linguagem: "python",
        arquivo: "ciencia-de-dados/python-para-dados/desafios/tratando-dados/tratamento_dados_gabarito.py",
        linhas: [41, 67],
        contem: "fillna(idade_mediana)",
      },
    ],
  },

  {
    id: "sql-dados",
    titulo: "SQL para Dados",
    sigla: "SQ",
    area: "dados",
    subtitulo: "Consultas para análise",
    descricao:
      "SQL do ponto de vista de quem analisa: SELECT e WHERE, bancos relacionais, SQLite dentro do Python e as consultas de exploração (EDA) que antecedem qualquer gráfico.",
    destaques: ["SELECT", "WHERE", "JOIN", "SQLite", "EDA"],
    projetos: [
      {
        nome: "SQLite no Google Colab",
        descricao: "Banco relacional dentro do notebook: criação, queries e JOINs.",
        caminho: "ciencia-de-dados/sql-para-dados/notebooks/Aula 3.10_Usando_SQLite_no_Google_Colab.ipynb",
        tecnologias: ["SQLite", "Python"],
      },
    ],
    trechos: [
      {
        titulo: "SELECT, FROM e WHERE",
        nota: "A anatomia de toda consulta: quais colunas, de qual tabela, filtrando quais linhas.",
        linguagem: "sql",
        arquivo: "ciencia-de-dados/sql-para-dados/sql-queries.md",
        bloco: 1,
        contem: "WHERE",
      },
    ],
  },

  {
    id: "analytics",
    titulo: "Data Analytics",
    sigla: "DA",
    area: "dados",
    subtitulo: "Da pergunta ao insight",
    descricao:
      "A trilha completa de análise de dados: entender o problema, coletar, tratar, explorar e comunicar. Inclui estatística aplicada, hipóteses, KPIs e modelos preditivos.",
    destaques: ["Análise exploratória", "Estatística", "Hipóteses", "KPIs", "Machine Learning"],
    projetos: [],
    trechos: [],
  },

  {
    id: "r",
    titulo: "Ciência de Dados com R",
    sigla: "R",
    area: "dados",
    subtitulo: "Os mesmos conceitos, outra ferramenta",
    descricao:
      "Ciência de dados na linguagem R em doze capítulos com as saídas reais de cada bloco: tipos e estruturas, funções, importação de dados, dplyr e tidyr, ggplot2, estatística, modelos com tidymodels e relatórios em R Markdown e Quarto. Traz também um guia de armadilhas e de R para quem vem do Python, limpeza de dados e os gráficos do R base.",
    destaques: ["Vetores e data frames", "dplyr", "ggplot2", "Testes de hipóteses", "tidymodels"],
    projetos: [
      {
        nome: "Ateliê R (jogo)",
        descricao: "15 fases para aprender gráficos: escreva o código em R, veja o resultado na hora e reproduza o quadro-modelo. Tem modo livre para testar qualquer gráfico.",
        caminho: "jogos/atelie-r/",
        tecnologias: ["R", "WebR"],
        demo: "atelie-r",
      },
      {
        nome: "Lista 01: primeiros passos",
        descricao: "Sete exercícios com variáveis, vetores, data frames prontos do R (iris, women, CO2) e o primeiro gráfico.",
        caminho: "ciencia-de-dados/linguagem-r/exercicios/lista-01-basico.R",
        tecnologias: ["R", "RStudio"],
      },
      {
        nome: "Catálogo musical (Spotify)",
        descricao: "Análise exploratória de 600 sucessos de 2010 a 2019: popularidade, duração e energia por gênero e ao longo dos anos.",
        caminho: "projetos/prontos/r-catalogo-spotify/",
        tecnologias: ["R", "dplyr", "ggplot2"],
      },
      {
        nome: "Arremessos da NBA",
        descricao: "De onde, a que distância e contra quem quatro jogadores acertam mais, com mapa da quadra e intervalos de confiança.",
        caminho: "projetos/prontos/r-arremessos-nba/",
        tecnologias: ["R", "dplyr", "ggplot2"],
      },
    ],
    trechos: [
      {
        titulo: "Filtrando os pares de um vetor",
        nota: "O resto da divisão gera um vetor de TRUE/FALSE, e ele mesmo serve de filtro entre colchetes.",
        linguagem: "r",
        arquivo: "ciencia-de-dados/linguagem-r/exercicios/lista-01-basico.R",
        linhas: [46, 55],
        contem: "numeros %% 2 == 0",
        destaque: true,
      },
      {
        titulo: "Gráfico de dispersão com plot()",
        nota: "Um recorte das linhas do iris e um gráfico com título, rótulos e cor, sem nenhum pacote extra.",
        linguagem: "r",
        arquivo: "ciencia-de-dados/linguagem-r/exercicios/lista-01-basico.R",
        linhas: [72, 84],
        contem: "plot(",
      },
      {
        titulo: "Soma de vetores posição por posição",
        nota: "No R as operações já são vetorizadas: não precisa de laço para somar dois vetores.",
        linguagem: "r",
        arquivo: "ciencia-de-dados/linguagem-r/exercicios/lista-01-basico.R",
        linhas: [91, 99],
        contem: "vetor_a + vetor_b",
      },
      {
        titulo: "Do dado bruto à resposta com dplyr",
        nota: "Qual produto mais rendeu em cada loja e quanto ele pesa na receita: seis verbos encadeados pelo pipe.",
        linguagem: "r",
        arquivo: "ciencia-de-dados/linguagem-r/capitulos/05-dplyr-tidyr.md",
        bloco: 62,
        contem: "slice_max(receita, n = 1, by = loja)",
        destaque: true,
      },
      {
        titulo: "Um gráfico de barras pronto para relatório",
        nota: "ggplot2 em camadas: geometria, escala em reais, títulos e um tema limpo.",
        linguagem: "r",
        arquivo: "ciencia-de-dados/linguagem-r/capitulos/06-ggplot2.md",
        bloco: 14,
        contem: "label_currency",
      },
    ],
  },

  {
    id: "big-data",
    titulo: "Big Data",
    sigla: "BIG",
    area: "dados",
    subtitulo: "Volume, velocidade, variedade",
    descricao:
      "Fundamentos de Big Data: os 5 V's, a natureza dos dados, mineração, o caminho coleta → tratamento → análise e a relação com IA, Machine Learning e Deep Learning.",
    destaques: ["5 V's", "Data Mining", "Pipeline de dados", "IA · ML · DL", "Visualização"],
    projetos: [],
    trechos: [
      {
        titulo: "Do dado bruto ao resultado de negócio",
        nota: "O caminho que um dado percorre até virar decisão: o resumo visual do módulo.",
        linguagem: "texto",
        arquivo: "ciencia-de-dados/big-data/big_data_fundamentos.md",
        bloco: 0,
      },
      {
        titulo: "Hierarquia IA → ML → Deep Learning",
        nota: "Cada camada é um subconjunto da anterior, e não um sinônimo dela.",
        linguagem: "texto",
        arquivo: "ciencia-de-dados/big-data/big_data_fundamentos.md",
        bloco: 2,
      },
      {
        titulo: "Pipeline de visualização de dados",
        nota: "Do ambiente físico até a percepção humana, com retroalimentação.",
        linguagem: "texto",
        arquivo: "ciencia-de-dados/big-data/big_data_fundamentos.md",
        bloco: 3,
      },
    ],
  },

  {
    id: "algoritmos",
    titulo: "Algoritmos",
    sigla: "ALG",
    area: "fundamentos",
    subtitulo: "LeetCode em Java e C++",
    descricao:
      "Problemas clássicos resolvidos e explicados: escolha da estrutura, complexidade e a mesma solução escrita em duas linguagens.",
    destaques: ["Hash map", "Dois ponteiros", "Complexidade", "Java", "C++"],
    projetos: [],
    trechos: [],
    // Aqui não faz sentido escolher a dedo: toda solução resolvida vira um
    // trecho, com o nome do problema tirado do título da seção.
    trechosDeArquivos: [
      { arquivo: "fundamentos/algoritmos/leetcode/solucoes_leetcode.md" },
      { arquivo: "fundamentos/algoritmos/leetcode/solucoes_leetcode_java.md", nota: "Solução em Java" },
    ],
  },

  {
    id: "spring-angular",
    titulo: "Spring Boot + Angular",
    sigla: "SB",
    area: "backend",
    subtitulo: "Quatro sistemas full stack",
    descricao:
      "APIs REST em Spring Boot com front em Angular: uma rede social com JWT, uma biblioteca, um banco digital e um controle de estoque, com regras de negócio no domínio e testes.",
    destaques: ["Spring Boot", "JPA", "Spring Security", "Flyway", "Angular", "JUnit + Mockito"],
    projetos: [
      {
        nome: "Lê+ (biblioteca)",
        descricao: "Livros, usuários, empréstimos, renovações e multas, com as regras dentro das entidades.",
        caminho: "projetos/prontos/spring-angular-biblioteca-lemais/",
        tecnologias: ["Spring Boot", "PostgreSQL", "Flyway", "Angular"],
      },
      {
        nome: "Meu Caixa",
        descricao: "Banco digital: contas com herança e polimorfismo, Pix, investimentos com IR e gráficos de gastos.",
        caminho: "projetos/prontos/spring-angular-meu-caixa/",
        tecnologias: ["Spring Boot", "PostgreSQL", "POO", "Angular"],
      },
      {
        nome: "Kardex",
        descricao: "Estoque com lotes e validade (FEFO/FIFO), histórico imutável, alertas agendados e relatórios em CSV e PDF.",
        caminho: "projetos/prontos/spring-angular-kardex/",
        tecnologias: ["Spring Boot", "MySQL", "Spring Security", "Angular"],
      },
      {
        nome: "Konecta",
        descricao: "Rede social com feed, amizades, chat, comunidades e painel de admin; login com JWT assinado por RSA.",
        caminho: "projetos/prontos/spring-angular-konecta/",
        tecnologias: ["Spring Boot", "PostgreSQL", "JWT", "Angular"],
      },
    ],
    trechos: [
      {
        titulo: "FEFO/FIFO em um Comparator",
        nota: "A ordem de saída dos lotes do Kardex: validade mais próxima primeiro, sem validade por último, empate pela data de entrada.",
        linguagem: "java",
        arquivo: "projetos/prontos/spring-angular-kardex/back/src/main/java/br/com/kardex/domain/Lote.java",
        linhas: [38, 41],
        contem: "ORDEM_DE_SAIDA",
        destaque: true,
      },
      {
        titulo: "Baixa gulosa em vários lotes",
        nota: "A saída percorre os lotes na ordem FEFO e tira de cada um o máximo possível até zerar o que falta.",
        linguagem: "java",
        arquivo: "projetos/prontos/spring-angular-kardex/back/src/main/java/br/com/kardex/domain/Produto.java",
        linhas: [150, 183],
        contem: "falta.min(lote.getSaldo())",
      },
      {
        titulo: "Devolução que pode gerar multa",
        nota: "Modelo rico do Lê+: a entidade fecha o empréstimo, libera o livro e devolve um Optional com a multa.",
        linguagem: "java",
        arquivo: "projetos/prontos/spring-angular-biblioteca-lemais/back/src/main/java/br/com/lemais/domain/Emprestimo.java",
        linhas: [129, 142],
        contem: "public Optional<Multa> devolver",
      },
      {
        titulo: "Travar duas contas sem deadlock",
        nota: "Meu Caixa: SELECT ... FOR UPDATE sempre do menor id para o maior.",
        linguagem: "java",
        arquivo: "projetos/prontos/spring-angular-meu-caixa/back/src/main/java/br/com/meucaixa/service/CarregadorDeContas.java",
        linhas: [32, 42],
        contem: "origemId < destinoId",
      },
      {
        titulo: "Enum como estratégia: IR regressivo",
        nota: "Cada constante implementa o método abstrato do seu jeito.",
        linguagem: "java",
        arquivo: "projetos/prontos/spring-angular-meu-caixa/back/src/main/java/br/com/meucaixa/domain/RegimeTributario.java",
        linhas: [13, 39],
        contem: "public abstract BigDecimal aliquota",
      },
      {
        titulo: "Gerando um JWT no login",
        nota: "Konecta: o id do usuário vai no sub e o papel no scope; o token vale 10 minutos.",
        linguagem: "java",
        arquivo: "projetos/prontos/spring-angular-konecta/api/src/main/java/br/com/konecta/service/auth/LoginService.java",
        linhas: [39, 48],
        contem: "JwtClaimsSet.builder()",
      },
      {
        titulo: "Interceptor que envia o token",
        nota: "Konecta no Angular: o Bearer em toda chamada e volta ao login quando a API responde 401.",
        linguagem: "typescript",
        arquivo: "projetos/prontos/spring-angular-konecta/app/src/app/auth/auth.interceptor.ts",
        linhas: [15, 37],
        contem: "export const authInterceptor",
      },
    ],
  },

  {
    id: "projetos",
    titulo: "Projetos & portfólios",
    sigla: "PRJ",
    area: "extras",
    subtitulo: "Onde tudo se junta",
    descricao:
      "Os projetos maiores: o UniMatrícula, sistema de matrícula em React, e os portfólios que nasceram deste caderno.",
    destaques: ["React", "Express", "TypeScript", "Canvas", "Planejamento"],
    projetos: [
      {
        nome: "UniMatrícula",
        descricao: "Sistema universitário de matrícula e atendimento, com visão de secretaria e de aluno.",
        caminho: "projetos/prontos/unimatricula/",
        tecnologias: ["React", "Bootstrap", "Express"],
      },
      {
        nome: "Caderno & portfólio em React",
        descricao: "Feed com tudo o que foi escrito no repositório, progresso de leitura e projetos no ar.",
        caminho: "projetos/prontos/portfolio/",
        tecnologias: ["React", "TypeScript", "Vite"],
      },
      {
        nome: "Terras Intermédias",
        descricao: "Portfólio em forma de RPG 2D, com menu de jogo e cena desenhada em canvas.",
        caminho: "jogos/terras-intermedias/",
        tecnologias: ["HTML", "CSS", "Canvas"],
        demo: "terras-intermedias",
      },
    ],
    trechos: [],
  },

  {
    id: "espanhol",
    titulo: "Espanhol",
    sigla: "ES",
    area: "idiomas",
    subtitulo: "Gramática do A1 ao B1",
    descricao:
      "Resumos feitos a partir das fichas de aula, com exemplos extras, dicas para quem fala português, exercícios com gabarito e um quiz para praticar.",
    destaques: ["Artigos", "Presente", "Reflexivos", "Gustar", "Passados", "Futuro", "Condicional", "Quiz"],
    projetos: [
      {
        nome: "¡Olé! Quiz de espanhol (jogo)",
        descricao: "107 perguntas de múltipla escolha em 14 temas, com explicação da regra a cada resposta e rodada só com os erros.",
        caminho: "jogos/quiz-espanhol/",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        demo: "quiz-espanhol",
      },
    ],
    trechos: [],
  },
  {
    id: "ingles",
    titulo: "Inglês",
    sigla: "EN",
    area: "idiomas",
    subtitulo: "Do básico ao inglês técnico",
    descricao:
      "Gramática do A1 ao B1 com exemplos, dicas para quem fala português e exercícios com gabarito, terminando no inglês do dia a dia de quem programa: documentação, erros, commits, pull requests e reuniões.",
    destaques: ["To be", "Presente", "Passado", "Futuro", "Modais", "Present perfect", "Condicionais", "Inglês técnico", "Quiz"],
    projetos: [
      {
        nome: "Hello, World! Quiz de inglês (jogo)",
        descricao: "164 perguntas de múltipla escolha em 22 temas, do to be ao inglês técnico, com explicação da regra a cada resposta e rodada só com os erros.",
        caminho: "jogos/quiz-ingles/",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        demo: "quiz-ingles",
      },
    ],
    trechos: [],
  },
];

// ---------------------------------------------------------------------------
// De qual trilha é cada arquivo de estudo (.md e .ipynb)
// A primeira regra que casar com o começo do caminho vence, então as mais
// específicas vêm antes. O terceiro item, opcional, fixa o nome do grupo em
// que esses textos aparecem dentro da trilha.
// ---------------------------------------------------------------------------

const regras = [
  ["python/", "python"],
  ["projetos/exemplos/python-flask-todo-list/", "python", "Projetos"],
  ["ciencia-de-dados/python-para-dados/", "python-dados"],
  ["ciencia-de-dados/sql-para-dados/", "sql-dados"],
  ["ciencia-de-dados/fundamentos/", "analytics"],
  ["ciencia-de-dados/linguagem-r/capitulos/", "r", "Capítulos"],
  ["ciencia-de-dados/linguagem-r/exercicios/", "r", "Exercícios"],
  ["ciencia-de-dados/linguagem-r/", "r"],
  ["projetos/prontos/r-", "r", "Projetos"],
  ["ciencia-de-dados/big-data/", "big-data"],
  ["fundamentos/web/", "fundamentos"],
  ["fundamentos/faculdade/", "fundamentos"],
  ["fundamentos/algoritmos/", "algoritmos"],
  ["front-end/html-css/curso-html/", "html-css"],
  ["projetos/exemplos/html-css/", "html-css", "Projetos"],
  ["jogos/flexbox-miau/", "html-css", "Flexbox Miau"],
  ["jogos/miau-py/", "python", "Miau.py (jogo)"],
  ["jogos/atelie-r/", "r", "Ateliê R (jogo)"],
  ["jogos/cafe-com-bug/", "java", "Café com Bug (jogo)"],
  ["jogos/quiz-espanhol/", "espanhol", "Quiz (jogo)"],
  ["jogos/quiz-ingles/", "ingles", "Quiz (jogo)"],
  ["front-end/javascript/", "javascript"],
  ["projetos/exemplos/javascript/", "javascript", "Projetos"],
  ["front-end/typescript/", "typescript"],
  ["front-end/react/", "react"],
  ["projetos/prontos/react-", "react", "Projetos"],
  ["front-end/nextjs/", "nextjs"],
  ["projetos/prontos/nextjs-", "nextjs", "Projetos"],
  ["front-end/angular/", "angular"],
  ["projetos/prontos/angular-", "angular", "Projetos"],
  ["java/orientacao-a-objetos/OO-by-claude.md", "java", "Resumos"],
  ["java/orientacao-a-objetos/", "java"],
  ["java/fundamentos/", "java"],
  ["projetos/exemplos/java-oo/", "java", "Projetos"],
  ["back-end/banco-de-dados/", "banco-de-dados"],
  ["back-end/go/", "go"],
  ["projetos/prontos/go-", "go", "Projetos"],
  ["back-end/cobol/", "cobol"],
  ["projetos/prontos/cobol-", "cobol", "Projetos"],
  // O quarto item fixa a ordem dos grupos: do projeto mais simples ao mais completo.
  ["projetos/prontos/spring-angular-biblioteca-lemais/", "spring-angular", "Lê+", 10],
  ["projetos/prontos/spring-angular-meu-caixa/", "spring-angular", "Meu Caixa", 11],
  ["projetos/prontos/spring-angular-kardex/", "spring-angular", "Kardex", 12],
  ["projetos/prontos/spring-angular-konecta/", "spring-angular", "Konecta", 13],
  ["projetos/prontos/portfolio/", "projetos", "Caderno & portfólio"],
  ["projetos/prontos/unimatricula/", "projetos", "UniMatrícula"],
  ["idiomas/espanhol/", "espanhol"],
  // Inglês: uma pasta por nível, na ordem de estudo; o README fica na Visão geral.
  ["idiomas/ingles/basico/", "ingles", "Básico (A1)", 10],
  ["idiomas/ingles/pre-intermediario/", "ingles", "Pré-intermediário (A2)", 11],
  ["idiomas/ingles/intermediario/", "ingles", "Intermediário (B1)", 12],
  ["idiomas/ingles/tecnico/", "ingles", "Inglês técnico", 13],
  ["idiomas/ingles/", "ingles"],
];

// Pastas que nunca são lidas. `arquivo/` guarda versões antigas (indexá-las
// mostraria tudo em dobro) e `site/` é o próprio Caderno Tech.
const ignorarPastas = [
  ".git",
  ".claude",
  ".vscode",
  "node_modules",
  ".next",
  ".angular",
  ".vite",
  "dist",
  "build",
  "out",
  "coverage",
  "target",
  "__pycache__",
  ".venv",
  ".pytest_cache",
  "arquivo",
  "site",
];

// Arquivos .md que existem no repositório mas não são material de estudo.
const ignorarArquivos = [
  /(^|\/)AGENTS\.md$/,
  /^projetos\/prontos\/nextjs-blog\/conteudo\//, // posts de exemplo do blog
  /^projetos\/prontos\/react-vscode-portfolio\/src\/assets\//, // textos do próprio portfólio
];

// ---------------------------------------------------------------------------
// Linguagens: a mesma coleção de trechos, vista por linguagem
// ---------------------------------------------------------------------------

const linguagens = [
  {
    id: "javascript",
    nome: "JavaScript",
    sigla: "JS",
    categoria: "web",
    etiqueta: "Dinâmica · Multiparadigma",
    contexto: "ES2024 · navegador e Node",
    destaques: ["Arrays", "Funções puras", "Classes", "Módulos"],
    topicos: ["javascript"],
  },
  {
    id: "typescript",
    nome: "TypeScript",
    sigla: "TS",
    categoria: "web",
    etiqueta: "Tipagem estática",
    contexto: "TypeScript 6 · strict",
    destaques: ["Generics", "Utility types", "Interfaces", "Signals"],
    topicos: ["typescript", "react", "nextjs", "angular", "spring-angular"],
  },
  {
    id: "html",
    nome: "HTML",
    sigla: "HT",
    categoria: "web",
    etiqueta: "Marcação semântica",
    contexto: "HTML5",
    destaques: ["Semântica", "Formulários", "Acessibilidade"],
    topicos: ["html-css"],
  },
  {
    id: "css",
    nome: "CSS",
    sigla: "CS",
    categoria: "web",
    etiqueta: "Layout e estilo",
    contexto: "Flexbox · box model",
    destaques: ["Flexbox", "Seletores", "Position", "Responsivo"],
    topicos: ["html-css"],
  },
  {
    id: "java",
    nome: "Java",
    sigla: "JV",
    categoria: "backend",
    etiqueta: "Orientada a objetos",
    contexto: "Java 25 LTS · Maven · JUnit",
    destaques: ["Records", "Streams", "Interfaces", "sealed"],
    topicos: ["java", "algoritmos", "spring-angular"],
  },
  {
    id: "go",
    nome: "Go",
    sigla: "GO",
    categoria: "backend",
    etiqueta: "Compilada · Concorrente",
    contexto: "Go 1.27",
    destaques: ["Goroutines", "Canais", "Interfaces", "Erros"],
    topicos: ["go"],
  },
  {
    id: "cobol",
    nome: "COBOL",
    sigla: "CB",
    categoria: "backend",
    etiqueta: "Batch · Mainframe",
    contexto: "GnuCOBOL 3.2",
    destaques: ["PIC", "PERFORM", "Arquivos", "Copybooks"],
    topicos: ["cobol"],
  },
  {
    id: "python",
    nome: "Python",
    sigla: "PY",
    categoria: "dados",
    etiqueta: "Multiparadigma · Dados",
    contexto: "Python 3 · pandas · NumPy",
    destaques: ["DataFrames", "List comprehension", "Flask"],
    topicos: ["python", "python-dados", "analytics"],
  },
  {
    id: "r",
    nome: "R",
    sigla: "R",
    categoria: "dados",
    etiqueta: "Estatística · Vetorizada",
    contexto: "R 4 · RStudio · tidyverse",
    destaques: ["Vetores", "dplyr", "ggplot2", "tidymodels"],
    topicos: ["r"],
  },
  {
    id: "sql",
    nome: "SQL",
    sigla: "SQL",
    categoria: "dados",
    etiqueta: "Relacional · Declarativa",
    contexto: "PostgreSQL · SQLite",
    destaques: ["JOIN", "GROUP BY", "Subqueries", "Transações"],
    topicos: ["banco-de-dados", "sql-dados"],
  },
];

const categoriasDeLinguagem = [
  { id: "web", titulo: "Web & front-end" },
  { id: "backend", titulo: "Back-end & sistemas" },
  { id: "dados", titulo: "Ciência de dados" },
];

// ---------------------------------------------------------------------------
// Playground: tudo o que abre e roda dentro do site
// `caminho` aponta para o arquivo .html que entra na moldura.
// ---------------------------------------------------------------------------

const demos = [
  // ----- jogos -----
  {
    id: "flexbox-miau",
    titulo: "Flexbox Miau",
    categoria: "jogo",
    destaque: true,
    descricao:
      "Escreva CSS para levar cada gato até o novelo de lã da mesma cor. São 33 níveis, do justify-content a um desafio final que junta tudo.",
    caminho: "jogos/flexbox-miau/index.html",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    comoUsar: [
      "Digite as propriedades de flexbox no editor: os gatos se movem a cada tecla.",
      "Clique no nome de uma propriedade nas instruções para ver os valores que ela aceita.",
      "Quando todos chegam aos novelos, aperte Enter ou o botão Próximo.",
      "O menu “Nível X de 33” permite pular de nível; o progresso fica salvo no navegador.",
    ],
    leitura: "jogos/flexbox-miau/README.md",
    progresso: { chave: "flexbox-miau:v1", total: 33 },
  },
  {
    id: "miau-py",
    titulo: "Miau.py",
    categoria: "jogo",
    descricao:
      "Escreva Python de verdade para levar o gato até os peixes. São 24 fases, de chamar funções a um labirinto, passando por for, def, import, while, if, return, listas, zip, pilhas, dicionários, comprehensions, lambda, try/except, classes e recursão.",
    caminho: "jogos/miau-py/index.html",
    tecnologias: ["Python", "Pyodide", "JavaScript"],
    comoUsar: [
      "Na primeira vez o Python demora alguns segundos para carregar (cerca de 10 MB, depois fica em cache).",
      "Escreva o código no editor e aperte Rodar ou Ctrl + Enter: o gato faz exatamente o que o código manda.",
      "Algumas fases têm vários mapas e regras (usar for, não usar if...): o código precisa funcionar em todos.",
      "Depois de 3 tentativas aparece o botão Ver uma solução; o progresso fica salvo no navegador.",
    ],
    leitura: "jogos/miau-py/README.md",
    progresso: { chave: "miau-py:v1", total: 24 },
  },
  {
    id: "atelie-r",
    titulo: "Ateliê R",
    categoria: "jogo",
    descricao:
      "Escreva R de verdade e veja o gráfico na hora. São 15 fases para reproduzir quadros-modelo, do primeiro histograma a um painel, passando por densidade, dispersão, jitter, legenda e boxplot, e um modo livre para testar o que quiser.",
    caminho: "jogos/atelie-r/index.html",
    tecnologias: ["R", "WebR", "JavaScript"],
    comoUsar: [
      "Na primeira vez o R demora um pouco para carregar; depois fica em cache.",
      "Escreva o código no editor e aperte Rodar ou Ctrl + Enter: o seu gráfico aparece embaixo do modelo.",
      "O gráfico não precisa ser idêntico: textos e cores são escolha sua. A mensagem diz o que falta.",
      "No menu de fases, a Tela em branco é o modo livre: qualquer código, qualquer gráfico.",
    ],
    leitura: "jogos/atelie-r/README.md",
    progresso: { chave: "atelie-r:v1", total: 15 },
  },
  {
    id: "cafe-com-bug",
    titulo: "Café com Bug",
    categoria: "jogo",
    descricao:
      "30 desafios de Java: adivinhe o que o programa imprime e cace bugs de compilação, de execução e de lógica. Todos os programas foram compilados e executados no Java 17.",
    caminho: "jogos/cafe-com-bug/index.html",
    tecnologias: ["Java", "JavaScript"],
    comoUsar: [
      "Qual é a saída?: escolha exatamente o que o programa imprime.",
      "Caça ao bug: clique na linha do problema e depois escolha o motivo.",
      "Clicar na linha onde o erro aparece, mas que não é a causa, dá uma dica.",
      "Cada resposta traz a explicação; o progresso fica salvo no navegador.",
    ],
    leitura: "jogos/cafe-com-bug/README.md",
    progresso: { chave: "cafe-com-bug:v1", total: 30 },
  },
  {
    id: "quiz-espanhol",
    titulo: "¡Olé! Quiz de espanhol",
    categoria: "jogo",
    descricao:
      "107 perguntas para praticar espanhol: artigos, presente, reflexivos, gustar, os passados, futuro, condicional e falsos amigos.",
    caminho: "jogos/quiz-espanhol/index.html",
    tecnologias: ["Espanhol", "JavaScript"],
    comoUsar: [
      "Marque os temas e escolha 10, 20 ou todas as perguntas.",
      "Responda com o mouse ou com as teclas 1 a 4; Enter passa para a próxima.",
      "Cada resposta mostra a regra; no fim dá para refazer só os erros.",
      "As perguntas que você ainda não acertou entram primeiro; o progresso fica salvo no navegador.",
    ],
    leitura: "jogos/quiz-espanhol/README.md",
    progresso: { chave: "quiz-espanhol:v1", total: 107 },
  },
  {
    id: "quiz-ingles",
    titulo: "Hello, World! Quiz de inglês",
    categoria: "jogo",
    descricao:
      "164 perguntas para praticar inglês do básico ao técnico: to be, tempos verbais, modais, condicionais, voz passiva, phrasal verbs, documentação, commits e reuniões.",
    caminho: "jogos/quiz-ingles/index.html",
    tecnologias: ["Inglês", "JavaScript"],
    comoUsar: [
      "Marque os temas e escolha 10, 20 ou todas as perguntas.",
      "Responda com o mouse ou com as teclas 1 a 4; Enter passa para a próxima.",
      "Cada resposta mostra a regra; no fim dá para refazer só os erros.",
      "As perguntas que você ainda não acertou entram primeiro; o progresso fica salvo no navegador.",
    ],
    leitura: "jogos/quiz-ingles/README.md",
    progresso: { chave: "quiz-ingles:v1", total: 164 },
  },

  // ----- animações e experiências -----
  {
    id: "terras-intermedias",
    titulo: "Terras Intermédias",
    categoria: "animacao",
    descricao: "Meu portfólio em forma de RPG 2D: tela de abertura, menu de jogo e uma cena desenhada em canvas.",
    caminho: "jogos/terras-intermedias/index.html",
    tecnologias: ["Canvas", "CSS", "JavaScript"],
  },
  {
    id: "dragao",
    titulo: "Dragão Interativo",
    categoria: "animacao",
    descricao: "Um dragão de ossos que voa atrás do mouse: uma corrente de nós em que cada vértebra segue a da frente.",
    caminho: "animacoes/dragao/index.html",
    tecnologias: ["Canvas", "JavaScript"],
  },
  {
    id: "gato",
    titulo: "Gato Interativo",
    categoria: "animacao",
    descricao: "Um gato de ossos que anda atrás do mouse e abana a cauda quando fica parado.",
    caminho: "animacoes/gato/index.html",
    tecnologias: ["Canvas", "JavaScript"],
  },
  {
    id: "escorpiao-cursor",
    titulo: "Escorpião Cursor",
    categoria: "animacao",
    descricao: "Uma criatura de esqueleto que persegue o cursor fazendo curvas, com vértebras e costelas que acompanham o corpo.",
    caminho: "animacoes/escorpiao-cursor/index.html",
    tecnologias: ["Canvas", "JavaScript"],
  },
  {
    id: "monstro-eletrico",
    titulo: "Monstro Elétrico",
    categoria: "animacao",
    descricao: "Um núcleo de luz segue o mouse e estica tentáculos de Bézier até as estrelas ao alcance.",
    caminho: "animacoes/monstro-eletrico/index.html",
    tecnologias: ["Canvas", "Curvas de Bézier"],
  },
  {
    id: "boca-submarina",
    titulo: "Boca Submarina",
    categoria: "animacao",
    descricao: "O mar profundo, com neve marinha, peixes e olhos piscando ao longe. Clique para lançar uma onda.",
    caminho: "animacoes/boca-submarina/index.html",
    tecnologias: ["Canvas", "JavaScript"],
  },
  {
    id: "forma-de-vida",
    titulo: "Forma de Vida",
    categoria: "animacao",
    descricao: "Uma criatura de arame que nada no fundo do mar, feita com Three.js.",
    caminho: "animacoes/forma-de-vida/index.html",
    tecnologias: ["Three.js", "WebGL"],
  },
  {
    id: "o-peregrino",
    titulo: "O Peregrino",
    categoria: "animacao",
    descricao: "Uma história em quadrinhos para rolar: cada cena é um palco preso ao topo enquanto a página desce.",
    caminho: "animacoes/peregrino/index.html",
    tecnologias: ["CSS", "Scroll", "SVG"],
  },
  {
    id: "portfolio-gravura",
    titulo: "Portfólio em gravura",
    categoria: "animacao",
    descricao: "Um portfólio montado como página de quadrinhos em nanquim, com cenas presas por ScrollTrigger.",
    caminho: "animacoes/portfolio-gravura/index.html",
    tecnologias: ["GSAP", "ScrollTrigger"],
  },
  {
    id: "lua",
    titulo: "Fases da Lua",
    categoria: "animacao",
    descricao: "A sombra atravessa a lua e desenha cada fase: cheia, minguante, nova, crescente e cheia de novo.",
    caminho: "animacoes/lua/index.html",
    tecnologias: ["GSAP", "CSS"],
  },
  {
    id: "morcego-pixel",
    titulo: "Morcego em pixel art",
    categoria: "animacao",
    descricao: "Cada quadro é desenhado em texto e vira box-shadow: quem anima é o CSS, com steps().",
    caminho: "animacoes/morcego-pixel/index.html",
    tecnologias: ["CSS", "box-shadow"],
  },
  {
    id: "login-luminaria",
    titulo: "Login com luminária",
    categoria: "animacao",
    descricao: "Clique na luminária para acender a sala e revelar o formulário. É só demonstração: nada é enviado.",
    caminho: "animacoes/login-luminaria/index.html",
    tecnologias: ["CSS", "JavaScript"],
  },
  {
    id: "lampada-404",
    titulo: "Página 404 com lâmpada",
    categoria: "animacao",
    descricao: "Página de erro 404 com uma lâmpada e um céu de estrelas feito só com CSS.",
    caminho: "animacoes/lampada-404/index.html",
    tecnologias: ["CSS"],
  },
  {
    id: "planeta",
    titulo: "Planeta em órbita",
    categoria: "animacao",
    descricao: "Um planeta com sombra, animado só com CSS.",
    caminho: "animacoes/planet/index.html",
    tecnologias: ["CSS"],
  },

  // ----- mini-apps -----
  {
    id: "calculadora",
    titulo: "Calculadora",
    categoria: "mini-app",
    descricao: "Calculadora com teclado na tela, DEL e RESET.",
    caminho: "projetos/exemplos/javascript-mini-apps/calculadora/index.html",
    tecnologias: ["JavaScript", "DOM"],
  },
  {
    id: "lista-de-leitura",
    titulo: "Lista de leitura",
    categoria: "mini-app",
    descricao: "Organize livros por status, com busca sem acento e sugestões da Open Library. Tudo fica salvo no navegador.",
    caminho: "front-end/javascript/navegador/projeto-lista-de-leitura/index.html",
    tecnologias: ["JavaScript", "DOM", "fetch", "localStorage"],
    leitura: "front-end/javascript/navegador/projeto-lista-de-leitura/README.md",
  },
  {
    id: "relogio-cronometro",
    titulo: "Relógio & cronômetro",
    categoria: "mini-app",
    descricao: "Relógio digital com cronômetro de iniciar, parar e zerar.",
    caminho: "projetos/exemplos/javascript-mini-apps/relogio-cronometro/index.html",
    tecnologias: ["JavaScript", "setInterval"],
  },
  {
    id: "contador",
    titulo: "Contador",
    categoria: "mini-app",
    descricao: "Aumentar, diminuir e zerar: o primeiro exercício de eventos.",
    caminho: "projetos/exemplos/javascript-mini-apps/contador/index.html",
    tecnologias: ["JavaScript", "DOM"],
  },
  {
    id: "conversor-temperatura",
    titulo: "Conversor de temperatura",
    categoria: "mini-app",
    descricao: "Converte entre Celsius e Fahrenheit a partir de um formulário.",
    caminho: "projetos/exemplos/javascript-mini-apps/conversor-temperatura/index.html",
    tecnologias: ["JavaScript", "Formulários"],
  },
  {
    id: "sorteador",
    titulo: "Sorteador de números",
    categoria: "mini-app",
    descricao: "Sorteia números aleatórios a cada clique.",
    caminho: "projetos/exemplos/javascript-mini-apps/sorteador/index.html",
    tecnologias: ["JavaScript", "Math.random"],
  },

  // ----- páginas -----
  {
    id: "cartao-de-visita",
    titulo: "Cartão de visita",
    categoria: "pagina",
    descricao: "Básico: semântica, box model e estados de link num cartão de apresentação.",
    caminho: "projetos/exemplos/html-css/01-cartao-de-visita/index.html",
    tecnologias: ["HTML", "CSS"],
  },
  {
    id: "receita",
    titulo: "Página de receita",
    categoria: "pagina",
    descricao: "Básico: listas, tabela acessível, contadores do CSS e um bolo desenhado com gradientes.",
    caminho: "projetos/exemplos/html-css/02-receita/index.html",
    tecnologias: ["HTML", "CSS"],
  },
  {
    id: "landing-page",
    titulo: "Landing page responsiva",
    categoria: "pagina",
    descricao: "Intermediário: mobile first, Flexbox, cabeçalho sticky e fonte fluida com clamp().",
    caminho: "projetos/exemplos/html-css/03-landing-page/index.html",
    tecnologias: ["HTML", "CSS", "Flexbox"],
  },
  {
    id: "formulario-inscricao",
    titulo: "Formulário de inscrição",
    categoria: "pagina",
    descricao: "Intermediário: formulário acessível validado só com HTML, :user-invalid e :has().",
    caminho: "projetos/exemplos/html-css/04-formulario-de-inscricao/index.html",
    tecnologias: ["HTML", "CSS", "Formulários"],
  },
  {
    id: "painel-grid",
    titulo: "Painel com CSS Grid",
    categoria: "pagina",
    descricao: "Avançado: grid-template-areas, gráfico e anel feitos em CSS e tema escuro.",
    caminho: "projetos/exemplos/html-css/05-painel-com-grid/index.html",
    tecnologias: ["HTML", "CSS", "Grid"],
  },
  {
    id: "galeria-moderna",
    titulo: "Galeria moderna",
    categoria: "pagina",
    descricao: "Avançado: scroll-snap, container queries, filtro com :has() e lightbox com :target.",
    caminho: "projetos/exemplos/html-css/06-galeria-moderna/index.html",
    tecnologias: ["HTML", "CSS", "Container queries"],
  },
];

const categoriasDeDemo = [
  { id: "jogo", titulo: "Jogos", descricao: "Para jogar aqui mesmo, sem sair do site." },
  { id: "animacao", titulo: "Animações & experiências", descricao: "Canvas, CSS e scroll: mexa o mouse." },
  { id: "mini-app", titulo: "Mini-apps", descricao: "Exercícios de DOM e eventos." },
  { id: "pagina", titulo: "Páginas", descricao: "HTML e CSS construídos do zero." },
];

// ---------------------------------------------------------------------------
// Projetos publicados fora deste repositório (aparecem na trilha "Projetos & portfólios")
// ---------------------------------------------------------------------------

const publicados = [
  {
    nome: "HairDay",
    descricao: "Simulador de agendamento de horários, feito para treinar manipulação de DOM e estado sem framework.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    repositorio: "https://github.com/madilima/hairday",
    site: "http://dayforhair.madu.dev",
  },
  {
    nome: "Convert",
    descricao: "Conversor de moedas estrangeiras para real, com cotação e formatação de valores.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    repositorio: "https://github.com/madilima/convert",
    site: "https://convert.madu.dev",
  },
  {
    nome: "Refund System",
    descricao: "Aplicação de reembolsos com autenticação, criação de pedidos e acompanhamento das respostas.",
    tecnologias: ["TypeScript", "ReactJS", "Tailwind"],
    repositorio: "https://github.com/madilima/refund-system",
    site: "https://refundsystem.madu.dev",
  },
  {
    nome: "VSCode Portfolio",
    descricao: "Meu portfólio pessoal, com a interface inspirada no editor: arquivos, abas e explorador.",
    tecnologias: ["TypeScript", "ReactJS", "Tailwind"],
    repositorio: "https://github.com/madilima/vscode-portfolio",
    site: "https://madu.dev",
  },
  {
    nome: "Refund System — API",
    descricao: "Backend das solicitações de reembolso: envio de comprovantes e retorno das respostas.",
    tecnologias: ["TypeScript", "Node.js", "Express"],
    repositorio: "https://github.com/madilima/refund-system-backend",
    site: null,
  },
  {
    nome: "RocketLog",
    descricao: "API de entregas com perfis de vendedor e cliente, envios e rastreio por status.",
    tecnologias: ["TypeScript", "Node.js", "Express"],
    repositorio: "https://github.com/madilima/rocketlog",
    site: null,
  },
  {
    nome: "Support Ticket",
    descricao: "API de chamados de suporte: abertura, atualização, filtro por status e encerramento.",
    tecnologias: ["JavaScript", "Node.js", "Express"],
    repositorio: "https://github.com/madilima/support-ticket",
    site: null,
  },
  {
    nome: "Gestão de Vagas",
    descricao: "API para criar, atualizar, listar e remover vagas de emprego: o mesmo Java dos projetos de OO, agora com Spring.",
    tecnologias: ["Java", "Spring"],
    repositorio: "https://github.com/madilima/gestao_vagas",
    site: null,
  },
  {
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

module.exports = {
  perfil,
  areas,
  topicos,
  regras,
  ignorarPastas,
  ignorarArquivos,
  linguagens,
  categoriasDeLinguagem,
  demos,
  categoriasDeDemo,
  publicados,
  repositorios,
};
