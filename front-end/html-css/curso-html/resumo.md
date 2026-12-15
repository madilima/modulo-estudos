# Resumo HTML + CSS — Respostas Diretas

Guia de consulta rápida. Cada tópico responde três perguntas: **O que é**, **Como usa**, **Por que usa**.

---

## Sumário

1. [Fundamentos do HTML](#1-fundamentos-do-html)
2. [Tags de conteúdo](#2-tags-de-conteúdo)
3. [Links, imagens e mídia](#3-links-imagens-e-mídia)
4. [Listas e tabelas](#4-listas-e-tabelas)
5. [HTML semântico](#5-html-semântico)
6. [Formulários](#6-formulários)
7. [Fundamentos do CSS](#7-fundamentos-do-css)
8. [Seletores](#8-seletores)
9. [Cascata, herança e especificidade](#9-cascata-herança-e-especificidade)
10. [Box Model](#10-box-model)
11. [Display](#11-display)
12. [Flexbox](#12-flexbox)
13. [Grid](#13-grid)
14. [Position e Z-Index](#14-position-e-z-index)
15. [Técnica Container](#15-técnica-container)
16. [Pseudo-classes e pseudo-elementos](#16-pseudo-classes-e-pseudo-elementos)
17. [Transições](#17-transições)
18. [Responsividade](#18-responsividade)
19. [Unidades de medida](#19-unidades-de-medida)
20. [Cores](#20-cores)
21. [Tipografia](#21-tipografia)
22. [Acessibilidade](#22-acessibilidade)
23. [Boas práticas e erros comuns](#23-boas-práticas-e-erros-comuns)
24. [Checklist final](#24-checklist-final)

---

## 1. Fundamentos do HTML

### HTML

- **O que é:** *HyperText Markup Language*. Linguagem de **marcação** (não de programação) que define a **estrutura e o significado** do conteúdo de uma página.
- **Como usa:** escreve tags em um arquivo `.html` e abre no navegador.
- **Por que usa:** o navegador precisa saber o que é título, o que é parágrafo, o que é link. Sem HTML não existe página.

### Estrutura básica

- **O que é:** o esqueleto mínimo que todo documento HTML precisa ter.
- **Como usa:**

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Minha Página</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Olá, mundo!</h1>
</body>
</html>
```

- **Por que usa:** sem essa base o navegador entra em *quirks mode* (modo de compatibilidade antigo) e o layout quebra de forma imprevisível.

| Parte | O que faz | Por que importa |
|---|---|---|
| `<!DOCTYPE html>` | Declara HTML5 | Evita o modo de compatibilidade do navegador |
| `<html lang="pt-BR">` | Elemento raiz + idioma | Leitores de tela e tradutores usam o `lang` |
| `<head>` | Metadados invisíveis | Configuração da página, não conteúdo |
| `<meta charset="UTF-8">` | Codificação de caracteres | Sem ele, acentos viram `Ã§Ã£o` |
| `<meta name="viewport">` | Escala em mobile | Sem ele o celular renderiza como desktop encolhido |
| `<title>` | Título da aba | Aparece na aba, nos favoritos e no Google |
| `<body>` | Conteúdo visível | É o que o usuário vê |

### Tag, elemento e atributo

- **O que é:**
  - **Tag** — o rótulo: `<p>` (abertura), `</p>` (fechamento).
  - **Elemento** — abertura + conteúdo + fechamento: `<p>Texto</p>`.
  - **Atributo** — informação extra dentro da tag de abertura: `<a href="...">`.
- **Como usa:** `<tag atributo="valor">conteúdo</tag>`.
- **Por que usa:** a tag diz *o que é*, o atributo diz *como/qual*.

### Tags auto-fechantes (void elements)

- **O que é:** tags que não envolvem conteúdo, logo não têm fechamento.
- **Como usa:** `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`.
- **Por que usa:** representam algo que não tem "dentro" — uma quebra, uma imagem, um campo.

### Aninhamento

- **O que é:** colocar elementos dentro de outros, respeitando a ordem de fechamento.
- **Como usa:** ✅ `<p><strong>oi</strong></p>` — ❌ `<p><strong>oi</p></strong>`.
- **Por que usa:** o navegador monta uma árvore (DOM). Aninhamento errado gera uma árvore diferente da que você imaginou e o CSS para de bater.

### Comentários

- **O que é:** anotações ignoradas pelo navegador.
- **Como usa:** `<!-- comentário -->` no HTML, `/* comentário */` no CSS.
- **Por que usa:** explicar decisões e desativar trechos temporariamente. **Cuidado:** o usuário vê pelo "exibir código-fonte" — nunca coloque senha ou dado sensível.

### Elementos block vs inline (por natureza)

- **O que é:** todo elemento nasce com um comportamento de caixa.
  - **Block** (`div`, `p`, `h1`, `section`, `ul`) — ocupa a linha inteira, aceita `width`/`height`.
  - **Inline** (`span`, `a`, `strong`, `em`, `img`) — ocupa só o necessário, fica lado a lado.
- **Como usa:** é o padrão de cada tag; muda com `display`.
- **Por que usa:** explica 90% dos "por que esse elemento não centraliza / por que a largura não funciona".

---

## 2. Tags de conteúdo

### Títulos `<h1>` a `<h6>`

- **O que é:** hierarquia de importância do conteúdo.
- **Como usa:** `<h1>Título principal</h1>` → `<h2>Seção</h2>` → `<h3>Subseção</h3>`.
- **Por que usa:** define o índice da página para o Google e para leitores de tela.
- **Regras:** um `<h1>` por página; nunca pule níveis (h1 → h3); **não** escolha o nível pelo tamanho da fonte — isso é trabalho do CSS.

### Parágrafo `<p>`

- **O que é:** bloco de texto corrido.
- **Como usa:** `<p>Texto do parágrafo.</p>`.
- **Por que usa:** agrupa texto semanticamente. **Não** pode conter elementos block dentro (`<div>`, outro `<p>`).

### Ênfase: `<strong>`, `<em>`, `<b>`, `<i>`

- **O que é:** `<strong>` = importância (negrito), `<em>` = ênfase (itálico). `<b>` e `<i>` são só visuais, sem significado.
- **Como usa:** `<strong>Atenção:</strong> prazo hoje.`
- **Por que usa:** prefira `strong`/`em` — o leitor de tela muda a entonação. Se for só estética, use CSS (`font-weight`).

### Quebras: `<br>` e `<hr>`

- **O que é:** `<br>` quebra de linha, `<hr>` divisão temática (linha horizontal).
- **Como usa:** `Rua X, 123<br>Porto Alegre`.
- **Por que usa:** `<br>` só onde a quebra faz parte do conteúdo (endereço, poema). Para espaçamento entre blocos use `margin` no CSS, nunca vários `<br>`.

### `<div>` e `<span>`

- **O que é:** contêineres **sem significado**. `<div>` é block, `<span>` é inline.
- **Como usa:** `<div class="card">...</div>`, `<span class="destaque">R$ 10</span>`.
- **Por que usa:** agrupar coisas apenas para estilizar. Use quando **nenhuma** tag semântica se encaixa.

### `<pre>` e `<code>`

- **O que é:** `<pre>` preserva espaços e quebras; `<code>` marca trecho de código.
- **Como usa:** `<pre><code>const x = 1;</code></pre>`.
- **Por que usa:** é o único jeito de manter a formatação exata — o HTML normalmente colapsa espaços repetidos em um só.

---

## 3. Links, imagens e mídia

### Link `<a>`

- **O que é:** âncora — leva para outra página, outro ponto da página, e-mail ou telefone.
- **Como usa:**

```html
<a href="sobre.html">Sobre</a>                      <!-- página interna -->
<a href="#contato">Ir para contato</a>              <!-- âncora na mesma página -->
<a href="https://site.com" target="_blank" rel="noopener noreferrer">Externo</a>
<a href="mailto:eu@email.com">Enviar e-mail</a>
<a href="tel:+5551999999999">Ligar</a>
```

- **Por que usa:** navegação é a essência da web.
- **Detalhes:** `target="_blank"` abre em nova aba — sempre acompanhado de `rel="noopener noreferrer"` por segurança. O texto do link deve descrever o destino ("Ver relatório"), nunca "clique aqui".

### Caminhos (paths)

- **O que é:** o endereço do arquivo que você está referenciando.
- **Como usa:**
  - `img/foto.jpg` → pasta `img` a partir da atual (relativo)
  - `../img/foto.jpg` → sobe uma pasta e entra em `img`
  - `/img/foto.jpg` → a partir da raiz do site (absoluto)
- **Por que usa:** caminho errado é a causa nº 1 de imagem quebrada e CSS que "não aplica".

### Imagem `<img>`

- **O que é:** insere uma imagem.
- **Como usa:**

```html
<img src="img/gato.jpg" alt="Gato preto dormindo no sofá" width="600" height="400">
```

- **Por que usa:** conteúdo visual.
- **Detalhes:**
  - `alt` é **obrigatório**: descreve a imagem para leitores de tela e aparece se ela falhar. Se a imagem for puramente decorativa, use `alt=""` (vazio, mas presente).
  - `width`/`height` no HTML reservam o espaço e evitam que a página "pule" durante o carregamento.
  - `loading="lazy"` adia o carregamento de imagens fora da tela.

### `<figure>` e `<figcaption>`

- **O que é:** imagem com legenda associada.
- **Como usa:**

```html
<figure>
  <img src="grafico.png" alt="Vendas por trimestre">
  <figcaption>Vendas cresceram 20% no Q4.</figcaption>
</figure>
```

- **Por que usa:** amarra legenda e imagem semanticamente, em vez de um `<p>` solto embaixo.

### `<video>` e `<audio>`

- **O que é:** mídia nativa, sem plugin.
- **Como usa:** `<video src="video.mp4" controls></video>`.
- **Por que usa:** `controls` exibe os botões do player. Evite `autoplay` com som — é bloqueado pelos navegadores e irrita o usuário.

---

## 4. Listas e tabelas

### Listas

- **O que é:** `<ul>` sem ordem, `<ol>` ordenada, `<li>` cada item, `<dl>/<dt>/<dd>` lista de definições.
- **Como usa:**

```html
<ul>
  <li>Item</li>
  <li>Outro item</li>
</ul>
```

- **Por que usa:** o leitor de tela anuncia "lista com 3 itens". Menus de navegação são listas de links — é o padrão da web.
- **Regra:** dentro de `<ul>`/`<ol>` só pode existir `<li>` como filho direto.

### Tabelas

- **O que é:** dados tabulares (linhas × colunas).
- **Como usa:**

```html
<table>
  <thead>
    <tr><th>Nome</th><th>Idade</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>30</td></tr>
  </tbody>
</table>
```

- **Por que usa:** só para **dados**, nunca para layout (isso era prática dos anos 90 — hoje se usa Flexbox/Grid). `<th>` marca cabeçalho e dá contexto às células.

---

## 5. HTML semântico

- **O que é:** usar a tag que **descreve o significado** do conteúdo, em vez de `<div>` para tudo.
- **Como usa:**

```html
<body>
  <header>       <!-- topo: logo, menu -->
    <nav>...</nav>
  </header>
  <main>         <!-- conteúdo principal, um por página -->
    <section>...</section>
    <article>...</article>
    <aside>...</aside>
  </main>
  <footer>...</footer>
</body>
```

| Tag | Quando usar |
|---|---|
| `<header>` | Cabeçalho da página ou de uma seção |
| `<nav>` | Bloco de links de navegação |
| `<main>` | Conteúdo principal, único e sem repetição |
| `<section>` | Agrupamento temático (normalmente com um título) |
| `<article>` | Conteúdo que faz sentido sozinho (post, notícia, card) |
| `<aside>` | Conteúdo lateral/complementar |
| `<footer>` | Rodapé da página ou seção |

- **Por que usa:**
  1. **SEO** — buscadores entendem a estrutura.
  2. **Acessibilidade** — leitores de tela pulam direto para o `<main>`.
  3. **Manutenção** — `<header>` é autoexplicativo; `<div class="hdr">` não.

---

## 6. Formulários

### `<form>`

- **O que é:** contêiner que coleta dados do usuário e envia para um destino.
- **Como usa:**

```html
<form action="/enviar" method="POST">
  ...campos...
  <button type="submit">Enviar</button>
</form>
```

- **Por que usa:** `action` = para onde vai; `method` = como vai (`GET` na URL, para buscas; `POST` no corpo da requisição, para dados sensíveis ou grandes).

### `<label>`

- **O que é:** o rótulo de um campo.
- **Como usa:** `<label for="email">E-mail</label><input id="email" type="email">` — o `for` do label deve ser igual ao `id` do input.
- **Por que usa:** clicar no texto foca o campo, e o leitor de tela anuncia o que preencher. **Nunca** substitua o label por `placeholder` — o placeholder some quando o usuário digita.

### `<input>` e seus tipos

- **O que é:** campo de entrada; o `type` define o comportamento.

| `type` | O que faz |
|---|---|
| `text` | Texto livre |
| `email` | Valida formato de e-mail |
| `password` | Oculta o que é digitado |
| `number` | Só números, com setas de incremento |
| `tel` | Sugere teclado numérico no celular |
| `date` | Seletor de data |
| `checkbox` | Múltipla escolha (marca vários) |
| `radio` | Escolha única (mesmo `name` no grupo) |
| `file` | Upload de arquivo |
| `hidden` | Valor enviado sem aparecer |
| `submit` | Botão que envia o formulário |

- **Por que usa:** o `type` correto ativa teclado adequado no mobile e validação nativa de graça.

### Outros campos

- **`<textarea>`** — texto longo e multilinha. Precisa de fechamento: `<textarea></textarea>`.
- **`<select>` + `<option>`** — lista suspensa. Use quando há muitas opções fixas.
- **`<button>`** — ação. Sempre defina o `type`: `submit` (envia) ou `button` (não envia). Sem `type`, o padrão dentro de um form é `submit` — causa de "a página recarrega sozinha".

### Atributos importantes

- **`name`** — a chave com que o dado é enviado. **Sem `name`, o campo não é enviado.**
- **`id`** — identificador único, usado pelo `label` e pelo CSS/JS.
- **`required`** — impede o envio se estiver vazio.
- **`placeholder`** — exemplo dentro do campo (não substitui o label).
- **`value`** — valor inicial.
- **`disabled` / `readonly`** — desativado (não envia) / somente leitura (envia).
- **`minlength`, `maxlength`, `min`, `max`, `pattern`** — regras de validação.

### Validação nativa

- **O que é:** o navegador bloqueia o envio e exibe a mensagem de erro sozinho.
- **Como usa:** combine `type` + `required` + `pattern`.
- **Por que usa:** feedback imediato sem escrever JavaScript. ⚠️ É apenas conveniência — validação **de verdade** acontece no servidor, porque o usuário pode burlar o HTML.

---

## 7. Fundamentos do CSS

### CSS

- **O que é:** *Cascading Style Sheets*. Define a **apresentação**: cor, fonte, espaçamento, layout.
- **Como usa:** `seletor { propriedade: valor; }`.
- **Por que usa:** separa estrutura (HTML) de aparência (CSS). Uma mudança no CSS reflete no site inteiro.

### As 3 formas de aplicar

| Forma | Como | Quando usar |
|---|---|---|
| **Inline** | `<h1 style="color:red">` | Praticamente nunca — duplica código, especificidade altíssima, impossível reutilizar |
| **Interno** | `<style>` dentro do `<head>` | Página única ou teste rápido |
| **Externo** | `<link rel="stylesheet" href="styles.css">` | **Padrão.** Reutilizável, cacheável, fácil de manter |

- **Por que externo:** o navegador baixa o arquivo uma vez e reusa em todas as páginas; uma alteração conserta o site inteiro.

---

## 8. Seletores

- **O que é:** a regra que escolhe **quais** elementos receberão o estilo.
- **Como usa:**

```css
p            { }   /* tag: todos os <p> */
.card        { }   /* classe: reutilizável, o mais usado */
#topo        { }   /* id: único na página */
[type="text"]{ }   /* atributo */
*            { }   /* universal: todos os elementos */

h1, h2       { }   /* agrupamento: mesmo estilo para vários */
.card p      { }   /* descendente: todo <p> dentro de .card, em qualquer nível */
.card > p    { }   /* filho direto apenas */
h2 + p       { }   /* irmão imediatamente seguinte */
h2 ~ p       { }   /* todos os irmãos seguintes */
```

- **Por que usa:** **classe é o padrão** — pode repetir e combinar. `id` é único e tem especificidade alta demais, dificultando sobrescrever depois.

---

## 9. Cascata, herança e especificidade

### Cascata

- **O que é:** quando duas regras conflitam, vence a mais específica; em caso de empate, vence a **última escrita**.
- **Por que usa:** explica por que "meu CSS não aplicou" — algo mais específico ou mais abaixo no arquivo ganhou.

### Especificidade

- **O que é:** o "peso" de cada seletor.
- **Como usa:** inline (1000) > `#id` (100) > `.classe`/`:pseudo-classe`/`[atributo]` (10) > `tag` (1).
- **Por que usa:** para vencer uma regra, seja mais específico — ou, melhor, **reorganize o CSS** em vez de subir a especificidade.

### `!important`

- **O que é:** força a regra a vencer tudo.
- **Como usa:** `color: red !important;`
- **Por que usa:** **evite.** Ele quebra a cascata e o próximo problema só se resolve com outro `!important`. Aceitável apenas para sobrescrever CSS de terceiros que você não controla.

### Herança

- **O que é:** algumas propriedades passam do pai para os filhos.
- **Como usa:** herdam — `color`, `font-family`, `font-size`, `line-height`, `text-align`. Não herdam — `margin`, `padding`, `border`, `background`, `width`.
- **Por que usa:** definir `font-family` uma vez no `body` estiliza a página inteira.

### Reset / normalize

- **O que é:** zerar os estilos padrão que cada navegador aplica.
- **Como usa:**

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

- **Por que usa:** o navegador já vem com margens próprias em `body`, `h1`, `p`, `ul`. Zerar garante que você parte do mesmo ponto em todos os navegadores.

---

## 10. Box Model

- **O que é:** todo elemento é uma caixa formada por 4 camadas, de dentro para fora: **content → padding → border → margin**.

```
┌─────────── margin (espaço externo, transparente) ───────────┐
│ ┌───────── border (a borda) ────────────────────────────┐   │
│ │ ┌─────── padding (espaço interno, pega o fundo) ───┐  │   │
│ │ │            content (texto/imagem)                │  │   │
│ │ └──────────────────────────────────────────────────┘  │   │
│ └───────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

- **Como usa:**

```css
.card {
  width: 300px;
  padding: 20px;        /* todos os lados */
  padding: 10px 20px;   /* vertical | horizontal */
  padding: 10px 20px 30px 40px;  /* topo | direita | baixo | esquerda (sentido horário) */
  border: 1px solid #ccc;
  margin: 0 auto;       /* vertical 0 | horizontal automático = centraliza */
}
```

- **Por que usa:**
  - **`padding`** afasta o conteúdo da borda (respiro interno) e aumenta a área clicável.
  - **`margin`** afasta o elemento dos vizinhos.
  - Regra prática: espaço **dentro** = padding; espaço **entre** = margin.

### `box-sizing: border-box`

- **O que é:** faz `width` incluir padding e border.
- **Como usa:** `* { box-sizing: border-box; }` no topo do CSS.
- **Por que usa:** sem ele, `width: 300px` + `padding: 20px` = 340px reais, e as contas de layout nunca fecham. Com `border-box`, 300px é 300px. **Coloque sempre.**

### Colapso de margens

- **O que é:** margens verticais de elementos vizinhos se fundem — 30px embaixo + 20px em cima = 30px, não 50px.
- **Por que usa:** saber disso evita passar meia hora tentando entender o espaçamento. Não acontece na horizontal, nem dentro de containers flex/grid.

### `overflow`

- **O que é:** o que fazer quando o conteúdo não cabe na caixa.
- **Como usa:** `visible` (padrão, vaza), `hidden` (corta), `scroll` (barra sempre), `auto` (barra só se precisar).
- **Por que usa:** `auto` para áreas roláveis; `hidden` para cortar excesso de imagem dentro de um card.

---

## 11. Display

- **O que é:** define como o elemento se comporta como caixa e como organiza os filhos.

| Valor | Comportamento | Aceita width/height? | Usa quando |
|---|---|---|---|
| `block` | Ocupa a linha inteira | Sim | Blocos estruturais |
| `inline` | Só o espaço do conteúdo, fica lado a lado | **Não** | Trechos dentro de texto |
| `inline-block` | Fica lado a lado **e** aceita dimensões | Sim | Botões, itens de menu horizontais |
| `flex` | Organiza os filhos em um eixo | Sim | Layout de componentes |
| `grid` | Organiza os filhos em linhas e colunas | Sim | Layout de página |
| `none` | Remove da página (não ocupa espaço) | — | Esconder elementos |

- **Por que usa:** `inline` ignorar `width`, `height` e margens verticais é a causa clássica de "não consigo dar tamanho nesse elemento" — a solução é `inline-block`.
- **Detalhe:** `display: none` remove do fluxo; `visibility: hidden` esconde mas **mantém o espaço vazio**.

---

## 12. Flexbox

- **O que é:** layout unidimensional — organiza os filhos em **uma** direção (linha ou coluna).
- **Como usa:** `display: flex` no **pai** (flex container). Os filhos diretos viram flex items.

### Propriedades do container

```css
.container {
  display: flex;
  flex-direction: row;          /* row | row-reverse | column | column-reverse */
  justify-content: center;      /* alinha no eixo PRINCIPAL */
  align-items: center;          /* alinha no eixo CRUZADO */
  flex-wrap: wrap;              /* permite quebrar linha */
  gap: 16px;                    /* espaço entre os itens */
}
```

| Propriedade | Valores mais usados | O que faz |
|---|---|---|
| `flex-direction` | `row` (padrão), `column` | Define o eixo principal |
| `justify-content` | `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly` | Distribui no eixo principal |
| `align-items` | `stretch` (padrão), `center`, `flex-start`, `flex-end`, `baseline` | Alinha no eixo cruzado |
| `flex-wrap` | `nowrap` (padrão), `wrap` | Deixa os itens quebrarem para a linha seguinte |
| `gap` | `16px`, `1rem` | Espaço entre itens sem usar margin |

⚠️ **A regra que confunde todo mundo:** com `flex-direction: row`, o eixo principal é **horizontal** (`justify-content` = horizontal). Com `column`, o eixo principal vira **vertical** — e aí `justify-content` alinha na vertical e `align-items` na horizontal. Os eixos trocam de papel.

### Propriedades dos itens

```css
.item {
  flex-grow: 1;     /* pode crescer para ocupar sobra */
  flex-shrink: 1;   /* pode encolher se faltar espaço */
  flex-basis: 200px;/* tamanho inicial */
  flex: 1;          /* atalho comum = grow:1 shrink:1 basis:0 */
  align-self: center; /* sobrescreve o align-items só neste item */
  order: 2;         /* muda a ordem visual */
}
```

- **Por que usa:**
  - Centralizar vertical e horizontalmente com 3 linhas: `display:flex; justify-content:center; align-items:center`.
  - Distribuir espaço entre itens sem calcular margens.
  - Menu, barra de navegação, card com ícone + texto, grade de produtos.

---

## 13. Grid

- **O que é:** layout bidimensional — linhas **e** colunas ao mesmo tempo.
- **Como usa:**

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);   /* 3 colunas iguais */
  grid-template-columns: 200px 1fr;        /* fixa + flexível */
  gap: 20px;
}

/* grade responsiva sem media query */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
```

- **Por que usa:** **Grid para o layout da página** (estrutura em duas dimensões), **Flexbox para os componentes** (uma dimensão). A unidade `fr` representa uma fração do espaço disponível — evita cálculos com porcentagem.

---

## 14. Position e Z-Index

- **O que é:** tira o elemento do fluxo normal ou o desloca em relação a uma referência.

| Valor | Referência | Sai do fluxo? | Usa quando |
|---|---|---|---|
| `static` | Nenhuma (padrão) | Não | Comportamento normal; `top/left` são ignorados |
| `relative` | Ele mesmo | Não (guarda o lugar) | Ajuste fino **e** para servir de referência a um `absolute` |
| `absolute` | Ancestral posicionado mais próximo | Sim | Badge, ícone sobre imagem, dropdown |
| `fixed` | Janela (viewport) | Sim | Menu fixo no topo, botão de WhatsApp |
| `sticky` | Rola até um limite e trava | Não | Cabeçalho de tabela, menu que gruda |

- **Como usa:**

```css
.pai  { position: relative; }              /* vira a referência */
.filho {
  position: absolute;
  top: 10px;
  right: 10px;
}
```

- **Por que usa:** o padrão é sempre esse par **`relative` no pai + `absolute` no filho**. Sem o `relative` no pai, o `absolute` procura o próximo ancestral posicionado e, não achando, se prende ao `<body>` — o elemento "voa" para o canto da página.

### Z-Index

- **O que é:** ordem de empilhamento (quem fica na frente).
- **Como usa:** `z-index: 10;` — só funciona em elementos com `position` diferente de `static`.
- **Por que usa:** controlar sobreposição de menu, modal e banner. Use valores organizados (10, 20, 30), não `999999`.

---

## 15. Técnica Container

- **O que é:** um wrapper que centraliza o conteúdo e limita a largura máxima.
- **Como usa:**

```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;      /* auto nas laterais = centraliza */
  padding: 0 16px;     /* respiro nas bordas no mobile */
}
```

```html
<header>
  <div class="container">...</div>
</header>
```

- **Por que usa:** sem isso, em um monitor grande o texto atravessa a tela inteira e fica ilegível. O padrão é: fundo/cor na seção (largura total) e o container por dentro segurando o conteúdo.
- **Detalhe:** `margin: 0 auto` só centraliza se o elemento for block e tiver largura definida.

---

## 16. Pseudo-classes e pseudo-elementos

### Pseudo-classes (`:`) — estado do elemento

```css
a:hover        { color: red; }        /* mouse por cima */
button:focus   { outline: 2px solid; }/* recebeu foco (teclado/clique) */
input:disabled { opacity: 0.5; }
li:first-child { }                    /* primeiro filho */
li:last-child  { }                    /* último filho */
li:nth-child(2n) { }                  /* pares (zebrado) */
a:not(.ativo)  { }                    /* nega uma condição */
```

- **Por que usa:** dá feedback visual sem JavaScript. **`:focus` é obrigatório para acessibilidade** — quem navega por teclado precisa ver onde está. Nunca use `outline: none` sem colocar outro indicador no lugar.

### Pseudo-elementos (`::`) — parte do elemento

```css
.item::before { content: "→ "; }
.item::after  { content: ""; display: block; }
p::first-line { font-weight: bold; }
::selection   { background: yellow; }
```

- **Por que usa:** cria conteúdo decorativo sem sujar o HTML. **`content` é obrigatório**, nem que seja `content: ""` — sem ele o pseudo-elemento não aparece.
- **Regra:** `:` = estado, `::` = pedaço.

---

## 17. Transições

- **O que é:** anima a mudança de uma propriedade ao longo do tempo.
- **Como usa:**

```css
.botao {
  background: blue;
  transition: background 0.3s ease;   /* propriedade | duração | curva */
}
.botao:hover {
  background: darkblue;
}
```

- **Por que usa:** a mudança fica suave em vez de brusca, dando sensação de qualidade.
- **Detalhes:**
  - A transição vai no **estado normal**, não no `:hover` — senão a volta é seca.
  - Prefira animar `transform` e `opacity` (usam a GPU, ficam fluidos). Animar `width`, `height`, `top` ou `margin` força o navegador a recalcular o layout e trava.
  - `transition: all` é cômodo, mas anima coisas que você não quer — nomeie as propriedades.

---

## 18. Responsividade

- **O que é:** a página se adapta a qualquer tamanho de tela.

### Metatag viewport

- **Como usa:** `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- **Por que usa:** **é o primeiro passo, sem exceção.** Sem ela, o celular finge ter 980px de largura e mostra o site desktop miniaturizado — media queries não têm efeito nenhum.

### Media Queries

- **O que é:** aplica CSS apenas quando a condição de tela é verdadeira.
- **Como usa:**

```css
/* Mobile first: estilo base = mobile */
.card { width: 100%; }

@media (min-width: 768px) {   /* tablet para cima */
  .card { width: 50%; }
}

@media (min-width: 1024px) {  /* desktop para cima */
  .card { width: 33.33%; }
}
```

- **Por que usa:** **mobile first** (`min-width`) — comece pelo layout simples e vá adicionando. É mais fácil acrescentar complexidade do que remover, e a maior parte do tráfego é mobile.
- **Breakpoints comuns:** 480px (celular grande), 768px (tablet), 1024px (desktop), 1280px (telas grandes). Escolha onde o **seu** layout quebra, não a largura de um aparelho específico.

### Imagens responsivas

- **Como usa:**

```css
img {
  max-width: 100%;
  height: auto;
}
```

- **Por que usa:** `max-width: 100%` impede a imagem de estourar o container; `height: auto` mantém a proporção e evita deformação. Para preencher uma área com corte inteligente, use `object-fit: cover`.

### Outras ferramentas

- **`clamp(min, ideal, max)`** — valor fluido com limites: `font-size: clamp(1rem, 2.5vw, 2rem)`.
- **`minmax()` + `auto-fit`** no Grid — grade responsiva sem media query.
- **`flex-wrap: wrap`** — a forma mais simples de responsividade no Flexbox.

---

## 19. Unidades de medida

### Absolutas

- **`px`** — pixel fixo. Use em bordas, sombras e raios de canto.

### Relativas

| Unidade | Relativa a | Usa quando |
|---|---|---|
| `%` | Ao elemento pai | Larguras fluidas |
| `em` | Ao `font-size` do próprio elemento/pai | Padding proporcional à fonte (⚠️ acumula em elementos aninhados) |
| `rem` | Ao `font-size` da raiz (`html`, 16px por padrão) | **Fontes e espaçamentos** — não acumula |
| `vw` / `vh` | 1% da largura / altura da janela | Seções em tela cheia (`height: 100vh`) |
| `fr` | Fração do espaço livre (Grid) | Colunas de grade |

- **Por que usa `rem`:** se o usuário aumenta a fonte padrão do navegador (acessibilidade), o layout inteiro acompanha. Com `px`, nada muda. Regra prática: `rem` para fonte e espaçamento, `%`/`fr` para largura, `px` para detalhes finos.

---

## 20. Cores

- **O que é:** formas de declarar cor no CSS.
- **Como usa:**

```css
color: red;                      /* nome */
color: #ff0000;                  /* hex (#f00 é o atalho) */
color: rgb(255, 0, 0);           /* RGB */
color: rgba(255, 0, 0, 0.5);     /* RGB com transparência */
color: hsl(0, 100%, 50%);        /* matiz, saturação, luminosidade */
```

- **Por que usa:** hex é o mais comum; `rgba`/`hsla` quando precisa de transparência; `hsl` é o mais intuitivo para gerar variações (mesma matiz, luminosidade diferente).
- **`color` pinta o texto, `background-color` pinta o fundo.**

### Variáveis CSS

```css
:root {
  --cor-primaria: #0066cc;
  --espacamento: 16px;
}

.botao {
  background: var(--cor-primaria);
  padding: var(--espacamento);
}
```

- **Por que usa:** troca a cor do site inteiro em um lugar só. Base para temas claro/escuro.

---

## 21. Tipografia

- **Como usa:**

```css
body {
  font-family: 'Roboto', Arial, sans-serif;  /* lista de fallback */
  font-size: 16px;
  line-height: 1.5;        /* sem unidade = 1.5x o tamanho da fonte */
  font-weight: 400;        /* 400 normal, 700 negrito */
}

h1 {
  text-align: center;      /* left | center | right | justify */
  text-transform: uppercase;
  letter-spacing: 1px;
  text-decoration: none;   /* tira o sublinhado dos links */
}
```

- **Por que usa:**
  - **Fallback** — se a primeira fonte não carregar, o navegador usa a próxima; termine sempre com uma genérica (`sans-serif`, `serif`).
  - **`line-height` sem unidade** (1.5) escala corretamente em elementos aninhados; com unidade, não.
  - Entre 1.4 e 1.6 de `line-height` é o ideal para legibilidade em texto corrido.

---

## 22. Acessibilidade

- **O que é:** garantir que qualquer pessoa consiga usar a página, inclusive com leitor de tela ou só teclado.
- **Como usa:**
  - `lang` no `<html>`.
  - `alt` em toda imagem.
  - `<label>` em todo campo de formulário.
  - Hierarquia correta de títulos (h1 → h2 → h3).
  - Tags semânticas em vez de `<div>` para tudo.
  - Contraste suficiente entre texto e fundo (mínimo 4.5:1).
  - `:focus` visível — nunca `outline: none` sozinho.
  - Texto de link descritivo, não "clique aqui".
  - Use `<button>` para ações e `<a>` para navegação — não `<div onclick>`.
- **Por que usa:** é obrigação legal em muitos contextos, melhora o SEO e, na prática, deixa o site melhor para todo mundo.

---

## 23. Boas práticas e erros comuns

### Boas práticas

- Indentação consistente; nomes de classe em inglês ou português, mas **um padrão só**.
- Nomes por **função**, não por aparência: `.botao-primario`, não `.botao-azul` (o azul muda, a função não).
- Arquivos e pastas em minúsculas, sem espaços e sem acentos.
- CSS externo, organizado do genérico para o específico.
- `box-sizing: border-box` no reset.
- Valide o HTML em [validator.w3.org](https://validator.w3.org/).
- Use o DevTools (F12) — a aba Elements mostra o box model e qual regra CSS venceu.

### Erros comuns

| Erro | Consequência | Correção |
|---|---|---|
| Esquecer o `<meta viewport>` | Media queries não funcionam no celular | Adicionar no `<head>` |
| Esquecer o `<meta charset>` | Acentos quebrados | `<meta charset="UTF-8">` |
| `<img>` sem `alt` | Falha de acessibilidade | Descrever a imagem |
| Não usar `box-sizing: border-box` | Larguras não fecham | Colocar no reset |
| `position: absolute` sem `relative` no pai | Elemento vai para o canto da página | `position: relative` no pai |
| `width`/`height` em elemento `inline` | Nada acontece | `display: inline-block` ou `block` |
| Vários `<br>` para espaçar | HTML poluído | `margin` no CSS |
| Caminho de arquivo errado | Imagem/CSS não carrega | Conferir `../` e maiúsculas/minúsculas |
| Tabela para layout | Inacessível e rígido | Flexbox ou Grid |
| `!important` para resolver tudo | CSS impossível de manter | Ajustar a especificidade |
| `<button>` sem `type` dentro de form | Página recarrega ao clicar | `type="button"` |
| `<input>` sem `name` | Dado não é enviado | Adicionar `name` |

---

## 24. Checklist final

Antes de considerar uma página pronta:

- [ ] `<!DOCTYPE html>` presente
- [ ] `lang` no `<html>`
- [ ] `<meta charset="UTF-8">`
- [ ] `<meta name="viewport">`
- [ ] `<title>` descritivo
- [ ] Um único `<h1>`, hierarquia de títulos sem pulos
- [ ] Tags semânticas (`header`, `main`, `nav`, `footer`)
- [ ] Toda `<img>` com `alt`
- [ ] Todo campo com `<label>`
- [ ] CSS em arquivo externo
- [ ] `box-sizing: border-box` aplicado
- [ ] Imagens com `max-width: 100%`
- [ ] Testado em mobile, tablet e desktop (F12 → modo responsivo)
- [ ] Navegável por teclado (Tab), com `:focus` visível
- [ ] Sem erros no validador do W3C

---

## Regra de ouro

**HTML = estrutura e significado. CSS = aparência. JavaScript = comportamento.**

Se você está escolhendo uma tag pelo tamanho que ela deixa o texto, está usando HTML para fazer o trabalho do CSS.
