import { Link, NavLink, Outlet, ScrollRestoration, useNavigation } from 'react-router'
import { useCarrinho } from '../carrinho/contexto'

export default function Layout() {
  const navegacao = useNavigation()
  const { quantidadeTotal } = useCarrinho()

  const classeLink = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium ${
      isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
    }`

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Barra de progresso enquanto algum loader está rodando */}
      {navegacao.state !== 'idle' && (
        <div className="fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-indigo-500" role="progressbar" aria-label="Carregando" />
      )}

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="text-xl font-extrabold tracking-tight">
            🛍️ Loja<span className="text-indigo-600">React</span>
          </Link>
          <nav className="flex items-center gap-1">
            <NavLink to="/" end className={classeLink}>
              Produtos
            </NavLink>
            <NavLink to="/carrinho" className={classeLink}>
              Carrinho
              {quantidadeTotal > 0 && (
                <span className="ml-1.5 rounded-full bg-rose-500 px-1.5 text-xs text-white" aria-label={`${quantidadeTotal} itens`}>
                  {quantidadeTotal}
                </span>
              )}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>

      <footer className="py-8 text-center text-xs text-slate-500">
        Projeto de estudo · dados da API de testes dummyjson.com (preços fictícios)
      </footer>

      {/* Volta ao topo ao trocar de página (e restaura a posição no "voltar") */}
      <ScrollRestoration />
    </div>
  )
}
