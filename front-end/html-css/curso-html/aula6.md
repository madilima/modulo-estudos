# HTML - Aula 06 - Responsive Web Design

---

Nesta aula vamos estudar as técnicas principais para deixar uma aplicação responsiva:

- Metatag Viewport
- Media Queries
- Imagens Responsivas

---

## Metatag Viewport

Uma das primeiras técnicas para garantir que sua aplicação seja responsiva é a utilização da metatag `viewport`. Essa metatag deve ser incluída no `<head>` do seu HTML e serve para informar ao navegador como deve ser a largura da página. O código padrão é:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### Importância da Metatag

Ao definir a largura como `device-width`, você garante que a página se ajuste à largura do dispositivo, evitando zoom indesejado. Isso é fundamental para a acessibilidade e a experiência do usuário.

---

## Media Queries

As media queries são uma ferramenta poderosa no CSS que permite aplicar estilos diferentes com base nas características do dispositivo, como largura da tela. Elas funcionam como condicionais (`if`) no CSS.

**Exemplo de Media Query:**

Para alterar o layout de um menu quando a largura da tela for menor que 720 pixels, você pode usar o seguinte código:

```css
@media (max-width: 720px) {
    .menu {
        flex-direction: column;
    }
}
```

### Práticas Recomendadas

- **Ordem das Media Queries:** sempre comece com as regras para dispositivos maiores e vá reduzindo. Isso facilita o desenvolvimento e a manutenção do código.
- **Flexibilidade:** use media queries para ajustar não apenas layout, mas também cores, tamanhos de fonte e outras propriedades.

---

## Imagens Responsivas

Para garantir que as imagens não extrapolem o tamanho do seu elemento pai, utilize a propriedade `max-width`:

```css
img {
    max-width: 100%;
    height: auto;
}
```

### Evitando Deformações

Nunca defina tanto a largura quanto a altura de uma imagem ao mesmo tempo, pois isso pode deformar a imagem. O ideal é definir apenas a largura, permitindo que a altura se ajuste automaticamente:

```css
img {
    width: 100%;
}
```

---

## Comportamento de Elementos

Os elementos devem crescer de acordo com o conteúdo. Para isso, evite definir alturas fixas, permitindo que o layout se ajuste naturalmente. A altura deve ser definida apenas em casos específicos, como headers.

---

## Conclusão

As três técnicas principais para um design responsivo eficaz são: a metatag `viewport`, as media queries e o uso de imagens com `max-width: 100%`. Com essas práticas, você pode criar layouts que se adaptam a diferentes dispositivos, melhorando a experiência do usuário.

---

## Try it out

Experimente os exemplos abaixo para entender melhor como aplicar o design responsivo em suas páginas web.

**Metatag Viewport:**

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

**Media Query:**

```css
@media (max-width: 720px) {
    .menu {
        flex-direction: column;
    }
}
```

**Imagem Responsiva:**

```css
img {
    max-width: 100%;
    height: auto;
}
```
