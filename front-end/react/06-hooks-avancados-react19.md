# 6. Hooks avançados, Context, desempenho e as novidades do React 19

## `useReducer`: quando o estado tem muitas regras

Quando um estado é alterado de vários jeitos (adicionar, remover, alterar quantidade, esvaziar...), espalhar `setItens(...)` por todos os componentes fica confuso. O `useReducer` centraliza **todas as regras de mudança** numa função:

```tsx
// Todas as formas de mudar o estado, descritas como "ações"
type Acao =
  | { tipo: 'adicionar'; produto: Produto }
  | { tipo: 'remover'; id: number }
  | { tipo: 'alterarQuantidade'; id: number; quantidade: number }
  | { tipo: 'esvaziar' }

// Função PURA: (estado atual, ação) => novo estado
function carrinhoReducer(estado: ItemCarrinho[], acao: Acao): ItemCarrinho[] {
  switch (acao.tipo) {
    case 'adicionar': /* ... */
    case 'remover':
      return estado.filter((item) => item.id !== acao.id)
    case 'esvaziar':
      return []
    // ...
  }
}

const [itens, despachar] = useReducer(carrinhoReducer, [])
despachar({ tipo: 'remover', id: 3 })
```

| | `useState` | `useReducer` |
|---|---|---|
| Bom para | Valores simples e independentes | Estado com várias operações e regras |
| Onde ficam as regras | Espalhadas nos handlers | Num lugar só (o reducer) |
| Testar | Precisa renderizar | O reducer é uma função pura: teste direto |

Arquivo: [cap06-carrinho-reducer.ts](exemplos/src/exemplos/cap06-carrinho-reducer.ts). Os dois projetos usam reducers, e os testes dos reducers não precisam renderizar nada.

---

## Context: dados para a árvore inteira

Passar uma prop por cinco níveis de componentes que não a usam só para chegar ao último é o *prop drilling*. O **Context** "teletransporta" um valor para qualquer descendente:

```tsx
// 1) Criar
const CarrinhoContext = createContext<ValorCarrinho | null>(null)

// 2) Fornecer (no React 19 o próprio contexto é o provider)
function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, despachar] = useReducer(carrinhoReducer, [])
  return <CarrinhoContext value={{ itens, despachar }}>{children}</CarrinhoContext>
}

// 3) Ler, com um hook que avisa se esquecerem o provider
function useCarrinho() {
  const valor = use(CarrinhoContext) // ou useContext(CarrinhoContext)
  if (!valor) throw new Error('useCarrinho precisa estar dentro de <CarrinhoProvider>')
  return valor
}
```

**`useReducer` + Context** é o padrão para estado global pequeno/médio. Exemplo: [cap06-reducer-context.tsx](exemplos/src/exemplos/cap06-reducer-context.tsx). O ícone do carrinho e a vitrine são componentes separados que enxergam o mesmo carrinho.

### Cuidados

- Todo componente que lê o contexto **renderiza de novo** quando o valor muda. Para dados que mudam muito, separe em contextos menores ou use uma biblioteca (Zustand, Redux Toolkit).
- Não use Context para tudo: se só pai e filho usam, uma prop resolve.
- Arquivos de componente devem exportar **só componentes** (para o Fast Refresh funcionar). Por isso os projetos separam `contexto.ts` (contexto + hook) de `CarrinhoProvider.tsx` (componente). O linter avisa (`only-export-components`).

---

## Desempenho

Primeiro, a regra: **um componente renderiza de novo quando o estado dele muda ou quando o pai renderiza**. Renderizar é barato na maioria dos casos. Só otimize quando **medir** um problema (o React DevTools tem um *Profiler*).

