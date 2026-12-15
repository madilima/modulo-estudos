import { useNavigate, useParams } from 'react-router'
import { CabecalhoPagina, Carregando, MensagemErro } from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { api } from '../../services/api.js'
import NaoEncontrada from '../NaoEncontrada.jsx'
import FormularioTurma from './FormularioTurma.jsx'

// Mesma tela para criar (/secretaria/turmas/nova) e editar (/secretaria/turmas/:id/editar)
export default function TurmaEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const notificar = useToast()
  const dados = useColecoes(['turmas', 'disciplinas', 'professores', 'matriculas'])

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const turma = id ? dados.turmas.find((t) => t.id === Number(id)) : null
  if (id && !turma) return <NaoEncontrada mensagem={`A turma #${id} não existe.`} />

  async function salvar(valores) {
    const salva = turma ? await api.atualizar('turmas', turma.id, valores) : await api.criar('turmas', valores)
    notificar(turma ? `Turma #${salva.id} atualizada.` : `Turma #${salva.id} ofertada com sucesso!`)
    navigate(`/secretaria/turmas/${salva.id}`)
  }

  return (
    <>
      <CabecalhoPagina
        titulo={turma ? `Editar turma #${turma.id}` : 'Ofertar nova turma'}
        subtitulo="Escolha a disciplina, os horários e um professor com carga disponível. O sistema verifica os conflitos na hora."
        icone={turma ? 'pencil-square' : 'plus-square'}
      />
      <FormularioTurma inicial={turma} dados={dados} aoSalvar={salvar} />
    </>
  )
}
