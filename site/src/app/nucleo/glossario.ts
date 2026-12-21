/**
 * O vocabulário que o tradutor do Google erra.
 *
 * Ele traduz palavra solta sem saber que o assunto é programação: "Python"
 * virava "Pitón", "Go" virava "Ir" e "TypeScript", "Mecanografiado". São três
 * listas, da mais segura para a mais frouxa:
 *
 *   NOMES     nunca são traduzidos (tecnologias, comandos, nomes próprios)
 *   FRASES    rótulos do site com tradução escrita à mão
 *   CORRECOES consertos no texto que o Google já traduziu
 *
 * Achou uma tradução ruim? Rótulo curto entra em NOMES ou FRASES; palavra
 * errada no meio de uma frase entra em CORRECOES.
 */
export type IdiomaTraduzido = 'en' | 'es';

/** Valem quando o texto inteiro é feito deles: "Go", "#Go", "Go 1.27", "PostgreSQL · SQLite". */
const NOMES = [
  // Linguagens, bibliotecas e ferramentas
  'Python', 'JavaScript', 'TypeScript', 'Java', 'Go', 'COBOL', 'GnuCOBOL', 'SQL', 'HTML', 'CSS', 'C++', 'R',
  'React', 'ReactJS', 'React Router', 'Next.js', 'Angular', 'Angular Material', 'Node.js', 'Node', 'Express', 'Vite',
  'Vitest', 'Jest', 'Zod', 'Tailwind', 'Bootstrap', 'GSAP', 'Three.js', 'WebGL', 'RxJS', 'styled-components',
  'Spring', 'Spring Boot', 'Spring Security', 'Maven', 'JUnit', 'Mockito', 'Flyway', 'JPA', 'JWT', 'LTS',
  'Flask', 'pandas', 'NumPy', 'matplotlib', 'scikit-learn', 'Pyodide', 'Jupyter', 'pytest', 'uv', 'RStudio',
  'tidyverse', 'tidymodels', 'dplyr', 'ggplot2', 'PostgreSQL', 'SQLite', 'MySQL', 'Postbird', 'Git', 'GitHub',
  'LinkedIn', 'LeetCode', 'Markdown', 'Google Colab',
  // Termos que se usam em inglês em qualquer idioma
  'Front-end', 'Back-end', 'Full stack', 'API', 'REST', 'CLI', 'HTTP', 'DOM', 'SEO', 'SVG', 'EDA', 'CTE', 'Canvas',
  'Flexbox', 'Grid', 'Scroll', 'ScrollTrigger', 'Arrays', 'Array', 'Records', 'Streams', 'Signals', 'Signal Forms',
  'Generics', 'Narrowing', 'Utility types', 'List comprehension', 'Goroutines', 'Strategy', 'Map', 'Callback',
  'Callbacks', 'Container queries', 'Reactive Forms', 'Context', 'Cache', 'App Router', 'Server Actions',
  'Server Components', 'Window functions', 'Subqueries', 'Hash map', 'Machine Learning', 'Data Mining',
  'Data Analytics', 'Big Data', 'DataFrames', 'Dataclasses', 'Notebook', 'Notebooks', 'Insights', 'Quiz', 'KPIs',
  'Batch', 'Mainframe', 'Balance line', 'Copybooks', 'box model', 'strict', 'sealed', 'enum',
  // Comandos, funções e palavras reservadas
  'SELECT', 'WHERE', 'JOIN', 'GROUP BY', 'PIC', 'PERFORM', 'COMPUTE', 'JCL', 'DB2', 'CICS', 'fetch', 'localStorage',
  'setInterval', 'Math.random', 'box-shadow', 'node:test', 'net/http', 'useState', 'useEffect', 'useReducer', 'Position',
  'Concat', 'Merge', 'Filter', 'Series', 'Sort Values', 'Enum', 'Head tail shape info describe', 'pd.to_datetime()',
  // Nomes próprios
  'Caderno Tech', 'Maria Pereira', 'Flexbox Miau', 'Miau.py', 'Ateliê R', 'Café com Bug', 'Terras Intermédias', 'Lê+', 'Meu Caixa',
  'Kardex', 'Konecta', 'UniMatrícula', 'Favorite Things', 'VSCode Portfolio',
];

/**
 * Rótulos com tradução própria. Os números viram "#" na chave e voltam na
 * mesma ordem: "8 trechos" usa a linha "# trechos".
 */
