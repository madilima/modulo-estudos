# 4. Estado, eventos e formulários

## Eventos

```tsx
<button onClick={() => setValor(valor + 1)}>+</button>
<button onClick={zerar}>Zerar</button>
<input onChange={(e) => setTexto(e.target.value)} />
<form onSubmit={enviar}>...</form>
```

> ⚠️ Passe a **função**, não o resultado dela. `onClick={zerar}` ✅ / `onClick={zerar()}` ❌ (chamaria `zerar` durante a renderização, em loop).

Para passar argumentos, envolva numa arrow function: `onClick={() => remover(item.id)}`.

`evento.preventDefault()` impede o comportamento padrão do navegador, como recarregar a página ao enviar um formulário.

---

## `useState`: memória do componente

Variáveis comuns **não** fazem a tela mudar: elas são recriadas a cada renderização e o React não fica sabendo que mudaram. Para isso existe o **estado**.

```tsx
import { useState } from 'react'

function Contador() {
  const [valor, setValor] = useState(0)
  //     ↑ valor atual  ↑ função que muda  ↑ valor inicial
  return <button onClick={() => setValor(valor + 1)}>{valor}</button>
}
```

Chamar `setValor` faz duas coisas: guarda o novo valor e **pede uma nova renderização**.

### O estado é um "retrato"

Dentro de uma renderização, `valor` é uma **constante**. Por isso:

```tsx
function somarTresVezes() {
  setValor(valor + 1) // valor = 0 → pede 1
  setValor(valor + 1) // valor continua 0 → pede 1
  setValor(valor + 1) // → pede 1. Resultado: 1, não 3!
}
```

Quando o novo valor depende do anterior, use a **forma com função**, que recebe o valor mais recente:

```tsx
setValor((atual) => atual + 1)
setValor((atual) => atual + 1)
setValor((atual) => atual + 1) // agora sim: 3
```

O React também **agrupa** (*batching*) várias atualizações do mesmo evento numa renderização só.

Exemplo: [cap04-contador.tsx](exemplos/src/exemplos/cap04-contador.tsx)

### As regras dos hooks

Funções que começam com `use` são **hooks** (`useState`, `useEffect`...). Duas regras:

1. Chame hooks **só no topo** do componente. Nunca dentro de `if`, `for` ou depois de um `return`.
2. Chame hooks **só** em componentes ou em outros hooks.

O React identifica cada estado pela **ordem** das chamadas; um `if` mudaria essa ordem. O linter avisa (`react/rules-of-hooks`).

(A exceção é o `use()`, do React 19, que pode ficar dentro de `if`. Ele aparece no capítulo 6.)

---

## Imutabilidade: nunca altere o estado diretamente

O React decide se precisa renderizar comparando a **referência** do valor. Se você altera o objeto que já está no estado, a referência é a mesma, e a tela não muda (ou muda de um jeito imprevisível).

```tsx
// ❌ ERRADO: altera o array que já está no estado
itens.push(novo)
setItens(itens)

// ✅ CERTO: cria um array novo
setItens([...itens, novo])
```

| Operação | Array | Objeto |
|---|---|---|
| Adicionar | `[...lista, item]` | `{ ...obj, novoCampo: x }` |
| Remover | `lista.filter((i) => i.id !== id)` | `const { campo, ...resto } = obj` |
| Alterar um item | `lista.map((i) => i.id === id ? { ...i, feito: true } : i)` | `{ ...obj, campo: novo }` |
| Ordenar | `[...lista].sort(...)` ou `lista.toSorted(...)` | — |
| Objeto aninhado | — | `{ ...obj, endereco: { ...obj.endereco, cidade: 'SP' } }` |

Exemplo com adicionar, marcar, remover e filtrar: [cap04-lista-compras.tsx](exemplos/src/exemplos/cap04-lista-compras.tsx)

---

## Formulários

### Controlado x não controlado

| | Controlado | Não controlado |
|---|---|---|
| Quem guarda o valor | O **estado** do React (`value` + `onChange`) | O próprio **DOM** (`defaultValue`) |
| Ler o valor | Direto do estado | No envio, com `FormData` ou um `ref` |
| Bom para | Validar enquanto digita, campos que dependem uns dos outros, formatar | Formulários simples; Actions do React 19 (cap. 6) |

```tsx
// controlado
<input value={nome} onChange={(e) => setNome(e.target.value)} />

// não controlado
<input name="nome" defaultValue="Maria" />
```

> ⚠️ `value` sem `onChange` deixa o campo travado (o React avisa no console). Checkbox usa `checked` e `e.target.checked`.

