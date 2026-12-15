# HTML - Aula 03 - Layout e Box Model

---

Nesta aula vamos estudar layout em CSS, com foco no **Box Model** e suas propriedades essenciais. Os tópicos abordados são:

- Display Inline
- Display Block
- Display Inline Block
- Margin
- Padding
- Box Sizing
- Float

---

## Display Inline

O `display: inline` faz com que um elemento seja exibido em linha, semelhante ao comportamento de uma palavra. Elementos com esse display **não aceitam** propriedades como largura e altura. Por exemplo, a tag `<a>` é um elemento inline por padrão.

**Exemplo de Display Inline:**

```html
<p>Texto de exemplo com um <a href="https://developer.mozilla.org">link</a>.</p>
```

---

## Display Block

O `display: block` faz com que um elemento ocupe toda a largura disponível, permitindo definir altura e largura. Por padrão, a tag `<div>` é um elemento block.

**Exemplo de Display Block:**

```html
<div>Elemento Block 1</div>
<div>Elemento Block 2</div>
```

---

## Display Inline Block

O `display: inline-block` combina características dos displays inline e block, permitindo que elementos fiquem lado a lado, enquanto aceita propriedades de largura e altura.

**Exemplo de Display Inline Block:**

```html
<div class="box">Box 1</div>
<div class="box">Box 2</div>
```

```css
.box {
  display: inline-block;
  width: 100px;
  height: 100px;
}
```

---

## Margin

A propriedade `margin` é utilizada para espaçar elementos. Ela pode ser definida com um, dois, três ou quatro valores:

- **Um valor:** aplica a mesma margem em todos os lados.
- **Dois valores:** o primeiro se aplica ao topo e ao fundo, o segundo às laterais.
- **Três valores:** o primeiro para o topo, o segundo para as laterais, e o terceiro para o fundo.
- **Quatro valores:** define margens específicas para cada lado (topo, direita, fundo, esquerda).

**Exemplo de Margin:**

```css
.box { margin: 10px; }
.boxSecondary { margin: 10px 40px 20px; }
```

---

## Conclusão

Compreender o Box Model e as propriedades de display e margin é fundamental para criar layouts eficazes em CSS. Pratique esses conceitos para aprimorar suas habilidades em desenvolvimento web.

---

## Try it out

Experimente os exemplos a seguir para entender melhor como funcionam os diferentes tipos de display e margens em CSS.

**Exemplo de Display Inline e Block:**

```html
<p>Texto de exemplo com um <a href="https://developer.mozilla.org">link</a>.</p>
<div>Elemento Block 1</div>
<div>Elemento Block 2</div>
```

**Exemplo de Margin:**

```css
.box { margin: 10px; }
.boxSecondary { margin: 10px 40px 20px; }
```

**Exemplo de Display Inline Block:**

```html
<div class="box">Box 1</div>
<div class="box">Box 2</div>
```

```css
.box {
  display: inline-block;
  width: 100px;
  height: 100px;
  margin: 10px;
}
```
