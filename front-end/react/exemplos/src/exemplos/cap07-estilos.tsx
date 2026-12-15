// Capítulo 7 — Estilos: CSS Modules, classes condicionais e estilo inline
import { useState, type ReactNode } from 'react'
import estilos from './cap07-estilos.module.css'

type BotaoProps = {
  children: ReactNode
  variante?: 'normal' | 'primario'
  grande?: boolean
  onClick?: () => void
}

function Botao({ children, variante = 'normal', grande = false, onClick }: BotaoProps) {
  // Monta a lista de classes conforme as props
  const classes = [
    estilos.botao,
    variante === 'primario' && estilos.primario,
    grande && estilos.grande,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  )
}

export default function ExemploEstilos() {
  const [progresso, setProgresso] = useState(40)

  return (
    <>
      <h4>CSS Modules</h4>
      <div className="linha">
        <Botao>Normal</Botao>
        <Botao variante="primario">Primário</Botao>
        <Botao variante="primario" grande>
          Primário grande
        </Botao>
      </div>
      <p>
        Nome real da classe gerada: <code>{estilos.botao}</code>
      </p>

      <h4>Estilo inline (valores calculados)</h4>
      <div className="trilho">
        {/* inline é bom para valores dinâmicos, como uma largura em % */}
        <div className="preenchimento" style={{ width: `${progresso}%` }} />
      </div>
      <div className="linha">
        <Botao onClick={() => setProgresso(Math.max(0, progresso - 10))}>−10%</Botao>
        <span>{progresso}%</span>
        <Botao onClick={() => setProgresso(Math.min(100, progresso + 10))}>+10%</Botao>
      </div>
    </>
  )
}
