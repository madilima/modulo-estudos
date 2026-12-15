import { Form, Link, useLoaderData, useNavigation } from 'react-router'
import { POR_PAGINA } from '../api/produtos'
import { Paginacao } from '../componentes/Paginacao'
import { ProdutoCard } from '../componentes/ProdutoCard'
import type { carregarCatalogo } from './loaders'

export default function Catalogo() {
  const { pagina, categorias, parametros } = useLoaderData<typeof carregarCatalogo>()
  const navegacao = useNavigation()
  // Está buscando se a próxima URL tem "q" (o <Form> está sendo enviado)
  const buscando = navegacao.location?.search.includes('q=') ?? false
  const totalDePaginas = Math.ceil(pagina.total / POR_PAGINA)
  const nomeCategoria = categorias.find((c) => c.slug === parametros.categoria)?.name

  const classeChip = (ativo: boolean) =>
    `whitespace-nowrap rounded-full border px-3 py-1 text-sm ${
      ativo
        ? 'border-indigo-600 bg-indigo-600 text-white'
        : 'border-slate-300 hover:border-indigo-400 dark:border-slate-700'
    }`

  return (
    <>
      {/* <Form method="get"> muda a URL para /?q=...: o loader roda de novo.
          A busca fica na URL, então dá para compartilhar o link e usar o "voltar". */}
      <Form role="search" className="mb-4 flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={parametros.busca}
          key={parametros.busca} // atualiza o campo ao usar voltar/avançar
          placeholder="Buscar produtos (ex.: phone, perfume, laptop)"
          aria-label="Buscar produtos"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 dark:border-slate-700 dark:bg-slate-900"
        />
        <button className="rounded-xl bg-indigo-600 px-5 font-semibold text-white hover:bg-indigo-700">
          {buscando ? 'Buscando…' : 'Buscar'}
        </button>
      </Form>

      <nav className="mb-6 flex gap-2 overflow-x-auto pb-2" aria-label="Categorias">
        <Link to="/" className={classeChip(!parametros.categoria && !parametros.busca)}>
          Todos
        </Link>
        {categorias.map((categoria) => (
          <Link
            key={categoria.slug}
            to={`/?categoria=${categoria.slug}`}
            className={classeChip(categoria.slug === parametros.categoria && !parametros.busca)}
          >
            {categoria.name}
          </Link>
        ))}
      </nav>

      <h1 className="mb-4 text-2xl font-bold">
        {parametros.busca ? `Resultados para “${parametros.busca}”` : (nomeCategoria ?? 'Todos os produtos')}
        <span className="ml-2 text-base font-normal text-slate-500">({pagina.total})</span>
      </h1>

      {pagina.products.length === 0 ? (
        <p className="py-16 text-center text-slate-500">Nenhum produto encontrado. 😕</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {pagina.products.map((produto) => (
            <ProdutoCard key={produto.id} produto={produto} />
          ))}
        </ul>
      )}

      <Paginacao paginaAtual={parametros.pagina} totalDePaginas={totalDePaginas} />
    </>
  )
}
