# JavaScript - Aula 01 - Fundamentos da Linguagem

> Primeiros passos com JavaScript: setup do Node.js, hello world, variáveis, estruturas de repetição, `switch`, arrays, objetos, `null`/`undefined`, booleans, funções e o exercício da calculadora.

---

## Aula 1.1 - Introdução ao JavaScript

JavaScript é uma linguagem de programação **interpretada**, o que significa que um programa executa o código e o traduz para o sistema operacional. É amplamente utilizada no desenvolvimento web, junto com HTML e CSS.

### História e evolução

JavaScript foi criado em apenas 10 dias por **Brendan Eich**. Essa rápida criação resultou em algumas peculiaridades na linguagem, que evoluiu bastante desde então. A versão usada como referência neste módulo é a **ECMAScript 2018**, que introduziu novas funcionalidades e melhorias.

### Características da linguagem

- **Dinâmica:** permite criar variáveis sem declarar seu tipo. O tipo de uma variável pode mudar ao longo do tempo.
- **Fracamente tipada:** é possível atribuir diferentes tipos de valores a uma mesma variável, como strings, números, booleanos e arrays.

### Importância no desenvolvimento web

JavaScript é uma das principais linguagens do desenvolvimento web. Sua capacidade de interagir com HTML e CSS a torna essencial para a criação de páginas dinâmicas e interativas.

### Try it out

Crie um arquivo JavaScript simples que exibe uma mensagem no console:

```javascript
console.log('Olá, mundo!');
```

---

## Aula 1.2 - Setup Inicial do Node.js

O **Node.js** é uma plataforma que permite executar JavaScript no console, fora do navegador.

### Passo a passo para instalação