### Um formulário completo

[cap04-formulario.tsx](exemplos/src/exemplos/cap04-formulario.tsx) mostra o padrão mais comum:

```tsx
const [dados, setDados] = useState<Cadastro>(VAZIO)
const [tentouEnviar, setTentouEnviar] = useState(false)

// Estado DERIVADO: calculado a cada renderização, sem outro useState
const erros = validar(dados)
const valido = Object.keys(erros).length === 0

function atualizarTexto(evento: ChangeEvent<HTMLInputElement>) {
  const { name, value } = evento.target
  setDados((atual) => ({ ...atual, [name]: value })) // um handler para vários campos
}

function enviar(evento: SubmitEvent<HTMLFormElement>) {
  evento.preventDefault()
  setTentouEnviar(true)
  if (!valido) return
  // ...salvar
}
```

Pontos importantes:
- **Um objeto** de estado para o formulário inteiro, atualizado com spread e `[name]`.
- **Erros não são estado**: são calculados a partir dos dados. Guardar em `useState` algo que dá para calcular é a causa de muitos bugs de "tela dessincronizada".
- Os erros só aparecem **depois** da primeira tentativa de envio (`tentouEnviar`), para não acusar erro antes de a pessoa digitar.

Para formulários grandes, bibliotecas como **React Hook Form** com **Zod** (validação por "esquema") economizam código.

---

## Onde o estado deve morar

### Elevando o estado (*lifting state up*)

Quando **dois componentes** precisam do mesmo dado, o estado sobe para o **ancestral comum** mais próximo, que o passa para baixo como prop junto com uma função para alterá-lo.

```
        ConversorTemperatura          ← o estado mora aqui (valor + escala)
         /                  \
CampoTemperatura(C)    CampoTemperatura(F)   ← recebem valor e onMudar por props
```

Exemplo: [cap04-conversor.tsx](exemplos/src/exemplos/cap04-conversor.tsx). Digitar em Celsius atualiza Fahrenheit e vice-versa, porque os dois campos leem o mesmo estado.

### Guia rápido

| Pergunta | Resposta |
|---|---|
| Só um componente usa? | Estado local (`useState`) nele |
| Irmãos precisam do mesmo dado? | Suba para o pai comum |
| Muitos componentes, longe uns dos outros? | Context (cap. 6) ou uma biblioteca de estado |
| Dá para calcular a partir de outro estado ou das props? | **Não é estado**: calcule durante a renderização |
| Precisa sobreviver a um F5? | `localStorage` (cap. 5) ou servidor |
| Deve aparecer na URL (filtros, página, busca)? | Parâmetros da URL (cap. 7) |

---

## Exercícios

1. Por que o código abaixo mostra sempre o mesmo número no `console.log`?
   ```tsx
   function aoClicar() { setValor(valor + 1); console.log(valor) }
   ```
2. Escreva a atualização que marca como `comprado: true` o item de `id` 3 numa lista de compras.
3. Um formulário tem `preco` e `quantidade` no estado, e o total é `preco * quantidade`. O total deve ser outro `useState`? Por quê?
4. No `cap04-lista-compras.tsx`, acrescente um botão "Limpar comprados" que remove todos os itens já comprados.
5. Faça um campo "confirmar senha" que mostre "As senhas não conferem" enquanto a pessoa digita.

<details>
<summary>Ver respostas</summary>

1. Porque `valor` é o retrato desta renderização. O novo valor só existe na **próxima** renderização.
2. ```tsx
   setItens((itens) => itens.map((i) => (i.id === 3 ? { ...i, comprado: true } : i)))
   ```
3. Não. O total é **derivado**: `const total = preco * quantidade`. Se fosse estado, você teria que lembrar de atualizá-lo em todo lugar que muda preço ou quantidade.
4. ```tsx
   <button onClick={() => setItens(itens.filter((i) => !i.comprado))}>Limpar comprados</button>
   ```
5. ```tsx
   const [senha, setSenha] = useState('')
   const [confirmacao, setConfirmacao] = useState('')
   const naoConferem = confirmacao !== '' && senha !== confirmacao
   // ...
   <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
   <input type="password" value={confirmacao} onChange={(e) => setConfirmacao(e.target.value)} />
   {naoConferem && <p className="erro">As senhas não conferem</p>}
   ```

</details>

---

⬅️ Anterior: [3. Componentes, props e listas](03-componentes-props-listas.md) · ➡️ Próximo: [5. Efeitos, refs e busca de dados](05-efeitos-refs-dados.md)