| Ferramenta | O que faz | Quando usar |
|---|---|---|
| `memo(Componente)` | Pula a renderização se as props forem iguais | Componente pesado com props que raramente mudam |
| `useMemo(() => calc, [deps])` | Guarda o resultado de um cálculo | Cálculo caro (filtrar/ordenar milhares de itens) |
| `useCallback(fn, [deps])` | Guarda a mesma função entre renderizações | Função passada para um componente com `memo` |
| `useDeferredValue(valor)` | Uma versão "atrasada" do valor, que pode esperar | Digitar continua fluido enquanto uma lista pesada atualiza |
| `useTransition()` | Marca uma atualização como não urgente (`isPending`) | Trocar de aba ou filtro pesado sem travar a interface |
| `lazy(() => import(...))` + `<Suspense>` | Baixa o código do componente só quando ele aparece | Telas grandes e pouco usadas (o checkout do Projeto 2) |

Exemplo com 5.000 itens: [cap06-desempenho.tsx](exemplos/src/exemplos/cap06-desempenho.tsx)

```tsx
const [texto, setTexto] = useState('')
const textoAdiado = useDeferredValue(texto) // a lista usa a versão atrasada
const desatualizado = texto !== textoAdiado

<input value={texto} onChange={(e) => setTexto(e.target.value)} />
<div style={{ opacity: desatualizado ? 0.5 : 1 }}>
  <ListaFiltrada filtro={textoAdiado} />   {/* memo + useMemo por dentro */}
</div>
```

O build mostra o efeito do `lazy`: o componente carregado sob demanda vira um arquivo separado (`cap06-relatorio-pesado-[hash].js`), baixado só quando a pessoa clica no botão.

### React Compiler

O **React Compiler** (versão 1.0 desde 2025) analisa o código no build e aplica `memo`/`useMemo`/`useCallback` **automaticamente**. Em projetos que o usam, quase não se escrevem esses hooks à mão. Para criar um projeto já com ele: `npm create vite@latest -- --template react-compiler-ts`. Ele só funciona bem com componentes **puros** e respeitando as regras dos hooks: mais um motivo para seguir o linter.

---

## React 19: Actions

O React 19 trouxe um jeito novo de lidar com **envio de dados**: as *Actions*. Uma Action é uma função (normalmente `async`) que o React executa dentro de uma transição, cuidando do estado de "enviando" e dos erros.

### `<form action={funcao}>` + `useActionState`

```tsx
async function acaoInscrever(_anterior: Estado, formData: FormData): Promise<Estado> {
  const email = String(formData.get('email') ?? '')
  if (!email.includes('@')) return { ok: false, mensagem: 'Digite um e-mail válido' }
  try {
    await inscreverNaNewsletter(email)
    return { ok: true, mensagem: `Pronto! ${email} foi inscrito.` }
  } catch (erro) {
    return { ok: false, mensagem: (erro as Error).message }
  }
}

function Newsletter() {
  const [estado, acao, pendente] = useActionState(acaoInscrever, { ok: false, mensagem: '' })
  return (
    <form action={acao}>
      <input name="email" type="email" />
      <BotaoEnviar />
      {estado.mensagem && <span>{estado.mensagem}</span>}
    </form>
  )
}
```

- A função recebe o **estado anterior** e o **`FormData`**, e devolve o **novo estado** (mensagens, erros).
- `pendente` é `true` enquanto a Action roda. Não precisa de `useState` para isso.
- Os campos são **não controlados** (`name`), e o React **limpa o formulário** depois que a Action termina. Para manter o que foi digitado quando há erro, devolva os valores no estado e use-os como `defaultValue` (o checkout do [Projeto 2](../../projetos/prontos/react-loja/README.md) faz isso).

### `useFormStatus`

Um componente **dentro** do `<form>` descobre se o formulário está sendo enviado, sem receber props:

```tsx
import { useFormStatus } from 'react-dom'

function BotaoEnviar() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>{pending ? 'Enviando…' : 'Inscrever'}</button>
}
```

### `useOptimistic`: a tela muda antes do servidor responder

