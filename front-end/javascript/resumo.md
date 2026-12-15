# Resumo JavaScript — Respostas Diretas

Guia de consulta rápida. Cada tópico responde três perguntas: **O que é**, **Como usa**, **Por que usa**.

---

## Sumário

1. [Fundamentos](#1-fundamentos)
2. [Variáveis](#2-variáveis)
3. [Tipos de dados](#3-tipos-de-dados)
4. [Strings](#4-strings)
5. [Números e Math](#5-números-e-math)
6. [Operadores](#6-operadores)
7. [Booleanos, truthy e falsy](#7-booleanos-truthy-e-falsy)
8. [null e undefined](#8-null-e-undefined)
9. [Condicionais](#9-condicionais)
10. [Laços de repetição](#10-laços-de-repetição)
11. [Arrays](#11-arrays)
12. [Objetos](#12-objetos)
13. [Map e Set](#13-map-e-set)
14. [Desestruturação e spread](#14-desestruturação-e-spread)
15. [Funções](#15-funções)
16. [Escopo, hoisting e closure](#16-escopo-hoisting-e-closure)
17. [Classes e `this`](#17-classes-e-this)
18. [Funções de alta ordem e callbacks](#18-funções-de-alta-ordem-e-callbacks)
19. [Métodos funcionais de array](#19-métodos-funcionais-de-array)
20. [Programação funcional](#20-programação-funcional)
21. [Módulos](#21-módulos)
22. [Node.js e NPM](#22-nodejs-e-npm)
23. [Babel](#23-babel)
24. [Testes automatizados](#24-testes-automatizados)
25. [JSON](#25-json)
26. [Erros e try/catch](#26-erros-e-trycatch)
27. [Debugging](#27-debugging)
28. [HTTP](#28-http)
29. [JavaScript assíncrono](#29-javascript-assíncrono)
30. [Promises](#30-promises)
31. [Async/await](#31-asyncawait)
32. [fetch e axios](#32-fetch-e-axios)
33. [Exercícios: a convenção `readLine`](#33-exercícios-a-convenção-readline)
34. [Boas práticas e erros comuns](#34-boas-práticas-e-erros-comuns)
35. [Checklist final](#35-checklist-final)

---

## 1. Fundamentos

### JavaScript

- **O que é:** linguagem de programação interpretada, dinamicamente tipada, criada em 1995 para rodar no navegador. Hoje roda também no servidor (Node.js).
- **Como usa:** no navegador via `<script>`, ou no terminal com `node arquivo.js`.
- **Por que usa:** é a **única** linguagem que roda nativamente em todo navegador. É o que dá comportamento à página — HTML estrutura, CSS estiliza, JS reage.

### Características da linguagem

| Característica | O que significa | Consequência prática |
|---|---|---|
| **Interpretada** | Não precisa compilar antes de rodar | Ciclo de teste rápido; erros só aparecem na execução |
| **Dinamicamente tipada** | A variável não declara tipo; ele vem do valor | Flexível, mas `"5" + 5` vira `"55"` sem avisar |
| **Multiparadigma** | Aceita imperativo, funcional e orientado a objetos | Você escolhe o estilo do problema |
| **Single-thread** | Uma linha executa por vez | Precisa de código assíncrono para não travar |

### ECMAScript

- **O que é:** a especificação que define a linguagem. "ES6" (ou ES2015) é a versão que trouxe `let`/`const`, arrow functions, classes, módulos, template literals, Promises.
- **Por que usa:** quando algo é chamado de "ES6+" ou "moderno", é isso. Código anterior a 2015 usa `var` e `function` em todo lugar.

### `console.log`

- **O que é:** imprime um valor no console.
- **Como usa:** `console.log('Olá', variavel);` — aceita vários argumentos.
- **Por que usa:** é a ferramenta de debug mais usada. Variações: `console.error`, `console.warn`, `console.table` (ótimo para arrays de objetos).

### Hello World

```js
// index.js
console.log('Hello World');
```

```bash
node index.js
```

### Sintaxe básica

- **Ponto e vírgula:** opcional (o JS insere automaticamente), mas **use sempre** — evita casos-limite bizarros.
- **Case-sensitive:** `nome` e `Nome` são variáveis diferentes.
- **Comentários:** `// uma linha` e `/* várias linhas */`.
- **Convenção de nomes:** `camelCase` para variáveis e funções, `PascalCase` para classes, `MAIUSCULA_COM_UNDERLINE` para constantes globais.

---

## 2. Variáveis

- **O que é:** um nome que aponta para um valor na memória.

### `const`

- **Como usa:** `const PI = 3.14;`
- **Por que usa:** **é o padrão.** Use `const` sempre, e só troque para `let` quando o compilador reclamar que você precisa reatribuir.
- **Detalhe crucial:** `const` impede a **reatribuição**, não a **mutação**. Isso é permitido:

```js
const lista = [1, 2];
lista.push(3);        // ✅ funciona — o array mudou, mas a variável aponta para o mesmo array
lista = [1, 2, 3];    // ❌ TypeError: Assignment to constant variable
```

### `let`

- **Como usa:** `let contador = 0; contador++;`
- **Por que usa:** quando o valor realmente muda (contadores, acumuladores, controle de laço).

### `var`

- **O que é:** a forma antiga de declarar variáveis.
- **Por que **não** usa:** tem escopo de **função** (não de bloco), sofre hoisting com valor `undefined` e permite redeclarar a mesma variável sem erro — três fontes de bug silencioso.

```js
if (true) { var x = 1; let y = 2; }
console.log(x); // 1     ← vazou do bloco
console.log(y); // ReferenceError ← correto
```

| | `const` | `let` | `var` |
|---|---|---|---|
| Escopo | Bloco `{}` | Bloco `{}` | Função |
| Reatribuir | ❌ | ✅ | ✅ |
| Redeclarar | ❌ | ❌ | ✅ (perigoso) |
| Quando usar | **Sempre que possível** | Quando o valor muda | Nunca em código novo |

---

## 3. Tipos de dados

- **O que é:** JavaScript tem 7 tipos primitivos + objetos.

| Tipo | Exemplo | Observação |
|---|---|---|
| `string` | `'texto'`, `"texto"`, `` `texto` `` | Imutável |
| `number` | `42`, `3.14`, `-7` | Um só tipo para inteiro e decimal |
| `boolean` | `true`, `false` | — |
| `undefined` | `undefined` | Valor padrão de quem não recebeu nada |
| `null` | `null` | Ausência **intencional** |
| `symbol` | `Symbol('id')` | Identificador único (raro no dia a dia) |
| `bigint` | `9007199254740993n` | Inteiros gigantes |
| `object` | `{}`, `[]`, `function(){}` | Tudo que não é primitivo |

### `typeof`

- **Como usa:** `typeof 42` → `'number'`.
- **Por que usa:** descobrir o tipo em tempo de execução.
- **Pegadinhas famosas:** `typeof null` retorna `'object'` (bug histórico da linguagem, nunca corrigido para não quebrar a web) e `typeof []` retorna `'object'`. Para array use `Array.isArray(x)`.

### Primitivo vs referência

- **O que é:** primitivos são copiados **por valor**; objetos e arrays são copiados **por referência**.

```js
let a = 1, b = a;  b = 2;
console.log(a); // 1 — cópia independente

const x = { n: 1 };
const y = x;  y.n = 2;
console.log(x.n); // 2 ← as duas variáveis apontam para o MESMO objeto
```

- **Por que importa:** é a causa nº 1 de "alterei uma variável e outra mudou junto". Para copiar de verdade, use spread: `const y = { ...x }`.

### Conversão de tipos

```js
Number('42')      // 42
parseInt('42px')  // 42
parseFloat('3.5') // 3.5
String(42)        // '42'
Boolean(0)        // false
```

- **Coerção automática:** o JS converte sozinho, e nem sempre como você espera:

```js
'5' + 5   // '55'  ← + com string vira concatenação
'5' - 5   // 0     ← - só existe para número, converte
[] + {}   // '[object Object]'
```

- **Por que importa:** converta explicitamente antes de comparar ou calcular. Nunca confie na coerção.

---

## 4. Strings

- **Como usa:**

```js
const nome = 'Maria';

// Template literal (crase) — o jeito moderno
const msg = `Olá, ${nome}! Você tem ${10 + 5} anos.`;

// Multilinha sem \n
const texto = `linha 1
linha 2`;
```

- **Por que usa template literal:** interpolação (`${}`) e multilinha sem concatenar com `+`. É mais legível e menos propenso a erro.

### Métodos úteis

```js
'texto'.length             // 5 (propriedade, sem parênteses)
'texto'.toUpperCase()      // 'TEXTO'
'texto'.toLowerCase()      // 'texto'
'  oi  '.trim()            // 'oi' — remove espaços das pontas
'a,b,c'.split(',')         // ['a','b','c'] — string → array
'a b c'.split(' ')         // ['a','b','c'] — separando por espaço
'texto'.includes('ex')     // true
'texto'.startsWith('te')   // true
'texto'.endsWith('to')     // true
'texto'.replace('t','T')   // 'Texto' (só a primeira ocorrência)
'texto'.replaceAll('t','T')// 'TexTo' (todas)
'texto'.slice(0, 3)        // 'tex'
'texto'.at(-1)             // 'o' — último caractere
'texto'[0]                 // 't'
'ab'.repeat(3)             // 'ababab'
'5'.padStart(3, '0')       // '005'
```

- **Detalhe:** strings são **imutáveis** — todo método retorna uma **nova** string, nunca altera a original.

---

## 5. Números e Math

```js
10 / 3            // 3.3333333333333335
10 % 3            // 1  ← resto da divisão
2 ** 3            // 8  ← potência

Math.round(4.5)   // 5   ← arredonda para o mais próximo
Math.floor(4.9)   // 4   ← sempre para baixo
Math.ceil(4.1)    // 5   ← sempre para cima
Math.trunc(4.9)   // 4   ← corta a parte decimal
Math.max(1, 5, 3) // 5
Math.min(1, 5, 3) // 1
Math.abs(-5)      // 5
Math.random()     // decimal entre 0 (incluso) e 1 (excluso)

// número aleatório de 0 a 9
Math.floor(Math.random() * 10);

(3.14159).toFixed(2)  // '3.14' ← retorna STRING
```

### `Math.trunc` vs `Math.floor`

Com número positivo os dois dão o mesmo resultado. **Com negativo, não:**

```js
Math.trunc(-4.9)  // -4  ← corta o decimal, aproxima do zero
Math.floor(-4.9)  // -5  ← vai para baixo de verdade
```

- **Por que importa:** para "média inteira" ou "divisão inteira", `Math.trunc` é o correto — `Math.floor` distorce o resultado quando o valor é negativo.

### Detalhes que pegam

- **`%` para paridade:** `n % 2 === 0` é o teste padrão de número par.
- **⚠️ Ponto flutuante:** `0.1 + 0.2 === 0.3` é `false` (dá `0.30000000000000004`). Não é bug do JS, é como computadores representam decimais. Para dinheiro, trabalhe com centavos (inteiros).
- **`NaN`** — *Not a Number*, resultado de conta inválida (`'abc' * 2`). Ele **não é igual a si mesmo** (`NaN === NaN` é `false`); teste com `Number.isNaN(x)`.

---

## 6. Operadores

### Aritméticos e atribuição

```js
+  -  *  /  %  **
=  +=  -=  *=  /=
++  --      // incremento / decremento
```

### Comparação: `==` vs `===`

- **O que é:** `==` compara **depois de converter** o tipo; `===` compara valor **e** tipo.

```js
'5' == 5    // true  ← converteu
'5' === 5   // false ← tipos diferentes
0 == false  // true
null == undefined  // true
null === undefined // false
```

- **Por que usa:** **sempre `===` e `!==`.** O `==` esconde bugs porque converte silenciosamente.

### Lógicos

```js
&&   // E   — true se ambos forem true
||   // OU  — true se pelo menos um for true
!    // NÃO — inverte
```

- **Curto-circuito:** `&&` para no primeiro falsy, `||` para no primeiro truthy. Isso permite:

```js
const nome = usuario && usuario.nome;   // só acessa se usuario existir
const porta = config.porta || 3000;     // valor padrão
```

- ⚠️ `||` cai no padrão para **qualquer** falsy — se `config.porta` for `0`, vira `3000`. Para isso existe `??`.

### Operadores modernos

```js
// Ternário — if/else em uma linha
const status = idade >= 18 ? 'maior' : 'menor';

// Nullish coalescing (??) — só usa o padrão se for null ou undefined
const porta = config.porta ?? 3000;   // 0 continua sendo 0

// Optional chaining (?.) — não quebra se o caminho não existir
const cidade = usuario?.endereco?.cidade;  // undefined em vez de TypeError
```

- **Por que usa `?.`:** evita o clássico `Cannot read property 'x' of undefined` sem escrever cadeias de `&&`.

### Atribuição lógica

```js
a ||= b    // atribui b se a for falsy
a &&= b    // atribui b se a for truthy
a ??= b    // atribui b se a for null/undefined
```

- **Por que usa:** encurta o padrão "cria se ainda não existe", muito comum ao agrupar dados:

```js
grupos[setor] ??= { soma: 0, qtd: 0 };   // em vez de if (!grupos[setor]) grupos[setor] = ...
```

---

## 7. Booleanos, truthy e falsy

- **O que é:** todo valor em JS, ao ser usado em um `if`, é convertido para `true` ou `false`.

### Os 6 valores **falsy** (decore esta lista)

```js
false
0        // e -0
''       // string vazia
null
undefined
NaN
```

### Todo o resto é **truthy**, inclusive as pegadinhas:

```js
'0'        // string com zero → true
'false'    // string "false"  → true
[]         // array vazio     → true
{}         // objeto vazio    → true
-1         // negativo        → true
```

- **Como usa:**

```js
if (nome) { }              // "se nome não está vazio/undefined"
if (lista.length) { }      // "se a lista tem itens" — [] é truthy, mas 0 é falsy
```

- **Por que usa:** deixa o código enxuto. **Mas cuidado:** `if (lista)` é sempre `true` mesmo com array vazio — teste `lista.length`.

---

## 8. null e undefined

| | `undefined` | `null` |
|---|---|---|
| **O que é** | "Ainda não tem valor" — o JS colocou | "Vazio de propósito" — você colocou |
| **Quando aparece** | Variável declarada sem valor, parâmetro não passado, propriedade inexistente, função sem `return` | Só quando você atribui |
| `typeof` | `'undefined'` | `'object'` (bug histórico) |

```js
let a;                    // undefined
const obj = {};
obj.naoExiste;            // undefined
function f() {} f();      // undefined

let b = null;             // null — "esvaziei isso intencionalmente"

null == undefined         // true  (com ==)
null === undefined        // false (com ===)
```

- **Por que a distinção importa:** `undefined` costuma indicar esquecimento ou erro de digitação no nome da propriedade; `null` é uma decisão. Ao ver `undefined` inesperado, desconfie do nome que você escreveu.
- **Padrão útil:** `valor ?? null` normaliza uma busca que "não achou" para um `null` explícito — é o que faz `pokemons.find(...) ?? null`.

---

## 9. Condicionais

### `if / else if / else`

```js
if (nota >= 7) {
  console.log('Aprovado');
} else if (nota >= 5) {
  console.log('Recuperação');
} else {
  console.log('Reprovado');
}
```

- **Por que usa:** decidir o caminho do código. Use chaves `{}` mesmo em uma linha — evita bug ao adicionar a segunda linha depois.

### `switch`

```js
switch (operacao) {
  case 'soma':
    resultado = a + b;
    break;
  case 'subtracao':
    resultado = a - b;
    break;
  default:
    return 'OPERACAO_INVALIDA';
}
```

- **Por que usa:** mais legível que uma cadeia longa de `else if` quando você compara **a mesma variável** contra vários valores fixos.
- **⚠️ O `break` é obrigatório.** Sem ele, a execução "escorre" para o próximo `case` (*fall-through*). Isso pode ser intencional:

```js
switch (dia) {
  case 1:
  case 7:
    console.log('Fim de semana');   // 1 e 7 caem no mesmo bloco
    break;
}
```

- O `switch` compara com `===` (comparação estrita).
- **Alternativa moderna:** um **objeto de despacho** substitui bem um `switch` de puro mapeamento:

```js
const ops = {
  DOBRAR: n => n * 2,
  SOMAR1: n => n + 1,
  NEGAR:  n => -n
};
const resultado = ops[nomeDaOperacao](valor);
```

---

## 10. Laços de repetição

### `for`

```js
for (let i = 0; i < 5; i++) {
  console.log(i);   // 0 1 2 3 4
}
```

- **Estrutura:** `for (inicialização; condição; incremento)`.
- **Por que usa:** quando você sabe **quantas** vezes vai repetir ou precisa do índice.

### `while`

```js
let i = 0;
while (i < 5) { console.log(i); i++; }
```

- **Por que usa:** quando a repetição depende de uma condição, sem número fixo. **Nunca esqueça de alterar a condição dentro do laço** — senão é loop infinito.

### `do...while`

```js
let i = 10;
do { console.log(i); i++; } while (i < 5);   // imprime 10 uma vez
```

- **Por que usa:** garante **pelo menos uma execução**, porque testa a condição no fim. Útil para menus e validação de entrada.

### `for...of` — valores

```js
for (const item of ['a', 'b']) console.log(item);  // 'a', 'b'

// combinado com desestruturação
for (const { setor, salario } of registros) { }
```

- **Por que usa:** é a forma mais limpa de percorrer array, string, Map ou Set quando você não precisa do índice.

### `for...in` — chaves

```js
for (const chave in { a: 1, b: 2 }) console.log(chave);  // 'a', 'b'
```

- **Por que usa:** percorrer propriedades de **objeto**. **Não use em array** — a ordem não é garantida e ele traz propriedades herdadas.

### `break` e `continue`

- `break` — sai do laço imediatamente.
- `continue` — pula para a próxima iteração.

| Preciso de… | Use |
|---|---|
| Índice ou contagem exata | `for` |
| Percorrer valores de um array | `for...of` |
| Chaves de um objeto | `for...in` |
| Condição sem número fixo | `while` |
| Rodar ao menos uma vez | `do...while` |
| Transformar / filtrar / acumular | `map` / `filter` / `reduce` |

---

## 11. Arrays

- **O que é:** lista ordenada de valores, indexada a partir do **zero**.

```js
const frutas = ['maçã', 'banana', 'uva'];

frutas[0]              // 'maçã'
frutas.at(-1)          // 'uva' — último item (mais limpo que [length-1])
frutas.length          // 3
frutas[99]             // undefined (não dá erro)
```

- **Detalhe:** um array em JS aceita tipos misturados (`[1, 'a', true, {}]`) e cresce dinamicamente.

### Métodos que **MUTAM** o array original

```js
arr.push('x')       // adiciona no fim      → retorna novo length
arr.pop()           // remove do fim        → retorna o item removido
arr.unshift('x')    // adiciona no início   (lento em arrays grandes)
arr.shift()         // remove do início     → retorna o item
arr.splice(1, 2)    // remove/insere a partir de um índice
arr.sort()          // ordena — MUTA!
arr.reverse()       // inverte — MUTA!
```

### Métodos que **NÃO mutam** (retornam novo array/valor)

```js
arr.slice(0, 2)        // recorte
arr.concat(outro)      // junta
arr.join(', ')         // array → string
arr.includes('x')      // true/false
arr.indexOf('x')       // índice ou -1
arr.flat()             // achata um nível de aninhamento
arr.flatMap(fn)        // map + flat
[...arr]               // cópia rasa
```

### Criando arrays

```js
Array.isArray(x)                  // o jeito certo de testar se é array
Array.from('abc')                 // ['a','b','c']
Array.from({ length: 3 }, (_, i) => i)  // [0, 1, 2]
new Array(3).fill(0)              // [0, 0, 0]
```

- **Por que a distinção muta/não muta importa:** `sort()` e `reverse()` alteram o array em que foram chamados, o que quebra código que reusa a mesma variável. Para ordenar sem mutar: `[...arr].sort()`.
- **⚠️ `sort()` sem argumento ordena como texto:** `[10, 9, 1].sort()` → `[1, 10, 9]`. Para números: `arr.sort((a, b) => a - b)`. Para strings em ordem alfabética, o padrão já serve: `Object.keys(grupos).sort()`.

---

## 12. Objetos

- **O que é:** coleção de pares **chave: valor**. É a estrutura para representar "uma coisa" com características.

```js
const pessoa = {
  nome: 'Ana',
  idade: 30,
  hobbies: ['ler', 'correr'],       // array como valor
  endereco: { cidade: 'POA' },      // objeto aninhado
  falar() { return `Oi, sou ${this.nome}`; }   // método
};
```

### Atalho de propriedade (*shorthand*)

```js
const nome = 'Ana', idade = 30;

const pessoa = { nome, idade };        // igual a { nome: nome, idade: idade }
```

- **Por que usa:** quando a variável já tem o nome da propriedade, repetir é ruído. Padrão em funções de fábrica:

```js
function criarTreinador(nome, idade, pokemonInicial) {
  return { nome, idade, pokemons: [pokemonInicial] };
}
```

### Acessando

```js
pessoa.nome              // 'Ana'  — notação de ponto
pessoa['nome']           // 'Ana'  — notação de colchete

const campo = 'idade';
pessoa[campo];           // 30 — acesso DINÂMICO, só funciona com colchete
```

- **Por que colchete:** quando o nome da propriedade está numa variável, vem de uma resposta de API, ou tem espaço/caractere especial. `pessoa.campo` procuraria uma propriedade literalmente chamada "campo".

### Modificando

```js
pessoa.idade = 31;          // altera
pessoa.email = 'a@b.com';   // adiciona (basta atribuir)
delete pessoa.email;        // remove
'nome' in pessoa            // true — verifica existência
```

- **⚠️ `const` não protege o conteúdo:** um objeto declarado com `const` continua aceitando alteração e adição de propriedades. `const` só impede trocar o objeto inteiro.

### Métodos de `Object`

```js
Object.keys(pessoa)      // ['nome','idade',...] — array de chaves
Object.values(pessoa)    // ['Ana', 30, ...]     — array de valores
Object.entries(pessoa)   // [['nome','Ana'], ...] — pares
Object.fromEntries(pares)// o caminho inverso: pares → objeto
Object.freeze(pessoa)    // congela de verdade (impede alteração)
```

- **Por que usa:** transformam objeto em array, o que libera `map`, `filter` e `reduce` sobre ele.

```js
// Objeto usado como agrupador, depois ordenado
const setores = Object.keys(grupos).sort();
```

---

## 13. Map e Set

### `Map`

- **O que é:** estrutura de chave → valor, como um objeto, mas com chave de **qualquer tipo** e ordem de inserção garantida.

```js
const rotas = new Map();

rotas.set('GET /users', '200');    // adiciona/atualiza
rotas.get('GET /users');           // '200'
rotas.has('GET /users');           // true
rotas.delete('GET /users');        // remove
rotas.size;                        // quantidade (propriedade, sem parênteses)

for (const [chave, valor] of rotas) { }   // itera na ordem de inserção
```

### `Map` vs objeto comum

| | `Map` | Objeto `{}` |
|---|---|---|
| Tipo da chave | Qualquer (objeto, número, função) | Só string ou symbol |
| Tamanho | `.size` | `Object.keys(o).length` |
| Ordem | Garantida (inserção) | Garantida só na prática |
| Iterar | Direto com `for...of` | Precisa de `Object.keys/entries` |
| Chaves herdadas | Nenhuma | Herda de `Object.prototype` |
| JSON | Não serializa direto | Serializa |

- **Por que usa `Map`:** quando as chaves são **dinâmicas** (vindas de entrada do usuário, de uma API), `has`/`get` deixam a intenção explícita e não há risco de colisão com propriedades herdadas como `toString` ou `constructor`.
- **Por que usa objeto:** quando as chaves são conhecidas e fixas, ou quando o dado vai virar JSON.

### `Set`

- **O que é:** coleção de valores **únicos** — ignora duplicatas automaticamente.

```js
const s = new Set([1, 2, 2, 3]);
s.add(4);
s.has(2);      // true
s.delete(2);
s.size;        // quantidade

// O uso mais comum: remover duplicatas de um array
const unicos = [...new Set([1, 2, 2, 3])];   // [1, 2, 3]
```

- **Por que usa:** deduplicar em uma linha, e testar pertencimento com `has` (mais rápido que `includes` em listas grandes).

---

## 14. Desestruturação e spread

### Desestruturação

- **O que é:** extrair valores de objeto/array direto para variáveis.

```js
const { nome, idade } = pessoa;
const { cidade = 'Não informada' } = endereco;   // valor padrão
const { nome: nomeUsuario } = pessoa;            // renomeando

const [primeiro, segundo] = ['a', 'b'];
const [nome, setor, salarioRaw] = linha.split(';');   // muito usado ao ler entrada

// Em parâmetro de função
function saudar({ nome, idade }) { return `${nome}, ${idade}`; }
```

- **Por que usa:** elimina `const nome = pessoa.nome;` repetido e deixa explícito, na assinatura da função, quais campos ela realmente usa.

### Spread `...`

- **O que é:** "espalha" os elementos de um array ou as propriedades de um objeto.

```js
const novoArray  = [...arr, 4];                    // cópia + item
const juntos     = [...arr1, ...arr2];             // concatena
const novoObj    = { ...pessoa, idade: 31 };       // cópia + sobrescreve
const mesclado   = { ...padrao, ...customizado };  // o último vence
```

- **Por que usa:** é a **base da imutabilidade** — cria um novo valor em vez de alterar o existente.
- **⚠️ Cópia rasa (*shallow*):** objetos aninhados continuam sendo a mesma referência. `{...pessoa}` copia `pessoa`, mas `pessoa.endereco` continua compartilhado. Para cópia profunda: `structuredClone(obj)`.

### Rest `...` (em parâmetro)

```js
function somar(...numeros) {           // junta os argumentos em um array
  return numeros.reduce((a, b) => a + b, 0);
}
somar(1, 2, 3);  // 6

const { nome, ...resto } = pessoa;     // resto = tudo menos nome
```

- **Diferença:** *spread* espalha, *rest* junta. A sintaxe é a mesma; o que muda é o lado do `=` em que aparece.

---

## 15. Funções

- **O que é:** bloco de código nomeado e reutilizável que recebe entradas (parâmetros) e devolve uma saída (`return`).

### Declaração (function declaration)

```js
function somar(a, b) {
  return a + b;
}
```

- **Por que usa:** sofre *hoisting* completo — pode ser chamada antes de ser declarada no arquivo. Boa para funções principais do módulo.

### Expressão (function expression)

```js
const somar = function (a, b) { return a + b; };
```

- **Por que usa:** a função vira um valor guardado numa variável. **Não** pode ser chamada antes da linha em que foi definida.

### Arrow function

```js
const somar = (a, b) => a + b;         // return implícito
const dobrar = n => n * 2;             // 1 parâmetro dispensa parênteses
const nada = () => console.log('oi');  // 0 parâmetros exigem ()
const criar = (n) => ({ nome: n });    // retornar objeto exige parênteses!
```

- **Por que usa:** sintaxe curta, ideal como callback (`map`, `filter`, `setTimeout`). Com corpo em uma linha e sem chaves, o `return` é implícito.
- **Diferença real:** arrow function **não tem `this` próprio** — ela herda o `this` de onde foi escrita. Veja [Classes e `this`](#17-classes-e-this).

### IIFE (função autoexecutável)

```js
(async () => {
  const resposta = await axios.get('URL');
  console.log(resposta.data);
})();
```

- **O que é:** função definida e chamada na hora.
- **Por que usa:** criar um escopo isolado, ou poder usar `await` no nível do arquivo em ambientes que não suportam *top-level await*.

### Parâmetros e retorno

```js
function saudar(nome, saudacao = 'Olá') {   // valor padrão
  if (!nome) return 'Nome obrigatório';     // early return
  return `${saudacao}, ${nome}!`;
}
```

- **Sem `return`, a função devolve `undefined`.**
- **Early return** — validar e sair no começo evita aninhar `if` dentro de `if`.

### Funções anônimas

- **O que é:** função sem nome, usada na hora.
- **Como usa:** `arr.map(function (x) { return x * 2; })` ou `arr.map(x => x * 2)`.
- **Por que usa:** quando a função só serve para aquele ponto e nomear não agregaria nada.

### Boas práticas

- Nome de função é **verbo**: `calcularTotal`, `buscarUsuario`, `ehPar`.
- Uma função, uma responsabilidade.
- Poucos parâmetros (até 3); acima disso, receba um objeto.
- Evite funções longas — se precisa de comentário para separar trechos, são duas funções.

---

## 16. Escopo, hoisting e closure

### Escopo

- **O que é:** onde uma variável pode ser acessada.
  - **Global** — fora de tudo, visível em todo lugar (evite).
  - **De função** — visível só dentro da função.
  - **De bloco `{}`** — `let`/`const` ficam presos ao bloco; `var` não.
- **Por que importa:** o código de dentro enxerga o de fora, nunca o contrário.

### Hoisting

- **O que é:** o JS "eleva" as declarações para o topo do escopo antes de executar.
- **Na prática:**
  - `function` — elevada por inteiro, pode ser chamada antes.
  - `var` — elevada, mas com valor `undefined`.
  - `let`/`const` — elevadas mas **não inicializadas** (*temporal dead zone*): acessar antes dá `ReferenceError`.
- **Por que importa:** o `ReferenceError: Cannot access before initialization` do `let` é bom — ele avisa. O `undefined` silencioso do `var` é o que causa bug.

### Closure

- **O que é:** uma função "lembra" das variáveis do escopo em que foi criada, mesmo depois que aquele escopo terminou.

```js
function criarContador() {
  let contador = 0;                 // "presa" dentro da closure
  return () => ++contador;
}
const contar = criarContador();
contar(); // 1
contar(); // 2
```

- **Por que usa:** criar estado privado sem variável global. É o mecanismo por trás de callbacks, módulos e funções de fábrica.

---

## 17. Classes e `this`

- **O que é:** um molde para criar objetos que compartilham a mesma estrutura e os mesmos métodos.

```js
export default class SuperArray {
  constructor(itens = []) {
    this.itens = itens;             // propriedade da instância
  }

  push(item) {
    this.itens[this.itens.length] = item;
  }

  get tamanho() {                   // getter: acessa sem parênteses
    return this.itens.length;
  }

  static vazio() {                  // método estático: chamado na CLASSE
    return new SuperArray([]);
  }
}
```

```js
const meuArray = new SuperArray([1, 2, 3]);
meuArray.push('He Man');
meuArray.itens;      // [1, 2, 3, 'He Man']
meuArray.tamanho;    // 4  — getter, sem ()
SuperArray.vazio();  // método estático, chamado na classe
```

| Peça | O que faz |
|---|---|
| `class Nome` | Declara a classe (`PascalCase` por convenção) |
| `constructor` | Roda ao criar a instância com `new`; recebe os argumentos |
| `this` | Referência à instância atual |
| Método | Função da classe, disponível em toda instância |
| `get` / `set` | Acessa/atribui como se fosse propriedade |
| `static` | Pertence à classe, não à instância |
| `new` | Cria a instância e dispara o `constructor` |

### `this`

- **O que é:** referência ao objeto "dono" da chamada no momento da execução.
- **⚠️ O erro clássico:** dentro de um callback com `function`, o `this` se perde.

```js
class Contador {
  constructor() { this.total = 0; }

  contarErrado(itens) {
    itens.forEach(function () {
      this.total++;      // ❌ TypeError — this não é a instância aqui
    });
  }

  contarCerto(itens) {
    itens.forEach(() => {
      this.total++;      // ✅ arrow herda o this do método
    });
  }
}
```

- **Por que a arrow resolve:** ela **não cria** um `this` próprio — usa o do escopo em que foi escrita. Por isso: **método da classe → `function`/sintaxe de método; callback dentro dele → arrow.**

### Herança

```js
class Animal {
  constructor(nome) { this.nome = nome; }
  falar() { return `${this.nome} faz um som`; }
}

class Cachorro extends Animal {
  constructor(nome, raca) {
    super(nome);                    // chama o constructor do pai — OBRIGATÓRIO antes de usar this
    this.raca = raca;
  }
  falar() { return `${this.nome} late`; }   // sobrescreve
}
```

- **`extends`** — herda propriedades e métodos.
- **`super(...)`** — chama o construtor do pai; `super.metodo()` chama o método do pai.
- **⚠️** usar `this` antes de `super()` no construtor é `ReferenceError`.

### `instanceof`

```js
meuArray instanceof SuperArray;   // true
[] instanceof Array;              // true
```

- **Por que usa:** verificar de qual classe um objeto veio — útil em testes e em tratamento de erro (`erro instanceof TypeError`).

### Classe ou função?

- **Classe** — quando o dado tem comportamento acoplado e você cria várias instâncias com estado próprio (o `SuperArray` é exatamente isso).
- **Função + objeto simples** — quando você só transforma dados. É a abordagem funcional usada nos projetos Pokémon e Calculadora, e costuma ser mais simples de testar.
- **Por que importa:** JavaScript aceita os dois; escolher pelo problema, não por hábito.

---

## 18. Funções de alta ordem e callbacks

### Função de alta ordem (*higher-order function*)

- **O que é:** função que **recebe** outra função como argumento e/ou **retorna** uma função.
- **Por que existe:** em JS, função é um valor como qualquer outro — pode ser guardada em variável, passada e devolvida (*first-class citizen*).

### Callback

- **O que é:** a função passada como argumento, para ser chamada "de volta" depois.

```js
function processar(numero, operacao) {
  return operacao(numero);          // chama o callback
}

processar(5, n => n * 2);   // 10
processar(5, n => n + 100); // 105
```

- **Como usa:** passe a função **sem** parênteses — `setTimeout(minhaFuncao, 1000)`. Com parênteses (`minhaFuncao()`) você executa na hora e passa o **resultado**, que é o erro mais comum aqui.
- **Referência direta como callback:** quando a assinatura bate, dá para passar a função pelo nome — `equipe.map(subirLevel)` em vez de `equipe.map(p => subirLevel(p))`.
- **Por que usa:**
  1. **Reaproveitamento** — a mesma função `processar` faz coisas diferentes conforme o callback.
  2. **Assincronia** — "quando terminar, chame isto aqui" é a base de `setTimeout`, eventos e requisições.

---

## 19. Métodos funcionais de array

Todos recebem um callback e **nenhum deles muta** o array original.

### `forEach` — executar para cada item

```js
[1, 2, 3].forEach(item => console.log(item));
```

- **Retorna:** `undefined`. **Por que usa:** só para efeito colateral (imprimir, salvar). Se você quer um resultado, o método é outro. Não dá para interromper com `break`.

### `map` — transformar

```js
[1, 2, 3].map(n => n * 2);          // [2, 4, 6]
usuarios.map(u => u.nome);          // extrai um campo
'1 2 3'.split(' ').map(Number);     // ['1','2','3'] → [1, 2, 3]
```

- **Retorna:** novo array **do mesmo tamanho**. **Por que usa:** converter cada item em outra coisa.

### `filter` — selecionar

```js
[1, 2, 3, 4].filter(n => n % 2 === 0);   // [2, 4]
linhas.filter(Boolean);                  // remove vazios/falsy
```

- **Retorna:** novo array **menor ou igual**, com quem passou no teste (callback retornando `true`).

### `find` / `findIndex` — buscar um

```js
usuarios.find(u => u.id === 3);      // o objeto, ou undefined
usuarios.findIndex(u => u.id === 3); // o índice, ou -1
```

- **Por que usa:** para **um** resultado. Para de percorrer no primeiro que encontra — mais rápido que `filter(...)[0]`.

### `reduce` — acumular

```js
[1, 2, 3].reduce((acc, item) => acc + item, 0);   // 6
//                 ↑acumulador  ↑item        ↑valor inicial
```

- **Retorna:** um único valor de **qualquer tipo** — número, string, array ou objeto.
- **Por que usa:** é o mais poderoso; `map` e `filter` podem ser escritos com `reduce`. Somar, agrupar, contar ocorrências, achatar arrays.
- **⚠️ Sempre informe o valor inicial.** Sem ele, `reduce` usa o primeiro item como acumulador e quebra em array vazio.

```js
// Agrupar por categoria
produtos.reduce((acc, p) => {
  (acc[p.categoria] ??= []).push(p);
  return acc;
}, {});

// Encadear transformações sobre um valor
operacoes.reduce((acc, op) => ops[op](acc), valorInicial);
```

### `some` / `every` — testar

```js
[1, 2, 3].some(n => n > 2);    // true  — pelo menos um
[1, 2, 3].every(n => n > 0);   // true  — todos
```

### Encadeamento

```js
const total = produtos
  .filter(p => p.ativo)
  .map(p => p.preco)
  .reduce((acc, preco) => acc + preco, 0);
```

- **Por que usa:** lê-se como uma frase — "filtre os ativos, pegue o preço, some tudo". Cada etapa tem uma responsabilidade.

| Quero… | Método | Retorna |
|---|---|---|
| Fazer algo com cada item | `forEach` | `undefined` |
| Transformar cada item | `map` | Array do mesmo tamanho |
| Selecionar alguns | `filter` | Array menor |
| Encontrar um | `find` | O item ou `undefined` |
| Chegar a um valor só | `reduce` | Qualquer coisa |
| Saber se algum/todos atendem | `some` / `every` | Boolean |

---

## 20. Programação funcional

- **O que é:** paradigma que constrói o programa compondo funções, evitando estado compartilhado e alteração de dados.
- **Como usa:** funções puras + imutabilidade + funções de alta ordem.
- **Por que usa:** código previsível, fácil de testar e sem efeitos colaterais escondidos.

### Funcional vs Orientado a Objetos

| | Funcional | Orientado a Objetos |
|---|---|---|
| Unidade básica | Função | Objeto/Classe |
| Dados | Imutáveis, separados do comportamento | Encapsulados junto ao comportamento |
| Foco | O que transformar | Quem faz o quê |
| Estado | Evitado | Central (atributos) |

JavaScript aceita os dois — e projetos reais misturam.

### Função pura

- **O que é:** função que (1) para a mesma entrada retorna sempre a mesma saída e (2) não causa efeito colateral.

```js
// ❌ IMPURA — altera o array que veio de fora
function adicionarItem(carrinho, item) {
  carrinho.push(item);
  return carrinho;
}

// ✅ PURA — devolve um novo array
function adicionarItem(carrinho, item) {
  return [...carrinho, item];
}
```

- **Por que usa:** é testável sem preparar cenário, o resultado pode ser cacheado, e nunca quebra outra parte do sistema à distância.

### Efeito colateral

- **O que é:** qualquer coisa que a função faz além de devolver um valor: alterar variável externa, escrever em arquivo, chamar API, imprimir no console.
- **Por que importa:** efeitos são inevitáveis — o objetivo é **isolá-los** nas bordas do sistema, mantendo a lógica de negócio pura.

### Imutabilidade

- **O que é:** nunca alterar um dado existente; sempre criar uma versão nova.

```js
// ❌ mutação
heroi.nome = 'Pantera Negra';
lista.push(novo);

// ✅ imutável
const outroHeroi = { ...heroi, nome: 'Pantera Negra' };
const novaLista = [...lista, novo];

// Padrão real: função que devolve uma versão nova
function subirLevel(pokemon) {
  return { ...pokemon, level: pokemon.level + 1 };
}
```

- **Por que usa:** o dado original continua confiável; ninguém altera algo "por baixo" de você; comparar versões fica trivial. É a base de React, Redux e do histórico de desfazer.

---

## 21. Módulos

- **O que é:** dividir o código em arquivos, cada um exportando o que quer compartilhar.
- **Por que usa:**
  1. **Organização** — um arquivo, uma responsabilidade.
  2. **Reuso** — importa em vários lugares.
  3. **Escopo isolado** — o que não é exportado é privado do arquivo, sem poluir o global.
  4. **Manutenção** — dá para achar e testar cada parte.

### Exportação nomeada

```js
// matematica.js
export const PI = 3.14;
export function somar(a, b) { return a + b; }

// ou no fim do arquivo
export { PI, somar };
```

```js
// index.js
import { PI, somar } from './matematica.js';
import { somar as adicionar } from './matematica.js';   // renomeando
import * as Mat from './matematica.js';                 // tudo em um objeto
```

- **Por que usa:** várias exportações por arquivo; o nome na importação **precisa** bater com o nome exportado.

### Exportação padrão

```js
// super-array.js
export default class SuperArray { }

// index.js
import SuperArray from './super-array.js';   // sem chaves, nome livre
```

- **Por que usa:** quando o arquivo tem **um** propósito principal. Só pode haver um `export default` por arquivo.

### Misturando

```js
export default Calculadora;
export { somar, subtrair };

import Calculadora, { somar } from './calculadora.js';
```

### Importando JSON

```js
import instrutores from './instrutores.json' with { type: 'json' };
```

- **Por que a sintaxe extra:** por segurança, o Node exige a declaração explícita do tipo ao importar JSON como módulo.

### ESM vs CommonJS

| | ESM (moderno) | CommonJS (Node antigo) |
|---|---|---|
| Exportar | `export` / `export default` | `module.exports` |
| Importar | `import` | `require()` |
| Habilitar | `"type": "module"` no package.json, ou Babel | Padrão histórico do Node |

- **Por que importa:** misturar os dois gera `Cannot use import statement outside a module`. Escolha um por projeto.
- **Detalhe do ESM:** a extensão do arquivo é obrigatória no import (`'./pokemon.js'`, não `'./pokemon'`).

---

## 22. Node.js e NPM

### Node.js

- **O que é:** ambiente que executa JavaScript fora do navegador, sobre o motor V8 do Chrome.
- **Como usa:** `node index.js`.
- **Por que usa:** permite usar JS no back-end, em scripts e em ferramentas de linha de comando — uma linguagem só no projeto inteiro.

### Instalação e verificação

```bash
node -v          # ou node --version
npm -v
```

- Baixe sempre a versão **LTS** (*Long Term Support*) em [nodejs.org](https://nodejs.org) — a versão "Current" traz recursos instáveis.
- **Se o comando não for reconhecido:** confira as variáveis de ambiente (Windows) e reinicie o terminal ou o computador.
- **No Windows**, prefira PowerShell ou CMD ao Git Bash para rodar o Node.

### NPM

- **O que é:** *Node Package Manager* — gerenciador de pacotes e o maior repositório de bibliotecas do mundo.
- **Por que usa:** instalar código pronto e testado em vez de reescrever, com as dependências resolvidas automaticamente.

### `package.json`

- **O que é:** a identidade do projeto — nome, versão, scripts e dependências.

```bash
npm init -y      # -y aceita todos os padrões, sem perguntas
```

```json
{
  "name": "meu-projeto",
  "version": "1.0.0",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "test": "jest"
  },
  "dependencies": { "axios": "^1.6.0" },
  "devDependencies": { "jest": "^29.0.0" }
}
```

| Campo | Para que serve |
|---|---|
| `name` / `version` | Identificação do pacote |
| `main` | Arquivo de entrada |
| `type: "module"` | Habilita `import`/`export` nativos |
| `scripts` | Atalhos: `npm run <nome>` |
| `dependencies` | Necessário para **rodar** em produção |
| `devDependencies` | Só para **desenvolver** (testes, build, lint) |

### Comandos essenciais

```bash
npm init -y              # cria o package.json
npm install              # instala tudo que está no package.json
npm install axios        # instala e salva em dependencies
npm install -D jest      # instala e salva em devDependencies
npm uninstall axios      # remove
npm run test             # executa um script
npm test                 # atalho (start e test dispensam o "run")
npx jest                 # executa um pacote sem instalar globalmente
```

### `node_modules` e `package-lock.json`

- **`node_modules/`** — onde as bibliotecas ficam. **Nunca versione no Git** (coloque no `.gitignore`); é gerado por `npm install`.
- **`package-lock.json`** — trava a versão **exata** de cada dependência. **Sempre versione** — é o que garante que todo mundo instale a mesma coisa.

### Versionamento semântico

`^12.4.1` → **MAJOR.MINOR.PATCH**
- `^` aceita atualizações de MINOR e PATCH (12.x.x)
- `~` aceita apenas PATCH (12.4.x)
- sem símbolo, versão exata

MAJOR quebra compatibilidade, MINOR adiciona recurso, PATCH corrige bug.

### `process`

```js
process.env.MINHA_VARIAVEL   // variável de ambiente (segredos ficam aqui, nunca no código)
process.argv                 // argumentos da linha de comando
process.exit(1)              // encerra com código de erro
```

---

## 23. Babel

- **O que é:** transpilador — converte JavaScript moderno em uma versão compatível com ambientes mais antigos.

```bash
npm install -D @babel/core @babel/preset-env babel-jest
```

```json
// .babelrc
{ "presets": ["@babel/preset-env"] }
```

- **Por que usa:** permite escrever `import`/`export` e sintaxe recente sem se preocupar se o Node ou o navegador do usuário suporta. No contexto deste módulo, é o que faz o **Jest entender `import`/`export`** — e também o que permite usar `async/await` dentro dos testes.

---

## 24. Testes automatizados

- **O que é:** código que verifica se o seu código faz o que deveria.
- **Por que usa:** o teste roda em segundos e cobre casos que você não lembraria de conferir à mão. Ele também documenta o comportamento esperado e avisa quando uma mudança quebra algo que funcionava.

### Jest

```bash
npm install -D jest
```

```json
"scripts": { "test": "jest" }
```

Arquivos em `__tests__/` ou terminados em `.test.js` / `.spec.js`.

```js
import { somar } from '../src/calculadora.js';

describe('Calculadora', () => {
  test('deve somar dois números', () => {
    expect(somar(2, 3)).toBe(5);
  });

  it('deve retornar erro com string', () => {   // it é sinônimo de test
    expect(() => somar('a', 3)).toThrow();
  });
});
```

### Estrutura

- **`describe`** — agrupa testes relacionados; aparece no relatório e permite rodar só aquele grupo.
- **`test`** / **`it`** — um caso de teste (são o mesmo comando). Descreva o **comportamento esperado**, não o nome da função.
- **`expect(...)`** — o valor sob teste.
- **Matcher** — a asserção.

### Matchers principais

```js
expect(x).toBe(5);                  // === (primitivos)
expect(obj).toEqual({ a: 1 });      // compara CONTEÚDO (objetos e arrays)
expect(x).toBeTruthy() / toBeFalsy();
expect(x).toBeNull() / toBeUndefined() / toBeDefined();
expect(arr).toContain('item');
expect(arr).toHaveLength(3);
expect(fn).toThrow();
expect(x).not.toBe(5);              // nega qualquer matcher
```

- **⚠️ `toBe` vs `toEqual`:** `toBe` usa `===`, então `expect({a:1}).toBe({a:1})` **falha** — são objetos diferentes na memória. Para objetos e arrays, use sempre `toEqual`.

### Hooks — preparando o cenário

```js
describe('SuperArray', () => {
  let meuArray;

  beforeEach(() => {                     // roda ANTES DE CADA teste
    meuArray = new SuperArray([1, 2, 3]);
  });

  test('deve adicionar um item', () => {
    meuArray.push(4);
    expect(meuArray.itens).toEqual([1, 2, 3, 4]);
  });
});
```

| Hook | Quando roda | Usa para |
|---|---|---|
| `beforeEach` | Antes de **cada** teste | Recriar o objeto para os testes não interferirem entre si |
| `afterEach` | Depois de cada teste | Limpar o que o teste sujou |
| `beforeAll` | **Uma vez**, antes de todos | Setup caro: abrir conexão, buscar dados de API |
| `afterAll` | Uma vez, no fim | Fechar conexão |

```js
let respostaAPI;

beforeAll(async () => {                  // uma requisição só para todos os testes
    respostaAPI = await axios.get('URL_DA_API');
});
```

- **Por que `beforeEach` importa:** sem ele, um teste que faz `push` deixa o array sujo para o teste seguinte, e os testes passam ou falham dependendo da ordem em que rodam. **Todo teste precisa começar do zero.**
- **Por que `beforeAll` importa:** requisição de rede é lenta; repeti-la em cada teste multiplica o tempo da suíte sem ganho nenhum.

### `node:test` — o runner nativo do Node

Alternativa ao Jest, embutida no Node (sem instalar nada) — é o que os projetos deste módulo usam:

```js
import { describe, test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

import { calcular } from '../index.js';

test('Ao somar 5 e 2 deve retornar 7', () => {
  assert.strictEqual(calcular('soma', [5, 2]), 7);
});
```

```bash
node --test
```

| Jest | `node:assert/strict` |
|---|---|
| `expect(x).toBe(y)` | `assert.strictEqual(x, y)` |
| `expect(x).toEqual(y)` | `assert.deepStrictEqual(x, y)` |
| `expect(x).toBeTruthy()` | `assert.ok(x)` |
| `expect(fn).toThrow()` | `assert.throws(fn)` |

- **Por que usar `node:test`:** zero dependência, zero configuração de Babel, e já vem no Node. **Por que usar Jest:** ecossistema maior, *mocks*, cobertura e mensagens de erro mais detalhadas.

### Comandos

```bash
npm test                  # roda tudo
npx jest --watch          # re-roda ao salvar
npx jest --coverage       # relatório de cobertura
npx jest calculadora      # só os arquivos com esse nome
node --test               # runner nativo
```

### TDD (*Test Driven Development*)

- **O que é:** ciclo **Red → Green → Refactor**: escreva o teste que falha, faça passar da forma mais simples, então melhore o código.
- **Por que usa:** escrever o teste antes obriga a pensar na **regra** e no contrato da função antes da implementação. Evita o teste "viciado", escrito depois só para confirmar o que o código já faz.

---

## 25. JSON

- **O que é:** *JavaScript Object Notation* — formato de texto para troca de dados, independente de linguagem.

```js
JSON.stringify(objeto);       // objeto → string
JSON.parse('{"nome":"Ana"}'); // string → objeto
JSON.stringify(obj, null, 2); // formatado com indentação
```

- **Por que usa:** é o formato padrão de APIs. Tudo que trafega em rede é texto — `stringify` para enviar, `parse` para receber.
- **Diferenças para objeto JS:** chaves **sempre** entre aspas duplas; não aceita funções, comentários, `undefined` nem vírgula sobrando no fim.

---

## 26. Erros e try/catch

```js
try {
  const dados = JSON.parse(textoInvalido);
} catch (erro) {
  console.error('Falhou:', erro.message);
} finally {
  console.log('Executa sempre');
}
```

- **Por que usa:** impedir que um erro previsível derrube o programa inteiro.

### Lançar erro

```js
function dividir(a, b) {
  if (b === 0) throw new Error('Divisão por zero');
  return a / b;
}
```

- **Por que usa:** falhar cedo e com mensagem clara é melhor que devolver `undefined` e o bug aparecer três funções depois.

### Erros mais comuns

| Erro | Causa típica |
|---|---|
| `ReferenceError: x is not defined` | Variável não declarada ou nome digitado errado |
| `TypeError: x is not a function` | Chamou algo que não é função (ou erro de digitação no método) |
| `Cannot read property 'y' of undefined` | O caminho não existe — use `?.` |
| `SyntaxError` | Chave, parêntese ou aspas faltando |
| `Assignment to constant variable` | Reatribuiu uma `const` |
| `Cannot use import statement outside a module` | Falta `"type": "module"` ou Babel |

---

## 27. Debugging

- **O que é:** o processo de descobrir **onde** e **por que** o código se comporta diferente do esperado.

### `console` além do `log`

```js
console.log(operacao, valores);    // imprime vários valores de uma vez
console.table(arrayDeObjetos);     // tabela — ótimo para inspecionar listas
console.error('Falhou:', erro);    // sai no stderr, destacado
console.dir(obj, { depth: null }); // objeto aninhado por inteiro
```

### Diagnosticando pelo sintoma

| Sintoma | Provável causa | O que checar |
|---|---|---|
| `NaN` no resultado | Algum valor não é número | `console.log(typeof valor)` antes da conta |
| `undefined` inesperado | Nome de propriedade errado, ou uso de resultado assíncrono cedo demais | Imprima o objeto inteiro; confira se falta `await` |
| Resultado certo, teste falha | `toBe` comparando objeto | Troque por `toEqual` |
| Funciona sozinho, falha na suíte | Estado vazando entre testes | Adicione `beforeEach` |
| "Sumiu" um item da lista | Método mutável (`push`, `sort`) alterando dado compartilhado | Copie com `[...arr]` |

- **A tática básica:** imprima **antes** e **depois** da linha suspeita. Se o valor entra certo e sai errado, o problema está ali; se já entra errado, suba um nível.

### Lendo a stack trace

A **primeira linha** diz o tipo do erro e a mensagem; as linhas seguintes mostram o caminho das chamadas, **da mais recente para a mais antiga**. Procure a primeira linha que aponta para um arquivo **seu** — é quase sempre ali que está o defeito, não dentro da biblioteca.

### Debugger de verdade

```js
debugger;   // pausa a execução quando o inspector está ligado
```

```bash
node --inspect-brk index.js    # abre a porta de debug e pausa no início
```

- **Por que usa:** o `console.log` responde "qual é o valor"; o debugger responde "como cheguei aqui", com todas as variáveis de todos os escopos ao mesmo tempo.

---

## 28. HTTP

- **O que é:** *HyperText Transfer Protocol* — o protocolo de requisição e resposta entre cliente e servidor.

### Métodos

| Método | O que faz | Altera dados? |
|---|---|---|
| `GET` | Busca dados | Não |
| `POST` | Cria um novo registro | Sim |
| `PUT` | Substitui o registro **inteiro** | Sim |
| `PATCH` | Atualiza **parte** do registro | Sim |
| `DELETE` | Remove | Sim |

- **Por que importa:** o método comunica a intenção. `GET` não deve alterar nada — é cacheável e pode ser repetido sem risco.

### Códigos de resposta

| Faixa | Significa | Exemplos |
|---|---|---|
| **1xx** | Informativo | 100 Continue |
| **2xx** | Sucesso | **200** OK, **201** Created, 204 No Content |
| **3xx** | Redirecionamento | **301** movido permanentemente, 302 temporário |
| **4xx** | **Erro do cliente** | **400** requisição inválida, **401** não autenticado, 403 sem permissão, **404** não encontrado |
| **5xx** | **Erro do servidor** | **500** erro interno, 503 indisponível |

- **Por que importa:** 4xx = o problema está no que **você** enviou. 5xx = o problema está no servidor. Isso direciona o debug imediatamente.
- **401 vs 403:** 401 é "não sei quem você é" (falta login); 403 é "sei quem você é e você não pode".

### Aba Network (F12)

- **Como usa:** DevTools → Network → recarregue a página.
- **Por que usa:** mostra cada requisição com URL, método, status, tempo e o corpo da resposta. É onde se descobre se o erro está no front ou no back.
- **No terminal:** `curl -I https://site.com` mostra só os cabeçalhos — jeito rápido de ver status e redirecionamento (`301`).

---

## 29. JavaScript assíncrono

- **O que é:** código que **não** bloqueia a execução enquanto espera algo demorado (rede, arquivo, timer).
- **Por que existe:** JS é **single-thread**. Se uma requisição de 3 segundos bloqueasse, a página congelaria por 3 segundos.

### Como funciona (event loop, resumido)

1. O código roda na **call stack**, uma linha por vez.
2. Operações demoradas são entregues ao ambiente (navegador/Node) e saem da stack.
3. Quando terminam, o callback vai para uma **fila**.
4. O **event loop** move o callback da fila para a stack **assim que ela estiver vazia**.

**Consequência:** o callback **nunca** roda antes do código síncrono terminar — nem com `setTimeout(fn, 0)`.

### `setTimeout`

```js
setTimeout(() => console.log('depois'), 3000);   // função, atraso em ms
console.log('agora');
// imprime: 'agora' → 'depois'
```

- **Detalhe:** o tempo é o **mínimo** de espera, não uma garantia.

### O erro clássico

```js
let raca;
obterRaca(resultado => { raca = resultado; });
console.log(raca);   // undefined ← rodou ANTES do callback
```

- **Por que acontece:** a linha do `console.log` executa imediatamente; o callback só roda depois. **A regra:** todo uso do resultado assíncrono precisa estar **dentro** do callback (ou depois de um `await`).

### Callback Hell

```js
obterRaca(race => {
  obterArma(race, (race, arma) => {
    criarPersonagem(race, arma, personagem => {
      console.log(personagem);
    });
  });
});
```

- **O que é:** callbacks aninhados formando uma pirâmide.
- **Problemas:** ilegível, difícil de manter, tratamento de erro repetido em cada nível e debug penoso.
- **Solução:** Promises e `async/await`.

---

## 30. Promises

- **O que é:** um objeto que representa um valor que **ainda não existe** — o resultado futuro de uma operação assíncrona.

### Os 3 estados

| Estado | Significa |
|---|---|
| **Pendente** (*pending*) | Ainda executando |
| **Resolvida** (*fulfilled*) | Concluiu com sucesso (`resolve`) |
| **Rejeitada** (*rejected*) | Falhou (`reject`) |

Uma Promise muda de estado **uma única vez** e nunca volta atrás.

### Criando

```js
function obterDados() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const sucesso = true;
      if (sucesso) resolve('Deu certo');
      else reject(new Error('Deu errado'));
    }, 1000);
  });
}
```

### Consumindo

```js
obterDados()
  .then(resultado => console.log(resultado))   // sucesso
  .catch(erro => console.error(erro))          // erro
  .finally(() => console.log('Fim'));          // sempre
```

### Encadeamento (o antídoto ao callback hell)

```js
obterRaca()
  .then(raca => obterArma(raca))          // retornar a promise achata a cadeia
  .then(arma => criarPersonagem(arma))
  .then(personagem => console.log(personagem))
  .catch(erro => console.error(erro));    // UM catch pega qualquer erro da cadeia
```

- **Por que é melhor que callback:** encadeamento horizontal em vez de pirâmide, e **um** tratamento de erro para toda a cadeia.
- **⚠️ Sempre `return` dentro do `.then`.** Sem o `return`, o próximo `.then` recebe `undefined`.

### Métodos estáticos

```js
Promise.all([p1, p2, p3])         // espera TODAS; falha se qualquer uma falhar
Promise.allSettled([p1, p2])      // espera todas e informa o resultado de cada uma
Promise.race([p1, p2])            // a primeira que terminar (sucesso ou erro)
Promise.resolve(valor)            // promise já resolvida
```

- **Por que usa `Promise.all`:** requisições independentes rodam **em paralelo**. Três chamadas de 1s cada levam 1s no total, não 3s.

---

## 31. Async/await

- **O que é:** açúcar sintático sobre Promises — escreve código assíncrono com aparência de síncrono.

```js
async function criarPersonagem() {
    try {
        const raca = await obterRaca();
        const arma = await obterArma();
        const personagem = await criarPersonagemComArma(raca, arma);
        return personagem;
    } catch (erro) {
        console.error('Erro ao criar personagem:', erro);
    }
}
```

- **`async`** — ao declarar a função como `async`, você habilita o uso de `await` dentro dela.
- **`await`** — faz o código aguardar a resolução da Promise antes de continuar.

### Regras

- `await` só funciona dentro de função `async` (ou no topo de um módulo ESM).
- Uma função `async` **sempre** retorna uma Promise, mesmo devolvendo um número.
- Erros se tratam com `try/catch` normal.

- **Por que usa:** mesma lógica do encadeamento de `.then`, mas lendo de cima para baixo. É a forma preferida hoje.
- **⚠️ Não sequencie o que é independente:**

```js
// ❌ lento — espera uma para começar a outra
const a = await buscarA();
const b = await buscarB();

// ✅ em paralelo
const [a, b] = await Promise.all([buscarA(), buscarB()]);
```

- **⚠️ `forEach` não espera `await`.** Para percorrer com assincronia, use `for...of`:

```js
// ❌ não espera nada
itens.forEach(async item => { await salvar(item); });

// ✅ um de cada vez
for (const item of itens) { await salvar(item); }

// ✅ todos em paralelo
await Promise.all(itens.map(item => salvar(item)));
```

---

## 32. fetch e axios

### `fetch`

- **O que é:** API nativa para fazer requisições HTTP. Retorna uma Promise. Não precisa instalar nada.

```js
// GET
const resposta = await fetch('https://api.exemplo.com/dados');
if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
const dados = await resposta.json();

// POST
await fetch('https://api.exemplo.com/usuarios', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome: 'Ana', email: 'ana@ex.com' })
});
```

- **Por que precisa de dois `await`:** o primeiro resolve quando os **cabeçalhos** chegam; o segundo (`.json()`) espera o **corpo** ser lido e convertido.
- **⚠️ `fetch` não rejeita em erro HTTP.** Um 404 ou 500 é considerado uma resposta recebida com sucesso. **Sempre verifique `resposta.ok`** — só falha de rede cai no `catch`.

### `axios`

- **O que é:** biblioteca cliente HTTP, instalada via NPM.

```bash
npm install axios
```

```js
import axios from 'axios';
```

```js
// GET com .then
axios.get('https://dog.ceo/api/breeds/image/random')
  .then(resposta => {
    console.log(resposta.data.message);
  })
  .catch(erro => {
    console.error(erro);
  });

// GET com async/await
async function buscarSeries() {
  try {
    const resposta = await axios.get('URL_DA_API');
    return resposta.data;          // já vem como objeto, sem .json()
  } catch (erro) {
    console.error(erro);
  }
}
```

```js
// POST / PUT / DELETE
axios.post('URL_DA_API', { username: 'usuario', password: 'senha' });
axios.put('URL_DA_API', { username: 'usuario', newData: 'novos dados' });
axios.delete('URL_DA_API/1');

// Com configuração
axios.get('URL_DA_API', {
  headers: { Authorization: 'Bearer token' }
});
```

- **`resposta.data`** — o corpo da resposta, **já convertido** de JSON para objeto.
- Outros campos úteis: `resposta.status`, `resposta.headers`.

### fetch vs axios

| | `fetch` | `axios` |
|---|---|---|
| Instalação | Nativo | `npm install axios` |
| Corpo da resposta | `await resposta.json()` | `resposta.data` (automático) |
| Enviar JSON | `JSON.stringify` + header manual | Passa o objeto direto |
| Erro HTTP (4xx/5xx) | **Não rejeita** — checar `resposta.ok` | **Rejeita** — cai no `catch` |
| Timeout | Manual (`AbortController`) | Opção `timeout` |
| Interceptadores | Não tem | Tem |

- **Por que usar axios:** ele faz o que quase todo projeto acaba escrevendo à mão em cima do `fetch` — conversão de JSON e erro HTTP indo para o `catch`.
- **Por que usar fetch:** zero dependência, e é suficiente para casos simples.
- **⚠️ Não misture os modelos mentais:** com `fetch`, um 404 é sucesso; com `axios`, é exceção. Trocar de biblioteca sem ajustar o tratamento de erro quebra o código silenciosamente.

---

## 33. Exercícios: a convenção `readLine`

- **O que é:** nos exercícios da plataforma, a entrada chega por uma função `readLine()`, que devolve **uma linha por chamada**, como texto.
- **Por que existe:** simula a leitura de entrada padrão (*stdin*), como em competições de programação — o mesmo enunciado serve para qualquer linguagem.

### O padrão de leitura

```js
const n = Number(readLine());                          // 1ª linha: um número
const valores = readLine().split(' ').map(Number);     // 2ª linha: números separados por espaço
const operacoes = readLine().split(' ').filter(Boolean); // remove vazios de espaço extra

// N linhas com campos separados por ;
const registros = [];
for (let i = 0; i < n; i++) {
  const [nome, setor, salarioRaw] = readLine().split(';');
  registros.push({ nome, setor, salario: Number(salarioRaw) });
}
```

- **`readLine()` sempre devolve string** — converta com `Number(...)` ou `.map(Number)`.
- **`.filter(Boolean)`** descarta strings vazias geradas por espaço duplicado no fim da linha.

### O padrão de saída

```js
console.log(resultado.join(' '));               // valores em uma linha
console.log(`${setor}: ${media} (${qtd})`);     // formato exato pedido no enunciado
```

- **Por que importa:** a correção é por **comparação exata de texto**. Um espaço a mais, uma quebra de linha faltando ou `2000.0` no lugar de `2000` reprovam uma solução logicamente correta.
- Para "média inteira", use `Math.trunc(soma / qtd)` — não `toFixed`, que devolve string.

---

## 34. Boas práticas e erros comuns

### Boas práticas

- `const` por padrão, `let` quando precisar, `var` nunca.
- `===` sempre, `==` nunca.
- Nomes descritivos: `usuariosAtivos`, não `ua` ou `lista2`.
- Funções curtas, com uma responsabilidade e nome em verbo.
- Prefira imutabilidade (spread) a mutação.
- Prefira `map`/`filter`/`reduce` a `for` com acumulador manual.
- Trate erros: `.catch()` ou `try/catch` em toda operação assíncrona.
- Escreva testes para a regra de negócio, com `beforeEach` isolando cada caso.
- `node_modules` no `.gitignore`; `package-lock.json` versionado.
- Nunca deixe segredo (senha, token) no código — use `process.env`.

### Erros comuns

| Erro | Consequência | Correção |
|---|---|---|
| Usar `==` | Comparação com conversão inesperada | Use `===` |
| Usar resultado assíncrono fora do callback/await | `undefined` | Mova para dentro do `.then` ou use `await` |
| Passar callback com parênteses | Executa na hora | `setTimeout(fn, 100)`, não `fn()` |
| `async` dentro de `forEach` | Não espera nada | `for...of` ou `Promise.all(map(...))` |
| `toBe` com objeto no Jest | Teste falha sem motivo aparente | Use `toEqual` |
| Teste que depende de outro | Falha conforme a ordem | `beforeEach` recriando o cenário |
| Esquecer o valor inicial do `reduce` | Quebra com array vazio | `reduce(fn, 0)` |
| Esquecer `break` no `switch` | Executa os cases seguintes | Adicione `break` |
| Achar que `const` congela objeto | Objeto é alterado sem querer | `const` só bloqueia reatribuição |
| Copiar objeto com `=` | As duas variáveis mudam juntas | `{...obj}` |
| `sort()` em números | Ordena como texto | `sort((a,b) => a-b)` |
| `Math.floor` para média com negativo | Resultado a menos | `Math.trunc` |
| Não checar `resposta.ok` no fetch | Trata erro 404 como sucesso | Verifique `ok`/`status` |
| Esperar que axios não rejeite em 404 | `catch` inesperado | axios **rejeita** em 4xx/5xx |
| `this` dentro de callback com `function` | `TypeError` | Use arrow function |
| `await` em série no que é independente | Lentidão desnecessária | `Promise.all` |
| Misturar `import` e `require` | `Cannot use import statement...` | Escolha um padrão |
| Import ESM sem extensão | `ERR_MODULE_NOT_FOUND` | `'./arquivo.js'` |
| Versionar `node_modules` | Repositório gigante | `.gitignore` |

---

## 35. Checklist final

Antes de considerar um código pronto:

- [ ] Nenhum `var` no arquivo
- [ ] Nenhum `==` (só `===` / `!==`)
- [ ] Nomes de variáveis e funções descritivos
- [ ] Funções com uma responsabilidade só
- [ ] `reduce` com valor inicial
- [ ] Nenhuma mutação de parâmetro recebido
- [ ] Toda Promise com `.catch()` ou dentro de `try/catch`
- [ ] Nenhum `async` dentro de `forEach`
- [ ] `resposta.ok` verificado após `fetch`
- [ ] Sem `console.log` esquecido de debug
- [ ] Testes passando (`npm test`) e independentes entre si
- [ ] `package.json` com scripts e dependências corretos
- [ ] `node_modules` no `.gitignore`
- [ ] Nenhuma senha ou token no código

---

## Regra de ouro

**`const` até provar o contrário. `===` sempre. Não mute o que veio de fora. Todo resultado assíncrono se usa dentro do `await` ou do `.then`.**

Se uma função altera algo que ela não criou, ela vai quebrar outra parte do sistema — a única dúvida é quando.
