# Aula 2 — Front-end (React)

## O que é Front-end?

É a parte da aplicação que roda **no navegador do usuário**. Tudo que você vê, clica e interage numa página web é front-end: botões, formulários, menus, animações.

O front-end é construído com três tecnologias base — **HTML**, **CSS** e **JavaScript** — mas no mercado atual, dificilmente você vai construir uma aplicação grande usando só isso puro. Por isso existe o **React**.

---

## 1. Antes do React: a base necessária

Você precisa saber, no mínimo, o básico de:

- **HTML**: estrutura (tags como `<div>`, `<h1>`, `<button>`)
- **CSS**: estilização (cores, layout, `flexbox`, `grid`)
- **JavaScript**: lógica (variáveis, funções, arrays, objetos, manipulação do DOM)

React é uma **biblioteca JavaScript**, então sem dominar JS, você vai só copiar código sem entender.

---

## 2. O que é o React

**React** é uma biblioteca JavaScript criada pelo Facebook (Meta) para construir interfaces de usuário (UI) de forma componentizada e reativa.

**Resposta direta:** React não é uma linguagem, é uma biblioteca que ajuda a organizar e atualizar a interface de forma eficiente, sem você precisar manipular o DOM manualmente.

### Por que usar React em vez de JS puro?

| JavaScript puro | React |
|---|---|
| Você manipula o DOM manualmente (`document.querySelector`) | Você declara como a UI deve parecer, o React atualiza o DOM sozinho |
| Código tende a ficar bagunçado em projetos grandes | Organização em componentes reutilizáveis |
| Reatividade manual (trabalhosa) | Estado reativo — a tela atualiza sozinha quando os dados mudam |

---

## 3. Componentes — o conceito central do React

Tudo no React é um **componente**: um pedaço de interface reutilizável, escrito como uma função JavaScript que retorna algo parecido com HTML (chamado **JSX**).

### Exemplo de componente simples

```jsx
function BotaoSaudacao() {
  return (
    <button>
      Olá, mundo!
    </button>
  );
}

export default BotaoSaudacao;
```

### O que é JSX?

**JSX** é uma extensão de sintaxe que permite escrever HTML dentro do JavaScript. Não é HTML de verdade — o React converte isso em chamadas JavaScript por baixo dos panos.

```jsx
// Isso que você escreve:
const elemento = <h1>Bem-vindo</h1>;

// Vira algo parecido com isso, internamente:
const elemento = React.createElement('h1', null, 'Bem-vindo');
```

---

## 4. Props — passando dados entre componentes

**Props** (propriedades) são a forma de um componente "pai" enviar dados para um componente "filho".

```jsx
function CartaoUsuario(props) {
  return (
    <div>
      <h2>{props.nome}</h2>
      <p>{props.cargo}</p>
    </div>
  );
}

// Uso do componente, passando props:
function App() {
  return (
    <CartaoUsuario nome="Ana Silva" cargo="Desenvolvedora Fullstack" />
  );
}
```

**Resposta direta:** Props são somente leitura — o componente filho não pode alterar os dados recebidos, apenas usá-los.

---

## 5. State (Estado) — dados que mudam

Enquanto props vêm de fora, **state** é o dado que o próprio componente controla e que pode mudar ao longo do tempo (ex: valor de um input, contador, item selecionado).

No React moderno, usamos o **Hook `useState`**:

```jsx
import { useState } from 'react';

function Contador() {
  const [contagem, setContagem] = useState(0);

  return (
    <div>
      <p>Você clicou {contagem} vezes</p>
      <button onClick={() => setContagem(contagem + 1)}>
        Clicar
      </button>
    </div>
  );
}
```

**Como funciona:**
- `useState(0)` inicializa o estado com valor `0`
- `contagem` é o valor atual
- `setContagem` é a função usada para atualizar esse valor
- Sempre que `setContagem` é chamado, o React **re-renderiza** o componente automaticamente

---

## 6. Hooks — os "ganchos" do React

Hooks são funções especiais que permitem "conectar" funcionalidades do React em componentes funcionais.

### Os hooks mais usados no dia a dia

