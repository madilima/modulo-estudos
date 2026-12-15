# 2. Ambiente, JSX e o mínimo de TypeScript

## O JavaScript que você precisa saber antes

React é "só JavaScript". Estes recursos aparecem em **toda** linha de código React:

| Recurso | Exemplo | Para que serve no React |
|---|---|---|
| Arrow function | `const somar = (a, b) => a + b` | Eventos e callbacks |
| Desestruturação | `const { nome, idade } = pessoa` | Ler props: `function Card({ titulo })` |
| Desestruturação de array | `const [valor, setValor] = useState(0)` | Todo hook de estado |
| Spread | `{ ...pessoa, idade: 30 }`, `[...lista, item]` | Atualizar estado sem mutar |
| `map` / `filter` / `reduce` | `lista.map(i => <li>{i}</li>)` | Listas e cálculos |
| Template string | `` `/produto/${id}` `` | URLs, classes CSS |
| Ternário e `&&` | `logado ? <Sair /> : <Entrar />` | Renderização condicional |
| `import` / `export` | `import { useState } from 'react'` | Organizar arquivos |
| `async` / `await` | `const r = await fetch(url)` | Buscar dados |
| Optional chaining | `usuario?.endereco?.cidade` | Dados que podem não existir |

---

## Criando um projeto com Vite

Pré-requisito: **Node.js 22 ou mais novo** (`node -v`).

```bash
npm create vite@latest meu-app -- --template react-ts
```

```bash
cd meu-app && npm install && npm run dev
```

O servidor abre em `http://localhost:5173` e atualiza a tela a cada vez que você salva um arquivo (*Hot Module Replacement*).

### Estrutura do projeto

```
meu-app/
├── index.html          a única página HTML; tem um <div id="root">
├── package.json        dependências e scripts (dev, build, lint, preview)
├── vite.config.ts      configuração do Vite (plugins)
├── tsconfig*.json      configuração do TypeScript
├── public/             arquivos servidos como estão (favicon, imagens)
└── src/
    ├── main.tsx        ponto de entrada: liga o React ao <div id="root">
    ├── App.tsx         componente principal
    └── index.css       estilos globais
```

| Script | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Confere os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve o `dist/` localmente, para testar o build |
| `npm run lint` | Procura problemas no código (o template atual usa o **Oxlint**) |

### O ponto de entrada: `main.tsx`

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- `createRoot(...)` cria a "raiz" do React dentro do `<div id="root">`.
- `<StrictMode>` **só age em desenvolvimento**: renderiza os componentes duas vezes e roda os efeitos duas vezes, para revelar código impuro e efeitos sem limpeza. Se algo "roda duas vezes" no seu `console.log`, é ele.

---

## JSX

JSX é a sintaxe "parecida com HTML" dentro do JavaScript. Ela é convertida em chamadas de função:

```tsx
<h1 className="titulo">Olá</h1>
// vira, mais ou menos:
jsx('h1', { className: 'titulo', children: 'Olá' })
```

### As regras

| Regra | ❌ | ✅ |
|---|---|---|
| Um elemento raiz por retorno | `return <h1/><p/>` | `return <><h1/><p/></>` (fragmento) |
| Toda tag fecha | `<input>` `<br>` | `<input />` `<br />` |
| `class` vira `className` | `<div class="x">` | `<div className="x">` |
| `for` vira `htmlFor` | `<label for="nome">` | `<label htmlFor="nome">` |
| Atributos em camelCase | `onclick`, `tabindex` | `onClick`, `tabIndex` |
| `style` é um objeto | `style="color: red"` | `style={{ color: 'red', fontSize: 18 }}` |
| JavaScript entre chaves | `<p>nome</p>` | `<p>{nome}</p>` |
| Comentário | `<!-- x -->` | `{/* x */}` |

Dentro das chaves vai qualquer **expressão** (algo que produz um valor): variáveis, contas, chamadas de função, ternários, `map`. **Não** vão comandos como `if`, `for` ou `const`.

Exemplo completo: [exemplos/src/exemplos/cap02-jsx.tsx](exemplos/src/exemplos/cap02-jsx.tsx)

```tsx
const usuario = { nome: 'Maria', cidade: 'São Paulo', tecnologias: ['React', 'TypeScript', 'COBOL'] }

export default function ExemploJsx() {
  return (
    <>
      <h3>{saudacao}, {usuario.nome}!</h3>
      <p>Hoje é {formatarData(hoje)}.</p>
      <p className="destaque" style={{ fontSize: 18, fontWeight: 600 }}>
        Você estuda {usuario.tecnologias.length} tecnologias: {usuario.tecnologias.join(', ')}.
      </p>
      <label htmlFor="apelido">Apelido</label>
      <input id="apelido" defaultValue="Madu" />
    </>
  )
}
```

