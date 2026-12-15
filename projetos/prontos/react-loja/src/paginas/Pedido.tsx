import { Link, useLoaderData } from 'react-router'
import { formatarMoeda } from '../utils/dinheiro'
import type { carregarPedido } from './loaders'

const NOMES_PAGAMENTO = { pix: 'Pix', cartao: 'Cartão', boleto: 'Boleto' }

export default function Pedido() {
  const pedido = useLoaderData<typeof carregarPedido>()

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
      <p className="text-5xl">🎉</p>
      <h1 className="mt-3 text-2xl font-bold">Pedido confirmado!</h1>
      <p className="mt-1 text-slate-500">
        Número <strong className="text-slate-900 dark:text-white">{pedido.numero}</strong> ·{' '}
        {new Date(pedido.data).toLocaleString('pt-BR')}
      </p>

      <div className="mt-6 space-y-1 text-left text-sm">
        <p>
          <strong>{pedido.cliente.nome}</strong> ({pedido.cliente.email})
        </p>
        <p>
          {pedido.endereco.rua}, {pedido.endereco.numero} — {pedido.endereco.bairro} — {pedido.endereco.cidade}/
          {pedido.endereco.uf} — CEP {pedido.endereco.cep}
        </p>
        <p>Pagamento: {NOMES_PAGAMENTO[pedido.pagamento]}</p>
        <ul className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
          {pedido.itens.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>
                {item.quantidade}× {item.titulo}
              </span>
              <span>{formatarMoeda(item.precoCentavos * item.quantidade)}</span>
            </li>
          ))}
        </ul>
        <p className="flex justify-between">
          <span>Frete</span>
          <span>{pedido.frete === 0 ? 'Grátis' : formatarMoeda(pedido.frete)}</span>
        </p>
        <p className="flex justify-between text-base font-bold">
          <span>Total</span>
          <span>{formatarMoeda(pedido.total)}</span>
        </p>
      </div>

      <Link to="/" className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white">
        Continuar comprando
      </Link>
    </div>
  )
}
