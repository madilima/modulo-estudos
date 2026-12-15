import { CATEGORIAS, type Categoria, type Filtros as DadosFiltros, type Tipo } from '../tipos'
import { nomeDoMes } from '../utils/calculos'
import estilos from './Filtros.module.css'

type Props = {
  filtros: DadosFiltros
  meses: string[]
  onMudar: (filtros: DadosFiltros) => void
}

// Componente "controlado": não guarda estado, só mostra e avisa o pai
export function Filtros({ filtros, meses, onMudar }: Props) {
  return (
    <div className={estilos.filtros}>
      <select
        aria-label="Filtrar por mês"
        value={filtros.mes}
        onChange={(e) => onMudar({ ...filtros, mes: e.target.value })}
      >
        <option value="">Todos os meses</option>
        {meses.map((mes) => (
          <option key={mes} value={mes}>
            {nomeDoMes(mes)}
          </option>
        ))}
      </select>

      <select
        aria-label="Filtrar por tipo"
        value={filtros.tipo}
        onChange={(e) => onMudar({ ...filtros, tipo: e.target.value as Tipo | 'todos' })}
      >
        <option value="todos">Entradas e saídas</option>
        <option value="entrada">Só entradas</option>
        <option value="saida">Só saídas</option>
      </select>

      <select
        aria-label="Filtrar por categoria"
        value={filtros.categoria}
        onChange={(e) =>
          onMudar({ ...filtros, categoria: e.target.value as Categoria | 'todas' })
        }
      >
        <option value="todas">Todas as categorias</option>
        {CATEGORIAS.map((categoria) => (
          <option key={categoria}>{categoria}</option>
        ))}
      </select>

      <input
        type="search"
        aria-label="Buscar pela descrição"
        placeholder="Buscar descrição…"
        value={filtros.busca}
        onChange={(e) => onMudar({ ...filtros, busca: e.target.value })}
      />
    </div>
  )
}
