// Capítulo 4 — useState: o estado é um "retrato" de cada renderização
import { useState } from 'react'

type ContadorProps = { inicial?: number; passo?: number }

export default function Contador({ inicial = 0, passo = 1 }: ContadorProps) {
  const [valor, setValor] = useState(inicial)

  function somarTresVezes() {
    // ❌ setValor(valor + passo) três vezes somaria só UMA vez, porque
    //    "valor" é o mesmo número durante toda esta renderização.
    // ✅ A forma com função recebe sempre o valor mais recente.
    setValor((atual) => atual + passo)
    setValor((atual) => atual + passo)
    setValor((atual) => atual + passo)
  }

  return (
    <div className="linha">
      <button onClick={() => setValor(valor - passo)} aria-label="diminuir">
        −
      </button>
      <output aria-label="valor do contador">{valor}</output>
      <button onClick={() => setValor(valor + passo)} aria-label="aumentar">
        +
      </button>
      <button onClick={somarTresVezes}>+3 de uma vez</button>
      <button onClick={() => setValor(inicial)} disabled={valor === inicial}>
        Zerar
      </button>
    </div>
  )
}
