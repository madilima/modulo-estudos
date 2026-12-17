# Projeto 5 — Painel administrativo com CSS Grid

**Nível:** avançado · **Tempo:** 6 a 8 horas

O painel de uma loja fictícia: menu lateral, indicadores, gráfico de barras,
anel de meta, tabela de pedidos e ranking de produtos. Tem **tema claro e
escuro**, e o gráfico e o anel são feitos só com CSS.

[Abrir a página](index.html)

## O que você pratica

| Conceito | Onde aparece |
|----------|--------------|
| `grid-template-areas` (layout "desenhado" com nomes) | `.painel` |
| Grade de 12 colunas com `grid-column: span N` | `.conteudo` |
| `repeat(auto-fit, minmax(200px, 1fr))` | indicadores |
| Variáveis CSS definidas no HTML (`style="--valor: 72"`) | gráfico e anel |
| `calc()` com variáveis | altura das barras |
| `conic-gradient` | anel de meta |
| `aspect-ratio` | anel sempre redondo |
| `color-mix()` | fundo das etiquetas de status |
| Tema escuro com `:has(#tema:checked)` trocando variáveis | botão de tema |
| `@keyframes` + `prefers-reduced-motion` | barras crescendo |
| `overflow-x: auto` em tabelas | tabela de pedidos no celular |
| `aria-current`, `meter`, texto só para leitor de tela | menu, ranking e busca |

## Grid ou Flexbox?

- **Flexbox** organiza itens numa direção (uma linha ou uma coluna). É ótimo
  para menus, barras de botões e cartões que quebram linha.
- **Grid** organiza em duas direções ao mesmo tempo (linhas **e** colunas). É
  ótimo para o esqueleto da página e para painéis.

Neste projeto os dois aparecem juntos: Grid no layout geral e no gráfico,
Flexbox dentro da barra lateral e do topo.

## `grid-template-areas`

```css
.painel {
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "lateral topo"
    "lateral conteudo";
}
.lateral { grid-area: lateral; }
```

Cada texto entre aspas é uma linha da grade. Repetir o nome (`lateral` duas
vezes) faz a região ocupar as duas linhas. No celular, as áreas viram uma
coluna só e basta trocar o desenho dentro da media query.

## O tema escuro sem JavaScript

Todas as cores do CSS usam variáveis. O tema escuro só **redefine as variáveis**
quando o checkbox escondido está marcado:

```css
body:has(#tema:checked) { --fundo: #0b1120; --texto: #e5e7eb; /* ... */ }
```

O `<label for="tema">` é o botão visível. Num site real você salvaria a escolha
com JavaScript (`localStorage`) e respeitaria a preferência do sistema com
`@media (prefers-color-scheme: dark)`.

## Desafios

- Faça o tema seguir o sistema por padrão com `prefers-color-scheme`.
- Acrescente uma quinta semana ao gráfico mudando só o HTML (e o `repeat(4, …)` → `repeat(5, …)`).
- Use *subgrid* para alinhar os títulos e valores dos indicadores.