| Hook | Para que serve |
|---|---|
| `useState` | Guardar e atualizar dados que mudam (estado) |
| `useEffect` | Executar código em resposta a mudanças (ex: buscar dados de uma API) |
| `useContext` | Compartilhar dados entre vários componentes sem passar props manualmente |

### Exemplo de `useEffect` — buscando dados de uma API

```jsx
import { useState, useEffect } from 'react';

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch('https://api.exemplo.com/usuarios')
      .then(resposta => resposta.json())
      .then(dados => setUsuarios(dados));
  }, []); // array vazio = executa só uma vez, quando o componente é montado

  return (
    <ul>
      {usuarios.map(usuario => (
        <li key={usuario.id}>{usuario.nome}</li>
      ))}
    </ul>
  );
}
```

**Resposta direta sobre o array `[]` no final do `useEffect`:** ele define **quando** o efeito deve rodar de novo. Vazio = só na primeira renderização. Com variáveis dentro (`[contagem]`) = roda toda vez que `contagem` mudar.

---

## 7. Eventos no React

Eventos (clique, digitação, envio de formulário) são tratados de forma parecida com HTML, mas em **camelCase** e recebendo uma função.

```jsx
function Formulario() {
  const [nome, setNome] = useState('');

  function aoEnviar(evento) {
    evento.preventDefault(); // evita recarregar a página
    alert(`Nome enviado: ${nome}`);
  }

  return (
    <form onSubmit={aoEnviar}>
      <input
        type="text"
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
      />
      <button type="submit">Enviar</button>
    </form>
  );
}
```

---

## 8. Renderização condicional e listas

### Condicional

```jsx
function Mensagem({ estaLogado }) {
  return (
    <div>
      {estaLogado ? <p>Bem-vindo de volta!</p> : <p>Por favor, faça login.</p>}
    </div>
  );
}
```

### Listas (sempre use a prop `key`)

```jsx
function ListaFrutas() {
  const frutas = ['Maçã', 'Banana', 'Uva'];

  return (
    <ul>
      {frutas.map((fruta, index) => (
        <li key={index}>{fruta}</li>
      ))}
    </ul>
  );
}
```

**Resposta direta sobre `key`:** é um identificador único que ajuda o React a saber qual item da lista mudou, foi adicionado ou removido — sem isso, o React pode renderizar errado ou de forma ineficiente.

---

## 9. Estrutura básica de um projeto React

Um projeto React moderno (criado com **Vite**, por exemplo) costuma ter essa estrutura:

```
meu-projeto/
├── node_modules/       # bibliotecas instaladas
├── public/             # arquivos estáticos
├── src/
│   ├── components/     # componentes reutilizáveis
│   ├── pages/          # páginas da aplicação
│   ├── App.jsx          # componente principal
│   └── main.jsx          # ponto de entrada da aplicação
├── package.json        # dependências e scripts do projeto
└── index.html
```

### Como criar um projeto React (comando usado hoje em dia)

```bash
npm create vite@latest meu-projeto -- --template react
cd meu-projeto
npm install
npm run dev
```

---

## 10. Consumindo uma API (integração com o back-end)

Isso é o que conecta o front-end (React) com o back-end (Java/Spring ou Python/Flask, vistos na próxima aula):

```jsx
useEffect(() => {
  fetch('http://localhost:8080/api/produtos')
    .then(res => res.json())
    .then(data => setProdutos(data))
    .catch(err => console.error('Erro ao buscar produtos:', err));
}, []);
```

---

## Resumo rápido (perguntas e respostas diretas)

**O que é React?**
Uma biblioteca JavaScript para construir interfaces através de componentes reutilizáveis.

**O que é JSX?**
Uma sintaxe que mistura HTML com JavaScript, convertida internamente em código JS puro.

**Qual a diferença entre props e state?**
Props vêm de fora e são somente leitura; state é interno ao componente e pode ser alterado.

**Para que serve o `useEffect`?**
Para executar ações em resposta a eventos do ciclo de vida do componente, como buscar dados quando ele é montado.

**Por que usar `key` em listas?**
Para o React identificar de forma eficiente o que mudou entre renderizações.

---

## Próximos passos

Com o front-end pronto para exibir dados, a próxima aula (Back-end) mostra como criar as APIs que alimentam esse React — usando **Java com Spring** ou **Python com Flask**.
