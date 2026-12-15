// Página carregada sob demanda (lazy): o código dela só é baixado
// quando a pessoa vai finalizar a compra.
// O formulário usa as Actions do React 19 (useActionState).
import { useActionState, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useCarrinho } from '../carrinho/contexto'
import { useBuscaCep } from '../hooks/useBuscaCep'
import { calcularFrete, formatarMoeda } from '../utils/dinheiro'
import { salvarPedido, type Pedido } from '../utils/pedidos'

type Campos = Record<
  'nome' | 'email' | 'cep' | 'rua' | 'numero' | 'bairro' | 'cidade' | 'uf' | 'pagamento',
  string
>
type Estado = { erros: Partial<Campos>; valores: Partial<Campos> }

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms))

function validar(v: Campos): Partial<Campos> {
  const erros: Partial<Campos> = {}
  if (v.nome.trim().split(/\s+/).length < 2) erros.nome = 'Informe nome e sobrenome'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) erros.email = 'E-mail inválido'
  if (v.cep.replace(/\D/g, '').length !== 8) erros.cep = 'CEP com 8 dígitos'
  if (!v.rua.trim()) erros.rua = 'Obrigatório'
  if (!v.numero.trim()) erros.numero = 'Obrigatório'
  if (!v.cidade.trim()) erros.cidade = 'Obrigatório'
  if (!/^[A-Za-z]{2}$/.test(v.uf)) erros.uf = 'Use a sigla (ex.: SP)'
  if (!['pix', 'cartao', 'boleto'].includes(v.pagamento)) erros.pagamento = 'Escolha a forma de pagamento'
  return erros
}

function Campo(props: {
  nome: keyof Campos
  rotulo: string
  erro?: string
  valorPadrao?: string
  className?: string
  type?: string
}) {
  return (
    <label className={`flex flex-col gap-1 text-sm ${props.className ?? ''}`}>
      {props.rotulo}
      <input
        name={props.nome}
        type={props.type ?? 'text'}
        defaultValue={props.valorPadrao}
        aria-invalid={!!props.erro}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 aria-invalid:border-rose-500 dark:border-slate-700 dark:bg-slate-950"
      />
      {props.erro && <span className="text-xs text-rose-600">{props.erro}</span>}
    </label>
  )
}

