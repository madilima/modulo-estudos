# HTML - Aula 04 - Flexbox

---

Nesta aula vamos estudar o **Flexbox**, um modelo de layout do CSS que facilita o alinhamento e a distribuição de elementos. Os tópicos abordados são:

- Flex Container e Flex Items
- Flex Direction
- Justify Content
- Align Items
- Flex Wrap

---

## Estrutura Inicial

Começamos criando uma estrutura básica em HTML e CSS.

**index.html:**

```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aula 04 - Flexbox</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="header">
        <a href="http://cwi.com.br"><img src="logo.png" class="logo" alt="Logo CWI"></a>
        <ul class="menu">
            <li class="menu-item"><a href="#">Home</a></li>
            <li class="menu-item"><a href="#">Services</a></li>
            <li class="menu-item"><a href="#">Oportunidades</a></li>
            <li class="menu-item"><a href="#">Contato</a></li>
        </ul>
    </header>
</body>
</html>
```

**style.css:**

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background-color: #f0f0f0;
}

.header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
    background-color: white;
}

.logo {
    width: 120px;
    display: inline-block;
    max-width: 100%;
}

.menu {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0;
}

.menu-item {
    margin: 0 10px;
}

.menu-item a {
    padding: 20px;
    text-decoration: none;
    color: black;
}
```

---

## Flex Container e Flex Items

- **Flex Container:** o elemento pai que contém os itens flexíveis, definido com `display: flex;`.
- **Flex Items:** os elementos filhos dentro do flex container.

---

## Direções do Flexbox

Utilizamos a propriedade `flex-direction` para definir a direção dos itens:

- `row` → itens dispostos em linha (padrão).
- `row-reverse` → itens dispostos em linha, mas na ordem inversa.
- `column` → itens dispostos em coluna.
- `column-reverse` → itens dispostos em coluna, na ordem inversa.

---

## Justify Content

Controla o espaçamento entre os itens no eixo principal:

- `flex-start` → alinha no início.
- `flex-end` → alinha no final.
- `center` → centraliza os itens.
- `space-between` → espaçamento igual entre os itens.
- `space-around` → espaçamento igual ao redor dos itens.

---

## Align Items

Controla o alinhamento vertical dos itens:

- `flex-start` → alinha no topo.
- `flex-end` → alinha na base.
- `center` → centraliza verticalmente.
- `stretch` → preenche a altura do container.

---

## Flex Wrap

A propriedade `flex-wrap` permite que os itens quebrem para uma nova linha quando não há espaço suficiente:

- `nowrap` → itens não quebram (padrão).
- `wrap` → itens quebram para a próxima linha.

---

## Exemplo Prático

Vamos aplicar o que aprendemos criando um menu de navegação:

1. Definimos o `display: flex;` no header para alinhar o logo e o menu lado a lado.
2. Utilizamos `justify-content: space-between;` para espaçar logo e menu.
3. No menu, aplicamos `display: flex;` para alinhar os itens horizontalmente.

---

## Conclusão

Nesta aula, aprendemos a usar o Flexbox para criar layouts responsivos e estilizar um menu de navegação. Com o Flexbox, é possível organizar elementos de forma eficiente e responsiva, facilitando o desenvolvimento de interfaces modernas.

---

## Try it out

Agora é sua vez! Experimente os exemplos abaixo para ver como o Flexbox funciona na prática.

**Exemplo 1: Estrutura HTML**

```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exemplo Flexbox</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="header">
        <a href="#"><img src="logo.png" class="logo" alt="Logo"></a>
        <ul class="menu">
            <li class="menu-item"><a href="#">Home</a></li>
            <li class="menu-item"><a href="#">Sobre</a></li>
            <li class="menu-item"><a href="#">Contato</a></li>
        </ul>
    </header>
</body>
</html>
```

**Exemplo 2: Estilos CSS**

```css
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: #fff;
}

.menu {
    display: flex;
}

.menu-item {
    margin: 0 15px;
}
```

**Exemplo 3: Flexbox em Ação**

```css
.menu-item a {
    padding: 10px 15px;
    text-decoration: none;
    color: #333;
}
```
