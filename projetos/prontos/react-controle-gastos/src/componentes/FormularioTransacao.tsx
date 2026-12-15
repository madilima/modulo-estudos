// Formulário controlado para criar OU editar uma transação
import { useId, useState, type SubmitEvent } from 'react'
import { useTransacoes } from '../estado/contexto'
import { CATEGORIAS, type Categoria, type Tipo, type Transacao } from '../tipos'
import { centavosParaTexto, paraCentavos } from '../utils/dinheiro'
import estilos from './FormularioTransacao.module.css'

type Campos = {
  descricao: string
  valor: string // texto digitado; vira centavos só no envio
  tipo: Tipo
  categoria: Categoria
  data: string
}

type Erros = Partial<Record<keyof Campos, string>>

function hojeISO() {
  const agora = new Date()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${agora.getFullYear()}-${mes}-${dia}`
}

function camposIniciais(transacao?: Transacao): Campos {
  if (!transacao) {
    return { descricao: '', valor: '', tipo: 'saida', categoria: 'Alimentação', data: hojeISO() }
  }
  return {
    descricao: transacao.descricao,
    valor: centavosParaTexto(transacao.valorCentavos),
    tipo: transacao.tipo,
    categoria: transacao.categoria,
    data: transacao.data,
  }
}

function validar(campos: Campos): Erros {
  const erros: Erros = {}
  if (campos.descricao.trim().length < 2) erros.descricao = 'Descreva a transação'
  const centavos = paraCentavos(campos.valor)
  if (centavos === null) erros.valor = 'Use o formato 1.234,56'
  else if (centavos === 0) erros.valor = 'O valor precisa ser maior que zero'
  if (!campos.data) erros.data = 'Informe a data'
  return erros
}

type Props = {
  /** Se vier preenchida, o formulário entra em modo de edição */
  emEdicao?: Transacao
  onConcluir?: () => void
}

export function FormularioTransacao({ emEdicao, onConcluir }: Props) {
  const { adicionar, editar } = useTransacoes()
  // O pai usa key={emEdicao?.id} para recriar este componente ao trocar de
  // transação, então o estado inicial é recalculado sem precisar de useEffect
  const [campos, setCampos] = useState<Campos>(() => camposIniciais(emEdicao))
  const [erros, setErros] = useState<Erros>({})
  const id = useId() // ids únicos para ligar <label> e <input>

  function mudar<K extends keyof Campos>(campo: K, valor: Campos[K]) {
    setCampos((atual) => ({ ...atual, [campo]: valor }))
  }

  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault()
    const encontrados = validar(campos)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return

    const dados = {
      descricao: campos.descricao.trim(),
      valorCentavos: paraCentavos(campos.valor)!,
      tipo: campos.tipo,
      categoria: campos.categoria,
      data: campos.data,
    }

    if (emEdicao) editar(emEdicao.id, dados)
    else adicionar(dados)

    setCampos(camposIniciais())
    onConcluir?.()
  }

  return (
    <form onSubmit={enviar} className={estilos.formulario} noValidate>
      <h2>{emEdicao ? 'Editar transação' : 'Nova transação'}</h2>

      <div className={estilos.tipos} role="radiogroup" aria-label="Tipo">
        {(['saida', 'entrada'] as const).map((tipo) => (
          <label key={tipo} className={campos.tipo === tipo ? estilos[tipo] : undefined}>
            <input
              type="radio"
              name="tipo"
              value={tipo}
              checked={campos.tipo === tipo}
              onChange={() => mudar('tipo', tipo)}
            />
            {tipo === 'saida' ? 'Saída' : 'Entrada'}
          </label>
        ))}
      </div>

      <label htmlFor={`${id}-descricao`}>Descrição</label>
      <input
        id={`${id}-descricao`}
        value={campos.descricao}
        onChange={(e) => mudar('descricao', e.target.value)}
        aria-invalid={!!erros.descricao}
        placeholder="Ex.: Mercado"
      />
      {erros.descricao && <p className={estilos.erro}>{erros.descricao}</p>}

      <label htmlFor={`${id}-valor`}>Valor (R$)</label>
      <input
        id={`${id}-valor`}
        inputMode="decimal"
        value={campos.valor}
        onChange={(e) => mudar('valor', e.target.value)}
        aria-invalid={!!erros.valor}
        placeholder="0,00"
      />
      {erros.valor && <p className={estilos.erro}>{erros.valor}</p>}

      <label htmlFor={`${id}-categoria`}>Categoria</label>
      <select
        id={`${id}-categoria`}
        value={campos.categoria}
        onChange={(e) => mudar('categoria', e.target.value as Categoria)}
      >
        {CATEGORIAS.map((categoria) => (
          <option key={categoria}>{categoria}</option>
        ))}
      </select>

      <label htmlFor={`${id}-data`}>Data</label>
      <input
        id={`${id}-data`}
        type="date"
        value={campos.data}
        onChange={(e) => mudar('data', e.target.value)}
        aria-invalid={!!erros.data}
      />
      {erros.data && <p className={estilos.erro}>{erros.data}</p>}

      <div className={estilos.botoes}>
        <button type="submit" className={estilos.principal}>
          {emEdicao ? 'Salvar alterações' : 'Adicionar'}
        </button>
        {emEdicao && (
          <button type="button" onClick={onConcluir}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
