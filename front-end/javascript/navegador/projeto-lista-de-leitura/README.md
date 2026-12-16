# Projeto: Lista de leitura

Uma página para organizar livros (quero ler, lendo, lido), feita com **HTML, CSS e JavaScript puro**. Junta os três capítulos do [módulo de JavaScript no navegador](../README.md):

- **DOM:** a lista é desenhada a partir de um `<template>`, com `replaceChildren` e `textContent`.
- **Eventos:** formulário com `submit` e `FormData`, delegação de eventos na lista, filtros com `aria-pressed`.
- **Armazenamento e rede:** os livros ficam no `localStorage`; ao digitar um título, sugestões chegam da API pública da **Open Library**, com `debounce` e `AbortController`.

## Rodando

```bash
cd front-end/javascript/navegador/projeto-lista-de-leitura
python3 -m http.server 5507
```

Abra <http://localhost:5507>. (Os módulos ES não carregam abrindo o `index.html` direto.)

Testes das regras, no Node 22:

```bash
npm test
```

```
# tests 5
# pass 5
# fail 0
```

## O que ele faz

- Adicionar livro com título, autor, páginas e status. O formulário valida e mostra as mensagens, marcando o campo com `aria-invalid` e levando o foco até ele.
- Ao digitar três letras ou mais no título, sugere obras da Open Library; escolher uma sugestão preenche autor e páginas.
- Trocar o status direto na lista; livros lidos aparecem riscados.
- Filtrar por status e buscar por título ou autor, **sem diferenciar acentos** ("clarice" acha "Clarice").
- Resumo no topo: total, lidos e páginas lidas.
- Tudo continua lá depois de recarregar a página.

## Arquivos

| Arquivo | Papel |
|---------|-------|
| [`index.html`](index.html) | a estrutura, o formulário e o `<template>` de um item |
| [`estilo.css`](estilo.css) | variáveis CSS, grid de duas colunas a partir de 768 px |
| [`js/livros.js`](js/livros.js) | **regras puras**: validar, criar, filtrar, resumir, normalizar texto |
| [`js/armazenamento.js`](js/armazenamento.js) | ler e gravar no `localStorage`, à prova de JSON corrompido |
| [`js/open-library.js`](js/open-library.js) | `fetch` com `URL`, `AbortController` e `debounce` |
| [`js/app.js`](js/app.js) | o estado, a função `desenhar()` e todos os eventos |
| [`livros.test.js`](livros.test.js) | 5 testes das regras com `node:test` |

## O fluxo do `app.js`

```js
const estado = { livros: carregarLivros(), filtro: "todos", busca: "", sugestoes: [] };

function desenhar() {
  const visiveis = filtrarLivros(estado.livros, estado);
  lista.replaceChildren(...visiveis.map(criarItem));
  // ...resumo, filtros, mensagem de lista vazia
}

function atualizar(mudanca) {
  mudanca(); // 1. muda o estado
  salvarLivros(estado.livros); // 2. persiste
  desenhar(); // 3. redesenha
}
```

Todo evento termina em `atualizar(...)` ou `desenhar()`. A tela nunca é editada "aos pedaços"; ela é sempre **consequência** do estado. Para ver por que isso importa, tente imaginar como seria manter o resumo do topo certo se cada clique mexesse só no item clicado.

## Pontos de atenção no código

- `textContent` em todo dado digitado: um título como `<img src=x onerror=...>` aparece como texto, não executa.
- `crypto.randomUUID()` gera os ids: não repetem nem depois de remover itens.
- `normalize("NFD")` + remover os acentos (`̀-ͯ`) é o truque para buscar sem acento.
- `||=` em `autor.value ||= escolhida.autor` só preenche se o campo estiver vazio.

## Melhorias para praticar

1. Botão "Desfazer" por alguns segundos depois de remover (no lugar do `confirm`).
2. Ordenar por título, autor ou data de criação.
3. Mostrar a capa: a Open Library tem capas em `https://covers.openlibrary.org/b/id/<cover_i>-M.jpg` (peça o campo `cover_i` na busca).
4. Exportar e importar a lista como arquivo `.json`.
5. Reescrever em TypeScript, criando a interface `Livro` (veja a [trilha de TypeScript](../../../typescript/README.md)).
6. Refazer em React e comparar: `estado` vira `useState`, `desenhar()` vira o JSX.
