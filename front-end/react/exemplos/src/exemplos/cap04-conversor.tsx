// Capítulo 4 — "Elevar o estado": dois campos que precisam ficar sincronizados
import { useState } from 'react'

type Escala = 'c' | 'f'

const paraCelsius = (f: number) => ((f - 32) * 5) / 9
const paraFahrenheit = (c: number) => (c * 9) / 5 + 32

function converter(valor: string, funcao: (n: number) => number) {
  const numero = Number.parseFloat(valor)
  if (Number.isNaN(numero)) return ''
  return String(Math.round(funcao(numero) * 10) / 10)
}

// O filho NÃO tem estado: recebe o valor e avisa o pai quando muda
function CampoTemperatura(props: {
  escala: Escala
  valor: string
  onMudar: (valor: string) => void
}) {
  const nome = props.escala === 'c' ? 'Celsius' : 'Fahrenheit'
  return (
    <label>
      {nome}
      <input value={props.valor} onChange={(e) => props.onMudar(e.target.value)} />
    </label>
  )
}

export default function ConversorTemperatura() {
  // O estado fica no PAI, que é o ancestral comum dos dois campos
  const [valor, setValor] = useState('25')
  const [escala, setEscala] = useState<Escala>('c')

  const celsius = escala === 'c' ? valor : converter(valor, paraCelsius)
  const fahrenheit = escala === 'f' ? valor : converter(valor, paraFahrenheit)

  return (
    <div className="formulario">
      <CampoTemperatura
        escala="c"
        valor={celsius}
        onMudar={(v) => {
          setEscala('c')
          setValor(v)
        }}
      />
      <CampoTemperatura
        escala="f"
        valor={fahrenheit}
        onMudar={(v) => {
          setEscala('f')
          setValor(v)
        }}
      />
      {Number.parseFloat(celsius) >= 100 && <p>💨 A água ferveria!</p>}
    </div>
  )
}
