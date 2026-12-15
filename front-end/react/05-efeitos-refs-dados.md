# 5. Efeitos, refs, hooks personalizados e busca de dados

## O que é um efeito

Renderizar deve ser **puro**: só calcular o JSX. Mas às vezes o componente precisa **sincronizar com algo fora do React**:
- um timer (`setInterval`);
- uma requisição de rede;
- o `localStorage`;
- uma assinatura (WebSocket, evento da janela);
- uma biblioteca que mexe direto no DOM (mapa, gráfico).

Para isso existe o `useEffect`: ele roda **depois** que a tela foi atualizada.

```tsx
useEffect(() => {
  // 1) conectar / começar
  const id = setInterval(() => setAgora(new Date()), 1000)

  // 2) a função devolvida é a LIMPEZA: desconectar / parar
  return () => clearInterval(id)
}, []) // 3) dependências
```

### O array de dependências

| Forma | Quando o efeito roda |
|---|---|
| `useEffect(fn)` (sem array) | Depois de **toda** renderização (raramente é o que você quer) |
| `useEffect(fn, [])` | Só ao **montar** (e a limpeza só ao desmontar) |
| `useEffect(fn, [cep])` | Ao montar e **sempre que `cep` mudar**. Antes de rodar de novo, roda a limpeza do anterior |

Coloque no array **tudo** o que o efeito usa e que vem de props ou estado. O linter avisa se faltar algo (não "engane" o linter: isso gera dados velhos na tela).

### "Por que meu efeito roda duas vezes?"

Em desenvolvimento, o `<StrictMode>` monta, desmonta e monta de novo cada componente, para revelar efeitos **sem limpeza**. Se seu código quebra com isso (requisição duplicada mostrando resultado errado, timer acelerado), falta uma função de limpeza. Em produção, roda uma vez só.

Exemplo do relógio, que para quando você esconde o componente: [cap05-efeitos.tsx](exemplos/src/exemplos/cap05-efeitos.tsx)

---

## Você talvez NÃO precise de um efeito

O erro mais comum em React é usar `useEffect` para coisas que não são sincronização externa:

| ❌ Com efeito | ✅ Sem efeito |
|---|---|
| `useEffect(() => setTotal(preco * qtd), [preco, qtd])` | `const total = preco * qtd` (calcule na renderização) |
| `useEffect(() => setFiltrados(lista.filter(...)), [lista, busca])` | `const filtrados = lista.filter(...)` (use `useMemo` se for pesado) |
| Efeito que observa um estado para enviar dados ao servidor depois de um clique | Faça o envio **no handler do clique** |
| Efeito que "zera" o formulário quando o `id` muda | Use `key={id}` no componente para recriá-lo |
| Efeito que avisa o pai quando o estado muda | Chame a função do pai no mesmo handler que muda o estado |

O linter atual do React tem uma regra para isso (`set-state-in-effect`): ela avisa quando um efeito chama `setState` de forma síncrona. Ela pegou esse problema no primeiro rascunho do hook de CEP deste material, que foi reescrito (veja abaixo).

---

## Buscando dados de uma API

Toda busca de dados tem pelo menos **três estados** na tela: carregando, deu certo e deu erro. E tem duas armadilhas:

1. **Corrida (*race condition*):** a pessoa digita o CEP A e depois o B; a resposta de A chega **depois** da de B e sobrescreve o resultado. Solução: cancelar a requisição antiga com `AbortController` na limpeza do efeito.
2. **Atualizar componente desmontado:** a resposta chega depois que a pessoa saiu da tela. O `abort()` na limpeza também resolve.

O hook [useBuscaCep.ts](exemplos/src/hooks/useBuscaCep.ts) faz tudo isso:

