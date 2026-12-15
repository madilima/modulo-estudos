import { Link } from 'react-router'
import type { ResumoProduto } from '../api/produtos'
import { Estrelas } from './Estrelas'
import { Preco } from './Preco'

export function ProdutoCard({ produto }: { produto: ResumoProduto }) {
  return (
    <li>
      <Link
        to={`/produto/${produto.id}`}
        className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="aspect-square overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
          <img
            src={produto.thumbnail}
            alt={produto.title}
            loading="lazy"
            className="h-full w-full object-contain transition group-hover:scale-105"
          />
        </div>
        <h3 className="mt-3 line-clamp-2 font-medium text-slate-800 dark:text-slate-100">{produto.title}</h3>
        <Estrelas nota={produto.rating} />
        <div className="mt-auto pt-2">
          <Preco produto={produto} />
          {produto.stock < 10 && (
            <p className="text-xs text-orange-600 dark:text-orange-400">Últimas {produto.stock} unidades</p>
          )}
        </div>
      </Link>
    </li>
  )
}
