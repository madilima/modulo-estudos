---
titulo: Estado derivado no React
data: 2026-10-05
resumo: O erro mais comum em React é guardar em useState algo que dá para calcular. Veja como evitar.
tags: react, boas-praticas
---

Imagine um carrinho com uma lista de itens. Quanto é o total?

```tsx
// ❌ Total guardado em outro estado
const [itens, setItens] = useState<Item[]>([])
const [total, setTotal] = useState(0)

useEffect(() => {
  setTotal(itens.reduce((s, i) => s + i.preco * i.quantidade, 0))
}, [itens])
```

Esse código funciona, mas renderiza duas vezes a cada mudança e abre espaço para o total ficar **dessincronizado** se alguém esquecer de atualizar.

```tsx
// ✅ Total calculado durante a renderização
const [itens, setItens] = useState<Item[]>([])
const total = itens.reduce((s, i) => s + i.preco * i.quantidade, 0)
```

## A pergunta que resolve

Antes de criar um `useState`, pergunte: **dá para calcular isso a partir de outro estado ou das props?** Se dá, não é estado.

Exemplos de valores derivados:

- o total de um carrinho;
- a lista filtrada a partir da busca;
- os erros de validação de um formulário;
- se um botão está habilitado.

Se o cálculo for pesado de verdade, use `useMemo`. Mas meça antes: quase sempre não é.
