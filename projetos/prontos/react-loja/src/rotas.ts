// Mapa de rotas da loja (React Router, modo "data")
import { createBrowserRouter } from 'react-router'
import Carrinho from './paginas/Carrinho'
import Catalogo from './paginas/Catalogo'
import Layout from './paginas/Layout'
import { carregarCatalogo, carregarPedido, carregarProduto } from './paginas/loaders'
import PaginaErro from './paginas/PaginaErro'
import Pedido from './paginas/Pedido'
import ProdutoDetalhe from './paginas/ProdutoDetalhe'

export const roteador = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        // Rota sem caminho: os erros das páginas aparecem DENTRO do layout
        ErrorBoundary: PaginaErro,
        children: [
          { index: true, Component: Catalogo, loader: carregarCatalogo },
          { path: 'produto/:id', Component: ProdutoDetalhe, loader: carregarProduto },
          { path: 'carrinho', Component: Carrinho },
          {
            path: 'checkout',
            // Code splitting: o código do checkout vira um arquivo separado
            lazy: async () => ({ Component: (await import('./paginas/Checkout')).default }),
          },
          { path: 'pedido/:numero', Component: Pedido, loader: carregarPedido },
          { path: '*', Component: PaginaErro },
        ],
      },
    ],
  },
])