---

## O mínimo de TypeScript para React

TypeScript acrescenta **tipos** ao JavaScript. O editor avisa erros antes de rodar ("essa prop não existe", "isso pode ser `null`") e o autocompletar fica muito melhor. O mercado usa TypeScript na grande maioria dos projetos React novos.

### Tipando props

```tsx
type CartaoProps = {
  titulo: string
  quantidade: number
  destaque?: boolean                    // ? = opcional
  cor?: 'verde' | 'cinza'               // union: só esses valores
  children: React.ReactNode             // qualquer coisa renderizável
  onFechar: () => void                  // função sem retorno
}

function Cartao({ titulo, quantidade, destaque = false, cor = 'cinza', children, onFechar }: CartaoProps) {
  // ...
}
```

### Tipando estado

```tsx
const [nome, setNome] = useState('')                    // inferido: string
const [itens, setItens] = useState<Item[]>([])          // array vazio precisa do tipo
const [usuario, setUsuario] = useState<Usuario | null>(null)
```

### Tipando eventos

```tsx
import type { ChangeEvent, SubmitEvent } from 'react'

function aoDigitar(e: ChangeEvent<HTMLInputElement>) { console.log(e.target.value) }
function aoEnviar(e: SubmitEvent<HTMLFormElement>) { e.preventDefault() }
```

> ⚠️ Em tutoriais antigos você vai ver `React.FormEvent`. Nos tipos atuais do React ele está marcado como **obsoleto**: para `onSubmit` use `SubmitEvent`, e para `onChange` use `ChangeEvent`.

### Dicas de TypeScript que o template do Vite já liga

| Configuração | Efeito |
|---|---|
| `strict` | Avisa quando algo pode ser `null`/`undefined` |
| `verbatimModuleSyntax` | Tipos precisam de `import type { ... }` |
| `noUnusedLocals` | Variável não usada vira erro no build |
| `erasableSyntaxOnly` | Proíbe `enum`. Use union de strings: `type Tipo = 'entrada' \| 'saida'` |

---

## Ferramentas que ajudam

- **React Developer Tools** (extensão do navegador): mostra a árvore de componentes, props e estado, e destaca o que renderizou.
- **Oxlint/ESLint** com as regras do React: avisa quebra das regras dos hooks e componentes impuros. Nos exemplos deste material, o linter pegou `new Date()` sendo chamado durante a renderização, e o código foi corrigido (veja `cap02-jsx.tsx`).
- **Prettier**: formata o código automaticamente.

---

## Rodando os exemplos deste material

```bash
cd modulo/react/exemplos && npm install && npm run dev
```

O app abre com um menu: cada item é o exemplo de um capítulo, e o caminho do arquivo aparece no topo.

---

## Exercícios

1. Corrija o JSX: `<div class="caixa"><img src={foto}><label for="x">Nome</label></div>`
2. Por que `{if (logado) { <p>Oi</p> }}` não funciona dentro do JSX? Como escrever?
3. Tipe as props de um componente `Botao` que recebe `texto` (obrigatório), `variante` (`'primario'` ou `'secundario'`, padrão `'primario'`) e `onClick` (opcional).
4. No app de exemplos, altere o `cap02-jsx.tsx` para mostrar a lista de tecnologias como uma `<ul>`.

<details>
<summary>Ver respostas</summary>

1. `<div className="caixa"><img src={foto} alt="" /><label htmlFor="x">Nome</label></div>` (e é bom ter `alt` na imagem).
2. `if` é um comando, não uma expressão. Use `{logado && <p>Oi</p>}` ou `{logado ? <p>Oi</p> : null}`, ou faça o `if` **antes** do `return`.
3. ```tsx
   type BotaoProps = {
     texto: string
     variante?: 'primario' | 'secundario'
     onClick?: () => void
   }
   function Botao({ texto, variante = 'primario', onClick }: BotaoProps) {
     return <button className={variante} onClick={onClick}>{texto}</button>
   }
   ```
4. ```tsx
   <ul>
     {usuario.tecnologias.map((tec) => <li key={tec}>{tec}</li>)}
   </ul>
   ```

</details>

---

⬅️ Anterior: [1. O que é React](01-o-que-e-react.md) · ➡️ Próximo: [3. Componentes, props e listas](03-componentes-props-listas.md)
