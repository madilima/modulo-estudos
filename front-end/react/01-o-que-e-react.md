# 1. O que é React, onde e por que é usado

## O que é

**React** é uma biblioteca JavaScript para construir **interfaces de usuário** (telas) a partir de **componentes**: pedaços de interface independentes e reutilizáveis, escritos como funções.

Você descreve **como a tela deve ficar** para cada estado dos dados, e o React cuida de atualizar o navegador quando os dados mudam.

```tsx
function Saudacao({ nome }: { nome: string }) {
  return <h1>Olá, {nome}!</h1>
}
```

**Resposta direta:** React não é uma linguagem nem um framework completo. É uma biblioteca focada em **UI**. Rotas, busca de dados no servidor e build ficam com outras ferramentas (Vite, React Router, Next.js...).

> 💡 Já existe um resumo introdutório em [../resumos/02-frontend-react.md](../../fundamentos/web/02-frontend-react.md). Este material vai do básico ao intermediário, com exemplos que rodam e dois projetos.

---

## O problema que o React resolve

Sem React, você muda a tela "na mão", passo a passo (**imperativo**):

```js
// JavaScript puro: cada mudança precisa ser feita no DOM manualmente
let quantidade = 0
const botao = document.querySelector('#botao')
const contador = document.querySelector('#contador')

botao.addEventListener('click', () => {
  quantidade++
  contador.textContent = quantidade          // atualizar o texto
  botao.disabled = quantidade >= 10          // atualizar o botão
  if (quantidade >= 10) mostrarAviso()       // e lembrar de tudo o que depende disso...
})
```

Com React, você descreve o resultado (**declarativo**):

```tsx
function Contador() {
  const [quantidade, setQuantidade] = useState(0)
  return (
    <>
      <p>{quantidade}</p>
      <button onClick={() => setQuantidade(quantidade + 1)} disabled={quantidade >= 10}>
        +1
      </button>
      {quantidade >= 10 && <p>Limite atingido!</p>}
    </>
  )
}
```

Numa tela com dezenas de informações que dependem umas das outras, o jeito imperativo vira uma fonte infinita de bugs ("esqueci de atualizar aquele pedaço"). No React, **a tela é sempre uma função dos dados**:

```
UI = f(estado)
```

---

## Como funciona por dentro (o básico)

```
  1. Algo muda o estado        2. React chama os componentes     3. React compara e atualiza
     (clique, resposta da API)     de novo ("renderiza")             só o que mudou no DOM
  ┌──────────────────────┐      ┌──────────────────────────┐      ┌───────────────────────┐
  │ setQuantidade(1)     │ ───▶ │ <Contador> devolve um    │ ───▶ │ o <p> muda de 0 para 1│
  │                      │      │ novo "desenho" da tela   │      │ (o resto fica igual)  │
  └──────────────────────┘      └──────────────────────────┘      └───────────────────────┘
        gatilho                        renderização                       commit
```

- **Renderizar** = o React chama a sua função de componente para saber como a tela deve ficar. Não é desenhar na tela ainda.
- **Reconciliação** = comparar o resultado novo com o anterior (a famosa ideia do "Virtual DOM") e descobrir a menor mudança necessária.
- **Commit** = aplicar só essas mudanças no DOM real.

Por isso componentes precisam ser **puros**: o React pode chamá-los várias vezes, e eles devem devolver sempre o mesmo resultado para as mesmas entradas.

---

## Um pouco de história

| Ano | Marco |
|---|---|
| 2011 | Criado por Jordan Walke no Facebook, usado no feed de notícias |
| 2013 | Lançado como código aberto |
| 2015 | **React Native**: o mesmo modelo para apps de celular |
| 2019 | **Hooks** (React 16.8): `useState`, `useEffect`... Componentes de classe deixam de ser necessários |
| 2022 | React 18: renderização concorrente (`useTransition`, Suspense para dados) |
| 2024 | **React 19**: Actions (`useActionState`, `useOptimistic`), `use()`, Server Components estáveis, `ref` como prop |
| 2025 | **React Compiler 1.0** (memoização automática) e React 19.2 (`<Activity>`, `useEffectEvent`). O antigo **Create React App** foi oficialmente descontinuado |

**Resposta direta:** para começar um projeto hoje, use **Vite** (só o React no navegador) ou um **framework** como **Next.js** (React no servidor também). Não use Create React App.

---

## O ecossistema

