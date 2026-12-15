# Mini Projeto 2: Loja com carrinho

Uma loja virtual completa no navegador: catálogo com busca, categorias e paginação, página de produto com galeria e avaliações, carrinho com frete, checkout que preenche o endereço pelo CEP, e página de pedido confirmado.

Os produtos vêm da API pública de testes [DummyJSON](https://dummyjson.com) (os preços são fictícios) e o endereço vem do [ViaCEP](https://viacep.com.br). Precisa de internet.

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| React Router 8 no modo "dados" | `src/rotas.ts`, `src/main.tsx` | [7](../../../front-end/react/07-rotas-e-estilos.md) |
| **Loaders** (dados antes da página, em paralelo, com cancelamento) | `src/paginas/loaders.ts` | [7](../../../front-end/react/07-rotas-e-estilos.md) |
| **URL como estado** (busca, categoria, página) com `<Form>` e `useSearchParams` | `Catalogo.tsx`, `Paginacao.tsx` | [7](../../../front-end/react/07-rotas-e-estilos.md) |
| Erros por rota (`data()`, `useRouteError`, 404) | `api/produtos.ts`, `PaginaErro.tsx` | [7](../../../front-end/react/07-rotas-e-estilos.md) |
| Barra de progresso com `useNavigation` | `Layout.tsx` | [7](../../../front-end/react/07-rotas-e-estilos.md) |
| **Code splitting** com `lazy` (checkout em arquivo separado) | `rotas.ts` | [6](../../../front-end/react/06-hooks-avancados-react19.md) |
| Camada de API tipada | `src/api/produtos.ts` | [5](../../../front-end/react/05-efeitos-refs-dados.md) |
| Carrinho global com `useReducer` + Context + `localStorage` | `src/carrinho/` | [6](../../../front-end/react/06-hooks-avancados-react19.md) |
| **Actions do React 19** (`useActionState`) num checkout real | `Checkout.tsx` | [6](../../../front-end/react/06-hooks-avancados-react19.md) |
| Hook de CEP com `AbortController` | `src/hooks/useBuscaCep.ts` | [5](../../../front-end/react/05-efeitos-refs-dados.md) |
| `key` para preencher o endereço quando o CEP é encontrado | `Checkout.tsx` | [3](../../../front-end/react/03-componentes-props-listas.md) |
| **Tailwind CSS v4** (modo escuro, responsivo) | todos os componentes | [7](../../../front-end/react/07-rotas-e-estilos.md) |
| Testes de regras e de página com roteador em memória | `src/regras.test.ts`, `Carrinho.test.tsx` | [8](../../../front-end/react/08-testes-qualidade-deploy.md) |

## Como rodar

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

```bash
npm run build
```

No build, repare que o checkout vira um arquivo próprio (`Checkout-[hash].js`): só é baixado quando a pessoa vai pagar.

---

## Rotas

| URL | Página | Dados |
|---|---|---|
| `/` | Catálogo | `loader` lê `?q=`, `?categoria=`, `?pagina=` da URL e busca produtos + categorias em paralelo |
| `/produto/:id` | Detalhe do produto | `loader` busca o produto (404 se não existir) |
| `/carrinho` | Carrinho | Contexto do carrinho |
| `/checkout` | Finalizar compra (**lazy**) | Contexto do carrinho + ViaCEP |
| `/pedido/:numero` | Pedido confirmado | `loader` lê o pedido salvo no navegador |
| qualquer outra | 404 | — |

Todas ficam dentro do `Layout` (cabeçalho com o contador do carrinho) e de uma rota sem caminho com `ErrorBoundary`, para os erros aparecerem **dentro** do layout.

## Regras de negócio

| Regra | Onde |
|---|---|
| Preço em **centavos** (`Math.round(price * 100)`), formatado só na exibição | `api/produtos.ts`, `utils/dinheiro.ts` |
| A quantidade no carrinho nunca passa do estoque nem fica abaixo de 1 | `carrinho/carrinhoReducer.ts` |
| Frete de R$ 19,90; **grátis a partir de R$ 299,00** | `utils/dinheiro.ts` |
| A API não combina busca com categoria: a busca tem prioridade | `api/produtos.ts` |
| Checkout valida nome e sobrenome, e-mail, CEP, endereço, UF e forma de pagamento | `Checkout.tsx` |
| Carrinho vazio redireciona do checkout para o carrinho | `Checkout.tsx` |

---

## Como foi verificado

Além dos 10 testes automáticos, uma compra completa foi feita no navegador:

1. busca por "laptop" (a URL vira `/?q=laptop`);
2. abrir o Lenovo Yoga 920 e adicionar ao carrinho (o contador do cabeçalho vai para 1);
3. no checkout, enviar vazio (aparecem todas as mensagens de erro);
4. digitar o CEP 01310-100 (o endereço é preenchido: Avenida Paulista, Bela Vista, São Paulo/SP);
5. pagar com Pix: a página `/pedido/...` mostra o pedido com frete grátis (acima de R$ 299).

### Bug encontrado pelos testes

A primeira versão do carrinho tinha um campo numérico de quantidade. O teste mostrou que **apagar o número para digitar outro** fazia o valor virar `0`, e o reducer removia o item. O campo foi trocado por botões **− / +**, desabilitados no limite (1 e o estoque).

---

## Estrutura

```
src/
├── main.tsx                  <CarrinhoProvider> + <RouterProvider>
├── rotas.ts                  mapa de rotas
├── index.css                 @import 'tailwindcss'
├── api/produtos.ts           tipos e funções da API (com tratamento de erro)
├── carrinho/                 reducer (puro), contexto + hook, provider
├── hooks/useBuscaCep.ts      ViaCEP com cancelamento
├── paginas/                  Layout, Catalogo, ProdutoDetalhe, Carrinho,
│                             Checkout, Pedido, PaginaErro, loaders.ts
├── componentes/              ProdutoCard, Preco, Estrelas, Paginacao
└── utils/                    dinheiro (frete), pedidos (localStorage)
```

---

## Desafios para evoluir

1. **Filtros e ordenação:** ordenar por preço ou nota (a API aceita `sortBy` e `order`) mantendo tudo na URL.
2. **Lista de desejos:** um segundo contexto com produtos favoritos, com coração no card.
3. **Cupom de desconto:** um campo no carrinho que valida códigos (ex.: `REACT10` = 10%) e aparece no resumo e no pedido.
4. **Histórico de pedidos:** uma rota `/pedidos` listando tudo o que está salvo.
5. **Busca com sugestões:** mostrar resultados enquanto digita, com `useDeferredValue` ou `useFetcher`.
6. **Versão com Next.js:** refaça a loja com o [material de Next.js](../../../front-end/nextjs/README.md): páginas de produto geradas no servidor (boas para o Google) e o checkout num Server Action.
