// Capítulo 5 — useEffect (com limpeza), useRef e hooks personalizados
import { useEffect, useRef, useState } from 'react'
import { useBuscaCep } from '../hooks/useBuscaCep'
import { useLocalStorage } from '../hooks/useLocalStorage'

// 1) Efeito com limpeza: um relógio que para quando sai da tela
function Relogio() {
  const [agora, setAgora] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setAgora(new Date()), 1000)
    return () => clearInterval(id) // sem isto o timer continuaria rodando
  }, []) // [] = só ao montar e desmontar

  return <p className="relogio">{agora.toLocaleTimeString('pt-BR')}</p>
}

// 2) Busca de dados com um hook personalizado
function BuscaCep() {
  const [cep, setCep] = useState('01001-000')
  const resultado = useBuscaCep(cep)

  return (
    <div className="formulario">
      <label>
        CEP
        <input value={cep} onChange={(e) => setCep(e.target.value)} />
      </label>
      {resultado.status === 'ocioso' && <p>Digite os 8 dígitos do CEP.</p>}
      {resultado.status === 'carregando' && <p>Buscando…</p>}
      {resultado.status === 'erro' && <p className="erro">{resultado.mensagem}</p>}
      {resultado.status === 'sucesso' && (
        <p>
          {resultado.endereco.logradouro}, {resultado.endereco.bairro} —{' '}
          {resultado.endereco.localidade}/{resultado.endereco.uf}
        </p>
      )}
    </div>
  )
}

// 3) useRef: acessar um elemento do DOM e guardar valores sem renderizar
function FocoERef() {
  const campo = useRef<HTMLInputElement>(null)
  const cliques = useRef(0) // muda sem causar nova renderização
  const [mensagem, setMensagem] = useState('')

  return (
    <div className="linha">
      <input ref={campo} placeholder="clique no botão →" />
      <button
        onClick={() => {
          campo.current?.focus()
          cliques.current += 1
        }}
      >
        Focar no campo
      </button>
      <button onClick={() => setMensagem(`Foco pedido ${cliques.current} vez(es)`)}>
        Mostrar contagem
      </button>
      <span>{mensagem}</span>
    </div>
  )
}

// 4) Estado que sobrevive ao recarregar a página
function PreferenciaTema() {
  const [tema, setTema] = useLocalStorage<'claro' | 'escuro'>('tema-exemplo', 'claro')
  return (
    <div className={`caixa-tema tema-${tema}`}>
      Tema salvo no navegador: <strong>{tema}</strong>{' '}
      <button onClick={() => setTema(tema === 'claro' ? 'escuro' : 'claro')}>
        Trocar
      </button>{' '}
      (recarregue a página: a escolha continua)
    </div>
  )
}

export default function ExemploEfeitos() {
  const [mostrarRelogio, setMostrarRelogio] = useState(true)

  return (
    <>
      <h4>Relógio (efeito com limpeza)</h4>
      <button onClick={() => setMostrarRelogio(!mostrarRelogio)}>
        {mostrarRelogio ? 'Esconder' : 'Mostrar'} relógio
      </button>
      {mostrarRelogio && <Relogio />}

      <h4>Busca de CEP (hook personalizado + fetch)</h4>
      <BuscaCep />

      <h4>useRef</h4>
      <FocoERef />

      <h4>useLocalStorage</h4>
      <PreferenciaTema />
    </>
  )
}
