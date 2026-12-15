import { Link } from 'react-router'
import { useCarrinho } from '../carrinho/contexto'
import { calcularFrete, faltaParaFreteGratis, formatarMoeda } from '../utils/dinheiro'

export default function Carrinho() {
  const { itens, subtotal, alterarQuantidade, remover, esvaziar } = useCarrinho()
  const frete = calcularFrete(subtotal)
  const falta = faltaParaFreteGratis(subtotal)

  if (itens.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-5xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold">Seu carrinho está vazio</h1>
        <Link to="/" className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white">
          Ver produtos
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <section>
        <h1 className="mb-4 text-2xl font-bold">Carrinho</h1>
        <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {itens.map((item) => (
            <li key={item.id} className="flex items-center gap-4 p-4">
              <img src={item.imagem} alt="" className="h-20 w-20 rounded-lg bg-slate-100 object-contain dark:bg-slate-800" />
              <div className="min-w-0 flex-1">
                <Link to={`/produto/${item.id}`} className="font-medium hover:underline">
                  {item.titulo}
                </Link>
                <p className="text-sm text-slate-500">{formatarMoeda(item.precoCentavos)} cada</p>
                <button onClick={() => remover(item.id)} className="text-sm text-rose-600 hover:underline">
                  Remover
                </button>
              </div>
              {/* Botões −/+ em vez de um campo numérico: apagar o número
                  para digitar outro daria 0 e removeria o item sem querer */}
              <div className="flex items-center rounded-lg border border-slate-300 dark:border-slate-700">
                <button
                  onClick={() => alterarQuantidade(item.id, item.quantidade - 1)}
                  disabled={item.quantidade <= 1}
                  aria-label={`Diminuir ${item.titulo}`}
                  className="px-2.5 py-1 disabled:opacity-30"
                >
                  −
                </button>
                <span className="w-8 text-center tabular-nums" aria-label={`Quantidade de ${item.titulo}`}>
                  {item.quantidade}
                </span>
                <button
                  onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}
                  disabled={item.quantidade >= item.estoque}
                  aria-label={`Aumentar ${item.titulo}`}
                  className="px-2.5 py-1 disabled:opacity-30"
                >
                  +
                </button>
              </div>
              <p className="w-28 text-right font-semibold tabular-nums">
                {formatarMoeda(item.precoCentavos * item.quantidade)}
              </p>
            </li>
          ))}
        </ul>
        <button onClick={esvaziar} className="mt-3 text-sm text-slate-500 hover:underline">
          Esvaziar carrinho
        </button>
      </section>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold">Resumo</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatarMoeda(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Frete</dt>
            <dd className="tabular-nums">{frete === 0 ? 'Grátis 🎉' : formatarMoeda(frete)}</dd>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold dark:border-slate-800">
            <dt>Total</dt>
            <dd className="tabular-nums" data-testid="total">
              {formatarMoeda(subtotal + frete)}
            </dd>
          </div>
        </dl>
        {falta > 0 && (
          <p className="mt-3 rounded-lg bg-amber-50 p-2 text-sm text-amber-800 dark:bg-amber-950 dark:text-amber-200">
            Faltam {formatarMoeda(falta)} para ganhar frete grátis.
          </p>
        )}
        <Link
          to="/checkout"
          className="mt-4 block rounded-xl bg-indigo-600 py-3 text-center font-semibold text-white hover:bg-indigo-700"
        >
          Finalizar compra
        </Link>
      </aside>
    </div>
  )
}
