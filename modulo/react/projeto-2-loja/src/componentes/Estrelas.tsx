export function Estrelas({ nota }: { nota: number }) {
  const cheias = Math.round(nota)
  return (
    <span className="text-amber-500" aria-label={`Nota ${nota.toFixed(1)} de 5`} title={nota.toFixed(1)}>
      {'★'.repeat(cheias)}
      <span className="text-slate-300 dark:text-slate-600">{'★'.repeat(5 - cheias)}</span>
    </span>
  )
}
