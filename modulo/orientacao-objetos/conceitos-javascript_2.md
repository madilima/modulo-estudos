# Conceitos Essenciais de JavaScript e Frontend

## Variáveis e Tipos

**Declaração de variáveis**: `let` (pode mudar), `const` (não pode ser reatribuída), `var` (evitar, escopo confuso).

```javascript
let idade = 25;
const nome = "Ana";
```

**Tipos primitivos**: `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`.
**Tipo de referência**: `object` (inclui arrays e funções).

```javascript
typeof "texto"   // "string"
typeof 42        // "number"
typeof true      // "boolean"
```

---

## Escopo e Hoisting

**Escopo**: onde uma variável "existe" e pode ser acessada. `let`/`const` têm escopo de bloco (`{}`); `var` tem escopo de função.

**Hoisting**: declarações são "içadas" para o topo do escopo antes da execução — mas apenas a declaração, não o valor.

```javascript
console.log(x); // undefined (não erro)
var x = 10;
```

---

## Funções

**Função tradicional**:
```javascript
function somar(a, b) { return a + b; }
```

**Arrow function**: sintaxe curta, não tem `this` próprio (herda do escopo pai).
```javascript
const somar = (a, b) => a + b;
```

**Para que serve o `this` diferente**: evita bugs comuns em callbacks e event listeners dentro de classes/objetos.

---

## Closures

Função que "lembra" variáveis do escopo onde foi criada, mesmo após esse escopo terminar.

```javascript
function contador() {
  let count = 0;
  return () => ++count;
}
const incrementar = contador();
incrementar(); // 1
incrementar(); // 2
```

**Uso**: criar variáveis privadas, contadores, memoização.

---

## Promises e Funções Assíncronas

**Promise**: objeto que representa um valor que ainda não existe, mas vai existir (ou falhar) no futuro. Tem 3 estados: `pending` (pendente), `fulfilled` (resolvida) e `rejected` (rejeitada). Usada para lidar com operações que demoram, como requisições a APIs.

```javascript
fetch('https://api.exemplo.com/dados')
  .then(resposta => resposta.json())
  .then(dados => console.log(dados))
  .catch(erro => console.error(erro));
```

**Async/Await**: sintaxe que deixa o código assíncrono mais legível, parecendo síncrono. `async` marca a função como assíncrona; `await` pausa a execução até a Promise resolver.

```javascript
async function buscarDados() {
  try {
    const resposta = await fetch('https://api.exemplo.com/dados');
    const dados = await resposta.json();
    console.log(dados);
  } catch (erro) {
    console.error(erro);
  }
}
```

**Para que serve**: evitar travar a interface enquanto o app espera respostas de servidor, leitura de arquivos, timers, etc.

**Event Loop**: mecanismo que permite o JS (single-thread) executar código assíncrono sem travar — usando a *call stack*, *callback queue* e *microtask queue*.

---

## Arrays e seus métodos principais

| Método | O que faz |
|---|---|
| `map()` | transforma cada item, retorna novo array |
| `filter()` | filtra itens, retorna novo array |
| `reduce()` | reduz o array a um único valor |
| `forEach()` | executa uma ação para cada item (sem retorno) |
| `find()` | retorna o primeiro item que satisfaz uma condição |
| `some()` / `every()` | testa se algum/todos os itens satisfazem uma condição |
| `sort()` | ordena o array |

### Map

Cria um **novo array** transformando cada item do array original, sem alterar o original.

```javascript
const numeros = [1, 2, 3];
const dobro = numeros.map(n => n * 2); // [2, 4, 6]
```

**Uso comum**: transformar dados vindos de uma API em componentes visuais (ex: renderizar uma lista de cards no React).

### Filter

Cria um **novo array** contendo apenas os itens que passam num teste (retornam `true`).

```javascript
const numeros = [1, 2, 3, 4, 5];
const pares = numeros.filter(n => n % 2 === 0); // [2, 4]
```

**Uso comum**: filtrar produtos, usuários ou itens de uma lista com base em algum critério (busca, categoria, status).

### Reduce

Reduz um array a um único valor (soma, acumulação, agrupamento).

```javascript
const total = [1, 2, 3].reduce((acc, n) => acc + n, 0); // 6
```

### Outros exemplos

```javascript
const nums = [1, 2, 3, 4];
nums.find(n => n > 2);      // 3
nums.some(n => n > 3);      // true
nums.every(n => n > 0);     // true
```

---

## Objetos

Estrutura de dados chave-valor.

```javascript
const usuario = { nome: "João", idade: 30 };
usuario.nome; // "João"
```

**Destructuring**: extrair valores de objetos/arrays de forma direta.
```javascript
const { nome, idade } = usuario;
```

**Spread/Rest (`...`)**: espalhar ou mesclar valores de objetos e arrays.
```javascript
const novoUsuario = { ...usuario, idade: 31 };
const novoArray = [...array1, ...array2];
```

---

## Programação Orientada a Objetos (POO)

**Classes**: molde para criar objetos.
```javascript
class Pessoa {
  constructor(nome) { this.nome = nome; }
  falar() { return `Oi, sou ${this.nome}`; }
}
```

**Herança**: uma classe herda comportamentos de outra (`extends`).

**Polimorfismo**: objetos de classes diferentes respondem de formas diferentes ao mesmo método/chamada.

```javascript
class Animal {
  fazerSom() { return "Som genérico"; }
}
class Cachorro extends Animal {
  fazerSom() { return "Au au"; }
}
class Gato extends Animal {
  fazerSom() { return "Miau"; }
}

const animais = [new Cachorro(), new Gato()];
animais.forEach(a => console.log(a.fazerSom())); // Au au / Miau
```

**Para que serve**: escrever código mais flexível e reutilizável — você chama o mesmo método em objetos diferentes sem precisar saber o tipo exato de cada um.

**Encapsulamento**: esconder detalhes internos (campos privados com `#`).

```javascript
class Conta {
  #saldo = 0; // privado
  depositar(valor) { this.#saldo += valor; }
}
```

---

## Comparação e Coerção de Tipos

`==` compara com conversão de tipo (evitar). `===` compara valor e tipo (recomendado).

```javascript
1 == "1"   // true
1 === "1"  // false
```

---

## Módulos (import/export)

Organizar código em arquivos separados e reutilizáveis.

```javascript
// arquivo.js
export function somar(a, b) { return a + b; }

// outroArquivo.js
import { somar } from './arquivo.js';
```

---

## Try/Catch (tratamento de erros)

```javascript
try {
  JSON.parse("{ inválido }");
} catch (erro) {
  console.error("Erro:", erro.message);
}
```

---

## Conceitos Básicos de Frontend

- **DOM (Document Object Model)**: representação em árvore do HTML que o JavaScript manipula para alterar conteúdo, estilo e estrutura da página dinamicamente.

```javascript
document.querySelector('.botao').addEventListener('click', () => {
  document.querySelector('#titulo').textContent = "Clicado!";
});
```

- **Eventos**: ações do usuário (clique, digitação, scroll) capturadas via `addEventListener` para disparar comportamentos.
- **Componentização** (React, Vue, etc.): dividir a interface em pedaços reutilizáveis e independentes (componentes).
- **Estado (state) e Props**: em frameworks como React, `state` é o dado interno de um componente que pode mudar; `props` são dados passados de um componente pai para um filho.
- **Responsividade**: técnicas (media queries, flexbox, grid) para que o layout se adapte a diferentes tamanhos de tela.
- **CSS Box Model**: modelo que define como margin, border, padding e content compõem o tamanho de um elemento.
