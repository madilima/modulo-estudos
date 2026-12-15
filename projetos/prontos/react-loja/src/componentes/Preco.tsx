import { precoEmCentavos, precoOriginalEmCentavos, type ResumoProduto } from '../api/produtos'
import { formatarMoeda } from '../utils/dinheiro'

type Props = { produto: ResumoProduto; grande?: boolean }

export function Preco({ produto, grande = false }: Props) {
  const temDesconto = produto.discountPercentage >= 1

  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-bold text-slate-900 dark:text-white ${grande ? 'text-3xl' : 'text-lg'}`}>
        {formatarMoeda(precoEmCentavos(produto))}
      </span>
      {temDesconto && (
        <>
          <s className="text-sm text-slate-400">{formatarMoeda(precoOriginalEmCentavos(produto))}</s>
          <span className="rounded bg-emerald-100 px-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200">
            −{Math.round(produto.discountPercentage)}%
          </span>
        </>
      )}
    </div>
  )
}
