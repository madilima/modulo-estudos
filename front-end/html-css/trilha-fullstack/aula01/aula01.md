# Aula 1 - HTML/CSS

Resumo dos conteúdos vistos na aula e o exercício de tipos de estilização.

## Sumário

1. [Tags HTML mais usadas](#1-tags-html-mais-usadas)
2. [HTML4 vs HTML5: tags semânticas](#2-html4-vs-html5-tags-semânticas)
3. [Estrutura de uma página com tags semânticas](#3-estrutura-de-uma-página-com-tags-semânticas)
4. [Box Model](#4-box-model)
5. [Combinadores (seletores CSS)](#5-combinadores-seletores-css)
6. [Position](#6-position)
7. [Exercício: tipos de estilização](#7-exercício-tipos-de-estilização)

---

## 1. Tags HTML mais usadas

![Tags HTML](imagens/tags-html.png)

| # | Tag | Para que serve |
|---|-----|----------------|
| 01 | `<h1>` ... `<h6>` | Títulos, do mais importante (`h1`) ao menos importante (`h6`). Já o `<title>` fica dentro do `<head>` e é o texto que aparece na aba do navegador. |
| 02 | `<p>` | Parágrafo de texto. |
| 03 | `<em>` | Dá ênfase a um trecho (por padrão aparece em itálico). |
| 04 | `<ul>` `<ol>` `<li>` | Listas: `ul` é não ordenada (bolinhas), `ol` é ordenada (números) e `li` é cada item. |
| 05 | `<table>` `<tr>` `<th>` `<td>` ... | Tabelas: `tr` é a linha, `th` é a célula de cabeçalho e `td` é a célula comum. `thead`, `tbody` e `tfoot` separam cabeçalho, corpo e rodapé; `caption` é o título da tabela; `colgroup`/`col` estilizam colunas. |
| 06 | `<a>` | Âncora, ou seja, um link. O destino vai no atributo `href`. |
| 07 | `<img>` | Imagem. Usa `src` (caminho da imagem) e `alt` (texto alternativo, importante para acessibilidade). |
| 08 | `<header>` | Cabeçalho da página ou de uma seção. |
| 09 | `<footer>` | Rodapé da página ou de uma seção. |
| 10 | `<div>` | Caixa genérica, sem significado. Serve para agrupar elementos quando nenhuma tag semântica se encaixa. |

```html
<h1>Minha página</h1>
<p>Um parágrafo com <em>ênfase</em>.</p>

<ul>
  <li>Item</li>
  <li>Outro item</li>
</ul>

<table>
  <caption>Notas</caption>
  <thead>
    <tr><th>Aluno</th><th>Nota</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>9</td></tr>
  </tbody>
</table>

<a href="https://developer.mozilla.org">MDN</a>
<img src="foto.png" alt="Descrição da foto">
```

---

## 2. HTML4 vs HTML5: tags semânticas

![HTML4 vs HTML5](imagens/html4-vs-html5.png)

No **HTML4** a página era montada só com `<div>`, e o significado de cada parte ficava nos `id`s e `class`es (`id="header"`, `class="post"`...).

No **HTML5** surgiram as **tags semânticas**, que já dizem o que cada parte é:

| HTML4 | HTML5 |
|-------|-------|
| `<div id="header">` | `<header>` |
| `<div id="sidebar">` | `<nav>` (ou `<aside>`) |
| `<div id="content">` | `<main>` |
| `<div class="post">` | `<article>` |
| `<div id="footer">` | `<footer>` |

Por que usar tags semânticas:

- **Leitura do código:** fica mais fácil entender a estrutura só de olhar.
- **Acessibilidade:** leitores de tela conseguem navegar pelas regiões da página.
- **SEO:** buscadores entendem melhor qual é o conteúdo principal.

---

## 3. Estrutura de uma página com tags semânticas

![Layout semântico](imagens/layout-semantico.png)

Exemplo de como as tags semânticas se organizam numa página:

- `<header>`: topo da página (logo, título).
- `<nav>`: menu de navegação.
- `<main>`: conteúdo principal (só pode ter um por página). Dentro dele:
  - um bloco de conteúdo (como um `<article>`), que pode ter seu **próprio** `<header>` e `<footer>`, além de `<h1>`, `<p>`, `<img>` e `<section>`;
  - uma `<div>` agrupando os `<aside>`: conteúdo lateral, complementar (anúncios, links relacionados).
- `<footer>`: rodapé da página.

```html
<header>Topo do site</header>
<nav>Menu</nav>

<main>
  <article>
    <header>Cabeçalho do artigo</header>
    <h1>Título</h1>
    <p>Texto...</p>
    <img src="imagem.png" alt="Imagem do artigo">
    <section>Uma seção do artigo</section>
    <footer>Rodapé do artigo</footer>
  </article>

  <div>
    <aside>Conteúdo lateral</aside>
    <aside>Outro conteúdo lateral</aside>
  </div>
</main>

<footer>Rodapé do site</footer>
```

> `<header>` e `<footer>` podem aparecer mais de uma vez: um para a página e outros dentro de artigos ou seções.

---

## 4. Box Model

![Box Model](imagens/box-model.png)

Todo elemento HTML é uma **caixa** formada por 4 camadas, de dentro para fora:

1. **Conteúdo:** o texto, a imagem etc. Tamanho definido por `width` e `height`.
2. **Padding:** espaço **interno**, entre o conteúdo e a borda.
3. **Border:** a borda em volta do padding.
4. **Margin:** espaço **externo**, que afasta o elemento dos outros.

Cada camada tem 4 lados: **top**, **right**, **bottom** e **left**.

```css
.caixa {
  width: 200px;
  padding: 16px;            /* todos os lados */
  border: 2px solid purple;
  margin: 10px 20px;        /* top/bottom = 10px, left/right = 20px */
  margin-top: 30px;         /* só um lado */
}
```

Ordem dos valores no atalho: `margin: top right bottom left;` (sentido horário).

> Por padrão, `width` vale só para o conteúdo, então padding e borda **somam** no tamanho final. Com `box-sizing: border-box`, o `width` passa a incluir padding e borda, o que facilita bastante:
>
> ```css
> * { box-sizing: border-box; }
> ```

---

## 5. Combinadores (seletores CSS)

![Combinadores](imagens/combinadores.png)

Combinadores selecionam elementos pela relação entre eles.

### Filhos (`>`)

```css
div > p { color: green; }
```

Seleciona só os `<p>` que são **filhos diretos** da `<div>`. Na imagem, os dois `P` são selecionados, mas os `EM` dentro deles não.

### Descendentes (espaço)

```css
div article { color: green; }
```

Seleciona **todos** os `<article>` dentro da `<div>`, em qualquer nível. Na imagem, o `ARTICLE` que está dentro de outro `ARTICLE` também é selecionado (por isso tem duas setas), enquanto o `P` não, porque não é `article`.

```html
<div>
  <article>          <!-- selecionado -->
    <article></article> <!-- selecionado também (neto da div) -->
  </article>
  <article>          <!-- selecionado -->
    <p></p>          <!-- não é article -->
  </article>
</div>
```

---

## 6. Position

![Position](imagens/position.png)

A propriedade `position` define como o elemento é posicionado. O ícone de setas na imagem indica que, com aquele valor, dá para mover o elemento com `top`, `right`, `bottom` e `left`.

| # | Valor | Como funciona |
|---|-------|---------------|
| 01 | `static` | Padrão. Segue o fluxo normal da página. `top`/`left`/etc. **não** funcionam. |
| 02 | `relative` | Move o elemento em relação à **posição normal dele**. O espaço original continua reservado. |
| 03 | `fixed` | Posicionado em relação à **janela do navegador** (viewport). Continua no mesmo lugar ao rolar a página. Ex.: botão "voltar ao topo". |
| 04 | `absolute` | Posicionado em relação ao **ancestral posicionado mais próximo** (qualquer pai com `position` diferente de `static`). Sai do fluxo normal: os outros elementos ocupam o lugar dele. |
| 05 | `sticky` | Funciona como `relative` até a rolagem chegar no valor definido (ex.: `top: 0`), e aí **gruda** na tela. Ex.: cabeçalho que fica fixo ao rolar. |

```css
.pai {
  position: relative;   /* vira referência para o filho absolute */
}

.filho {
  position: absolute;
  top: 10px;
  right: 10px;          /* canto superior direito do .pai */
}

.menu {
  position: sticky;
  top: 0;               /* gruda no topo ao rolar */
}

.botao-topo {
  position: fixed;
  bottom: 20px;
  right: 20px;          /* sempre no canto da tela */
}
```

> Combinação clássica: pai com `position: relative` e filho com `position: absolute`, para posicionar o filho dentro do pai.

---

## 7. Exercício: tipos de estilização

Estilizar cada seção com um tipo diferente de CSS: inline, interno e externo.

![Modelo do exercício](imagens/exercicio-modelo.webp)

Resolução: [index.html](index.html) e [style.css](style.css).

| Tipo | Onde fica | Exemplo |
|------|-----------|---------|
| **Inline** | No atributo `style` da própria tag | `<section style="color: green;">` |
| **Interno** | Na tag `<style>` dentro do `<head>` | `<style> .interno { color: blue; } </style>` |
| **Externo** | Num arquivo `.css` separado, ligado com `<link>` | `<link rel="stylesheet" href="style.css">` |

O **externo** é o mais recomendado: o mesmo arquivo pode ser usado em várias páginas e separa a estrutura (HTML) da aparência (CSS).

Quando há conflito, o **inline** tem prioridade sobre o interno e o externo. Entre interno e externo (com seletores iguais), vence o que vier **por último** no código.
