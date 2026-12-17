# Caderno Tech

O meu caderno de estudos: resumos escritos com as minhas palavras, código que
roda e projetos com teste — do HTML ao COBOL, passando por ciência de dados.

Tudo isso vira um site, o **Caderno Tech**, feito em Angular, que mora em
[`site/`](site/README.md).

**Acesse o site: <https://madilima.github.io/modulo-estudos/>**

Ele é publicado no GitHub Pages sozinho, a cada push na `main`. Para rodar na
sua máquina:

```bash
npm install
```

```bash
npm start
```

Depois acesse <http://localhost:4210/>.

## Como o repositório está organizado

As pastas são separadas **por utilidade**. Cada linguagem tem a sua pasta de
estudo (textos, notebooks e exemplos curtos), e os projetos de verdade moram
todos juntos em `projetos/`.

```
modulo-estudos/
├── site/                     Caderno Tech, o site (Angular) — veja site/README.md
│
├── ciencia-de-dados/         Dados, do conceito à análise
│   ├── fundamentos/          estatística, KPIs, hipóteses, machine learning, cloud
│   ├── python-para-dados/    pandas, NumPy, coletar/tratar/transformar dados, desafios
│   ├── sql-para-dados/       consultas para análise, SQLite no Python, EDA
│   ├── linguagem-r/          ciência de dados com R (capítulos, exercícios, dados)
│   └── big-data/
│
├── python/                   Python, a linguagem
│   ├── fundamentos/  estrutura-de-dados/  funcoes-e-modulos/  intermediario/
│   ├── resumos/
│   └── desafios/
│
├── java/                     Java
│   ├── fundamentos/          os 12 capítulos + exemplos (Java 25, Maven, JUnit)
│   ├── orientacao-a-objetos/ as aulas 1–20 de OO e o resumo
│   └── spring-boot/          Java com Spring Boot (repositório do curso, à parte)
│
├── front-end/
│   ├── html-css/             curso de HTML e a trilha fullstack
│   ├── javascript/
│   ├── typescript/
│   ├── angular/  react/  nextjs/   capítulos + a pasta exemplos/ de cada um
│
├── back-end/
│   ├── go/  cobol/           capítulos + exemplos/
│   └── banco-de-dados/       SQL: modelagem, joins, subqueries e a tarefa final
│
├── fundamentos/
│   ├── web/                  como a web funciona, Git, terminal, conceitos
│   ├── algoritmos/leetcode/
│   └── faculdade/            revisões e questionários
│
├── projetos/
│   ├── prontos/              projetos completos (Angular, React, Next.js, Go, COBOL,
│   │                         Spring Boot + Angular, portfólios e UniMatrícula);
│   │                         cada um com README e, quando
│   │                         há, um ESTUDO.md (guia de estudo do projeto)
│   └── exemplos/             projetos de exercício (Java OO, JavaScript, mini-apps,
│                             páginas HTML/CSS, To-Do em Flask)
│
├── jogos/                    os jogos do site: Flexbox Miau (CSS), Miau.py (Python),
│                             Café com Bug (Java), Adivinhe o número,
│                             Terras Intermédias
├── animacoes/                as animações em CSS/canvas do playground
├── idiomas/espanhol/
└── arquivo/                  versões antigas, guardadas só para consulta
```

## Onde cada coisa aparece no site

| Pasta | Trilha no Caderno Tech |
|-------|------------------------|
| `ciencia-de-dados/fundamentos/` | Data Analytics |
| `ciencia-de-dados/python-para-dados/` | Python para Dados |
| `ciencia-de-dados/sql-para-dados/` | SQL para Dados |
| `ciencia-de-dados/linguagem-r/` | Ciência de Dados com R |
| `python/` | Python |
| `java/fundamentos/`, `java/orientacao-a-objetos/` | Java & Orientação a Objetos |
| `front-end/*`, `back-end/*` | uma trilha por linguagem |
| `projetos/prontos/<tecnologia>-*` | na seção "Projetos" da trilha da tecnologia |
| `projetos/prontos/spring-angular-*` | Spring Boot + Angular (Konecta, Lê+, Meu Caixa, Kardex) |
| `jogos/`, `animacoes/`, `projetos/exemplos/javascript-mini-apps/` | Playground (rodam dentro do site) |

Um `.md` ou `.ipynb` novo entra no site sozinho: basta ele estar numa dessas
pastas e rodar `npm run dados`. A regra de qual pasta vai para qual trilha está
em [`site/ferramentas/manifesto.js`](site/ferramentas/manifesto.js).

> `java/spring-boot/modulo-java/` é um repositório Git próprio (o do
> curso, com remoto próprio). Ele mora aqui dentro, mas não é versionado por
> este repositório (está no `.gitignore`) e não entra no site.
