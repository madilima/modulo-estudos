import { useEffect, useState } from 'react'
import estilos from './App.module.css'
import { Filtros } from './componentes/Filtros'
import { FormularioTransacao } from './componentes/FormularioTransacao'
import { GraficoCategorias } from './componentes/GraficoCategorias'
import { ListaTransacoes } from './componentes/ListaTransacoes'
import { Resumo } from './componentes/Resumo'
import { useTransacoes } from './estado/contexto'
import type { Filtros as DadosFiltros, Transacao } from './tipos'
import {
  calcularResumo,
  filtrarTransacoes,
  gastosPorCategoria,
  mesesDisponiveis,
  nomeDoMes,
} from './utils/calculos'
import { baixarArquivo, gerarCsv } from './utils/csv'

// Calculado uma vez ao carregar o app (componentes devem ser puros)
const hoje = new Date()
const MES_ATUAL = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`

export default function App() {
  const { transacoes, remover, restaurar, limparTudo } = useTransacoes()
  const [filtros, setFiltros] = useState<DadosFiltros>({
    mes: MES_ATUAL,
    tipo: 'todos',
    categoria: 'todas',
    busca: '',
  })
  const [emEdicao, setEmEdicao] = useState<Transacao | undefined>()
  const [removida, setRemovida] = useState<Transacao | null>(null)

  // O aviso "desfazer" some sozinho depois de 6 segundos.
  // A limpeza cancela o timer se outra transação for removida antes.
  useEffect(() => {
    if (!removida) return
    const timer = setTimeout(() => setRemovida(null), 6000)
    return () => clearTimeout(timer)
  }, [removida])

  // ---- Valores DERIVADOS: calculados a cada renderização, sem useState ----
  const meses = [...new Set([MES_ATUAL, ...mesesDisponiveis(transacoes)])].sort().reverse()
  const visiveis = filtrarTransacoes(transacoes, filtros)
  // Resumo e gráfico olham só o período (ignoram tipo, categoria e busca)
  const doPeriodo = filtrarTransacoes(transacoes, {
    mes: filtros.mes,
    tipo: 'todos',
    categoria: 'todas',
    busca: '',
  })
  const resumo = calcularResumo(doPeriodo)
  const porCategoria = gastosPorCategoria(doPeriodo)
  const periodo = filtros.mes ? nomeDoMes(filtros.mes) : 'todos os meses'

  function aoRemover(id: string) {
    const transacao = remover(id)
    if (transacao) setRemovida(transacao)
    if (emEdicao?.id === id) setEmEdicao(undefined)
  }

  function aoDesfazer() {
    if (removida) restaurar(removida)
    setRemovida(null)
  }

  function aoLimparTudo() {
    if (window.confirm('Apagar TODAS as transações? Não dá para desfazer.')) {
      limparTudo()
      setEmEdicao(undefined)
    }
  }

  return (
    <div className={estilos.app}>
      <header className={estilos.cabecalho}>
        <h1>💰 Controle de Gastos</h1>
        <div className={estilos.acoes}>
          <button
            onClick={() => baixarArquivo(`transacoes-${filtros.mes || 'todas'}.csv`, gerarCsv(visiveis))}
            disabled={visiveis.length === 0}
          >
            Exportar CSV
          </button>
          <button onClick={aoLimparTudo} disabled={transacoes.length === 0}>
            Limpar tudo
          </button>
        </div>
      </header>

      <div className={estilos.grade}>
        <aside className={estilos.painel}>
          {/* key: ao trocar a transação em edição, o formulário é recriado */}
          <FormularioTransacao
            key={emEdicao?.id ?? 'nova'}
            emEdicao={emEdicao}
            onConcluir={() => setEmEdicao(undefined)}
          />
        </aside>

        <main className={estilos.conteudo}>
          <Filtros filtros={filtros} meses={meses} onMudar={setFiltros} />

          <h2 className={estilos.periodo}>Resumo de {periodo}</h2>
          <Resumo resumo={resumo} />

          <section className={estilos.painel}>
            <h2>Para onde foi o dinheiro</h2>
            <GraficoCategorias dados={porCategoria} />
          </section>

          <section className={estilos.painel}>
            <h2>Transações ({visiveis.length})</h2>
            <ListaTransacoes
              transacoes={visiveis}
              idEmEdicao={emEdicao?.id}
              onEditar={setEmEdicao}
              onRemover={aoRemover}
            />
          </section>
        </main>
      </div>

      {removida && (
        <div className={estilos.aviso} role="status">
          “{removida.descricao}” removida.
          <button onClick={aoDesfazer}>Desfazer</button>
        </div>
      )}
    </div>
  )
}
