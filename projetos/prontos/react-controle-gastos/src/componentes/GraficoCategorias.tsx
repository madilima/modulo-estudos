import type { GastoCategoria } from '../utils/calculos'
import { formatarMoeda } from '../utils/dinheiro'
import estilos from './GraficoCategorias.module.css'

export function GraficoCategorias({ dados }: { dados: GastoCategoria[] }) {
  if (dados.length === 0) {
    return <p className={estilos.vazio}>Nenhuma saída no período.</p>
  }

  return (
    <ul className={estilos.grafico} aria-label="Gastos por categoria">
      {dados.map((item) => (
        <li key={item.categoria}>
          <div className={estilos.rotulo}>
            <span>{item.categoria}</span>
            <span>
              {formatarMoeda(item.total)} · {item.percentual.toLocaleString('pt-BR')}%
            </span>
          </div>
          <div className={estilos.trilho}>
            <div className={estilos.barra} style={{ width: `${item.percentual}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
