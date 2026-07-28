# Exercício 6 — Maior e menor valor de venda

> Base de prática: **Vestuário**. Praticando `MAX` e `MIN`.

---

## Enunciado

Para entender a variação do nosso portfólio, descubra qual é o **maior** e o **menor** valor de venda já cadastrado no sistema. Atenção:

- Consulte a tabela `produto_preco`.
- Retorne apenas duas colunas: uma com o alias `maior_valor` e outra com o alias `menor_valor`.
- Você deve retornar apenas **1 linha** com esses dois resultados.

---

## Solução

```sql
SELECT
  MAX(valor_venda) AS maior_valor,
  MIN(valor_venda) AS menor_valor
FROM produto_preco;
```

---

## Explicação

- `MAX(valor_venda) AS maior_valor` → retorna o **maior** valor de venda cadastrado.
- `MIN(valor_venda) AS menor_valor` → retorna o **menor** valor de venda cadastrado.
- Como ambas são funções de agregação **sem** `GROUP BY`, o resultado é sempre uma única linha com os dois valores.