const FRASES: Record<string, Record<IdiomaTraduzido, string>> = {
  // Menu e topo
  'Tópicos de Estudo': { en: 'Study Topics', es: 'Temas de estudio' },
  'Meu estudo': { en: 'My study', es: 'Mi estudio' },
  'Linguagens': { en: 'Programming Languages', es: 'Lenguajes' },
  'Snippets & Exemplos': { en: 'Snippets & Examples', es: 'Snippets y ejemplos' },
  'Playground Interativo': { en: 'Interactive Playground', es: 'Playground interactivo' },
  'Laboratório JS': { en: 'JS Lab', es: 'Laboratorio JS' },
  'Bônus: Idiomas': { en: 'Bonus: Languages', es: 'Extra: Idiomas' },
  'Sequência de estudo': { en: 'Study streak', es: 'Racha de estudio' },
  'Buscar textos, trechos, demos…': { en: 'Search texts, snippets, demos…', es: 'Buscar textos, fragmentos, demos…' },

  // Títulos partidos em dois pedaços pela marca-texto
  'Linguagens &': { en: 'Languages &', es: 'Lenguajes y' },
  'ecossistemas': { en: 'ecosystems', es: 'ecosistemas' },
  'Snippets &': { en: 'Snippets &', es: 'Snippets y' },
  'exemplos': { en: 'examples', es: 'ejemplos' },
  'Playground': { en: 'Playground', es: 'Playground' },
  'interativo': { en: 'interactive', es: 'interactivo' },
  'Meu': { en: 'My', es: 'Mi' },
  'estudo': { en: 'study', es: 'estudio' },
  'Bônus:': { en: 'Bonus:', es: 'Extra:' },
  'idiomas': { en: 'languages', es: 'idiomas' },
  'Laboratório de': { en: 'Lab:', es: 'Laboratorio de' },
  'O que vamos estudar hoje,': { en: 'What are we studying today,', es: '¿Qué vamos a estudiar hoy,' },
  'dev?': { en: 'dev?', es: 'dev?' },

  // Trilhas
  'Trilha': { en: 'Track', es: 'Ruta' },
  'Trilhas': { en: 'Tracks', es: 'Rutas' },
  'Trilhas:': { en: 'Tracks:', es: 'Rutas:' },
  'Trilha #': { en: 'Track #', es: 'Ruta #' },
  'Trilhas de estudo': { en: 'Study tracks', es: 'Rutas de estudio' },
  '# trilhas em # áreas': { en: '# tracks in # areas', es: '# rutas en # áreas' },
  'Trilhas em andamento': { en: 'Tracks in progress', es: 'Rutas en curso' },
  '# começadas · # ainda não começadas': { en: '# started · # not started yet', es: '# empezadas · # sin empezar' },
  'Começar trilha': { en: 'Start track', es: 'Empezar ruta' },
  'Continuar trilha': { en: 'Continue track', es: 'Continuar ruta' },
  'Abrir trilha': { en: 'Open track', es: 'Abrir ruta' },
  'Ver todas as trilhas': { en: 'See all tracks', es: 'Ver todas las rutas' },
  'Ver as # trilhas': { en: 'See all # tracks', es: 'Ver las # rutas' },
  'Ver todos os # trechos desta trilha': { en: 'See all # snippets in this track', es: 'Ver los # fragmentos de esta ruta' },
  'Ordem das trilhas': { en: 'Track order', es: 'Orden de las rutas' },
  'Ver por linguagem': { en: 'Browse by programming language', es: 'Ver por lenguaje' },
  'Ver as # de Front-end': { en: 'See all # in Front-end', es: 'Ver las # de Front-end' },
  'Ver as # de Back-end': { en: 'See all # in Back-end', es: 'Ver las # de Back-end' },
  'Ver as # de Ciência de dados': { en: 'See all # in Data science', es: 'Ver las # de Ciencia de datos' },
  'Todas (#)': { en: 'All (#)', es: 'Todas (#)' },
  'Front-end (#)': { en: 'Front-end (#)', es: 'Front-end (#)' },
  'Back-end (#)': { en: 'Back-end (#)', es: 'Back-end (#)' },
  'Web & front-end (#)': { en: 'Web & front-end (#)', es: 'Web y front-end (#)' },
  'Back-end & sistemas (#)': { en: 'Back-end & systems (#)', es: 'Back-end y sistemas (#)' },
  'Fundamentos da Web': { en: 'Web Fundamentals', es: 'Fundamentos de la web' },
  'Java & Orientação a Objetos': { en: 'Java & Object-Oriented Programming', es: 'Java y orientación a objetos' },
  '#Java & Orientação a Objetos': { en: '#Java & Object-Oriented Programming', es: '#Java y orientación a objetos' },
  'Banco de Dados': { en: 'Databases', es: 'Bases de datos' },
  '#Banco de Dados': { en: '#Databases', es: '#Bases de datos' },
  'Python para Dados': { en: 'Python for Data', es: 'Python para datos' },
  '#Python para Dados': { en: '#Python for Data', es: '#Python para datos' },
  'SQL para Dados': { en: 'SQL for Data', es: 'SQL para datos' },
  '#SQL para Dados': { en: '#SQL for Data', es: '#SQL para datos' },
  'Ciência de Dados com R': { en: 'Data Science with R', es: 'Ciencia de datos con R' },
  '#Ciência de Dados com R': { en: '#Data Science with R', es: '#Ciencia de datos con R' },
  'HTML & CSS': { en: 'HTML & CSS', es: 'HTML y CSS' },
  '#HTML & CSS': { en: '#HTML & CSS', es: '#HTML y CSS' },
  'O batch que move os bancos': { en: 'The batch jobs that run the banks', es: 'El batch que mueve a los bancos' },
  '· O batch que move os bancos': { en: '· The batch jobs that run the banks', es: '· El batch que mueve a los bancos' },
  'JavaScript com contrato': { en: 'JavaScript with a contract', es: 'JavaScript con contrato' },
  '· JavaScript com contrato': { en: '· JavaScript with a contract', es: '· JavaScript con contrato' },
  '· Simples, compilado e concorrente': { en: '· Simple, compiled and concurrent', es: '· Simple, compilado y concurrente' },
  '· LeetCode em Java e C++': { en: '· LeetCode in Java and C++', es: '· LeetCode en Java y C++' },

  // Linguagens de programação
  '# linguagens': { en: '# programming languages', es: '# lenguajes' },
  'Linguagem': { en: 'Programming language', es: 'Lenguaje' },
  'Filtrar linguagens': { en: 'Filter languages', es: 'Filtrar lenguajes' },
  'Índice de linguagens': { en: 'Language index', es: 'Índice de lenguajes' },
  'limpa': { en: 'clears', es: 'limpia' },
  'Catálogo': { en: 'Catalog', es: 'Catálogo' },
  '● Referência · código real do repositório': { en: '● Reference · real code from the repository', es: '● Referencia · código real del repositorio' },
  'Dinâmica · Multiparadigma': { en: 'Dynamic · Multi-paradigm', es: 'Dinámico · Multiparadigma' },
  'Compilada · Concorrente': { en: 'Compiled · Concurrent', es: 'Compilado · Concurrente' },
  'Estatística · Vetorizada': { en: 'Statistical · Vectorized', es: 'Estadístico · Vectorizado' },
  'Marcação semântica': { en: 'Semantic markup', es: 'Marcado semántico' },
  'Unions discriminadas': { en: 'Discriminated unions', es: 'Uniones discriminadas' },
  'Slices e maps': { en: 'Slices and maps', es: 'Slices y maps' },
  'Concorrência': { en: 'Concurrency', es: 'Concurrencia' },
  '#. Concorrência': { en: '#. Concurrency', es: '#. Concurrencia' },
  'Responsivo': { en: 'Responsive', es: 'Responsivo' },
  'Transações': { en: 'Transactions', es: 'Transacciones' },
  'Abrir o playground': { en: 'Open the playground', es: 'Abrir el playground' },
  'Laboratório de JavaScript': { en: 'JavaScript Lab', es: 'Laboratorio de JavaScript' },
  'Explorar JavaScript': { en: 'Explore JavaScript', es: 'Explorar JavaScript' },
  'Explorar TypeScript': { en: 'Explore TypeScript', es: 'Explorar TypeScript' },
  'Explorar HTML': { en: 'Explore HTML', es: 'Explorar HTML' },
  'Explorar CSS': { en: 'Explore CSS', es: 'Explorar CSS' },
  'Explorar Java': { en: 'Explore Java', es: 'Explorar Java' },
  'Explorar Go': { en: 'Explore Go', es: 'Explorar Go' },
  'Explorar COBOL': { en: 'Explore COBOL', es: 'Explorar COBOL' },
  'Explorar Python': { en: 'Explore Python', es: 'Explorar Python' },
  'Explorar R': { en: 'Explore R', es: 'Explorar R' },
  'Explorar SQL': { en: 'Explore SQL', es: 'Explorar SQL' },

  // Trechos de código
  '# trecho': { en: '# snippet', es: '# fragmento' },
  '# trechos': { en: '# snippets', es: '# fragmentos' },
  '# trechos de código': { en: '# code snippets', es: '# fragmentos de código' },
  '# trechos catalogados': { en: '# snippets in the catalog', es: '# fragmentos catalogados' },
  'Trechos de código': { en: 'Code snippets', es: 'Fragmentos de código' },
  'Ver nos snippets': { en: 'See in snippets', es: 'Ver en snippets' },
  'Recortado do repositório': { en: 'Taken from the repository', es: 'Extraído del repositorio' },
  'Super Array: push e pop na mão': { en: 'Super Array: push and pop by hand', es: 'Super Array: push y pop a mano' },
  'Validar CPF: o padrão valor, error': { en: 'Validating a CPF: the value, error pattern', es: 'Validar CPF: el patrón valor, error' },
  'Tabela Price em um COMPUTE': { en: 'Price amortization table in one COMPUTE', es: 'Tabla Price en un COMPUTE' },
  'Quem mais comprou vinho': { en: 'Who bought the most wine', es: 'Quién compró más vino' },
  'Union discriminada com checagem de exaustividade': { en: 'Discriminated union with exhaustiveness checking', es: 'Unión discriminada con comprobación de exhaustividad' },
  'Cartões responsivos sem media query': { en: 'Responsive cards without media queries', es: 'Tarjetas responsivas sin media queries' },
  'Layout de painel com grid-template-areas': { en: 'Dashboard layout with grid-template-areas', es: 'Diseño de panel con grid-template-areas' },
  'Layout de painel com grid-templat…': { en: 'Dashboard layout with grid-templat…', es: 'Diseño de panel con grid-templat…' },
  'Flexbox Miau: os gatos pulam em onda': { en: 'Flexbox Miau: the cats jump in a wave', es: 'Flexbox Miau: los gatos saltan en ola' },
  'Poke: evoluir sem mutar': { en: 'Poke: evolving without mutating', es: 'Poke: evolucionar sin mutar' },
  'Salvar': { en: 'Save', es: 'Guardar' },
  'Limpar console': { en: 'Clear console', es: 'Limpiar consola' },
  'Próxima': { en: 'Next', es: 'Siguiente' },

  // Playground e laboratório
  'No ar agora': { en: 'Live now', es: 'Disponible ahora' },
  '# demos': { en: '# demos', es: '# demos' },
  'Mini-apps': { en: 'Mini-apps', es: 'Mini-apps' },
  'Mini-apps (#)': { en: 'Mini-apps (#)', es: 'Mini-apps (#)' },
  'Canvas, CSS e scroll: mexa o mouse.': { en: 'Canvas, CSS and scroll: move your mouse.', es: 'Canvas, CSS y scroll: mueve el ratón.' },
  'Boca Submarina': { en: 'Underwater Mouth', es: 'Boca submarina' },
  'Forma de Vida': { en: 'Life Form', es: 'Forma de vida' },
  'Login com luminária': { en: 'Login with a lamp', es: 'Login con lámpara' },
  'Página 404 com lâmpada': { en: '404 page with a light bulb', es: 'Página 404 con bombilla' },
  'Página # com lâmpada': { en: '# page with a light bulb', es: 'Página # con bombilla' },
  'Contador': { en: 'Counter', es: 'Contador' },
  'Relógio & cronômetro': { en: 'Clock & stopwatch', es: 'Reloj y cronómetro' },
  'Landing page responsiva': { en: 'Responsive landing page', es: 'Landing page responsiva' },
  'Painel com CSS Grid': { en: 'Dashboard with CSS Grid', es: 'Panel con CSS Grid' },
  'No editor agora': { en: 'In the editor now', es: 'En el editor ahora' },
  'Roda no seu navegador': { en: 'Runs in your browser', es: 'Se ejecuta en tu navegador' },
  'roda ·': { en: 'runs ·', es: 'ejecuta ·' },
  'indenta': { en: 'indents', es: 'indenta' },
  'Experimente': { en: 'Try it', es: 'Pruébalo' },
  'Repetição e Switch': { en: 'Loops and switch', es: 'Bucles y switch' },
  'Estrutura while': { en: 'while loop', es: 'Estructura while' },
  'Estrutura do while': { en: 'do while loop', es: 'Estructura do while' },
  'Estrutura switch': { en: 'switch statement', es: 'Estructura switch' },
  'Arrow function': { en: 'Arrow function', es: 'Arrow function' },
  'Apply e Map': { en: 'Apply and Map', es: 'Apply y Map' },

  // Meu estudo e página inicial
  '● Só seu · fica salvo neste navegador': { en: '● Only yours · saved in this browser', es: '● Solo tuyo · se guarda en este navegador' },
  '# lidos': { en: '# read', es: '# leídos' },
  '#/# lidos': { en: '#/# read', es: '#/# leídos' },
  '# de # lidos': { en: '# of # read', es: '# de # leídos' },
  '# de # já lidos': { en: '# of # already read', es: '# de # ya leídos' },
  '# lidos no total': { en: '# read in total', es: '# leídos en total' },
  'de #': { en: 'of #', es: 'de #' },
  'Sequência': { en: 'Streak', es: 'Racha' },
  'seguidos com leitura': { en: 'in a row with reading', es: 'seguidos con lectura' },
  'maior sequência': { en: 'longest streak', es: 'racha más larga' },
  'Recorde': { en: 'Record', es: 'Récord' },
  'pela estimativa dos textos': { en: 'based on estimated reading times', es: 'según la estimación de los textos' },
  'Meta da semana': { en: 'Weekly goal', es: 'Meta de la semana' },
  '# de # textos nos últimos # dias': { en: '# of # texts in the last # days', es: '# de # textos en los últimos # días' },
  'seg': { en: 'Mon', es: 'lun' },
  'ter': { en: 'Tue', es: 'mar' },
  'qua': { en: 'Wed', es: 'mié' },
  'qui': { en: 'Thu', es: 'jue' },
  'sex': { en: 'Fri', es: 'vie' },
  'sáb': { en: 'Sat', es: 'sáb' },
  'dom': { en: 'Sun', es: 'dom' },
  'Cópia de segurança': { en: 'Backup', es: 'Copia de seguridad' },
  'Abertos por último': { en: 'Recently opened', es: 'Abiertos recientemente' },
  'Acervo': { en: 'Collection', es: 'Acervo' },
  'Trechos recortados dos arquivos reais': { en: 'Snippets taken from the real files', es: 'Fragmentos extraídos de los archivos reales' },
  '# projetos e # demos que rodam aqui': { en: '# projects and # demos that run here', es: '# proyectos y # demos que se ejecutan aquí' },
  'Limpeza e tratamento da base Churn': { en: 'Cleaning and preparing the Churn dataset', es: 'Limpieza y tratamiento de la base Churn' },
  'Desenvolvedora de Software': { en: 'Software Developer', es: 'Desarrolladora de software' },
  'Portfólio': { en: 'Portfolio', es: 'Portafolio' },
  '© # Maria Eduarda Lima Pereira · feito em Angular': { en: '© # Maria Eduarda Lima Pereira · made with Angular', es: '© # Maria Eduarda Lima Pereira · hecho con Angular' },

  // Idiomas
  '● Bônus · além da programação': { en: '● Bonus · beyond programming', es: '● Extra · más allá de la programación' },
  'Neste bônus': { en: 'In this bonus', es: 'En este extra' },
  'Jogar o quiz': { en: 'Play the quiz', es: 'Jugar al quiz' },
  '¡Olé! Quiz de espanhol': { en: '¡Olé! Spanish quiz', es: '¡Olé! Quiz de español' },
  'Hello, World! Quiz de inglês': { en: 'Hello, World! English quiz', es: 'Hello, World! Quiz de inglés' },

  // Títulos de textos e cabeçalhos de tabela
  'Marco': { en: 'Milestone', es: 'Hito' },
  '#. Unions e narrowing': { en: '#. Unions and narrowing', es: '#. Unions y narrowing' },
  '#. Generics': { en: '#. Generics', es: '#. Generics' },
  '#. Arrays, slices e maps': { en: '#. Arrays, slices and maps', es: '#. Arrays, slices y maps' },
  'Mini Projeto #: API REST de Biblioteca': { en: 'Mini Project #: Library REST API', es: 'Miniproyecto #: API REST de biblioteca' },
  'Mini projeto #: API REST de Biblioteca': { en: 'Mini project #: Library REST API', es: 'Miniproyecto #: API REST de biblioteca' },
};

