// Capítulo 4 — Estado com arrays: adicionar, marcar e remover SEM mutar
import { useState, type SubmitEvent } from 'react'

type Item = { id: string; nome: string; comprado: boolean }

const INICIAL: Item[] = [
  { id: '1', nome: 'Arroz', comprado: false },
  { id: '2', nome: 'Feijão', comprado: true },
]

export default function ListaCompras() {
  const [itens, setItens] = useState<Item[]>(INICIAL)
  const [novo, setNovo] = useState('')
  const [soPendentes, setSoPendentes] = useState(false)

  function adicionar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault()
    const nome = novo.trim()
    if (!nome) return
    // ✅ cria um array NOVO. ❌ itens.push(...) não avisa o React da mudança
    setItens([...itens, { id: crypto.randomUUID(), nome, comprado: false }])
    setNovo('')
  }

  function alternar(id: string) {
    setItens(
      itens.map((item) =>
        item.id === id ? { ...item, comprado: !item.comprado } : item,
      ),
    )
  }

  function remover(id: string) {
    setItens(itens.filter((item) => item.id !== id))
  }

  const visiveis = soPendentes ? itens.filter((i) => !i.comprado) : itens
  const pendentes = itens.filter((i) => !i.comprado).length

  return (
    <>
      <form onSubmit={adicionar} className="linha">
        <input
          aria-label="novo item"
          placeholder="Ex.: café"
          value={novo}
          onChange={(e) => setNovo(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <label className="linha">
        <input
          type="checkbox"
          checked={soPendentes}
          onChange={(e) => setSoPendentes(e.target.checked)}
        />
        Mostrar só os pendentes
      </label>

      <ul aria-label="lista de compras">
        {visiveis.map((item) => (
          <li key={item.id} className="linha">
            <label className={item.comprado ? 'riscado' : ''}>
              <input
                type="checkbox"
                checked={item.comprado}
                onChange={() => alternar(item.id)}
              />
              {item.nome}
            </label>
            <button onClick={() => remover(item.id)} aria-label={`remover ${item.nome}`}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      <p>
        {pendentes} pendente(s) de {itens.length}
      </p>
    </>
  )
}
