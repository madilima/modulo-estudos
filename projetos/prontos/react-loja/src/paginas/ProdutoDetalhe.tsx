import { useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import { precoEmCentavos } from '../api/produtos'
import { useCarrinho } from '../carrinho/contexto'
import { Estrelas } from '../componentes/Estrelas'
import { Preco } from '../componentes/Preco'
import type { carregarProduto } from './loaders'

export default function ProdutoDetalhe() {
  const produto = useLoaderData<typeof carregarProduto>()
  const { adicionar, itens } = useCarrinho()
  const [imagem, setImagem] = useState(0)
  const [quantidade, setQuantidade] = useState(1)
  const [adicionado, setAdicionado] = useState(false)

  const noCarrinho = itens.find((i) => i.id === produto.id)?.quantidade ?? 0
  const disponivel = produto.stock - noCarrinho

  function adicionarAoCarrinho() {
    adicionar(
      {
        id: produto.id,
        titulo: produto.title,
        imagem: produto.thumbnail,
        precoCentavos: precoEmCentavos(produto),
        estoque: produto.stock,
      },
      quantidade,
    )
    setAdicionado(true)
    setQuantidade(1)
  }

  return (
    <article>
      <Link to="/" className="text-sm text-indigo-600 hover:underline">
        ← Voltar aos produtos
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl bg-white dark:bg-slate-900">
            <img src={produto.images[imagem] ?? produto.thumbnail} alt={produto.title} className="h-full w-full object-contain" />
          </div>
          {produto.images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {produto.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImagem(i)}
                  aria-label={`Ver imagem ${i + 1}`}
                  className={`h-16 w-16 overflow-hidden rounded-lg border-2 bg-white dark:bg-slate-900 ${
                    i === imagem ? 'border-indigo-600' : 'border-transparent'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-wide text-slate-500">{produto.brand ?? produto.category}</p>
          <h1 className="text-3xl font-bold">{produto.title}</h1>
          <p>
            <Estrelas nota={produto.rating} />{' '}
            <span className="text-sm text-slate-500">({produto.reviews.length} avaliações)</span>
          </p>
          <Preco produto={produto} grande />
          <p className="text-slate-600 dark:text-slate-300">{produto.description}</p>

          <ul className="text-sm text-slate-500">
            <li>🚚 {produto.shippingInformation}</li>
            <li>🛡️ {produto.warrantyInformation}</li>
            <li>↩️ {produto.returnPolicy}</li>
          </ul>

          {disponivel > 0 ? (
            <div className="mt-2 flex items-center gap-3">
              <label className="text-sm">
                Quantidade{' '}
                <select
                  value={quantidade}
                  onChange={(e) => setQuantidade(Number(e.target.value))}
                  className="ml-1 rounded-lg border border-slate-300 bg-white px-2 py-2 dark:border-slate-700 dark:bg-slate-900"
                >
                  {Array.from({ length: Math.min(disponivel, 10) }, (_, i) => i + 1).map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <button
                onClick={adicionarAoCarrinho}
                className="flex-1 rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                Adicionar ao carrinho
              </button>
            </div>
          ) : (
            <p className="font-semibold text-rose-600">Você já colocou todo o estoque no carrinho.</p>
          )}

          {adicionado && (
            <p role="status" className="rounded-lg bg-emerald-50 p-3 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
              ✅ Adicionado! <Link to="/carrinho" className="font-semibold underline">Ver carrinho</Link>
            </p>
          )}
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold">Avaliações</h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {produto.reviews.map((avaliacao) => (
            <li key={avaliacao.reviewerName + avaliacao.date} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <Estrelas nota={avaliacao.rating} />
              <p className="mt-1">“{avaliacao.comment}”</p>
              <p className="mt-2 text-xs text-slate-500">
                {avaliacao.reviewerName} · {new Date(avaliacao.date).toLocaleDateString('pt-BR')}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