/** Só entram palavras que, num caderno de programação, não têm outro sentido. */
const CORRECOES: Record<IdiomaTraduzido, [RegExp, string][]> = {
  es: [
    [/Pitón/g, 'Python'],
    [/Mecanografiado/g, 'TypeScript'],
    [/Siguiente\.js/g, 'Next.js'],
    // Só onde não há dúvida: "ir" também é verbo, inclusive nas aulas de espanhol.
    [/\bIr(?= es difícil| \d)/g, 'Go'],
    [/Reaccionar(?! (?:a|al|ante)\b)/g, 'React'],
    [/Flexbox Meow/g, 'Flexbox Miau'],
    [/Meow\.py/g, 'Miau.py'],
    [/Café con bicho/gi, 'Café com Bug'],
    [/María (Pereira|Eduarda)/g, 'Maria $1'],
    [/Cuaderno de tecnología/gi, 'Caderno Tech'],
    [/parque infantil|patio de recreo/gi, 'playground'],
    [/medicamentos genéricos/gi, 'genéricos'],
    [/computadoras portátiles/gi, 'notebooks'],
    [/computadora portátil/gi, 'notebook'],
    [/\blos sindicatos\b/gi, 'las uniones'],
    [/\bsindicatos\b/gi, 'uniones'],
    [/base de la mantequera/gi, 'base Churn'],
    // "Concorrência"; "competencia en SQL" é competência mesmo.
    [/\bCompetencia\b(?! en\b)/g, 'Concurrencia'],
    [/\bcompetencia\b(?! en\b)/g, 'concurrencia'],
  ],
  en: [
    [/Flexbox Meow/g, 'Flexbox Miau'],
    [/Meow\.py/g, 'Miau.py'],
    [/Coffee with (?:a )?Bug/gi, 'Café com Bug'],
    [/Tech Notebook/g, 'Caderno Tech'],
    [/\blaptops\b/g, 'notebooks'],
    [/\bCompetition\b/g, 'Concurrency'],
    [/\bcompetition\b/g, 'concurrency'],
  ],
};

