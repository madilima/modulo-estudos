# HTML - Aula 09 - CSS Grid na prática

---

O Flexbox (aula 4) organiza itens em **uma direção**: uma linha ou uma coluna. O **Grid** organiza em **duas direções ao mesmo tempo**: linhas e colunas. Nesta aula:

- Quando usar Grid e quando usar Flexbox
- `grid-template-columns`, `fr`, `repeat()` e `gap`
- Grade de cartões responsiva **sem media query** (`auto-fill` + `minmax`)
- Posicionar itens com `grid-column` e `grid-row`
- Layout de página com `grid-template-areas`

---

## Grid × Flexbox

| Situação | Use |
|----------|-----|
| Itens numa linha (menu, botões lado a lado, cabeçalho) | Flexbox |
| Alinhar um item no centro de outro | Flexbox ou Grid |
| Grade de cartões, galeria de fotos | **Grid** |
| Layout da página (cabeçalho, lateral, conteúdo, rodapé) | **Grid** |
| Formulário com rótulos e campos alinhados em colunas | **Grid** |

Não é um ou outro: o normal é Grid no layout e Flexbox dentro dos componentes.

---

## O básico

```html
<div class="grade">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

```css
.grade {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* três colunas iguais */
  gap: 1rem; /* espaço entre linhas e colunas */
}
```

- **`fr`** é uma fração do espaço que sobra. `2fr 1fr` = a primeira coluna tem o dobro da segunda.
- **`repeat(3, 1fr)`** é o mesmo que `1fr 1fr 1fr`.
- Pode misturar: `grid-template-columns: 250px 1fr` (lateral fixa e conteúdo flexível).
- As **linhas** são criadas sozinhas, conforme os itens vão entrando.

---

## Grade responsiva sem media query

O padrão mais útil do Grid:

```css
.cartoes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.5rem;
}
```

Leia assim: "crie **quantas colunas couberem**, cada uma com **no mínimo 240 px** e dividindo o que sobrar". No celular cabe uma; no tablet, duas ou três; no monitor, quatro. Nenhum `@media`.

- `auto-fill` mantém colunas vazias quando há poucos itens.
- `auto-fit` estica os itens para ocupar a linha toda quando há poucos.

⚠️ Em telas muito estreitas (menores que 240 px), o mínimo estoura a tela. A versão à prova disso: `minmax(min(240px, 100%), 1fr)`.

---

## Posicionando itens

As colunas são separadas por **linhas numeradas** a partir de 1:

```
 1      2      3      4
 |  A   |  B   |  C   |
```

```css
.destaque {
  grid-column: 1 / 3; /* da linha 1 até a 3: ocupa duas colunas */
}

.banner {
  grid-column: 1 / -1; /* da primeira à última: a largura toda */
}

.alto {
  grid-row: span 2; /* ocupa duas linhas */
}
```

---

## Layout de página com áreas

`grid-template-areas` desenha o layout com nomes, quase como um mapa:

```html
<body class="pagina">
  <header class="topo">Topo</header>
  <nav class="lateral">Menu</nav>
  <main class="principal">Conteúdo</main>
  <footer class="rodape">Rodapé</footer>
</body>
```

```css
.pagina {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto auto 1fr auto;
  grid-template-areas:
    "topo"
    "lateral"
    "principal"
    "rodape";
}

.topo { grid-area: topo; }
.lateral { grid-area: lateral; }
.principal { grid-area: principal; }
.rodape { grid-area: rodape; }

@media (min-width: 768px) {
  .pagina {
    grid-template-columns: 220px 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      "topo    topo"
      "lateral principal"
      "rodape  rodape";
  }
}
```

No celular, tudo empilhado; a partir de 768 px, menu na lateral. Mudar o layout é só redesenhar o mapa. O `1fr` na linha do conteúdo empurra o rodapé para o fim da tela mesmo quando há pouco conteúdo.

---

## Alinhamento

| Propriedade | No container, alinha… |
|-------------|------------------------|
| `justify-items` | os itens dentro da célula, na horizontal |
| `align-items` | os itens dentro da célula, na vertical |
| `place-items: center` | os dois de uma vez |
| `justify-content` / `align-content` | a grade inteira dentro do container |

O jeito mais curto de centralizar qualquer coisa:

```css
.centro {
  display: grid;
  place-items: center;
}
```

---

## Formulário alinhado em duas colunas

```css
.formulario {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.75rem 1rem;
  align-items: center;
}

.formulario button {
  grid-column: 2; /* o botão fica embaixo dos campos */
  justify-self: start;
}
```

---

## Conclusão

Grid é a ferramenta para layouts em duas dimensões. Com `repeat(auto-fill, minmax(...))`, uma grade de cartões se adapta a qualquer tela sem media query; com `grid-template-areas`, o layout da página vira um mapa fácil de ler e de mudar. Use Grid para a estrutura e Flexbox para os detalhes de cada componente.

---

## Try it out

1. Faça uma galeria com 9 imagens usando `auto-fill` e `minmax(200px, 1fr)`. Redimensione a janela.
2. Faça a primeira imagem ocupar duas colunas e duas linhas.
3. Monte o layout de página com `grid-template-areas` e troque, no desktop, o menu para o lado direito mudando só o mapa.
4. Abra as ferramentas do navegador (F12), selecione o container e ative o selo **grid**: as linhas numeradas aparecem por cima da página.
