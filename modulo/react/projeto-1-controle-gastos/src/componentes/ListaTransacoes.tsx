import type { Transacao } from '../tipos'
import { formatarData } from '../utils/calculos'
import { formatarMoeda } from '../utils/dinheiro'
import estilos from './ListaTransacoes.module.css'

type Props = {
  transacoes: Transacao[]
  idEmEdicao?: string
  onEditar: (transacao: Transacao) => void
  onRemover: (id: string) => void
}

export function ListaTransacoes({ transacoes, idEmEdicao, onEditar, onRemover }: Props) {
  if (transacoes.length === 0) {
    return <p className={estilos.vazio}>Nenhuma transação encontrada com esses filtros.</p>
  }

  return (
    // Em telas estreitas a tabela rola sozinha, sem empurrar a página
    <div className={estilos.rolagem}>
      <table className={estilos.tabela}>
        <thead>
          <tr>
            <th>Data</th>
            <th>Descrição</th>
            <th className={estilos.categoriaColuna}>Categoria</th>
            <th className={estilos.valor}>Valor</th>
            <th>
              <span className="somente-leitor-de-tela">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {transacoes.map((t) => (
            <tr key={t.id} className={t.id === idEmEdicao ? estilos.editando : undefined}>
              <td>{formatarData(t.data)}</td>
              <td>{t.descricao}</td>
              <td className={estilos.categoriaColuna}>
                <span className={estilos.categoria}>{t.categoria}</span>
              </td>
              <td className={`${estilos.valor} ${t.tipo === 'entrada' ? estilos.entrada : estilos.saida}`}>
                {t.tipo === 'saida' ? '−' : '+'} {formatarMoeda(t.valorCentavos)}
              </td>
              <td className={estilos.acoes}>
                <button onClick={() => onEditar(t)} aria-label={`Editar ${t.descricao}`}>
                  ✏️
                </button>
                <button onClick={() => onRemover(t.id)} aria-label={`Remover ${t.descricao}`}>
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
