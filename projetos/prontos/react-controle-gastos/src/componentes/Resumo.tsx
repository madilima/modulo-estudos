import type { Resumo as DadosResumo } from '../utils/calculos'
import { formatarMoeda } from '../utils/dinheiro'
import estilos from './Resumo.module.css'

export function Resumo({ resumo }: { resumo: DadosResumo }) {
  return (
    <section className={estilos.cartoes} aria-label="Resumo">
      <div className={estilos.cartao}>
        <span>Entradas</span>
        <strong className={estilos.positivo}>{formatarMoeda(resumo.entradas)}</strong>
      </div>
      <div className={estilos.cartao}>
        <span>Saídas</span>
        <strong className={estilos.negativo}>{formatarMoeda(resumo.saidas)}</strong>
      </div>
      <div className={`${estilos.cartao} ${estilos.saldo}`}>
        <span>Saldo</span>
        <strong
          className={resumo.saldo >= 0 ? estilos.positivo : estilos.negativo}
          data-testid="saldo"
        >
          {formatarMoeda(resumo.saldo)}
        </strong>
      </div>
    </section>
  )
}
