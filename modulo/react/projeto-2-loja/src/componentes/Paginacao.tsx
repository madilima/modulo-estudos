import { Link, useSearchParams } from 'react-router'

type Props = { paginaAtual: number; totalDePaginas: number }

export function Paginacao({ paginaAtual, totalDePaginas }: Props) {
  const [parametros] = useSearchParams()
  if (totalDePaginas <= 1) return null

  // Monta o link mantendo a busca/categoria que já estão na URL
  function linkPara(pagina: number) {
    const novos = new URLSearchParams(parametros)
    novos.set('pagina', String(pagina))
    return `?${novos}`
  }

  const classe =
    'rounded-lg border border-slate-200 px-3 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'

  return (
    <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Paginação">
      {paginaAtual > 1 && (
        <Link to={linkPara(paginaAtual - 1)} className={classe}>
          ← Anterior
        </Link>
      )}
      <span className="px-2 text-sm text-slate-500">
        Página {paginaAtual} de {totalDePaginas}
      </span>
      {paginaAtual < totalDePaginas && (
        <Link to={linkPara(paginaAtual + 1)} className={classe}>
          Próxima →
        </Link>
      )}
    </nav>
  )
}
