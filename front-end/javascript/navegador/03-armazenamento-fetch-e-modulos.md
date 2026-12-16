# 3. Armazenamento, `fetch` e módulos

**Resposta direta:** `localStorage` guarda texto no navegador e sobrevive ao recarregar (use `JSON.stringify`/`JSON.parse` para objetos). `fetch(url)` busca dados de uma API e devolve uma `Promise`; com `await` o código fica em sequência. `<script type="module">` permite dividir o código em arquivos com `import`/`export`.

## `localStorage` e `sessionStorage`

```js
localStorage.setItem("tema", "escuro");
localStorage.getItem("tema"); // "escuro" (ou null se não existir)
localStorage.removeItem("tema");
```

| | `localStorage` | `sessionStorage` |
|--|----------------|------------------|
| Dura | até alguém apagar | até fechar a aba |
| Compartilhado entre abas | sim (mesmo site) | não |
| Tamanho | ~5 MB por site | ~5 MB |
| Tipo do valor | **só texto** | só texto |

### Guardando objetos

```js
const CHAVE = "lista-de-leitura:livros"; // prefixo evita colisão com outras partes do site

export function salvarLivros(livros) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(livros));
  } catch (erro) {
    console.warn("Não foi possível salvar a lista:", erro); // cota cheia, modo privado...
  }
}

export function carregarLivros() {
  try {
    const texto = localStorage.getItem(CHAVE);
    const dados = texto ? JSON.parse(texto) : [];
    return Array.isArray(dados) ? dados : [];
  } catch {
    return []; // JSON corrompido: começa vazio em vez de quebrar a página
  }
}
```

⚠️ Cuidados:

- `localStorage.setItem("x", { a: 1 })` grava o texto `"[object Object]"`. Sempre `JSON.stringify`.
- `localStorage` é acessível por qualquer script da página: **nunca** guarde senha ou token sensível ali.
- O valor é do **navegador** daquela pessoa. Outra máquina, outro navegador ou aba anônima não enxergam.

## `fetch`: conversando com APIs

```js
async function buscarUsuario(id) {
  const resposta = await fetch(`https://api.exemplo.com/usuarios/${id}`);
  if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
  return resposta.json(); // também é uma Promise
}
```

⚠️ **`fetch` só rejeita em falha de rede.** Um 404 ou 500 chega como resposta "normal", com `resposta.ok === false`. Sempre confira `ok` (ou `status`).

### Montando URLs com segurança

```js
const url = new URL("https://openlibrary.org/search.json");
url.searchParams.set("title", termo); // codifica espaços, acentos e &
url.searchParams.set("limit", "5");
const resposta = await fetch(url);
```

Concatenar texto (`"...?title=" + termo`) quebra quando o termo tem `&`, `#` ou espaço.

### Enviando dados

```js
const resposta = await fetch("/api/livros", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ titulo: "Dom Casmurro", autor: "Machado de Assis" }),
});
```

### Os três estados de uma busca

Toda tela que busca dados tem **carregando**, **sucesso** e **erro**. Mostre os três:

```js
async function carregar() {
  lista.replaceChildren();
  mensagem.textContent = "Carregando…";
  botao.disabled = true;
  try {
    const livros = await buscarLivros();
    mensagem.textContent = livros.length === 0 ? "Nenhum resultado." : "";
    lista.replaceChildren(...livros.map(criarItem));
  } catch (erro) {
    mensagem.textContent = "Não foi possível carregar. Tente de novo.";
    console.error(erro);
  } finally {
    botao.disabled = false; // roda dando certo ou errado
  }
}
```

### Cancelando buscas velhas: `AbortController`

Numa busca enquanto se digita, a resposta de "Dom" pode chegar **depois** da de "Dom Casmurro" e sobrescrever o resultado certo. Cancele a anterior:

```js
let controleAtual = null;

export async function sugerirTitulos(termo) {
  controleAtual?.abort(); // cancela a busca anterior, se houver
  controleAtual = new AbortController();
  const resposta = await fetch(url, { signal: controleAtual.signal });
  // ...
}
```

A busca cancelada rejeita com um erro de nome `AbortError`, que deve ser ignorado:

```js
catch (erro) {
  if (erro.name !== "AbortError") mostrarErro(erro);
}
```

### `debounce`: esperar a pessoa parar de digitar

Sem isso, digitar "Dom Casmurro" faria 12 requisições.

```js
export function debounce(funcao, esperaMs) {
  let temporizador;
  return (...argumentos) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcao(...argumentos), esperaMs);
  };
}

const buscarSugestoes = debounce((termo) => sugerirTitulos(termo), 400);
campo.addEventListener("input", () => buscarSugestoes(campo.value));
```

Cada tecla reinicia o cronômetro; a função só roda 400 ms depois da **última** tecla. É uma closure na prática: `temporizador` sobrevive entre as chamadas.

### CORS em uma frase

O navegador só deixa a sua página ler respostas de **outro domínio** se aquele servidor permitir (cabeçalho `Access-Control-Allow-Origin`). APIs públicas como a Open Library permitem; se aparecer `blocked by CORS policy` no console, o problema está na configuração do servidor, não no seu `fetch`.

## Módulos no navegador

```html
<script type="module" src="js/app.js"></script>
```

```js
// js/armazenamento.js
export function carregarLivros() { /* ... */ }

// js/app.js
import { carregarLivros, salvarLivros } from "./armazenamento.js";
```

O que muda com `type="module"`:

- `import`/`export` funcionam; o caminho é relativo e **leva a extensão** `.js`.
- O script já é `defer`: roda depois do HTML, sem precisar de `DOMContentLoaded`.
- Cada arquivo tem escopo próprio: nada vira variável global sem querer.
- Só funciona servido por **http(s)**. Abrindo o arquivo direto (`file://`), o navegador bloqueia por CORS. Use `python3 -m http.server` ou o Live Server.
- `await` direto no topo do arquivo é permitido.

### Como dividir os arquivos

A divisão do projeto segue uma regra simples: **quem toca no quê**.

| Arquivo | Toca em | Pode ser testado no Node? |
|---------|---------|---------------------------|
| `livros.js` | nada: funções puras com dados | ✅ sim |
| `armazenamento.js` | `localStorage` | só com simulação |
| `open-library.js` | rede (`fetch`) | só com simulação |
| `app.js` | DOM e eventos: liga tudo | ❌ precisa do navegador |

Quanto mais regra no arquivo puro, mais código você consegue testar com um simples `node --test`.

## Exercícios

1. Guarde o tema (claro/escuro) no `localStorage` e aplique ao abrir a página.
2. Busque `https://openlibrary.org/search.json?author=clarice+lispector&limit=10` e mostre os títulos numa lista, com "Carregando…" e mensagem de erro.
3. Transforme o exercício 2 numa busca por autor enquanto se digita, com `debounce` e `AbortController`.

<details>
<summary>Ver resposta do 1</summary>

```js
const salvo = localStorage.getItem("tema");
const sistemaEscuro = matchMedia("(prefers-color-scheme: dark)").matches;
let tema = salvo ?? (sistemaEscuro ? "escuro" : "claro");
document.documentElement.dataset.tema = tema;

document.querySelector("#alternar-tema").addEventListener("click", () => {
  tema = tema === "escuro" ? "claro" : "escuro";
  document.documentElement.dataset.tema = tema;
  localStorage.setItem("tema", tema);
});
```

```css
[data-tema="escuro"] {
  background: #14101c;
  color: #f2ecfa;
}
```
</details>
