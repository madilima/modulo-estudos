# 7. Rotas (React Router) e estilos

# Parte A: rotas

Um app React feito com Vite tem **uma única página HTML**: é uma *SPA* (*single-page application*). As "páginas" são componentes trocados pelo JavaScript conforme a URL, sem recarregar o navegador. Quem faz essa troca é o **roteador**.

O mais usado é o **React Router** (versão 8 no momento deste material).

```bash
npm install react-router
```

> ⚠️ **Mudança da versão 8:** o pacote antigo `react-router-dom` **não existe mais**. Tudo vem de `react-router`, e o `RouterProvider` vem de `react-router/dom`. Tutoriais com `react-router-dom` são das versões 6/7.

### Os três "modos" do React Router

| Modo | Como se usa | Para quê |
|---|---|---|
| Declarativo | `<BrowserRouter>` + `<Routes>` | Só trocar telas pela URL |
| **Dados** (usado aqui) | `createBrowserRouter([...])` + `<RouterProvider>` | Também carrega dados (`loader`), trata erros por rota e mostra estado de carregamento |
| Framework | Plugin do Vite + arquivos de rota | App completo com renderização no servidor (parecido com o Next.js) |

### Configurando as rotas

Do [Projeto 2](../../projetos/prontos/react-loja/src/rotas.ts):

```tsx
import { createBrowserRouter } from 'react-router'

export const roteador = createBrowserRouter([
  {
    path: '/',
    Component: Layout,                 // cabeçalho + <Outlet />
    children: [
      {
        ErrorBoundary: PaginaErro,     // erros das filhas aparecem dentro do layout
        children: [
          { index: true, Component: Catalogo, loader: carregarCatalogo },        // "/"
          { path: 'produto/:id', Component: ProdutoDetalhe, loader: carregarProduto },
          { path: 'carrinho', Component: Carrinho },
          {
            path: 'checkout',
            lazy: async () => ({ Component: (await import('./paginas/Checkout')).default }),
          },
          { path: '*', Component: PaginaErro },                                  // 404
        ],
      },
    ],
  },
])
```

```tsx
// main.tsx
import { RouterProvider } from 'react-router/dom'
createRoot(root).render(<RouterProvider router={roteador} />)
```

| Conceito | O que é |
|---|---|
| Rotas aninhadas (`children`) | O pai renderiza `<Outlet />` no lugar onde a filha deve aparecer. Ótimo para layouts |
| `index: true` | A rota "padrão" do pai (a página inicial) |
| `:id` | **Parâmetro** dinâmico: `/produto/42` → `useParams().id === '42'` |
| `*` | Qualquer URL que não bateu com nenhuma outra (404) |
| `lazy` | Baixa o código da rota só quando ela é acessada |

### Navegando

```tsx
import { Link, NavLink, useNavigate } from 'react-router'

<Link to="/carrinho">Carrinho</Link>                     // troca a página sem recarregar
<NavLink to="/" end className={({ isActive }) => isActive ? 'ativo' : ''}>Produtos</NavLink>

const navigate = useNavigate()
navigate(`/pedido/${numero}`, { replace: true })          // navegar por código
```

> ⚠️ Use `<Link>`, não `<a href>`, para links internos: o `<a>` recarrega a página inteira e perde o estado do app.

### Estado na URL: `useSearchParams` e `<Form>`

Filtros, busca e página atual devem ficar **na URL**: dá para compartilhar o link, recarregar e usar o botão voltar.

```tsx
// O <Form> do React Router com method GET (o padrão) muda a URL para /?q=texto
<Form role="search">
  <input type="search" name="q" defaultValue={parametros.busca} />
  <button>Buscar</button>
</Form>

// Links mantendo os outros parâmetros
const [parametros] = useSearchParams()
const novos = new URLSearchParams(parametros)
novos.set('pagina', '2')
<Link to={`?${novos}`}>Próxima</Link>
```

### Loaders: dados antes da página

O `loader` roda **antes** de a rota aparecer. A página recebe os dados prontos com `useLoaderData`, sem `useEffect` e sem estado de "carregando" dentro dela:

```tsx
// loaders.ts
export async function carregarCatalogo({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url)
  const parametros = { busca: url.searchParams.get('q') ?? '', /* ... */ }
  // as duas requisições saem ao mesmo tempo
  const [pagina, categorias] = await Promise.all([
    listarProdutos(parametros, request.signal), // signal: cancela se a pessoa navegar
    listarCategorias(request.signal),
  ])
  return { pagina, categorias, parametros }
}

// Catalogo.tsx
const { pagina, categorias, parametros } = useLoaderData<typeof carregarCatalogo>()
```

Enquanto um loader roda, `useNavigation().state` vale `'loading'`. O layout do Projeto 2 usa isso para mostrar uma barra de progresso no topo.

### Erros por rota

