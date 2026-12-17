# Projeto 6 — Galeria moderna

**Nível:** avançado · **Tempo:** 6 a 10 horas

A galeria de um estúdio fictício com carrossel, filtro por categoria, foto
ampliada (*lightbox*), um cartão que muda conforme o espaço que tem e cartões
que surgem ao rolar a página. **Tudo sem JavaScript**, usando recursos atuais
do CSS. As "fotos" são gradientes, para o projeto não depender de imagens.

[Abrir a página](index.html)

## O que você pratica

| Conceito | Onde aparece |
|----------|--------------|
| `scroll-snap-type` e `scroll-snap-align` | carrossel de destaques |
| `grid-auto-flow: column` | carrossel |
| `grid-auto-flow: dense` + `span` | galeria com itens largos e altos |
| `:has()` com radios para filtrar | botões "Natureza", "Cidade"… |
| `:target` | foto ampliada |
| `@container` e `container-type` | "Um componente, dois layouts" |
| `animation-timeline: view()` dentro de `@supports` | cartões surgindo ao rolar |
| `clamp()` em variáveis de espaçamento | `--espaco` |
| `background-clip: text` e `text-wrap: balance` | título com gradiente |
| `@media (hover: none)` | legendas em telas de toque |
| `inset`, `aspect-ratio`, `backdrop-filter` | cartões e lightbox |

## Media query × container query

Uma **media query** pergunta "qual a largura da **tela**?". Uma **container
query** pergunta "qual a largura do **lugar onde eu estou**?".

Na seção "Um componente, dois layouts", o mesmo cartão aparece numa coluna
estreita e numa larga. A tela é a mesma, mas cada cópia se ajusta ao próprio
espaço:

```css
.vitrine__larga { container-type: inline-size; container-name: vitrine; }

@container vitrine (min-width: 480px) {
  .produto { display: grid; grid-template-columns: 2fr 3fr; }
}
```

Isso deixa os componentes reaproveitáveis: o cartão funciona numa barra
lateral, numa coluna ou na página inteira sem CSS extra.

## O filtro com `:has()`

Os radios estão dentro da mesma seção que a galeria. A regra

```css
.galeria-secao:has(input[value="cidade"]:checked) .item:not([data-categoria="cidade"]) {
  display: none;
}
```

lê assim: *na seção que tem o radio "cidade" marcado, esconda os itens que
não são da categoria cidade.*

## Melhoria progressiva

`animation-timeline` ainda não existe em todos os navegadores. Por isso ele
está dentro de `@supports (animation-timeline: view())`: quem não suporta vê os
cartões normalmente, sem animação. A página nunca quebra; ela só fica mais
rica onde é possível.

## Desafios

- Acrescente setas "anterior" e "próxima" no lightbox (dica: são só links para `#foto-N`).
- Troque os gradientes por fotos suas, usando `<img>` com `loading="lazy"` e `object-fit: cover`.
- Faça uma terceira coluna na vitrine e um layout diferente para contêineres acima de 800px.
