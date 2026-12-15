// Capítulo 6 — React 19: Actions com useActionState, useFormStatus e useOptimistic
import { useActionState, useOptimistic, useState, startTransition } from 'react'
import { useFormStatus } from 'react-dom'

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms))

// Simula uma API: demora 1 segundo e recusa e-mails já cadastrados
const jaCadastrados = new Set(['teste@exemplo.com'])

async function inscreverNaNewsletter(email: string) {
  await esperar(1000)
  if (jaCadastrados.has(email)) throw new Error('Este e-mail já está inscrito')
  jaCadastrados.add(email)
}

type EstadoInscricao = { ok: boolean; mensagem: string }

// 1) A "action" recebe o estado anterior e os dados do formulário
async function acaoInscrever(
  _anterior: EstadoInscricao,
  formData: FormData,
): Promise<EstadoInscricao> {
  const email = String(formData.get('email') ?? '').trim()
  if (!email.includes('@')) return { ok: false, mensagem: 'Digite um e-mail válido' }
  try {
    await inscreverNaNewsletter(email)
    return { ok: true, mensagem: `Pronto! ${email} foi inscrito.` }
  } catch (erro) {
    return { ok: false, mensagem: (erro as Error).message }
  }
}

// 2) useFormStatus: um componente DENTRO do <form> sabe se ele está enviando
function BotaoEnviar() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Enviando…' : 'Inscrever'}
    </button>
  )
}

function Newsletter() {
  const [estado, acao, pendente] = useActionState(acaoInscrever, {
    ok: false,
    mensagem: '',
  })

  return (
    <form action={acao} className="linha">
      <input name="email" type="email" placeholder="seu@email.com" aria-label="e-mail" />
      <BotaoEnviar />
      {!pendente && estado.mensagem && (
        <span className={estado.ok ? 'sucesso' : 'erro'} role="status">
          {estado.mensagem}
        </span>
      )}
    </form>
  )
}

// 3) useOptimistic: mostra o resultado ANTES de o servidor confirmar
async function salvarCurtida() {
  await esperar(1500)
  if (Math.random() < 0.2) throw new Error('Falhou') // 20% de chance de erro
}

function Curtir() {
  const [curtidas, setCurtidas] = useState(10)
  const [curtidasOtimistas, somarOtimista] = useOptimistic(
    curtidas,
    (atual, incremento: number) => atual + incremento,
  )
  const [erro, setErro] = useState('')

  function curtir() {
    setErro('')
    startTransition(async () => {
      somarOtimista(1) // a tela muda na hora...
      try {
        await salvarCurtida()
        // ...e o valor real chega depois. Atualizações depois de um "await"
        // precisam de outro startTransition para continuar na mesma transição
        startTransition(() => setCurtidas((atual) => atual + 1))
      } catch {
        setErro('Não deu para salvar. A curtida foi desfeita.')
        // se falhar, o valor otimista volta sozinho para "curtidas"
      }
    })
  }

  return (
    <p className="linha">
      <button onClick={curtir}>❤️ Curtir</button>
      <span>{curtidasOtimistas} curtidas</span>
      {erro && <span className="erro">{erro}</span>}
    </p>
  )
}

export default function ExemploAcoesReact19() {
  return (
    <>
      <h4>useActionState + useFormStatus</h4>
      <p>
        Tente <code>teste@exemplo.com</code> (já inscrito) e depois outro e-mail.
      </p>
      <Newsletter />

      <h4>useOptimistic</h4>
      <Curtir />
    </>
  )
}