```tsx
// no loader: lançar uma resposta de erro
if (!produto) throw data('Produto não encontrado', { status: 404 })

// no ErrorBoundary da rota
const erro = useRouteError()
if (isRouteErrorResponse(erro)) {
  return <p>Erro {erro.status}: {String(erro.data)}</p>
}
```

O erro sobe até o `ErrorBoundary` mais próximo. Pondo o boundary numa rota **sem caminho**, dentro do layout, o menu continua na tela quando uma página falha.

Exemplo pequeno, dentro do app de exemplos (com `createMemoryRouter`, que não mexe na URL do navegador): [cap07-rotas.tsx](exemplos/src/exemplos/cap07-rotas.tsx). Exemplo completo: o [Projeto 2](../../projetos/prontos/react-loja/README.md).

---

# Parte B: estilos

| Jeito | Como | Prós | Contras |
|---|---|---|---|
| **CSS global** | `import './index.css'` | Simples | Classes de um componente podem "vazar" para outro |
| **CSS Modules** | `Botao.module.css` + `import estilos from './Botao.module.css'` | Classes **com escopo** (nome único gerado), CSS normal | Um arquivo de CSS por componente |
| **Tailwind CSS** | Classes utilitárias no JSX: `className="rounded-xl bg-indigo-600 px-4"` | Muito rápido de escrever, sem inventar nomes, CSS final pequeno | JSX com muitas classes, precisa aprender os nomes |
| **Estilo inline** | `style={{ width: \`${progresso}%\` }}` | Bom para valores **calculados** | Sem `:hover`, media queries etc. |
| CSS-in-JS | styled-components, Emotion | Estilo junto do componente | Custo em tempo de execução; menos usado com Server Components |

### CSS Modules

```css
/* Botao.module.css */
.botao { border-radius: 999px; }
.primario { background: #4f46e5; color: white; }
```

```tsx
import estilos from './Botao.module.css'

const classes = [estilos.botao, variante === 'primario' && estilos.primario]
  .filter(Boolean)
  .join(' ')

<button className={classes}>...</button>
```

O Vite transforma `.botao` em algo como `_botao_1i3t3_2`, então dois componentes podem ter uma classe `.botao` sem conflito. Exemplo: [cap07-estilos.tsx](exemplos/src/exemplos/cap07-estilos.tsx). O [Projeto 1](../../projetos/prontos/react-controle-gastos/README.md) usa CSS Modules em todos os componentes.

### Tailwind CSS v4

```bash
npm install tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()] })
```

```css
/* index.css: uma linha só */
@import 'tailwindcss';
```

```tsx
<button className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
  Comprar
</button>
```

Prefixos importantes: `hover:`, `focus:`, `disabled:`, `dark:` (modo escuro), `sm:` `md:` `lg:` (tamanhos de tela, *mobile first*). O [Projeto 2](../../projetos/prontos/react-loja/README.md) usa Tailwind em tudo.

---

## Exercícios

1. Qual a diferença entre `<Link to="/carrinho">` e `<a href="/carrinho">` num app React?
2. Crie a configuração de rotas para: `/` (início), `/sobre`, `/cursos` (lista) e `/cursos/:slug` (detalhe), todas dentro de um `Layout` com menu.
3. Por que guardar a busca e a página atual na URL, em vez de em `useState`?
4. No loader do detalhe de produto, por que passar `request.signal` para o `fetch`?
5. Converta este CSS global para um CSS Module e use no componente: `.alerta { padding: 1rem } .alerta-erro { color: red }`.

<details>
<summary>Ver respostas</summary>

1. O `<Link>` troca a rota pelo JavaScript (rápido, mantém o estado do app). O `<a>` faz o navegador carregar a página inteira de novo do servidor.
2. ```tsx
   createBrowserRouter([
     {
       path: '/',
       Component: Layout,
       children: [
         { index: true, Component: Inicio },
         { path: 'sobre', Component: Sobre },
         { path: 'cursos', Component: ListaCursos },
         { path: 'cursos/:slug', Component: DetalheCurso, loader: carregarCurso },
       ],
     },
   ])
   ```
3. Para dar para compartilhar o link, recarregar sem perder a busca e usar voltar/avançar do navegador. Além disso, o loader lê a URL e já busca os dados certos.
4. Se a pessoa navegar para outra página antes da resposta chegar, o React Router cancela o `request`, e o `signal` cancela o `fetch`: nenhum trabalho inútil e nenhum dado velho na tela.
5. ```css
   /* Alerta.module.css */
   .alerta { padding: 1rem; }
   .erro { color: red; }
   ```
   ```tsx
   import estilos from './Alerta.module.css'
   <div className={`${estilos.alerta} ${estilos.erro}`}>...</div>
   ```

</details>

---

⬅️ Anterior: [6. Hooks avançados e React 19](06-hooks-avancados-react19.md) · ➡️ Próximo: [8. Testes, qualidade e deploy](08-testes-qualidade-deploy.md)
