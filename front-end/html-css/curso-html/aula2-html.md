# HTML - Aula 02 - Introdução ao CSS

---

## O que é CSS?

CSS, ou **Cascading Style Sheets**, é um mecanismo utilizado para adicionar estilo a documentos web. Enquanto o HTML define a **estrutura**, o CSS cuida da **apresentação**, permitindo a aplicação de cores, fontes, espaçamentos e backgrounds.

---

## Tipos de CSS

### CSS Inline

O CSS inline é aplicado diretamente a um elemento HTML através do atributo `style`. Embora seja simples de usar, não é a prática recomendada, pois pode levar à duplicação de código e dificultar a manutenção.

**Exemplo de CSS Inline:**

```html
<h1 style="color: red;">Título</h1>
```

### CSS Interno

O CSS interno é definido dentro da tag `<style>`, que fica no `<head>` do documento. É melhor que o inline, mas os estilos ficam presos a uma única página.

**Exemplo de CSS Interno:**

```html
<head>
  <style>
    h1 {
      color: red;
    }
  </style>
</head>
<body>
  <h1>Título</h1>
</body>
```

### CSS Externo

O CSS externo é a forma mais recomendada, onde os estilos são definidos em um arquivo separado. Isso facilita a manutenção, pois uma única alteração no arquivo CSS reflete em todas as páginas que o utilizam.

**Exemplo de CSS Externo:**

1. Criar um arquivo `style.css`:

```css
h1 {
  color: red;
}
```

2. Referenciar o CSS no HTML:

```html
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Título</h1>
</body>
```

---

## Estrutura Básica do CSS

A estrutura básica do CSS é composta por **seletores**, **propriedades** e **valores**. Um seletor pode ter várias propriedades e valores associados.

**Exemplo de Estrutura:**

```css
body {
  font-family: sans-serif;
  background-color: #f0f0f0;
}
```

---

## Seletores e Agrupamento

Os seletores permitem aplicar estilos a elementos específicos. Você pode **agrupar** seletores para aplicar o mesmo estilo a múltiplos elementos.

**Exemplo de Agrupamento:**

```css
h1, h2 {
  color: blue;
}
```

---

## Sobrescrita de Estilos

É possível sobrescrever estilos de um seletor específico, mantendo as propriedades de outro seletor.

**Exemplo de Sobrescrita:**

```css
h2 {
  color: green; /* Sobrescreve a cor herdada */
}
```

---

## Conclusão

Nesta aula, exploramos os fundamentos do CSS, incluindo suas diferentes formas de aplicação e a estrutura básica. O uso adequado do CSS é crucial para a manutenção e organização de projetos web.

---

## Try it out

Experimente os exemplos de CSS apresentados nesta aula para entender melhor como funcionam os estilos.

**Exemplo de CSS Inline:**

```html
<h1 style="color: red;">Título</h1>
```

**Exemplo de CSS Interno:**

```html
<head>
  <style>
    h1 {
      color: red;
    }
  </style>
</head>
<body>
  <h1>Título</h1>
</body>
```

**Exemplo de CSS Externo:**

1. Criar um arquivo `style.css`:

```css
h1 {
  color: red;
}
```

2. Referenciar o CSS no HTML:

```html
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Título</h1>
</body>
```
