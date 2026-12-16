# 1. DOM: a página como objetos

**Resposta direta:** o **DOM** (*Document Object Model*) é a página HTML transformada em uma árvore de objetos que o JavaScript pode ler e alterar. `document.querySelector(...)` encontra um elemento; `textContent`, `classList`, `setAttribute` e `append` mudam o que aparece na tela.

```html
<h1 id="titulo">Olá</h1>
<ul class="lista"></ul>
```

```js
const titulo = document.querySelector("#titulo");
titulo.textContent = "Olá, Maria!";
```

## A árvore

```
document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1#titulo
        │   └── "Olá"        (nó de texto)
        └── ul.lista
```

Cada tag vira um **elemento** (`HTMLHeadingElement`, `HTMLUListElement`…) com propriedades e métodos. O texto dentro das tags vira **nó de texto**.

## Onde colocar o `<script>`

O script precisa rodar **depois** que o HTML existir. Três jeitos:

```html
<!-- ✅ recomendado: no head, com defer (ou type="module", que já é defer) -->
<script src="app.js" defer></script>

<!-- ✅ funciona: no fim do body -->
<script src="app.js"></script>
</body>

<!-- ❌ no head sem defer: querySelector devolve null, o body ainda não existe -->
```

## Selecionar

| Método | Devolve | Observação |
|--------|---------|------------|
| `document.querySelector("css")` | o **primeiro** elemento ou `null` | aceita qualquer seletor CSS |
| `document.querySelectorAll("css")` | `NodeList` (pode ser vazia) | tem `forEach`; para `map`, use `[...lista]` |
| `document.getElementById("id")` | elemento ou `null` | sem o `#` |
| `elemento.querySelector(...)` | busca só **dentro** do elemento | |
| `elemento.closest("css")` | o ancestral mais próximo que casa (ou ele mesmo) | essencial na delegação de eventos |

```js
const lista = document.querySelector(".lista");
const itens = document.querySelectorAll(".lista li");
const botoes = [...document.querySelectorAll("button")].filter((b) => !b.disabled);
const formulario = document.querySelector("#cadastro");
const campoEmail = formulario.querySelector('[name="email"]');
```

⚠️ `querySelector` devolve `null` quando não acha. `null.textContent` gera `TypeError: Cannot read properties of null`, o erro mais comum do DOM. Confira o seletor e a posição do script.

## Ler e alterar conteúdo

```js
titulo.textContent; // "Olá" (só o texto)
titulo.textContent = "Novo título";

lista.innerHTML = "<li>Um</li><li>Dois</li>"; // interpreta como HTML
```

### `textContent` × `innerHTML` (segurança!)

```js
const nome = '<img src=x onerror="alert(document.cookie)">'; // digitado por alguém mal-intencionado

saudacao.innerHTML = `Olá, ${nome}`; // ❌ o navegador cria a imagem e roda o código: XSS
saudacao.textContent = `Olá, ${nome}`; // ✅ aparece o texto literal, nada é executado
```

**Regra:** dado que veio do usuário, de uma API ou da URL vai em `textContent`. Use `innerHTML` só com HTML escrito por você.

## Atributos, classes e estilo

```js
const link = document.querySelector("a");
link.getAttribute("href");
link.setAttribute("target", "_blank");
link.removeAttribute("title");

// Atributos data-* viram dataset (com camelCase):
// <li data-id="42" data-ultima-leitura="2026-12-16">
item.dataset.id; // "42" (sempre texto)
item.dataset.ultimaLeitura; // "2026-12-16"

// Classes: prefira classList a mexer em className
cartao.classList.add("ativo");
cartao.classList.remove("ativo");
cartao.classList.toggle("ativo"); // liga/desliga
cartao.classList.toggle("lido", livro.status === "lido"); // liga se true, desliga se false
cartao.classList.contains("ativo");

// Estilo inline: só para valores calculados. O resto, no CSS com classes.
barra.style.width = `${progresso}%`;
barra.style.setProperty("--cor", "#7b4fbf"); // variável CSS
```

💡 Em vez de mudar cor, tamanho e borda pelo JavaScript, **troque uma classe** e deixe o visual no CSS. Fica mais fácil de manter e de animar.

### Propriedades de formulário

```js
campo.value; // o que está digitado (sempre texto)
campo.valueAsNumber; // em input type="number"
caixa.checked; // checkbox e radio
botao.disabled = true;
selecao.value = "lido"; // escolhe a opção
elemento.hidden = true; // esconde (atributo hidden)
```

## Criar, inserir e remover

```js
const item = document.createElement("li");
item.textContent = "Dom Casmurro";
item.classList.add("livro");

lista.append(item); // no fim
lista.prepend(item); // no começo
titulo.after(paragrafo); // logo depois de um elemento
item.remove(); // tira da página
lista.replaceChildren(); // esvazia
lista.replaceChildren(...novosItens); // troca todo o conteúdo de uma vez
```

`replaceChildren(...itens)` é o jeito mais simples de **redesenhar uma lista**: monta os elementos e troca tudo numa operação só.

### `<template>`: HTML pronto para clonar

Montar um item complexo com `createElement` vira uma escada de linhas. O `<template>` guarda o HTML sem exibi-lo:

```html
<template id="modelo-livro">
  <li class="livro">
    <strong class="livro__titulo"></strong>
    <span class="livro__autor"></span>
  </li>
</template>
```

```js
const modelo = document.querySelector("#modelo-livro");

function criarItem(livro) {
  const item = modelo.content.firstElementChild.cloneNode(true);
  item.dataset.id = livro.id;
  item.querySelector(".livro__titulo").textContent = livro.titulo;
  item.querySelector(".livro__autor").textContent = livro.autor;
  return item;
}

lista.replaceChildren(...livros.map(criarItem));
```

É assim que o [projeto](projeto-lista-de-leitura/README.md) desenha a lista.

## Navegar pela árvore

```js
item.parentElement;
lista.children; // só elementos (HTMLCollection)
lista.firstElementChild;
item.nextElementSibling;
```

## Exercícios

Use uma página com `<ul id="compras"></ul>`, `<input id="novo">` e `<p id="total"></p>`.

1. A partir de `const compras = ["arroz", "feijão", "café"]`, desenhe um `<li>` para cada item.
2. Escreva `desenhar()` que limpa e redesenha a lista e mostra "3 itens" no `#total`.
3. Destaque com a classe `importante` os itens que terminam em "!".

<details>
<summary>Ver respostas</summary>

```js
const compras = ["arroz", "feijão", "café!"];
const lista = document.querySelector("#compras");
const total = document.querySelector("#total");

function desenhar() {
  lista.replaceChildren(
    ...compras.map((nome) => {
      const item = document.createElement("li");
      item.textContent = nome;
      item.classList.toggle("importante", nome.endsWith("!"));
      return item;
    }),
  );
  total.textContent = `${compras.length} ${compras.length === 1 ? "item" : "itens"}`;
}

desenhar();
```
</details>
