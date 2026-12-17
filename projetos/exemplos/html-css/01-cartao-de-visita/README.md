# Projeto 1 — Cartão de visita

**Nível:** básico · **Tempo:** 1 a 2 horas

Um cartão de apresentação com nome, cargo, uma frase e três formas de contato.
É o primeiro projeto: uma página só, pouca coisa na tela e todos os conceitos
que aparecem em qualquer site.

[Abrir a página](index.html)

## O que você pratica

| Conceito | Onde aparece |
|----------|--------------|
| Estrutura do documento (`<!DOCTYPE>`, `lang`, `meta viewport`) | topo do `index.html` |
| Tags semânticas: `main`, `article`, `header`, `address` | o cartão inteiro |
| Links especiais: `mailto:` e `tel:` | lista de contatos |
| `box-sizing: border-box` e o *box model* | início do `style.css` |
| `max-width` para encolher no celular | `.cartao` |
| `border-radius: 50%` para fazer um círculo | `.avatar` |
| Seletor de irmão adjacente (`li + li`) | espaço entre os contatos |
| `:hover` e `:focus-visible` | links de contato |

## Passo a passo

1. Escreva o HTML **sem CSS** e abra no navegador. Ele já deve fazer sentido:
   título, texto e uma lista de links.
2. Adicione o reset (`box-sizing`) e o fundo do `body`.
3. Monte o cartão: largura máxima, `padding`, borda e sombra.
4. Faça o avatar, depois cuide da tipografia.
5. Por último, os links: `display: block`, `padding` e os estados de *hover* e foco.

## Por que `max-width` e não `width`?

`width: 360px` deixa o cartão com 360px **sempre**. Num celular de 320px, ele
vaza da tela. Com `width: 100%` e `max-width: 360px`, o cartão ocupa a largura
disponível, mas nunca passa de 360px.

## Desafios

- Troque as cores por outras duas que combinem (use um site de paleta).
- Acrescente um link para o LinkedIn com o mesmo estilo dos outros.
- Navegue só com a tecla <kbd>Tab</kbd> e confira se dá para ver onde está o foco.
