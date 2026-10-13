// Carregado sob demanda pelo cap06-desempenho.tsx (lazy + Suspense).
// No "npm run build", este arquivo vira um pedaço (chunk) de JavaScript separado.
export default function RelatorioPesado() {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']
  const vendas = [12, 19, 15, 25, 22, 30]
  const maior = Math.max(...vendas)

  return (
    <div className="grafico" role="img" aria-label="Gráfico de vendas por mês">
      {meses.map((mes, i) => (
        <div key={mes} className="barra-grafico">
          <div className="barra" style={{ height: `${(vendas[i] / maior) * 100}%` }} />
          <span>{mes}</span>
        </div>
      ))}
    </div>
  )
}
