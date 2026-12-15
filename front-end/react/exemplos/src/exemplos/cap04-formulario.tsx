// Capítulo 4 — Formulário controlado com validação e estado derivado
import { useState, type ChangeEvent, type SubmitEvent } from 'react'

export type Cadastro = {
  nome: string
  email: string
  plano: 'basico' | 'premium'
  aceite: boolean
}

const VAZIO: Cadastro = { nome: '', email: '', plano: 'basico', aceite: false }

type Erros = Partial<Record<keyof Cadastro, string>>

function validar(dados: Cadastro): Erros {
  const erros: Erros = {}
  if (dados.nome.trim().length < 3) erros.nome = 'Informe pelo menos 3 letras'
  if (!/^\S+@\S+\.\S+$/.test(dados.email)) erros.email = 'E-mail inválido'
  if (!dados.aceite) erros.aceite = 'Você precisa aceitar os termos'
  return erros
}

type Props = { onCadastrar?: (dados: Cadastro) => void }

export default function FormularioCadastro({ onCadastrar }: Props) {
  const [dados, setDados] = useState<Cadastro>(VAZIO)
  const [tentouEnviar, setTentouEnviar] = useState(false)
  const [cadastrados, setCadastrados] = useState<Cadastro[]>([])

  // Estado DERIVADO: calculado a cada renderização a partir de "dados".
  // Não precisa de outro useState (e nem deveria ter).
  const erros = validar(dados)
  const valido = Object.keys(erros).length === 0

  function atualizarTexto(evento: ChangeEvent<HTMLInputElement>) {
    const { name, value } = evento.target
    // Nunca altere o objeto do estado: crie um novo com o spread (...)
    setDados((atual) => ({ ...atual, [name]: value }))
  }

  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault() // impede o navegador de recarregar a página
    setTentouEnviar(true)
    if (!valido) return

    setCadastrados((lista) => [...lista, dados])
    onCadastrar?.(dados)
    setDados(VAZIO)
    setTentouEnviar(false)
  }

  return (
    <>
      <form onSubmit={enviar} noValidate className="formulario">
        <label>
          Nome
          <input name="nome" value={dados.nome} onChange={atualizarTexto} />
        </label>
        {tentouEnviar && erros.nome && <p className="erro">{erros.nome}</p>}

        <label>
          E-mail
          <input
            name="email"
            type="email"
            value={dados.email}
            onChange={atualizarTexto}
          />
        </label>
        {tentouEnviar && erros.email && <p className="erro">{erros.email}</p>}

        <label>
          Plano
          <select
            value={dados.plano}
            onChange={(e) =>
              setDados({ ...dados, plano: e.target.value as Cadastro['plano'] })
            }
          >
            <option value="basico">Básico</option>
            <option value="premium">Premium</option>
          </select>
        </label>

        <label className="linha">
          <input
            type="checkbox"
            checked={dados.aceite}
            onChange={(e) => setDados({ ...dados, aceite: e.target.checked })}
          />
          Aceito os termos
        </label>
        {tentouEnviar && erros.aceite && <p className="erro">{erros.aceite}</p>}

        <button type="submit">Cadastrar</button>
      </form>

      {cadastrados.length > 0 && (
        <>
          <h4>Cadastrados ({cadastrados.length})</h4>
          <ul aria-label="cadastrados">
            {cadastrados.map((c) => (
              <li key={c.email}>
                {c.nome} — {c.email} ({c.plano})
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
