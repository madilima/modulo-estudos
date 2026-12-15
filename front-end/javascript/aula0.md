# JavaScript - Aula 00 - Introdução ao Módulo

> Visão geral do módulo de JavaScript: o que será estudado em cada aula, como iniciar um projeto Node.js e os primeiros comandos do NPM.

---

## Conteúdo das aulas

- **Aula 1:** Introdução ao JavaScript, setup inicial do Node, hello world, variáveis, arrays, objetos, booleans, estruturas de repetição (`while`, `for`, `switch`) e funções.
- **Aula 2:** NPM, importação e exportação de módulos, callbacks e testes.
- **Aula 3:** Introdução à programação funcional, funções puras e mutabilidade.
- **Aula 4:** Chamadas HTTP, callback hell, promises e `async/await`.

---

## Iniciando um projeto Node.js

Para criar um projeto do zero, basta criar a pasta, entrar nela e gerar o arquivo `package.json`:

```bash
mkdir meu-projeto
cd meu-projeto
npm init -y
```

O parâmetro `-y` aceita todas as respostas padrão, criando o `package.json` sem perguntas.

---

## Instalando pacotes com o NPM

O **NPM** (Node Package Manager) é o gerenciador de pacotes do Node.js. Para instalar uma dependência:

```bash
npm install nome-do-pacote
```

---

## Try it out

Um código simples em JavaScript para verificar se o ambiente está funcionando:

```javascript
console.log('Hello, World!');
```
