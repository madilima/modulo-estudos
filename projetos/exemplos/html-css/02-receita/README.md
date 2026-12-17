# Projeto 2 — Página de receita

**Nível:** básico · **Tempo:** 2 a 3 horas

Uma receita completa: ficha técnica, ingredientes, passos numerados, tabela
nutricional e uma caixa de dica. É o projeto para dominar **conteúdo de texto**:
listas, tabelas, títulos em ordem e uma coluna de leitura confortável.

[Abrir a página](index.html)

## O que você pratica

| Conceito | Onde aparece |
|----------|--------------|
| Hierarquia de títulos (`h1` → `h2` → `h3`) | a página inteira |
| `ul` (sem ordem), `ol` (com ordem) e `dl` (nome e valor) | ingredientes, passos e ficha |
| Tabela acessível: `caption`, `thead`, `th scope` | tabela nutricional |
| `figure` e `figcaption` | a ilustração |
| Variáveis CSS (`--laranja`) | `:root` |
| Unidade `ch` para limitar a largura do texto | `.receita` |
| `::marker`, `::before` e `counter()` | bolinhas laranja e passos numerados |
| `position: relative` + `absolute` | o número de cada passo |
| Gradientes em camadas | o bolo desenhado com CSS |
| `nth-child(even)` | tabela zebrada |

## Ideias principais

**Tabela é para dados, não para layout.** Use `<table>` quando a informação tem
linhas e colunas de verdade, como a tabela nutricional. Para posicionar blocos
na página, use Flexbox ou Grid.

**`ol` ou `ul`?** Se trocar a ordem dos itens muda o sentido (passos de uma
receita), use `ol`. Se não muda (ingredientes), use `ul`.

**Contadores do CSS:** `counter-reset` zera o contador na lista,
`counter-increment` soma 1 em cada item e `content: counter(passo)` escreve o
número no `::before`. Assim dá para estilizar o número livremente.

## Desafios

- Acrescente uma seção "Utensílios" com uma lista de caixas de seleção (`<input type="checkbox">`) para ir marcando.
- Faça a versão para impressão com `@media print` (fundo branco, sem cabeçalho).
- Troque o desenho do bolo por outro feito com `border-radius` e gradientes.
