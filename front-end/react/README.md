# React: do básico ao intermediário

Material de estudo de React com teoria, um app com exemplos de cada capítulo, exercícios com gabarito e **dois mini projetos** completos e testados.

Versões usadas: **React 19.3, Vite 8, TypeScript 6, React Router 8, Tailwind CSS 4.3 e Vitest 5**. Todo o código foi compilado, passou no linter e nos testes, e foi conferido no navegador.

> Um resumo introdutório mais curto está em [../resumos/02-frontend-react.md](../../fundamentos/web/02-frontend-react.md). Depois deste material, siga para o de [Next.js](../nextjs/README.md).

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é React, como funciona, história, ecossistema, onde é usado | [01-o-que-e-react.md](01-o-que-e-react.md) |
| 2 | Ambiente com Vite, JSX e o mínimo de TypeScript | [02-ambiente-jsx-typescript.md](02-ambiente-jsx-typescript.md) |
| 3 | Componentes, props, `children`, listas com `key`, condicionais | [03-componentes-props-listas.md](03-componentes-props-listas.md) |
| 4 | Estado (`useState`), eventos, imutabilidade, formulários, elevar o estado | [04-estado-eventos-formularios.md](04-estado-eventos-formularios.md) |
| 5 | `useEffect`, `useRef`, hooks personalizados, busca de dados | [05-efeitos-refs-dados.md](05-efeitos-refs-dados.md) |
| 6 | `useReducer`, Context, desempenho, React Compiler e as Actions do React 19 | [06-hooks-avancados-react19.md](06-hooks-avancados-react19.md) |
| 7 | React Router 8 (rotas, loaders, erros) e estilos (CSS Modules, Tailwind) | [07-rotas-e-estilos.md](07-rotas-e-estilos.md) |
| 8 | Testes (Vitest + Testing Library), acessibilidade, boas práticas, deploy | [08-testes-qualidade-deploy.md](08-testes-qualidade-deploy.md) |
| 9 | Glossário, 18 perguntas de entrevista e próximos passos | [09-glossario-e-entrevista.md](09-glossario-e-entrevista.md) |
| 🛠️ | **Mini Projeto 1: Controle de Gastos** | [projeto-1-controle-gastos/](../../projetos/prontos/react-controle-gastos/README.md) |
| 🛠️ | **Mini Projeto 2: Loja com carrinho** | [projeto-2-loja/](../../projetos/prontos/react-loja/README.md) |

Legenda: **Resposta direta** = o resumo do que importa · ✅ certo / ❌ errado / ⚠️ cuidado / 💡 dica · gabaritos escondidos em "Ver respostas".

---

## Preparando o ambiente

Pré-requisito: **Node.js 22 ou mais novo**.

```bash
node -v
```

Cada pasta (`exemplos`, `projeto-1-...`, `projeto-2-...`) é um projeto independente. Para rodar qualquer um:

```bash
cd modulo/react/exemplos
```

```bash
npm install
```

```bash
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o app em modo de desenvolvimento |
| `npm test` | Roda os testes |
| `npm run lint` | Procura problemas no código |
| `npm run build` | Confere os tipos e gera a versão de produção |

---

## O app de exemplos

Um app com um menu lateral; cada item é o exemplo de um capítulo (o código fica em `exemplos/src/exemplos/`).

| Capítulo | Exemplo | Arquivo |
|---|---|---|
| 2 | JSX: expressões, atributos, estilos, fragmentos | `cap02-jsx.tsx` |
| 3 | Componentes, props, `children`, listas, condicionais | `cap03-componentes.tsx` |
| 4 | Contador e o "estado como retrato" | `cap04-contador.tsx` |
| 4 | Formulário controlado com validação | `cap04-formulario.tsx` |
| 4 | Lista de compras (arrays sem mutar) | `cap04-lista-compras.tsx` |
| 4 | Conversor de temperatura (elevar o estado) | `cap04-conversor.tsx` |
| 5 | Relógio, busca de CEP (ViaCEP), `useRef`, `useLocalStorage` | `cap05-efeitos.tsx` + `hooks/` |
| 6 | Carrinho com `useReducer` + Context | `cap06-reducer-context.tsx` |
| 6 | `useDeferredValue`, `memo`, `useMemo`, `lazy` + Suspense | `cap06-desempenho.tsx` |
| 6 | `useActionState`, `useFormStatus`, `useOptimistic` | `cap06-acoes-react19.tsx` |
| 7 | React Router: layout, parâmetros, loader, 404 | `cap07-rotas.tsx` |
| 7 | CSS Modules e estilo inline | `cap07-estilos.tsx` |
| 8 | Error Boundary | `cap08-error-boundary.tsx` |
| 8 | Testes de tudo acima | `cap08-testes.test.tsx` |

---

## Os dois mini projetos

| | Projeto 1: Controle de Gastos | Projeto 2: Loja |
|---|---|---|
| O que faz | Registra entradas e saídas, filtra por mês/categoria, mostra saldo e gráfico, exporta CSV | Catálogo com busca e categorias (API real), página de produto, carrinho, checkout com CEP, pedido |
| Técnicas principais | `useReducer` + Context, formulários controlados, `localStorage`, estado derivado | React Router (loaders, URL como estado, erros, `lazy`), Actions do React 19, API externa |
| Estilo | CSS Modules | Tailwind CSS |
| Testes | 21 (regras + fluxo completo) | 10 (regras + página do carrinho) |
| Por que é útil | Todo sistema tem cadastro, filtros e totais | E-commerce é o caso de uso mais comum de React |

---

## Estrutura da pasta

```
react/
├── README.md                     este índice
├── 01 ... 09-*.md                teoria
├── exemplos/                     app com os exemplos dos capítulos
├── projeto-1-controle-gastos/
└── projeto-2-loja/
```

As pastas `node_modules/` e `dist/` são geradas pelo `npm install` e pelo build, e ficam fora do Git (cada projeto tem seu `.gitignore`).
