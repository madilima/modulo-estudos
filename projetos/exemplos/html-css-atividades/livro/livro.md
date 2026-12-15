# 📚 Exercício do Livro

---

## Observações

- Testem o código usando apenas o **Google Chrome**.
- Não precisa tentar entender o que foi feito na base (mas se quiser, *go ahead*).
- Bote o CSS que vocês criarem em um **arquivo separado** (facilitei pra vocês, facilitem pra mim).
- Não me faça gambiarra. A cada `!important`, um dedo será cortado.
- O texto está logo abaixo.

---

## Texto

```txt
Hypertext Markup Language (HTML) is the standard markup language for creating web pages and web applications. With Cascading Style Sheets (CSS) and Javascript it forms a triad of cornerstone technologies for the World Wide Web.
HTML elements are the building blocks of HTML pages. With HTML constructs, images and other objects, such as interactive forms, may be embedded into the rendered page. It provides a means to create structured documents by denoting structural semantics for text such as headings, paragraphs, lists, links, quotes and other itens. HTML elements are delineated by tags, written using angle brackets. Tags such as <img> and  introduce content into the page directly. Others such as <p>...</p> surround and provide information about document text and may include other tags as sub-elements. Browsers do not display the HTML tags, but use them to interpret the content of the page.
HTML can embed programs written in a scripting language such as Javascript which affect the behavior and content of web pages. Inclusion of CSS defines the look and layout of content. The World Wide Web Consortium (W3C), maintener of both the HTML and the CSS standards, has encouraged the use of CSS over explicit presentational HTML since 1997.
In 1980, physicist Tim Berners-Lee, a contractor at CERN, proposed and prototyped ENQUIRE, a system for CERN researchers to use and share documents. In 1989, Berners-Lee wrote a memo proposing an Internet-based hypertext system. Berners-Lee specified HTML and wrote the browser and server software in late 1990. That year, Berners-Lee and CERN data systems engineer Robert Cailliau collaborated on a joint request for funding, but the project was not formally adopted by CERN. In his personal notes from 1990 he listed "some of the many areas in which hypertext is used" and put an encyclopedia first.
After the HTML and HTML+ draft expired in early 1994, the IETF created an HTML Working Group, which in 1995 completed "HTML 2.0", the first HTML specification intended to be treated as a standard against which future implementations should be based.
HTML versions timeline:
November 25, 1995: RFC 1867 (form-based file upload)
May 1996: RFC 1942 (tables)
August 1996: RFC 1980 (client-side image maps)
January 1997: RFC 2070 (internationalization)
Some cool stuff
"What if highlighting the text actually looked like a highlighter? "
"What if I wanted it to be pink ?"
" Blue?"
" Green?"
" Orange?"
"What if I found a typo and wanted to make a correction ?"
"What if I was viewing this on mobile—"
```

---

## Estrutura de diretórios ideal

```text
│   README.md
│   required_pages.txt
│   package.json
│   package-lock.json
│
├───pages
│       index.html
│       styles.css
│
├───img
│       (imagens exportadas do Figma)
│
├───prints
│       index.png
│
├───scripts
│       visual-test.mjs
│
└───.gitea
    └───workflows
            ci.yaml
```

---

## Orientação da pipeline (não apagar)

Repositório de template para projetos em HTML e CSS com validação visual automática na CI.

### Arquivos protegidos

Não modifique os arquivos listados abaixo. Eles fazem parte da validação automática da entrega (CI):

- `required_pages.txt`
- `prints/`
- `scripts/visual-test.mjs`
- `package.json` / `package-lock.json`
- `.gitea/workflows/ci.yaml`

A base da tela (`pages/index.html` e `pages/styles.css`) já está pronta. O aluno deve implementar o corpo da página (conteúdo dentro de `<article>`) e o CSS correspondente em arquivo separado.

### Páginas obrigatórias

As rotas esperadas ficam em `required_pages.txt` (uma por linha). A pipeline compara cada página com a print de referência em `prints/`.

| Rota em `required_pages.txt` | Arquivo HTML (primeiro encontrado) | Print de referência |
| --- | --- | --- |
| `/` | `index.html`, `src/index.html` ou `pages/index.html` | `prints/index.png` |

- A busca do HTML ocorre nesta ordem: raiz do projeto → `src/` → `pages/`.
- Linhas vazias e comentários (`# ...`) são ignorados.

### Validação visual

A CI:

1. Serve o projeto HTML/CSS localmente.
2. Abre cada rota no Chromium usando as dimensões da print de referência como viewport.
3. Captura a página e compara com a print em `prints/`.
4. Aprova se o score de similaridade for **≥ 80%**.

Como o viewport da captura vem da print, as duas imagens têm sempre o mesmo tamanho. Ainda assim, a comparação tolera diferenças de tamanho de até 40% em cada dimensão: nesse caso a área comum é comparada e a diferença entra como penalidade proporcional no score.

> Similaridade = 1 - (pixels diferentes / pixels comparados), com tolerância a pequenas diferenças de antialiasing e de cor.

Em caso de falha, o artefato `visual-results/` contém as capturas `*.actual.png` e os diffs `*.diff.png`.

### Execução local (diagnóstico)

```bash
npm ci
npx playwright install chromium
npm run test:visual
```
