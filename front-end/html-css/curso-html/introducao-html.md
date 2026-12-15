# Introdução ao HTML

---

## Criando sua primeira página HTML

Vamos começar criando nossa primeira página HTML. Para isso, você pode usar um editor de texto simples como o Bloco de Notas. Siga os passos abaixo:

1. Abra o Bloco de Notas.
2. Escreva seu código HTML.
3. Salve o arquivo com a extensão `.html` (exemplo: `minha_pagina.html`).
4. Abra o arquivo no Google Chrome para visualizar.

---

## Estrutura básica do HTML

HTML significa **Hypertext Markup Language**. É uma linguagem de marcação que utiliza **tags** para estruturar o conteúdo. A estrutura básica de um documento HTML é:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Minha Primeira Página</title>
</head>
<body>
    <h1>Bem-vindo ao HTML!</h1>
    <p>Este é o meu primeiro parágrafo.</p>
</body>
</html>
```

- `<!DOCTYPE html>` → informa ao navegador que o documento usa HTML5.
- `<html>` → elemento raiz que envolve toda a página.
- `<head>` → área de informações sobre a página (não aparece no conteúdo visível).
- `<meta charset="UTF-8">` → define a codificação de caracteres, garantindo que acentos apareçam corretamente.
- `<title>` → define o título exibido na aba do navegador.
- `<body>` → onde fica todo o conteúdo visível da página.

---

## Tags HTML

As tags HTML são rótulos que informam ao navegador como apresentar o conteúdo. Cada tag tem uma abertura e um fechamento. Exemplos:

- `<h1>` → cabeçalho 1 (o mais importante)
- `<p>` → parágrafo
- `<strong>` → texto em negrito
- `<em>` → texto em itálico

---

## Estrutura de elementos

Um elemento HTML é composto por uma **tag de abertura**, o **conteúdo** e uma **tag de fechamento**. Exemplo:

```html
<strong>Texto em negrito</strong>
```

---

## Tags auto-fechantes

Algumas tags não precisam de fechamento, pois não envolvem conteúdo:

- `<br>` → quebra de linha
- `<img>` → imagem

---

## Comentários em HTML

Comentários são úteis para anotações no código. Eles não aparecem no navegador e são feitos assim:

```html
<!-- Este é um comentário -->
```

---

## Boas práticas

- Sempre use a tag `<!DOCTYPE html>` no início do seu documento.
- Mantenha a estrutura correta: `<html>`, `<head>` e `<body>`.
- Utilize a tag `<title>` para definir o título da sua página.

---

## Conclusão

Agora que você conhece a estrutura básica do HTML e como criar uma página simples, nos próximos vídeos vamos aprofundar mais nos elementos e estilos. Até a próxima!

---

## Try it out

Agora é sua vez! Pratique criando sua própria página HTML a partir do exemplo abaixo:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Minha Primeira Página</title>
</head>
<body>
    <h1><strong><em>Bem-vindo ao HTML!</em></strong></h1>
    <p>Este é o meu primeiro parágrafo.</p>
</body>
</html>
```