1. **Acesse o site oficial:** vá para [nodejs.org](https://nodejs.org).
2. **Baixe a versão LTS:** escolha a versão **LTS** (Long Term Support), recomendada para a maioria dos usuários. A versão atual pode conter recursos instáveis que causam problemas.
3. **Instale:** siga as instruções do instalador. O processo é semelhante no Windows, Mac e Linux.
   - **Windows:** use o PowerShell ou o CMD. Evite o Git Bash, pois pode gerar problemas.
   - **Mac/Linux:** o terminal pode ser usado normalmente.

### Verificando a instalação

Após a instalação, abra o terminal e execute:

```bash
node -v
```

No Windows também é possível usar:

```bash
node --version
```

O comando deve retornar a versão instalada do Node.js. O ideal é ver a versão `14.15.1` ou superior.

### Solução de problemas

Caso o comando não funcione:

- Verifique as variáveis de ambiente no Windows.
- Tente reiniciar o computador.
- Atualize para a versão `14.15` se estiver usando uma versão muito antiga.

### Conclusão

Certifique-se de que o Node.js está funcionando corretamente antes de prosseguir. Essa configuração é fundamental para rodar os projetos que serão desenvolvidos nas próximas aulas.

### Try it out

Execute os comandos abaixo no seu terminal:

```bash
node -v
```

```bash
node --version
```

---

## Aula 1.3 - Hello World

### Pré-requisitos

Antes de começar, é imprescindível ter o Node.js instalado e configurado. Para verificar, execute no terminal:

```bash
node --version
```

Se o terminal reconhecer o comando, você está pronto para prosseguir.

### Ferramentas necessárias

Recomenda-se o **Visual Studio Code (VS Code)** como editor de código, disponível no [site oficial](https://code.visualstudio.com). Ele é uma ferramenta poderosa que oferece recursos como autocompletar para JavaScript.

### Criando o arquivo

1. Abra o Visual Studio Code.
2. Crie uma nova pasta chamada `estudos`.
3. Dentro dessa pasta, crie um arquivo chamado `hello_world.js`.

### Escrevendo o código

No arquivo `hello_world.js`, escreva:

```javascript
console.log('Hello World');
```

**Notas sobre o código:**

- A função `console.log` é nativa do JavaScript e pode receber qualquer tipo de dado como parâmetro.
- É possível usar aspas simples ou duplas para definir strings, mas mantenha um padrão ao longo do código.

### Executando o código

Abra o terminal, navegue até a pasta onde está o arquivo e execute:

```bash
node hello_world.js
```

Se tudo estiver correto, a mensagem `Hello World` será impressa no console.

### Alterando a mensagem

É possível alterar a mensagem exibida. Por exemplo:

```javascript
console.log('Primeira aula de código de JavaScript');
```

Ao executar novamente o comando no terminal, a nova mensagem aparecerá no console.

### Conclusão

A função `console.log` é uma ferramenta essencial para depuração e exibição de informações no console. Ela será usada com frequência em todos os projetos.

### Try it out

Modifique a mensagem exibida no console e execute o código novamente:

```javascript
console.log('Aprendendo JavaScript!');
```

### Desafio

**Objetivo:** consolidar a Aula 1.3 (Hello World) lendo uma entrada e imprimindo uma saudação.

**Como funciona a entrada:** a plataforma fornece `readLine()`, que devolve a próxima linha do stdin.

**O que fazer:**

- Leia um nome com `readLine()`.
- Imprima exatamente `Olá, {nome}!` (com a vírgula e o ponto de exclamação).

**Entrada:**

```text
Ana
```

**Saída:**

```text
Olá, Ana!
```

**Solução:**

```javascript
const nome = readLine();
console.log(`Olá, ${nome}!`);
```

---

## Aula 1.4 - Variáveis

### 1. Variáveis constantes (`const`)

As variáveis constantes são declaradas com a palavra-chave `const`. Uma vez atribuído um valor a uma variável `const`, esse valor não pode ser alterado.

```javascript
const numero = 10;
console.log(numero); // Saída: 10

// Tentativa de modificar a variável
// numero = 11; // Isso causará um erro: Assignment to constant variable.
```

### 2. Variáveis mutáveis (`let`)

As variáveis mutáveis são declaradas com a palavra-chave `let`. Ao contrário das constantes, o valor de uma variável `let` pode ser alterado após sua declaração.

```javascript
let texto = 'Meu nome é Will';
console.log(texto); // Saída: Meu nome é Will

texto = 'Meu nome é Gus';
console.log(texto); // Saída: Meu nome é Gus
```

### 3. Variáveis obsoletas (`var`)

A palavra-chave `var` é uma forma antiga de declarar variáveis e não é mais recomendada. As variáveis `var` podem ser sobrescritas e não possuem o mesmo controle de escopo que `let` e `const`.

```javascript
var exemplo = 'Exemplo de var';
console.log(exemplo); // Saída: Exemplo de var

var exemplo = 'Não devo usar var';
console.log(exemplo); // Saída: Não devo usar var
```

### Conclusão

A preferência deve ser sempre por `const` para variáveis que não precisam ser alteradas e `let` quando a alteração é necessária. O uso de `var` deve ser evitado devido a problemas de escopo e manutenção de código.

### Try it out

**Exemplo 1 — Variável constante:**

```javascript
const numero = 10;
console.log(numero);
```

**Exemplo 2 — Variável mutável:**

```javascript
let texto = 'Meu nome é Will';
console.log(texto);

texto = 'Meu nome é Gus';
console.log(texto);
```

**Exemplo 3 — Tentativa de modificação:**

```javascript
const numero = 10;
// numero = 11; // Descomente para ver o erro
console.log(numero);
```

### Desafio

**Objetivo:** consolidar a Aula 1.4 (Variáveis) com operações aritméticas.

**Entrada:** uma linha com dois inteiros separados por espaço: `a b`.

**Saída:** quatro linhas, nesta ordem:

- soma (`a + b`)
- subtração (`a - b`)
- multiplicação (`a * b`)
- divisão inteira (`Math.trunc(a / b)`)

**Entrada:**

```text
10 5
```

**Saída:**

```text
15
5
50
2
```

> Para `9 2`, a divisão inteira é `4` (não `4.5`).

**Solução:**

```javascript
const [aRaw, bRaw] = readLine().split(' ');
const a = Number(aRaw);
const b = Number(bRaw);

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(Math.trunc(a / b));
```

---

## Aula 1.5 - Repetição e Switch

As estruturas de repetição permitem executar um bloco de código várias vezes. Vamos explorar três tipos principais: `for`, `while` e `do while`.

### 1. Estrutura `for`

A estrutura `for` é usada quando sabemos quantas vezes queremos repetir um bloco de código:

```javascript
for (let i = 0; i < 10; i++) {
    console.log(i);
}
```

Esse código conta de 0 a 9, pois a condição é que `i` seja menor que 10.

### 2. Estrutura `while`

A estrutura `while` executa um bloco de código enquanto uma condição for verdadeira:

```javascript
let i = 0;
while (i < 10) {
    console.log(i);
    i++;
}
```

Esse exemplo também conta de 0 a 9, mas a condição é verificada **antes** de cada iteração.

### 3. Estrutura `do while`

A estrutura `do while` é semelhante ao `while`, mas garante que o bloco de código seja executado **pelo menos uma vez**:

```javascript
let i = 0;
do {
    console.log(i);
    i++;
} while (i < 10);
```

Neste caso, o código também conta de 0 a 9, mas a verificação da condição ocorre **após** a execução do bloco.

### Estrutura `switch`

A estrutura `switch` é utilizada para executar um bloco de código com base no valor de uma variável:

```javascript
const instructor = 'while';

switch (instructor) {
    case 'while':
        console.log('Melhor instructor');
        break;
    case 'gust':
        console.log('Também é bom');
        break;
    default:
        console.log('Não é instructor de JavaScript');
}
```

No exemplo acima, se a variável `instructor` for igual a `'while'`, o console exibirá `Melhor instructor`. É importante lembrar de usar o `break` para evitar que o código continue executando os próximos casos.

### Try it out

**Exemplo 1 — Usando `for`:**

```javascript
for (let i = 0; i < 5; i++) {
    console.log(i);
}
```

**Exemplo 2 — Usando `while`:**

```javascript
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}
```

**Exemplo 3 — Usando `switch`:**

```javascript
const fruit = 'maçã';

switch (fruit) {
    case 'banana':
        console.log('É uma banana');
        break;
    case 'maçã':
        console.log('É uma maçã');
        break;
    default:
        console.log('Fruta desconhecida');
}
```

### Desafio

**Objetivo:** consolidar a Aula 1.5 (Repetição e Switch) com laço + decisões.

**Entrada:** um inteiro `N`.

**Saída:** para cada `i` de 1 até `N` (um valor por linha):

- `FIZZBUZZ` se `i` for múltiplo de 15
- `FIZZ` se for múltiplo de 3
- `BUZZ` se for múltiplo de 5
- o próprio `i` nos demais casos

**Entrada:**

```text
5
```

**Saída:**

```text
1
2
FIZZ
4
BUZZ
```

**Solução:**

```javascript
const n = Number(readLine());

for (let i = 1; i <= n; i++) {
  if (i % 15 === 0) {
    console.log("FIZZBUZZ");
  } else if (i % 3 === 0) {
    console.log("FIZZ");
  } else if (i % 5 === 0) {
    console.log("BUZZ");
  } else {
    console.log(i);
  }
}
```

---

## Aula 1.6 - Arrays

### O que são arrays?

Arrays são estruturas de dados que permitem armazenar múltiplos valores em uma única variável. Em JavaScript, a criação de um array é simples e flexível.

### Criando um array

```javascript
let array = [1, 2, 3, 4, 5];
```

Neste exemplo, um array é criado com os números de 1 a 5. Não é necessário especificar o tamanho ou o tipo dos elementos.

### Acessando elementos do array

Para acessar os elementos de um array, é possível utilizar um laço:

```javascript
for (let i = 0; i < array.length; i++) {
    console.log(array[i]);
}
```

Esse código imprime todos os valores do array, começando do índice 0 até o último índice.

### Modificando um array

É possível modificar um array mesmo que ele tenha sido declarado como `const`:

```javascript
const array = [1, 2, 3];
array[3] = 'test'; // Adiciona 'test' no índice 3
```

Também é possível acessar e modificar elementos diretamente:

```javascript
array[2] = 'Will';
```

### Comportamento de arrays

Se você tentar adicionar um elemento em um índice que não existe, como o índice 100, o JavaScript preenche as posições intermediárias com `undefined`:

```javascript
array[100] = 'novo valor';
```

Isso resulta em várias posições entre o índice 4 e 100 preenchidas com `undefined`.

### Considerações finais

Os arrays em JavaScript são muito flexíveis e permitem a inclusão de diferentes tipos de dados. É importante ter cuidado ao manipulá-los, especialmente ao adicionar elementos em índices não contíguos, para evitar erros inesperados.

### Try it out

```javascript
let array = [1, 2, 3];
array[3] = 'test';
console.log(array);
```

### Desafio

**Objetivo:** consolidar a Aula 1.6 (Arrays) calculando soma e média.

**Entrada:**

- um inteiro `N`
- uma linha com `N` inteiros separados por espaço

**Saída:** duas linhas:

- soma dos valores
- média inteira: `Math.trunc(soma / N)`

**Entrada:**

```text
3
10 20 30
```

**Saída:**

```text
60
20
```

**Solução:**

```javascript
const n = Number(readLine());
const valores = readLine().split(' ').map(Number);

const soma = valores.reduce((acc, valor) => acc + valor, 0);
const media = Math.trunc(soma / n);

console.log(soma);
console.log(media);
```

---

## Aula 1.7 - Objetos

### Criando um objeto

Para criar um objeto em JavaScript, utilizamos chaves:

```javascript
const pessoa = {};
```

Aqui, criamos um objeto vazio chamado `pessoa`. Agora vamos adicionar atributos a ele:

```javascript
const pessoa = {
    nome: 'Will',
    idade: 23
};
```

### Acessando atributos

Podemos acessar os atributos de um objeto usando a notação de ponto:

```javascript
console.log(pessoa.nome);  // Saída: Will
console.log(pessoa.idade); // Saída: 23
```

### Adicionando arrays como atributos

Os objetos também podem conter arrays:

```javascript
const pessoa = {
    nome: 'Will',
    idade: 23,
    cachorros: ['Pipoca', 'Rex']
};

console.log(pessoa.cachorros); // Saída: ['Pipoca', 'Rex']
```

### Alterando atributos

Podemos alterar os atributos de um objeto a qualquer momento:

```javascript
pessoa.nome = 'William';
console.log(pessoa.nome); // Saída: William
```

### Acesso dinâmico a atributos

É possível acessar atributos de forma dinâmica usando colchetes:

```javascript
const atributo = 'nome';
console.log(pessoa[atributo]); // Saída: William
```

### Importante sobre constantes

Embora tenhamos usado `const` para definir o objeto `pessoa`, podemos alterar seus atributos. Isso ocorre porque a **referência** do objeto não pode ser modificada, mas seus valores internos podem:

```javascript
const pessoa = {
    nome: 'Will'
};

pessoa.nome = 'William'; // Isso é permitido
```

### Try it out

**Exemplo 1 — Criar e acessar um objeto:**

```javascript
const carro = {
    modelo: 'Fusca',
    ano: 1970
};
console.log(carro.modelo); // Saída: Fusca
```

**Exemplo 2 — Alterar um atributo:**

```javascript
const livro = {
    titulo: '1984',
    autor: 'George Orwell'
};
livro.titulo = 'A Revolução dos Bichos';
console.log(livro.titulo); // Saída: A Revolução dos Bichos
```

**Exemplo 3 — Acesso dinâmico:**

```javascript
const aluno = {
    nome: 'Maria',
    idade: 20
};
const chave = 'idade';
console.log(aluno[chave]); // Saída: 20
```

### Desafio

**Objetivo:** consolidar a Aula 1.7 (Objetos) montando e usando um objeto.

**Entrada:**

- nome (string)
- idade (inteiro)

**Saída:** uma linha no formato `{nome} tem {idade} anos`.

**Entrada:**

```text
Ana
30
```

**Saída:**

```text
Ana tem 30 anos
```

> Crie um objeto `pessoa` com `nome` e `idade` e use as propriedades na impressão.

**Solução:**

```javascript
const nome = readLine();
const idade = Number(readLine());

const pessoa = {
  nome: nome,
  idade: idade
};

console.log(`${pessoa.nome} tem ${pessoa.idade} anos`);
```

---

## Aula 1.8 - Null e Undefined

### O que é `null`?

`null` é um valor que representa a **ausência de um valor ou objeto**. Quando uma variável é definida como `null`, isso significa que ela não possui nenhum valor associado a ela:

```javascript
const pessoa = null;
```

Nesse caso, a variável `pessoa` foi criada, mas não está associada a nenhum objeto.

### O que é `undefined`?

`undefined` é um tipo que indica que uma variável foi **declarada, mas não foi atribuída** a nenhum valor. Isso significa que a variável existe, mas não tem um valor definido:

```javascript
let texto;
console.log(texto); // Isso irá imprimir 'undefined'
```

Aqui, a variável `texto` foi declarada, mas não foi inicializada, resultando em um valor `undefined`.

### Diferenças entre `null` e `undefined`

- **`null`:** representa a ausência de valor. É um valor intencionalmente atribuído a uma variável.
- **`undefined`:** indica que uma variável foi declarada mas não inicializada. É um estado de não definição.

Uma analogia ajuda a entender a diferença:

- **`undefined`:** não existe nada, como um rolo de papel que não está lá.
- **`null`:** existe algo, mas está vazio, como um rolo de papel que acabou.

### Exemplos de uso

**Acessando propriedades de objetos:**

```javascript
const pessoa = {};
console.log(pessoa.nome); // undefined, pois 'nome' não foi definido
```

**Tentando acessar métodos de uma variável `undefined`:**

```javascript
let idade;
console.log(idade.toString()); // Erro: não pode ler a propriedade toString de undefined
```

**Tentando acessar métodos de uma variável `null`:**

```javascript
const cachorro = null;
console.log(cachorro.toString()); // Erro: não pode ler a propriedade toString de null
```

### Conclusão

Entender a diferença entre `null` e `undefined` é fundamental para evitar erros no código. `null` é um valor que você define, enquanto `undefined` é um estado de não definição.

### Try it out

**Exemplo 1 — Criando uma variável `null`:**

```javascript
const pessoa = null;
console.log(pessoa); // null
```

**Exemplo 2 — Acessando uma propriedade não definida:**

```javascript
const carro = {};
console.log(carro.modelo); // undefined
```

**Exemplo 3 — Acessando método de uma variável `undefined`:**

```javascript
let idade;
console.log(idade.toString()); // Erro: não pode ler a propriedade toString de undefined
```

---

## Aula 1.9 - Booleans

![Valores verdadeiros e falsos em JavaScript](booleans.png)

### Valores verdadeiros em JavaScript

No JavaScript, diversos valores são considerados verdadeiros:

**Booleano `true`:** o valor booleano verdadeiro.

**Números diferentes de zero:** qualquer número que não seja zero é considerado verdadeiro.

```javascript
if (1) {
    console.log('É verdade');
}
```

**Strings não vazias:** qualquer string com valor é verdadeira.

```javascript
if ('texto') {
    console.log('É verdade');
}
```

**Arrays:** mesmo que estejam vazios, arrays são instâncias e, portanto, são verdadeiros.

```javascript
if ([]) {
    console.log('É verdade');
}
```

**Objetos:** assim como os arrays, objetos são considerados verdadeiros, mesmo que não tenham atributos.

```javascript
if ({}) {
    console.log('É verdade');
}
```

### Valores falsos em JavaScript

**Booleano `false`:** o valor booleano falso.

**Número zero:** o número zero é considerado falso.

```javascript
if (0) {
    console.log('Não vai cair aqui');
}
```

**String vazia:** uma string sem conteúdo é falsa.

```javascript
if ('') {
    console.log('Não vai cair aqui');
}
```

**Arrays e objetos nulos:** arrays e objetos que não têm valor são considerados falsos.

```javascript
if (null) {
    console.log('Não vai cair aqui');
}
```

**Undefined:** um valor que não foi definido também é falso.

```javascript
let x;
if (x) {
    console.log('Não vai cair aqui');
}
```

### Conclusão

O JavaScript trata automaticamente a avaliação de valores em condicionais, permitindo escrever códigos mais concisos e eficientes. Aproveite para experimentar com diferentes valores e ver como eles se comportam nas condicionais.

### Try it out

**Exemplo 1 — Número verdadeiro e número falso:**

```javascript
if (1) {
    console.log('É verdade');
}

if (0) {
    console.log('Não vai cair aqui');
}
```

**Exemplo 2 — String vazia é falsa:**

```javascript
const texto = '';

if (!texto) {
    console.log('String vazia é falsa');
}
```

**Exemplo 3 — Objeto nulo é falso:**

```javascript
const obj = null;

if (!obj) {
    console.log('Objeto nulo é falso');
}
```

### Desafio

**Objetivo:** consolidar a Aula 1.9 (Booleans) com operadores lógicos.

**Entrada:** uma linha com `idade permissao`:

- `idade`: inteiro
- `permissao`: `true` ou `false` (texto)

**Regra:** imprima `PERMITIDO` se `idade >= 18` **E** `permissao` for `true`; caso contrário, `NEGADO`.

**Entrada:**

```text
18 true
```

**Saída:**

```text
PERMITIDO
```

**Entrada:**

```text
25 false
```

**Saída:**

```text
NEGADO
```

**Solução:**

```javascript
const [idadeRaw, permissaoRaw] = readLine().split(' ');
const idade = Number(idadeRaw);
const permissao = permissaoRaw === 'true';

if (idade >= 18 && permissao) {
  console.log("PERMITIDO");
} else {
  console.log("NEGADO");
}
```

---

## Aula 1.10 - Functions

### Função padrão (normal)

Uma função pode ser definida da seguinte forma:

```javascript
function olaMundo() {
    console.log('Olá Mundo');
}

olaMundo(); // Executa a função
```

### Arrow function

As arrow functions são uma forma mais concisa de escrever funções:

```javascript
const olaMundo = () => {
    console.log('Olá Mundo');
};

olaMundo(); // Executa a função
```

### Funções anônimas

Também é possível criar funções anônimas, que não têm nome:

```javascript
const olaMundo = function() {
    console.log('Olá Mundo');
};

olaMundo(); // Executa a função
```

### Parâmetros e retorno

As funções podem receber parâmetros e retornar valores:

```javascript
function cumprimentar(nome) {
    return `Olá ${nome}, bem-vindo ao JavaScript!`;
}

console.log(cumprimentar('Will')); // Olá Will, bem-vindo ao JavaScript!
```

### Boas práticas

- Escolha um estilo de função (normal ou arrow) e mantenha consistência no seu código.
- Evite misturar diferentes estilos de função, pois isso pode tornar o código confuso.

### Try it out

**Exemplo 1 — Função com parâmetros:**

```javascript
function cumprimentar(nome) {
    return `Olá ${nome}, bem-vindo ao JavaScript!`;
}

console.log(cumprimentar('Maria')); // Olá Maria, bem-vindo ao JavaScript!
```

**Exemplo 2 — Arrow function:**

```javascript
const soma = (a, b) => a + b;
console.log(soma(5, 3)); // 8
```

**Exemplo 3 — Função anônima:**

```javascript
const multiplicar = function(a, b) {
    return a * b;
};
console.log(multiplicar(4, 2)); // 8
```

### Desafio

**Objetivo:** consolidar a Aula 1.10 (Functions) implementando e usando uma função.

**O que implementar:** função `ehPar(n)` que retorna `true` se `n` for par e `false` caso contrário.

**Entrada:** um inteiro `n`.

**Saída:** `PAR` ou `IMPAR`, conforme o retorno de `ehPar(n)`.

**Entrada:**

```text
7
```

**Saída:**

```text
IMPAR
```

> `0` é par. Números negativos também podem ser pares/ímpares (`-3` → `IMPAR`).

**Solução:**

```javascript
function ehPar(n) {
  // retorna true se n for par
  return n % 2 === 0;
}

const n = Number(readLine());
console.log(ehPar(n) ? "PAR" : "IMPAR");
```

**O que foi feito:**

- **`ehPar(n)`:** usa o operador `%` (módulo) para calcular o resto da divisão de `n` por 2. Se o resto for `0`, o número é par, então a expressão `n % 2 === 0` retorna `true`; caso contrário, retorna `false`.
- **Impressão do resultado:** chama `ehPar(n)` e, com o operador ternário (`condição ? valorSeVerdadeiro : valorSeFalso`), escolhe imprimir `"PAR"` ou `"IMPAR"`.

**Teste com o exemplo:**

Entrada `7` → `ehPar(7)` → `7 % 2 === 0` → `1 === 0` → `false` → saída: `IMPAR` ✅

---

## Aula 1.11 - Explicação do Exercício

### Estrutura do projeto

Após baixar o projeto do Moodle, você encontrará um arquivo `README` que descreve como a calculadora deve funcionar. A função principal a ser implementada é `calcular`, que recebe dois parâmetros:

- **`operacao`:** uma string que indica a operação (`soma`, `subtracao`, `multiplicacao`, `divisao`).
- **`valores`:** um array de números que a calculadora processará.

### Exemplo de uso da função

```javascript
calcular('soma', [3, 4]);            // deve retornar 7
calcular('subtracao', [5, 2]);       // deve retornar 3
calcular('multiplicacao', [10, 3]);  // deve retornar 30
calcular('divisao', [12, 4]);        // deve retornar 3
calcular('invalidacao', [1, 2]);     // deve retornar 'operação inválida'
```

### Implementação da função

Implemente a função `calcular` no arquivo designado. **Não altere os arquivos de teste**, pois eles já estão prontos para verificar se sua implementação está correta. A função deve tratar operações inválidas e retornar a string `'operação inválida'` quando necessário.

### Instalação de dependências

Antes de rodar os testes, instale as dependências do projeto:

```bash
npm install
```

Esse comando deve ser executado na raiz do projeto e irá baixar todas as bibliotecas necessárias.

### Executando os testes

Para rodar os testes, utilize:

```bash
npm test
```

Os testes verificarão se sua implementação está correta. Se algum teste falhar, revise sua função e faça os ajustes necessários.

### Dicas de debugging

Caso você encontre o erro `NaN` (Not a Number), isso indica que algum valor passado para a operação não é um número válido. Utilize `console.log` para depurar e verificar os valores recebidos pela função:

```javascript
console.log(operacao);
console.log(valores);
```

### Try it out

**Exemplo 1 — Esqueleto da função:**

```javascript
function calcular(operacao, valores) {
    // Sua implementação aqui
}

console.log(calcular('soma', [3, 4])); // deve retornar 7
```

**Exemplo 2 — Testando a função:**

```javascript
console.log(calcular('multiplicacao', [10, 3])); // deve retornar 30
```

**Exemplo 3 — Verificando operações inválidas:**

```javascript
console.log(calcular('invalido', [1, 2])); // deve retornar 'operação inválida'
```

---

## Projeto - Calculadora em JS

Vamos fazer uma calculadora básica com JavaScript, usando o que vimos até agora em aula.

### Requisitos

A calculadora deve ter uma função chamada `calcular`, que recebe **2 parâmetros**:

- **`operacao`:** um valor usado para saber qual operação a calculadora deve fazer.
- **`valores`:** um array de números que a calculadora vai processar.

Essa função deve retornar o valor calculado e, caso o usuário passe uma operação inválida, deve retornar a string `"OPERACAO_INVALIDA"`.

### Exemplo de utilização da função

```javascript
const tresMaisQuatro = calcular("soma", [3, 4]);
console.log(tresMaisQuatro); // 7

const cincoMenosDoisMenosUm = calcular("subtracao", [5, 2, 1]);
console.log(cincoMenosDoisMenosUm); // 2

const operacaoInvalida = calcular("ma oe", [1, 2, 3]);
console.log(operacaoInvalida); // "OPERACAO_INVALIDA"
```

> O array de valores pode ter mais de dois números — a operação é aplicada em sequência, da esquerda para a direita (`5 - 2 - 1 = 2`).