const escaparRegex = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Do maior para o menor, senão "Java" casaria dentro de "JavaScript". */
const RE_NOMES = new RegExp(
  '(?<![\\p{L}\\p{N}_])(?:' +
    [...NOMES].sort((a, b) => b.length - a.length).map(escaparRegex).join('|') +
    ')(?![\\p{L}\\p{N}_])',
  'gu',
);

/** Caminho do repositório ou nome de arquivo: "back-end/go/exemplos/", "nivel-07.css". */
const RE_ARQUIVO = /^(?=\S*(?:\/\S*\/|\.[a-z]{2,5}$))[^\s:]+$/;

const RE_NUMERO = /\d+(?:[.,]\d+)*/g;

/**
 * O que mostrar no lugar de `texto`, ou null quando o tradutor pode cuidar
 * dele. Receber o próprio texto de volta quer dizer "não traduza".
 */
export function traduzirTermo(texto: string, idioma: IdiomaTraduzido): string | null {
  const limpo = texto.replace(/\s+/g, ' ').trim();
  if (!/\p{L}/u.test(limpo)) return null;

  const frase = Object.hasOwn(FRASES, limpo) ? limpo : limpo.replace(RE_NUMERO, '#');
  if (Object.hasOwn(FRASES, frase)) {
    const numeros = frase === limpo ? [] : (limpo.match(RE_NUMERO) ?? []);
    return FRASES[frase][idioma].replace(/#/g, (marca) => numeros.shift() ?? marca);
  }

  if (RE_ARQUIVO.test(limpo)) return limpo;
  return /\p{L}/u.test(limpo.replace(RE_NOMES, '')) ? null : limpo;
}

/** Conserta o que o Google já traduziu. */
export function corrigir(texto: string, idioma: IdiomaTraduzido): string {
  return CORRECOES[idioma].reduce((atual, [errado, certo]) => atual.replace(errado, certo), texto);
}