| Peça | O que faz | Usado neste material |
|---|---|---|
| **React** + **React DOM** | Componentes e a ligação com o navegador | Tudo |
| **Vite** | Servidor de desenvolvimento e build | Exemplos e projetos |
| **TypeScript** | Tipos no JavaScript | Tudo |
| **React Router** | Rotas (várias "páginas" num app) | Cap. 7 e Projeto 2 |
| **Tailwind CSS** | Estilos com classes utilitárias | Projeto 2 |
| **Vitest + Testing Library** | Testes | Cap. 8 e projetos |
| **Next.js** | Framework: React no servidor, rotas por pastas, SEO | [Material de Next.js](../nextjs/README.md) |
| **React Native / Expo** | Apps iOS e Android | — |
| TanStack Query, SWR | Cache de dados vindos de APIs | Citado no cap. 5 |
| Zustand, Redux Toolkit | Estado global em apps grandes | Citado no cap. 6 |
| React Hook Form, Zod | Formulários grandes e validação | Citado no cap. 4 |

---

## React x Angular x Vue

| | **React** | **Angular** | **Vue** |
|---|---|---|---|
| Tipo | Biblioteca de UI | Framework completo | Framework progressivo |
| Mantido por | Meta + comunidade | Google | Comunidade (Evan You) |
| Templates | JSX (JavaScript) | HTML com diretivas | HTML com diretivas (ou JSX) |
| Rotas, formulários, HTTP | Bibliotecas à parte | Já vem tudo | Bibliotecas oficiais |
| Curva de aprendizado | Média | Mais alta | Mais baixa |
| Mercado no Brasil | O mais pedido | Forte em bancos e empresas grandes | Menor, mas presente |

> 💡 Para estudar Angular, veja o [material de Angular](../angular/README.md).

---

## Onde o React é usado

Empresas como **Meta** (Facebook, Instagram), **Netflix**, **Airbnb**, **Discord**, **Shopify** e **Microsoft** (partes do Office na web) usam React. No Brasil, é a biblioteca de front-end mais pedida em vagas, de startups a bancos.

| Caso de uso | Exemplo |
|---|---|
| **Painéis e sistemas internos** | Backoffice, CRM, dashboards (muitos formulários, tabelas, filtros) |
| **E-commerce** | Catálogo, carrinho, checkout ([Projeto 2](../../projetos/prontos/react-loja/README.md)) |
| **Apps de produtividade** | Controle financeiro, tarefas, agenda ([Projeto 1](../../projetos/prontos/react-controle-gastos/README.md)) |
| **Redes sociais e conteúdo** | Feeds, chats, notificações em tempo real |
| **Sites com SEO** | Blogs, portais, lojas (aí entra o Next.js) |
| **Apps de celular** | Com React Native |

### Quando o React NÃO é a melhor escolha

- Um site **estático e simples** (uma landing page, um currículo): HTML e CSS resolvem.
- Uma página que é **quase toda texto** e precisa ser achada no Google: prefira um framework que gere HTML no servidor (Next.js, Astro).
- Um sistema em que o time inteiro já domina outra tecnologia e não há motivo para trocar.

---

## Revisão

1. React é uma linguagem, uma biblioteca ou um framework? O que ele resolve?
2. Qual a diferença entre o jeito imperativo e o declarativo de atualizar a tela?
3. O que significa "renderizar" no React?
4. Por que componentes precisam ser puros?
5. Que ferramenta usar hoje para criar um projeto React?

<details>
<summary>Ver respostas</summary>

1. Uma biblioteca de interface. Ela organiza a tela em componentes e atualiza o DOM sozinha quando os dados mudam.
2. Imperativo: você diz **cada passo** da mudança no DOM. Declarativo: você descreve **como a tela deve ficar** para cada estado, e o React descobre o que mudar.
3. O React chamar a função do componente para saber o que deve aparecer. Depois ele compara com o resultado anterior e só então aplica as diferenças no DOM (commit).
4. Porque o React pode chamá-los várias vezes (inclusive de propósito, no modo de desenvolvimento) e precisa receber sempre o mesmo resultado para as mesmas props e o mesmo estado.
5. Vite (`npm create vite@latest`) para um app que roda no navegador, ou um framework como o Next.js. O Create React App foi descontinuado.

</details>

---

➡️ Próximo: [2. Ambiente, JSX e TypeScript](02-ambiente-jsx-typescript.md)
