---
titulo: Guarde dinheiro em centavos
data: 2026-10-02
resumo: Por que 0.1 + 0.2 não dá 0.3 em JavaScript e como evitar centavos sumindo do seu sistema.
tags: javascript, boas-praticas
---

Abra o console do navegador e digite:

```js
0.1 + 0.2 // 0.30000000000000004
```

Números de ponto flutuante não conseguem representar exatamente valores como `0.1`. Em uma conta isolada, ninguém percebe. Em milhões de transações, os centavos somem (ou aparecem).

## A solução simples: inteiros

Guarde **centavos** em vez de reais:

```ts
const precoCentavos = 1999 // R$ 19,99
const total = precoCentavos * 3 // 5997, exato
```

E só converta para texto na hora de mostrar:

```ts
new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total / 100)
// "R$ 59,97"
```

## Regras práticas

1. Converta o que a pessoa digita para centavos **logo na entrada**.
2. Faça todas as contas com inteiros.
3. Formate só na **saída**.
4. No banco de dados, use um tipo inteiro ou decimal exato (nunca `float`).

É a mesma ideia que o COBOL usa desde 1959 com a cláusula `PIC 9(7)V99`.
