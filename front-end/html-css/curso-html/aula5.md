# HTML - Aula 05 - Position

---

Aprenda sobre a propriedade `position` em CSS, suas variações (`static`, `relative`, `absolute` e `fixed`) e quando utilizá-las corretamente.

---

## Propriedade Position

A propriedade `position` define como um elemento é posicionado na página. Por padrão, todos os elementos têm `position: static`, o que significa que eles são posicionados de acordo com o fluxo normal do documento.

---

## Position Static

- **Descrição:** o valor padrão. Elementos com `position: static` não são afetados por propriedades de posicionamento como `top`, `right`, `bottom` ou `left`.
- **Uso:** não é necessário declarar `position: static`, pois é o comportamento padrão.

---

## Position Relative

- **Descrição:** elementos com `position: relative` são posicionados em relação à sua posição original. Isso permite o uso das propriedades `top`, `right`, `bottom` e `left` para deslocá-los.
- **Comportamento:** ao aplicar um deslocamento, o espaço original do elemento ainda é reservado no layout.

**Exemplo de Position Relative:**

```html
<div class="box relative">Box Relativo</div>
```

---

## Position Absolute

- **Descrição:** elementos com `position: absolute` são removidos do fluxo normal do documento e são posicionados em relação ao seu ancestral mais próximo que não tenha `position: static`.
- **Comportamento:** não ocupa espaço no layout, permitindo sobreposição de elementos.

**Exemplo de Position Absolute:**

```html
<div class="box absolute">Box Absoluto</div>
```

---

## Position Fixed

- **Descrição:** elementos com `position: fixed` são posicionados em relação à viewport (área visível da página). Eles permanecem fixos na tela mesmo durante a rolagem.
- **Comportamento:** também não ocupa espaço no fluxo normal do documento.

**Exemplo de Position Fixed:**

```html
<div class="box fixed">Box Fixo</div>
```

---

## Z-Index

A propriedade `z-index` controla a sobreposição de elementos. Elementos com `position: relative`, `absolute` ou `fixed` podem ter um `z-index` definido, permitindo que você controle qual elemento aparece sobre o outro.

---

## Conclusão

A propriedade `position` é crucial para o layout e design de páginas web. Utilize `position: absolute` para sobrepor elementos e `position: fixed` para manter elementos visíveis durante a rolagem. Pratique esses conceitos para dominar o posicionamento em CSS.

---

## Try it out

Experimente os exemplos abaixo para entender melhor como a propriedade `position` funciona em CSS.

```html
<div class="box static">Box Estático</div>
<div class="box relative">Box Relativo</div>
<div class="box absolute">Box Absoluto</div>
<div class="box fixed">Box Fixo</div>
```

```css
.box {
    width: 100px;
    height: 100px;
    background-color: lightblue;
    margin: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.relative {
    position: relative;
}

.absolute {
    position: absolute;
}

.fixed {
    position: fixed;
}
```
