// Mostrado quando um loader lança erro, quando um componente quebra
// ou quando a URL não existe
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function PaginaErro() {
  const erro = useRouteError()

  let titulo = 'Algo deu errado'
  let mensagem = 'Tente recarregar a página.'

  if (isRouteErrorResponse(erro)) {
    titulo = erro.status === 404 ? 'Página não encontrada' : `Erro ${erro.status}`
    mensagem = typeof erro.data === 'string' ? erro.data : mensagem
  } else if (erro instanceof Error) {
    console.error(erro)
  }

  return (
    <div className="py-20 text-center">
      <p className="text-5xl">😵</p>
      <h1 className="mt-4 text-2xl font-bold">{titulo}</h1>
      <p className="mt-2 text-slate-500">{mensagem}</p>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white">
        Voltar para a loja
      </Link>
    </div>
  )
}
