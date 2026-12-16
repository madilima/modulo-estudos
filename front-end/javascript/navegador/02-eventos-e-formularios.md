# 2. Eventos e formulários

**Resposta direta:** um **evento** é algo que acontece na página (clique, tecla, envio de formulário, rolagem). Você reage com `elemento.addEventListener("tipo", funcao)`. A função recebe um objeto `evento` com os detalhes. Em formulários, use o evento `submit` e chame `evento.preventDefault()` para a página não recarregar.

```js
const botao = document.querySelector("#salvar");

botao.addEventListener("click", (evento) => {
  console.log("clicou em", evento.target);
});
```

❌ Evite `onclick="..."` no HTML e `botao.onclick = ...`: misturam código com marcação e só permitem um ouvinte por evento.

## Eventos mais usados

| Evento | Quando | Em quê |
|--------|--------|--------|
| `click` | clique (ou Enter/Espaço num botão) | qualquer elemento |
| `input` | **a cada** alteração do valor | `input`, `textarea`, `select` |
| `change` | quando o valor é confirmado (sair do campo, escolher opção) | campos, `select`, checkbox |
| `submit` | envio do formulário (botão ou Enter) | `form` |
| `keydown` | tecla pressionada | elemento com foco, `document` |
| `focus` / `blur` | ganhou / perdeu o foco | campos, botões |
| `DOMContentLoaded` | o HTML terminou de carregar | `document` |
| `scroll`, `resize` | rolagem, mudança de tamanho | `window` |

## O objeto evento

```js
campo.addEventListener("input", (evento) => {
  evento.target; // o elemento onde aconteceu
  evento.target.value; // o valor atual
});

document.addEventListener("keydown", (evento) => {
  if ((evento.ctrlKey || evento.metaKey) && evento.key === "k") {
    evento.preventDefault(); // impede o atalho padrão do navegador
    abrirBusca();
  }
  if (evento.key === "Escape") fecharBusca();
});
```

- `evento.preventDefault()` cancela o comportamento padrão: enviar o formulário, seguir o link, digitar a tecla.
- `evento.stopPropagation()` impede o evento de subir para os pais (raramente necessário; veja abaixo).

## Propagação e delegação

Um clique num `<button>` dentro de um `<li>` dentro de um `<ul>` **sobe** (*bubbling*): dispara no botão, depois no `li`, depois no `ul`, até o `document`.

Isso permite a **delegação**: em vez de um ouvinte em cada botão, **um** ouvinte no pai atende todos, inclusive os itens criados depois.

```js
// ❌ ouvinte em cada botão: precisa refazer toda vez que a lista é redesenhada
document.querySelectorAll(".remover").forEach((botao) => botao.addEventListener("click", remover));

// ✅ delegação: um ouvinte na lista
lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest('[data-acao="remover"]');
  if (!botao) return; // o clique foi em outra parte do item

  const id = botao.closest(".livro").dataset.id;
  removerLivro(id);
});
```

`closest` é o segredo: o clique pode ter sido no ícone **dentro** do botão; `closest` sobe até achar o botão.

## Formulários

```html
<form id="formulario" novalidate>
  <label>
    Título
    <input name="titulo" required minlength="2" />
  </label>
  <label>
    Páginas
    <input name="paginas" type="number" min="1" />
  </label>
  <p class="erro" id="erro-formulario" role="alert"></p>
  <button type="submit">Adicionar</button>
</form>
```

```js
const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // sem isso, o navegador recarrega a página

  const dados = Object.fromEntries(new FormData(formulario));
  // { titulo: "Dom Casmurro", paginas: "256" }  ← tudo chega como TEXTO

  const erros = validarLivro(dados);
  if (Object.keys(erros).length > 0) {
    mostrarErros(erros);
    return;
  }

  adicionarLivro(dados);
  formulario.reset(); // limpa os campos
  formulario.elements.titulo.focus(); // devolve o foco para o primeiro campo
});
```

Detalhes importantes:

- Escute **`submit` no formulário**, e não `click` no botão: assim o Enter também funciona.
- `FormData` lê todos os campos pelo atributo **`name`**. Campo sem `name` fica de fora.
- Todo valor chega como **texto**: converta com `Number(...)` e valide.
- `formulario.elements.titulo` acessa o campo pelo `name`.
- `formulario.requestSubmit()` envia pelo código, disparando o evento `submit` e a validação.

### Validação

O HTML já valida sozinho (`required`, `type="email"`, `min`, `minlength`, `pattern`) e mostra balões do navegador. Com `novalidate` no `<form>`, você desliga os balões e mostra as mensagens do seu jeito, mantendo os atributos para acessibilidade e para o próprio `campo.validity`.

```js
function mostrarErros(erros) {
  for (const campo of formulario.elements) {
    if (campo.name) campo.setAttribute("aria-invalid", String(campo.name in erros));
  }
  document.querySelector("#erro-formulario").textContent = Object.values(erros).join(" ");
  formulario.querySelector('[aria-invalid="true"]')?.focus();
}
```

- `aria-invalid="true"` avisa leitores de tela e serve de gancho para o CSS (`input[aria-invalid="true"] { border-color: red; }`).
- `role="alert"` faz o leitor de tela anunciar a mensagem assim que ela aparece.
- ⚠️ Validação no navegador é **conforto** para quem usa. O servidor sempre valida de novo: qualquer pessoa pode mandar dados sem passar pela sua página.

## Acessibilidade em uma linha cada

- Use `<button>` para ações e `<a href>` para navegação. Um `<div>` com `click` não recebe foco nem funciona com teclado.
- Todo campo tem `<label>`.
- Botão que liga/desliga usa `aria-pressed="true|false"`.
- Depois de uma ação, cuide do **foco** (voltar ao campo, ir para a mensagem de erro).

## Exercícios

1. Contador: botões `−` e `+` e um `<output>`. O `−` fica desabilitado no zero.
2. Campo de busca que filtra uma lista enquanto se digita (evento `input`).
3. Formulário de contato com nome e e-mail: mostre os erros embaixo de cada campo e, se tudo estiver certo, troque o formulário por "Mensagem enviada!".

<details>
<summary>Ver resposta do 1</summary>

```html
<button id="menos">−</button>
<output id="valor">0</output>
<button id="mais">+</button>
```

```js
let valor = 0;
const saida = document.querySelector("#valor");
const menos = document.querySelector("#menos");

function desenhar() {
  saida.textContent = valor;
  menos.disabled = valor === 0;
}

document.querySelector("#mais").addEventListener("click", () => {
  valor++;
  desenhar();
});
menos.addEventListener("click", () => {
  valor--;
  desenhar();
});

desenhar();
```
</details>