export default function Checkout() {
  const { itens, subtotal, esvaziar } = useCarrinho()
  const navigate = useNavigate()
  const [cep, setCep] = useState('')
  const busca = useBuscaCep(cep)
  const endereco = busca.status === 'sucesso' ? busca.endereco : null
  const frete = calcularFrete(subtotal)

  async function finalizar(_anterior: Estado, formData: FormData): Promise<Estado> {
    const valores = Object.fromEntries(formData) as Campos
    const erros = validar(valores)
    // Devolvemos os valores digitados para o formulário não "apagar" tudo
    if (Object.keys(erros).length > 0) return { erros, valores }

    await esperar(800) // simula o processamento do pagamento

    const pedido: Pedido = {
      numero: Date.now().toString(36).toUpperCase(),
      data: new Date().toISOString(),
      itens,
      subtotal,
      frete,
      total: subtotal + frete,
      cliente: { nome: valores.nome.trim(), email: valores.email },
      endereco: {
        cep: valores.cep,
        rua: valores.rua,
        numero: valores.numero,
        bairro: valores.bairro,
        cidade: valores.cidade,
        uf: valores.uf.toUpperCase(),
      },
      pagamento: valores.pagamento as Pedido['pagamento'],
    }
    salvarPedido(pedido)
    esvaziar()
    navigate(`/pedido/${pedido.numero}`, { replace: true })
    return { erros: {}, valores: {} }
  }

  const [estado, acao, enviando] = useActionState(finalizar, { erros: {}, valores: {} })
  const { erros, valores } = estado

  // Carrinho vazio não tem o que finalizar (e evita F5 depois de comprar)
  if (itens.length === 0 && !enviando) return <Navigate to="/carrinho" replace />

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <form action={acao} className="space-y-6" noValidate>
        <h1 className="text-2xl font-bold">Finalizar compra</h1>

        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-2 font-semibold">Seus dados</legend>
          <Campo nome="nome" rotulo="Nome completo" erro={erros.nome} valorPadrao={valores.nome} />
          <Campo nome="email" rotulo="E-mail" type="email" erro={erros.email} valorPadrao={valores.email} />
        </fieldset>

        <fieldset className="grid gap-3 sm:grid-cols-6">
          <legend className="mb-2 font-semibold">Entrega</legend>
          <label className="flex flex-col gap-1 text-sm sm:col-span-2">
            CEP
            <input
              name="cep"
              value={cep}
              onChange={(e) => setCep(e.target.value)}
              inputMode="numeric"
              placeholder="00000-000"
              aria-invalid={!!erros.cep}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            />
            <span className="text-xs text-slate-500">
              {busca.status === 'carregando' && 'Buscando endereço…'}
              {busca.status === 'erro' && <span className="text-rose-600">{busca.mensagem}</span>}
              {busca.status === 'sucesso' && 'Endereço preenchido ✓'}
              {erros.cep && busca.status === 'ocioso' && <span className="text-rose-600">{erros.cep}</span>}
            </span>
          </label>

          {/* key: quando o CEP é encontrado, este bloco é recriado e os
              campos recebem o endereço como valor inicial */}
          <div key={endereco?.cep ?? 'sem-cep'} className="contents">
            <Campo nome="rua" rotulo="Rua" className="sm:col-span-4" erro={erros.rua} valorPadrao={endereco?.logradouro ?? valores.rua} />
            <Campo nome="numero" rotulo="Número" className="sm:col-span-2" erro={erros.numero} valorPadrao={valores.numero} />
            <Campo nome="bairro" rotulo="Bairro" className="sm:col-span-4" valorPadrao={endereco?.bairro ?? valores.bairro} />
            <Campo nome="cidade" rotulo="Cidade" className="sm:col-span-4" erro={erros.cidade} valorPadrao={endereco?.localidade ?? valores.cidade} />
            <Campo nome="uf" rotulo="UF" className="sm:col-span-2" erro={erros.uf} valorPadrao={endereco?.uf ?? valores.uf} />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 font-semibold">Pagamento</legend>
          <div className="flex flex-wrap gap-3">
            {[
              ['pix', 'Pix'],
              ['cartao', 'Cartão'],
              ['boleto', 'Boleto'],
            ].map(([valor, rotulo]) => (
              <label key={valor} className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 has-checked:border-indigo-600 dark:border-slate-700">
                <input type="radio" name="pagamento" value={valor} defaultChecked={valores.pagamento === valor} />
                {rotulo}
              </label>
            ))}
          </div>
          {erros.pagamento && <p className="mt-1 text-xs text-rose-600">{erros.pagamento}</p>}
        </fieldset>

        <button
          disabled={enviando}
          className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {enviando ? 'Processando pagamento…' : `Pagar ${formatarMoeda(subtotal + frete)}`}
        </button>
      </form>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 text-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-lg font-bold">Seu pedido</h2>
        <ul className="space-y-2">
          {itens.map((item) => (
            <li key={item.id} className="flex justify-between gap-2">
              <span>
                {item.quantidade}× {item.titulo}
              </span>
              <span className="tabular-nums">{formatarMoeda(item.precoCentavos * item.quantidade)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex justify-between border-t border-slate-200 pt-3 font-bold dark:border-slate-800">
          <span>Total (com frete)</span>
          <span>{formatarMoeda(subtotal + frete)}</span>
        </p>
        <Link to="/carrinho" className="mt-3 inline-block text-indigo-600 hover:underline">
          ← Alterar carrinho
        </Link>
      </aside>
    </div>
  )
}
