# HTML - Aula 08 - Técnica Container, Pseudo-classes e Pseudo-elementos

---

Nesta aula vamos organizar a largura do conteúdo e dar vida aos elementos com estados e enfeites feitos só com CSS:

- Técnica container: centralizar e limitar a largura
- Pseudo-classes de estado: `:hover`, `:focus-visible`, `:active`, `:checked`, `:disabled`
- Pseudo-classes de posição: `:first-child`, `:last-child`, `:nth-child()`, `:not()`
- Pseudo-elementos: `::before`, `::after`, `::placeholder`, `::selection`, `::marker`
- Transições simples

---

## Técnica container

Em telas grandes, texto que vai de uma borda à outra fica difícil de ler. O container limita a largura e centraliza:

```html
<header class="topo">
  <div class="container">
    <a class="logo" href="/">Caderno</a>
    <nav>…</nav>
  </div>
</header>
```

```css
.container {
  width: 100%;
  max-width: 1200px; /* nunca passa disso */
  margin-inline: auto; /* sobra dividida igualmente dos dois lados = centralizado */
  padding-inline: 1rem; /* respiro nas telas pequenas */
}
```

Repare que o **fundo** do cabeçalho continua ocupando a tela toda (está no `.topo`); só o **conteúdo** fica limitado (no `.container`). Esse é o motivo de ter um elemento a mais.

Um atalho moderno para limitar e centralizar sem `max-width` + `margin`:

```css
.container {
  width: min(100% - 2rem, 1200px);
  margin-inline: auto;
}
```

Para textos longos, limite pela quantidade de letras por linha: `max-width: 65ch` (`ch` é a largura do caractere "0").

---

## Pseudo-classes de estado

Uma pseudo-classe seleciona o elemento **num estado**:

```css
.botao:hover { /* mouse em cima */
  background: #5d3a99;
}

.botao:active { /* sendo clicado */
  transform: scale(0.97);
}

.botao:focus-visible { /* foco vindo do teclado */
  outline: 3px solid #b99be6;
  outline-offset: 2px;
}

.botao:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

input:checked + label { /* checkbox ou radio marcado */
  font-weight: 700;
}

a:visited { /* link já visitado */
  color: #6a4c93;
}
```

💡 Use `:focus-visible` em vez de `:focus`: o contorno aparece para quem usa teclado e não aparece quando alguém clica com o mouse.

⚠️ No celular não existe `:hover`. Nada importante pode depender só dele (um menu que só abre no hover, por exemplo).

### `:has()`: o "seletor pai"

Estiliza um elemento **pelo que ele contém**:

```css
.cartao:has(img) { /* cartões que têm imagem */
  padding-top: 0;
}

label:has(input:checked) { /* o label inteiro muda quando o checkbox é marcado */
  background: #efe7fb;
}

form:has(:user-invalid) button[type="submit"] {
  opacity: 0.6;
}
```

---

## Pseudo-classes de posição

```css
li:first-child { margin-top: 0; }
li:last-child { border-bottom: none; }
tr:nth-child(even) { background: #f6f1fa; } /* linhas pares: tabela zebrada */
li:nth-child(3n) { color: purple; } /* a cada três */
.menu a:not(.ativo) { opacity: 0.7; } /* todos menos o ativo */
```

Um padrão clássico para separar itens sem sobrar borda no último:

```css
.lista li + li { /* todo li que vem logo depois de outro li */
  border-top: 1px solid #ece6f4;
}
```

---

## Pseudo-elementos

Um pseudo-elemento cria uma "parte" que não existe no HTML. Usa **dois** dois-pontos.

`::before` e `::after` inserem conteúdo antes ou depois do conteúdo do elemento. Precisam da propriedade `content` (mesmo vazia):

```css
.obrigatorio::after {
  content: " *";
  color: #b3261e;
}

.link-externo::after {
  content: " ↗";
}

/* Sublinhado decorativo que cresce no hover */
.menu a {
  position: relative;
}

.menu a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 100%;
  height: 2px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
}

.menu a:hover::after,
.menu a:focus-visible::after {
  transform: scaleX(1);
}
```

Outros pseudo-elementos úteis:

```css
input::placeholder { color: #9a90ad; }
::selection { background: #e2d4f7; } /* texto selecionado */
li::marker { color: #7b4fbf; } /* a bolinha ou o número da lista */
p::first-letter { font-size: 2em; } /* capitular */
```

⚠️ Conteúdo colocado com `content` é decorativo: nem sempre é lido por leitores de tela e não pode ser selecionado. Informação importante vai no HTML.

---

## Transições

Sem transição, a mudança do hover é instantânea. Com ela, é suave:

```css
.botao {
  background: #7b4fbf;
  transition: background-color 0.2s ease, transform 0.2s ease;
}
```

`transition: propriedade duração curva`. Fica no **estado normal** (não no `:hover`), para animar na ida e na volta. A [aula 10](aula10-variaveis-transicoes-animacoes.md) aprofunda transições e animações.

---

## Conclusão

O container controla a largura do conteúdo sem limitar o fundo. Pseudo-classes estilizam estados (`:hover`, `:focus-visible`, `:checked`) e posições (`:nth-child`, `:not`), e `:has()` permite estilizar um elemento pelo que ele contém. Pseudo-elementos (`::before`, `::after`) acrescentam detalhes visuais sem sujar o HTML.

---

## Try it out

1. Crie um menu com quatro links dentro de um container de no máximo 1000 px.
2. Faça o sublinhado animado do exemplo e um estilo diferente para o link com a classe `ativo`.
3. Monte uma tabela de 6 linhas zebrada com `:nth-child(even)` e com o cabeçalho fixo em negrito.
4. Coloque um asterisco vermelho, via `::after`, nos labels com a classe `obrigatorio`.
5. Navegue com o Tab: todos os links mostram o foco?