```tsx
export function useBuscaCep(cep: string): EstadoCep {
  // Guardamos a resposta JUNTO com o CEP a que ela pertence
  const [resposta, setResposta] = useState<{ cep: string; resultado: Resultado } | null>(null)
  const digitos = cep.replace(/\D/g, '')

  useEffect(() => {
    if (digitos.length !== 8) return
    const controle = new AbortController()

    fetch(`https://viacep.com.br/ws/${digitos}/json/`, { signal: controle.signal })
      .then((r) => r.json())
      .then((dados) => setResposta({ cep: digitos, resultado: /* sucesso ou erro */ }))
      .catch((erro) => { /* ignora AbortError; senão, guarda o erro */ })

    return () => controle.abort() // cancela se o CEP mudar ou o componente sair
  }, [digitos])

  // "ocioso" e "carregando" são DERIVADOS, não guardados em estado
  if (digitos.length !== 8) return { status: 'ocioso' }
  if (resposta?.cep !== digitos) return { status: 'carregando' }
  return resposta.resultado
}
```

Repare no truque do final: em vez de `setEstado('carregando')` dentro do efeito, o hook **deduz** que está carregando quando a resposta guardada é de outro CEP. Menos estado, menos renderizações, menos bugs.

### Na vida real

Escrever `fetch` + `useEffect` à mão é ótimo para **aprender**, mas em projetos de verdade costuma-se usar:

| Ferramenta | O que ganha |
|---|---|
| **Loaders do React Router** (cap. 7, Projeto 2) | Os dados chegam **antes** de a página aparecer, sem efeito |
| **TanStack Query** ou **SWR** | Cache, nova tentativa automática, atualização em segundo plano, paginação |
| **Server Components** (Next.js) | Busca no servidor, sem JavaScript extra no navegador |
| `use(promessa)` + `<Suspense>` (React 19) | Ler uma promessa direto na renderização (cap. 6) |

---

## Hooks personalizados

Um **hook personalizado** é uma função que começa com `use` e usa outros hooks. Serve para **reaproveitar lógica com estado** (não a interface).

```tsx
export function useLocalStorage<T>(chave: string, valorInicial: T) {
  // Inicialização "preguiçosa": a função só roda na PRIMEIRA renderização
  const [valor, setValor] = useState<T>(() => {
    try {
      const salvo = localStorage.getItem(chave)
      return salvo !== null ? (JSON.parse(salvo) as T) : valorInicial
    } catch {
      return valorInicial
    }
  })

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(valor))
  }, [chave, valor])

  return [valor, setValor] as const
}

// uso: igual a um useState, mas sobrevive ao F5
const [tema, setTema] = useLocalStorage('tema', 'claro')
```

Cada componente que usa o hook tem o **seu próprio** estado. O hook compartilha a lógica, não os dados (para compartilhar dados, use Context).

---

## `useRef`

`useRef` guarda um valor que **não causa renderização** quando muda. Dois usos:

```tsx
// 1) Acessar um elemento do DOM
const campo = useRef<HTMLInputElement>(null)
<input ref={campo} />
<button onClick={() => campo.current?.focus()}>Focar</button>

// 2) Guardar um valor "de bastidor" (id de timer, contagem, valor anterior)
const cliques = useRef(0)
cliques.current += 1 // muda, mas a tela não renderiza de novo
```

| | `useState` | `useRef` |
|---|---|---|
| Mudar causa renderização? | Sim | Não |
| Ler o valor | `valor` | `ref.current` |
| Use para | O que aparece na tela | Elementos do DOM, timers, valores internos |

> ⚠️ Não leia nem escreva `ref.current` **durante a renderização** (só em eventos e efeitos). No React 19, `ref` virou uma **prop comum**: um componente seu pode receber `ref` e repassar para um `<input>`, sem o antigo `forwardRef`.

---

## Exercícios

1. O que acontece se você esquecer o `return () => clearInterval(id)` no relógio e mostrar/esconder o componente várias vezes?
2. Reescreva sem efeito:
   ```tsx
   const [nomeCompleto, setNomeCompleto] = useState('')
   useEffect(() => setNomeCompleto(`${nome} ${sobrenome}`), [nome, sobrenome])
   ```
3. Crie um hook `useTamanhoJanela()` que devolve `{ largura, altura }` e se atualiza quando a janela muda de tamanho.
4. Por que o hook de CEP guarda o `cep` junto com a resposta?
5. Crie um componente que busca um usuário em `https://dummyjson.com/users/{id}` quando o `id` (prop) muda, mostrando carregando, erro e o nome.

<details>
<summary>Ver respostas</summary>

1. Cada montagem cria um novo `setInterval` que nunca é parado. Os timers se acumulam: o relógio continua tentando atualizar um componente que não existe mais, e o processamento cresce à toa.
2. `const nomeCompleto = \`${nome} ${sobrenome}\`` (é valor derivado).
3. ```tsx
   function useTamanhoJanela() {
     const [tamanho, setTamanho] = useState(() => ({ largura: window.innerWidth, altura: window.innerHeight }))
     useEffect(() => {
       const aoMudar = () => setTamanho({ largura: window.innerWidth, altura: window.innerHeight })
       window.addEventListener('resize', aoMudar)
       return () => window.removeEventListener('resize', aoMudar)
     }, [])
     return tamanho
   }
   ```
4. Para saber se a resposta guardada é do CEP **atual**. Se não for, o hook deduz que está carregando, sem precisar de um `setState` dentro do efeito, e nunca mostra o endereço de um CEP antigo.
5. Mesma estrutura do `useBuscaCep`: efeito com `[id]`, `AbortController`, resposta guardada junto com o `id`, e `carregando` deduzido quando o `id` da resposta é diferente do atual.

</details>

---

⬅️ Anterior: [4. Estado, eventos e formulários](04-estado-eventos-formularios.md) · ➡️ Próximo: [6. Hooks avançados e React 19](06-hooks-avancados-react19.md)
