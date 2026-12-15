import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { CarrinhoProvider } from './carrinho/CarrinhoProvider'
import './index.css'
import { roteador } from './rotas'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* O carrinho fica POR FORA do roteador: continua vivo entre as páginas */}
    <CarrinhoProvider>
      <RouterProvider router={roteador} />
    </CarrinhoProvider>
  </StrictMode>,
)