```tsx
const [curtidas, setCurtidas] = useState(10)
const [curtidasOtimistas, somarOtimista] = useOptimistic(curtidas, (atual, n: number) => atual + n)

function curtir() {
  startTransition(async () => {
    somarOtimista(1)                // a tela mostra 11 na hora
    try {
      await salvarCurtida()
      startTransition(() => setCurtidas((c) => c + 1)) // valor real
    } catch {
      // se falhar, o valor otimista some e volta para "curtidas" sozinho
    }
  })
}
```

Exemplo com os três hooks: [cap06-acoes-react19.tsx](exemplos/src/exemplos/cap06-acoes-react19.tsx). A curtida falha de propósito em 20% das vezes, para dar para ver o valor voltando.

### Outras novidades do React 19 (e 19.2)

| Novidade | Para quê |
|---|---|
| `use(promessa)` | Ler uma promessa na renderização (com `<Suspense>` mostrando o carregando). Também lê contextos, e pode ser chamado dentro de `if` |
| `<Contexto value>` | O contexto é o próprio provider (sem `.Provider`) |
| `ref` como prop | Componentes recebem `ref` direto, sem `forwardRef` |
| `<title>` e `<meta>` em qualquer componente | O React os move para o `<head>` |
| `useEffectEvent` (19.2) | Uma função usada dentro de um efeito que sempre vê os valores mais novos, sem entrar nas dependências |
| `<Activity mode="hidden">` (19.2) | Esconde uma parte da tela **mantendo** o estado dela (abas, por exemplo) |
| Server Components | Componentes que rodam só no servidor. Usados via framework: veja o [material de Next.js](../nextjs/README.md) |

---

## `useId`

Gera ids únicos e estáveis, úteis para ligar `<label htmlFor>` e `<input id>` num componente que aparece várias vezes na tela:

```tsx
const id = useId()
<label htmlFor={`${id}-valor`}>Valor</label>
<input id={`${id}-valor`} />
```

---

## Exercícios

1. Escreva um reducer para um contador com as ações `somar` (com `valor`), `subtrair` (com `valor`) e `zerar`.
2. Quando faz sentido usar Context em vez de props?
3. Qual a diferença entre `useMemo` e `memo`?
4. Uma tela de busca trava enquanto a pessoa digita, porque a lista de resultados é enorme. Que hook resolve, e como?
5. Transforme o formulário do capítulo 4 numa Action: troque o `onSubmit` por `action` e use `useActionState` para devolver os erros.

<details>
<summary>Ver respostas</summary>

1. ```tsx
   type Acao = { tipo: 'somar'; valor: number } | { tipo: 'subtrair'; valor: number } | { tipo: 'zerar' }
   function contadorReducer(estado: number, acao: Acao) {
     switch (acao.tipo) {
       case 'somar': return estado + acao.valor
       case 'subtrair': return estado - acao.valor
       case 'zerar': return 0
     }
   }
   ```
2. Quando muitos componentes, em níveis diferentes da árvore, precisam do mesmo dado (usuário logado, tema, idioma, carrinho), e passar por props atravessaria vários componentes que não usam o valor.
3. `useMemo` guarda o **resultado de um cálculo** dentro de um componente. `memo` envolve um **componente inteiro** e pula a renderização dele quando as props não mudaram.
4. `useDeferredValue`: o campo usa o texto "urgente" e a lista recebe `useDeferredValue(texto)`, junto com `memo` na lista. A digitação continua fluida e a lista atualiza logo depois. (`useTransition` também resolve, se você controla o `setState`.)
5. A Action recebe `(estadoAnterior, formData)`, lê os campos com `formData.get('nome')`, valida e devolve `{ erros, valores }`. O formulário usa `<form action={acao}>`, campos com `name` e `defaultValue={estado.valores.nome}`, e mostra `estado.erros`.

</details>

---

⬅️ Anterior: [5. Efeitos, refs e busca de dados](05-efeitos-refs-dados.md) · ➡️ Próximo: [7. Rotas e estilos](07-rotas-e-estilos.md)
