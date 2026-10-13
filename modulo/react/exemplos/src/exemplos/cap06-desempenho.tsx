// Capítulo 6 — Desempenho: useDeferredValue, memo, useMemo e lazy + Suspense
import { lazy, memo, Suspense, useDeferredValue, useMemo, useState } from 'react'

// 5.000 itens para a filtragem ficar visivelmente pesada
const NOMES = Array.from({ length: 5000 }, (_, i) => `Produto ${i + 1}`)

// Conta "inútil" só para deixar a filtragem lenta de propósito.
// É pura: o mesmo nome sempre dá o mesmo resultado.
function calculoLento(nome: string) {
  let soma = 0
  for (let i = 0; i < 4000; i++) soma += nome.charCodeAt(i % nome.length)
  return soma
}

// memo: só renderiza de novo se as props mudarem
const ListaFiltrada = memo(function ListaFiltrada({ filtro }: { filtro: string }) {
  // useMemo: guarda o resultado do cálculo enquanto "filtro" não mudar
  const encontrados = useMemo(
    () =>
      NOMES.filter(
        (nome) =>
          calculoLento(nome) > 0 && nome.toLowerCase().includes(filtro.toLowerCase()),
      ),
    [filtro],
  )

  return (
    <>
      <p>{encontrados.length} encontrados</p>
      <ul className="lista-rolagem">
        {encontrados.slice(0, 100).map((nome) => (
          <li key={nome}>{nome}</li>
        ))}
      </ul>
    </>
  )
})

// lazy: o código deste componente só é baixado quando ele for usado
const RelatorioPesado = lazy(() => import('./cap06-relatorio-pesado'))

export default function ExemploDesempenho() {
  const [texto, setTexto] = useState('')
  // A digitação usa "texto" (urgente); a lista usa a versão "atrasada"
  const textoAdiado = useDeferredValue(texto)
  const desatualizado = texto !== textoAdiado
  const [mostrarRelatorio, setMostrarRelatorio] = useState(false)

  return (
    <>
      <h4>useDeferredValue + memo + useMemo</h4>
      <input
        placeholder="Filtrar 5.000 produtos (ex.: 12)"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <div style={{ opacity: desatualizado ? 0.5 : 1 }}>
        <ListaFiltrada filtro={textoAdiado} />
      </div>

      <h4>lazy + Suspense</h4>
      <button onClick={() => setMostrarRelatorio(true)} disabled={mostrarRelatorio}>
        Carregar relatório
      </button>
      {mostrarRelatorio && (
        <Suspense fallback={<p>Baixando o código do relatório…</p>}>
          <RelatorioPesado />
        </Suspense>
      )}
    </>
  )
}
