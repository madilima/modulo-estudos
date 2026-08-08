# JavaScript - Aula 02 - Módulos, Callbacks e NPM

> Como dividir o código em módulos: `package.json`, exports e imports (nomeados, padrão e renomeados), funções de callback, o gerenciador de pacotes NPM, configuração com Babel, testes com Jest e o exercício do SuperArray.

---

## Aula 2.1 - Introdução a Módulos em JS

### O que são módulos em JavaScript?

Os módulos em JavaScript são uma maneira de dividir o código em partes menores e mais gerenciáveis dentro de uma aplicação. Isso é crucial para manter a organização e a legibilidade do código, especialmente em projetos maiores.

### Por que usar módulos?

- **Organização:** módulos permitem separar diferentes funcionalidades em arquivos distintos.
- **Reutilização:** é possível reutilizar módulos em diferentes partes da aplicação ou em projetos diferentes.
- **Colaboração:** facilita o trabalho em equipe, pois diferentes desenvolvedores podem trabalhar em módulos diferentes sem conflitos.

### História dos módulos em JavaScript

Inicialmente, JavaScript foi projetado como uma linguagem de script para pequenas execuções, mas com o crescimento das aplicações surgiu a necessidade de um sistema de módulos.

- **CommonJS:** implementado no Node.js, permite a criação de módulos que podem ser utilizados em aplicações de back-end.
- **ES-Módulos:** desenvolvido para padronizar a forma de trabalhar com módulos em navegadores, permitindo que o código JavaScript seja mais consistente e interoperável.

### Como funciona?

Ao trabalhar com **ES-Módulos**, você pode importar e exportar funcionalidades entre diferentes arquivos, facilitando a estruturação do código. No Node.js, o padrão é o **CommonJS**, mas é possível configurar o projeto para usar ES-Módulos.

### Try it out

**Exemplo de uso de ES-Módulos:**

```javascript
// arquivo math.js
export function soma(a, b) {
    return a + b;
}
```

```javascript
// arquivo app.js
import { soma } from './math.js';
console.log(soma(5, 3)); // Saída: 8
```

---

## Aula 2.2 - Configuração Básica para Trabalhar com Módulos no Node

### O que é o `package.json`?

O arquivo `package.json` é um arquivo de configuração essencial para qualquer projeto Node.js. Ele é um arquivo no formato JSON que contém informações sobre o projeto, como:

- Nome do projeto
- Dependências
- Scripts para automação

Vamos focar na configuração necessária para trabalhar com **ESModules**.

### Criando o `package.json`

1. No seu editor de código (ex: VS Code), crie um novo arquivo chamado `package.json`.
2. Como o arquivo é no formato JSON, ele deve ser um objeto. O VS Code já sugere a estrutura básica ao criar o arquivo.

### Estrutura do `package.json`

Adicione a seguinte propriedade ao seu `package.json` para configurar o uso de ESModules:

```json
{
  "type": "module"
}
```

A propriedade `type` definida como `module` informa ao Node.js que queremos usar o formato ESModules.

### Executando o código

Após criar e salvar o arquivo `package.json`, você pode rodar seu arquivo JavaScript normalmente. No entanto, ao executar, pode aparecer um aviso informando que o suporte para ES-Módulos é experimental. Isso significa que o Node.js ainda não recomenda o uso desse formato em produção, mas é suficiente para nossos propósitos de aprendizado.

### Conclusão

Com essa configuração, você está pronto para começar a trabalhar com módulos no seu projeto Node.js. Na próxima aula, vamos explorar como criar e utilizar módulos efetivamente.

### Try it out

Siga os passos abaixo para praticar:

1. Crie um arquivo `package.json` com a configuração mencionada.
2. Crie um arquivo JavaScript simples e utilize a sintaxe de importação de módulos.
3. Execute o arquivo JavaScript usando o Node.js para ver como funciona a importação.

**Exemplo 1 — `package.json`:**

```json
{
  "type": "module"
}
```

**Exemplo 2 — Módulo exportado e importado:**

```javascript
// saudacao.js
export function ola() {
    console.log('Hello, World!');
}
```

```javascript
// main.js
import { ola } from './saudacao.js';
ola();
```

**Exemplo 3 — Executando:**

```bash
node main.js
```

---

## Aula 2.3 - Introdução a Exports/Imports

### Exportações nomeadas

As exportações nomeadas permitem exportar variáveis, funções ou objetos com o nome que foram declarados. Existem duas maneiras de realizar uma exportação nomeada:

**1. Exportação direta** — usando a palavra `export` na frente da declaração:

```javascript
export const will = 12;
```

**2. Exportação após a declaração** — usando chaves:

```javascript
const will = 12;
export { will };
```

Ambas as formas exportam a variável `will` com o nome que foi declarado. É possível exportar múltiplas variáveis nomeadas no mesmo arquivo:

```javascript
const will = 12;
const gus = 'Gustavo';
export { will, gus };
```

### Importações nomeadas

Para importar variáveis nomeadas, use a palavra `import` e abra chaves:

```javascript
import { will, gus } from './alunos.js';
```

Lembre-se de incluir a extensão `.js` ao importar. Também é possível importar apenas uma variável:

```javascript
import { will } from './alunos.js';
```

### Exportação padrão

A exportação padrão (`export default`) permite exportar um único valor sem nome. Pode ser feita diretamente:

```javascript
export default 'William Cardoso';
```

Ou após a declaração:

```javascript
const u = 'William Cardoso';
export default u;
```

Para importar um valor padrão, **não** se usam chaves:

```javascript
import aluno from './alunos.js';
```

### Misturando exportações

É possível misturar exportações nomeadas e padrão em um mesmo arquivo:

```javascript
export const will = 12;
export default 'William Cardoso';
```

E para importar ambos:

```javascript
import aluno, { will } from './alunos.js';
```

### Exportações e importações renomeadas

É possível renomear variáveis durante a exportação e a importação:

**Exportação renomeada:**

```javascript
export { will as William };
```

**Importação renomeada:**

```javascript
import { William } from './alunos.js';
```

### Conclusão

As exportações nomeadas permitem múltiplas exportações em um arquivo, enquanto a exportação padrão é única. A renomeação é útil para evitar conflitos de nomes com variáveis locais.

### Try it out

**Exemplo de exportação e importação:**

```javascript
// alunos.js
export const will = 12;
export const gus = 'Gustavo';
export default 'William Cardoso';
```

```javascript
// aula.js
import aluno, { will, gus } from './alunos.js';

console.log(will);  // 12
console.log(gus);   // Gustavo
console.log(aluno); // William Cardoso
```

---

## Aula 2.4 - Callback

### O que é callback?

**Callback** é o conceito de passar uma função como parâmetro para outra função, permitindo que a função externa execute a função interna em um determinado momento. Isso é fundamental para entender a flexibilidade do JavaScript.

### Exemplo prático

Suponha que temos uma função chamada `repetir` que repete uma ação um certo número de vezes:

```javascript
function repetir(vezes, callback) {
    for (let i = 0; i < vezes; i++) {
        callback();
    }
}

function imprimir() {
    console.log('Estou repetindo!');
}

repetir(5, imprimir);
```

**Analisando o exemplo:**

- A função `repetir` recebe dois parâmetros: `vezes` (número de repetições) e `callback` (a função a ser chamada).
- Dentro de `repetir`, usamos um laço para chamar a função `callback` o número de vezes especificado.
- A função `imprimir` é passada como argumento para `repetir`, que a executa cinco vezes, resultando em cinco mensagens no console.

### Passando diferentes funções

Podemos criar diferentes funções e passá-las como callbacks:

```javascript
function dizerOla() {
    console.log('Olá!');
}

repetir(3, dizerOla);
```

### Combinando funções

Podemos combinar funções para realizar tarefas mais complexas. Por exemplo, para saber qual iteração está sendo executada:

```javascript
function escreverIteracao(iteracao) {
    console.log('Iteração: ' + iteracao);
}

function repetirComIteracao(vezes, callback) {
    for (let i = 0; i < vezes; i++) {
        callback(i);
    }
}

repetirComIteracao(4, escreverIteracao);
```

### Try it out

**Exemplo 1 — Repetir mensagem:**

```javascript
function repetir(vezes, callback) {
    for (let i = 0; i < vezes; i++) {
        callback();
    }
}

function imprimir() {
    console.log('Estou repetindo!');
}

repetir(5, imprimir);
```

**Exemplo 2 — Repetir saudações:**

```javascript
function dizerOla() {
    console.log('Olá!');
}

repetir(3, dizerOla);
```

**Exemplo 3 — Repetir iterações:**

```javascript
function escreverIteracao(iteracao) {
    console.log('Iteração: ' + iteracao);
}

function repetirComIteracao(vezes, callback) {
    for (let i = 0; i < vezes; i++) {
        callback(i);
    }
}

repetirComIteracao(4, escreverIteracao);
```

---

## Aula 2.5 - NPM

### O que é o NPM?

O **NPM** (Node Package Manager) é o maior gerenciador de pacotes para código JavaScript. Ele facilita o compartilhamento e a gestão de dependências entre projetos.

### Por que usar o NPM?

Sem o NPM, ao precisar de funções de bibliotecas externas, seria necessário baixar o código manualmente e copiá-lo para o projeto. Com o NPM, você instala pacotes com um simples comando, evitando copiar e colar código.

### Como funciona o NPM?

O NPM possui uma interface de linha de comando (**CLI**) que permite instalar pacotes e gerenciar dependências. Ao executar um comando como `npm install nome-do-pacote`, o NPM:

1. Busca o pacote no registro.
2. Faz o download e instala o código no seu projeto.
3. Atualiza o arquivo `package.json` para incluir a nova dependência.

### Exemplo prático: instalando a biblioteca MathJS

1. Abra o terminal na pasta do seu projeto.
2. Execute o comando:

```bash
npm install mathjs
```

O NPM criará uma pasta chamada `node_modules`, onde armazenará o código da biblioteca e suas dependências, e o arquivo `package.json` será atualizado com a nova dependência.

### Estrutura do projeto após a instalação

- **`node_modules`:** pasta que contém o código das dependências.
- **`package.json`:** arquivo que lista as dependências do projeto.
- **`package-lock.json`:** detalha as versões exatas das dependências instaladas, incluindo as sub-dependências.

### Importando e utilizando a biblioteca

Para usar a biblioteca instalada, importe-a no seu código JavaScript:

```javascript
import { sum } from 'mathjs';

const resultado = sum(1, 2);
console.log(resultado);
```

### Try it out

**Exemplo 1 — Criando um projeto e instalando uma biblioteca:**

```bash
mkdir meu-projeto
cd meu-projeto
npm init -y
npm install mathjs
```

**Exemplo 2 — Usando a biblioteca instalada:**

```javascript
import { sum } from 'mathjs';

const resultado = sum(5, 10);
console.log(`Resultado da soma: ${resultado}`);
```

**Exemplo 3 — Instalando múltiplas dependências:**

```bash
npm install axios express
```

---

## Aula 2.6 - Babel + Config do Projeto

### Introdução ao Babel

O **Babel** é um compilador de JavaScript que permite utilizar funcionalidades novas da linguagem, transpilando o código para uma versão mais antiga, suportada em diversas plataformas. Isso garante que o código funcione de maneira uniforme em diferentes ambientes.

### Estrutura do projeto

Nesta aula, vamos explorar a configuração do projeto utilizando o Babel. Estes são os principais arquivos e configurações que você deve conhecer.

#### `package.json`

O arquivo `package.json` ganha duas novas seções importantes:

- **`scripts`:** onde você define comandos que podem ser executados com `npm run`.
- **`devDependencies`:** dependências necessárias apenas durante o desenvolvimento, não incluídas na versão de produção do aplicativo.

**Exemplo de `devDependencies`:**

```json
"devDependencies": {
  "@babel/core": "^7.0.0",
  "@babel/cli": "^7.0.0",
  "@babel/preset-env": "^7.0.0",
  "@babel/node": "^7.0.0"
}
```

#### `.babelrc`

O arquivo de configuração do Babel, chamado `.babelrc`, contém os *presets* que o Babel deve usar para transpilar o código. Um exemplo de configuração básica:

```json
{
  "presets": ["@babel/preset-env"]
}
```

#### Scripts no `package.json`

Os scripts no `package.json` permitem automatizar processos. Por exemplo, você pode criar um script para rodar o projeto:

```json
"scripts": {
  "start": "babel-node index.js"
}
```

Para executar o script, utilize o comando:

```bash
npm run start
```

### Executando o projeto

Após configurar o Babel e instalar as dependências, você pode rodar seu projeto com:

```bash
npm run start
```

Isso executará o arquivo `index.js` utilizando o Babel.

### Importando e exportando módulos

Com o Babel, você pode importar e exportar módulos sem precisar se preocupar com a extensão do arquivo ou com a mensagem de módulo experimental. Por exemplo:

```javascript
// index.js
import { olaComBabel } from './ola';

console.log(olaComBabel());
```

### Try it out

**Exemplo 1 — Módulo importado com Babel:**

```javascript
// ola.js
export function olaComBabel() {
    return 'Rodando com Babel';
}
```

```javascript
// index.js
import { olaComBabel } from './ola';

console.log(olaComBabel()); // Saída: Rodando com Babel
```

**Exemplo 2 — Configuração do Babel (`.babelrc`):**

```json
{
  "presets": ["@babel/preset-env"]
}
```

**Exemplo 3 — Instalando as dependências e executando:**

```bash
npm install --save-dev @babel/core @babel/cli @babel/preset-env @babel/node
```

```bash
npm run start
```

---

## Aula 2.7 - Testes com Jest

### Introdução aos testes em JavaScript

O JavaScript, apesar de ser uma linguagem de script, permite a realização de testes, e é importante cultivar essa prática também no front-end. Para isso, utilizaremos o **Jest**, um framework de testes para JavaScript.

### Instalando o Jest

Para instalar o Jest, utilizaremos o NPM. Execute o seguinte comando no terminal:

```bash
npm install --save-dev jest
```

Isso adicionará o Jest como uma dependência de desenvolvimento no seu projeto.

### Configurando o script de teste

Após a instalação, precisamos criar um script no arquivo `package.json` para executar os testes. Adicione o seguinte código na seção `scripts`:

```json
"scripts": {
  "test": "jest"
}
```

Agora você pode rodar os testes com o comando:

```bash
npm run test
```

### Estrutura de arquivos de teste

O Jest procura arquivos de teste em uma pasta específica. Crie uma pasta chamada `__tests__` no diretório raiz do seu projeto. Dentro dela, crie um arquivo de teste com o sufixo `.test.js`, como por exemplo `helloWorld.test.js`.

### Criando um teste

Para criar um teste, utilize a função `it` do Jest:

```javascript
it('should add two numbers', () => {
  const expectedValue = 7;
  const calculatedValue = 7;
  expect(calculatedValue).toBe(expectedValue);
});
```

Neste exemplo, estamos testando se o valor calculado é igual ao valor esperado.

### Comparando objetos

Ao comparar objetos, utilize `toEqual` em vez de `toBe`: `toBe` compara referências, enquanto `toEqual` compara os valores dos objetos.

```javascript
it('should compare two objects', () => {
  const obj1 = { name: 'Will' };
  const obj2 = { name: 'Will' };
  expect(obj1).toEqual(obj2);
});
```

### Agrupando testes com `describe`

Para organizar os testes, use `describe` para agrupar testes relacionados:

```javascript
describe('Calculator', () => {
  it('should add two numbers', () => {
    // teste de soma
  });

  it('should subtract two numbers', () => {
    // teste de subtração
  });
});
```

### Try it out

**Exemplo 1 — Código a ser testado:**

```javascript
// calculadora.js
function calculadora(x, y, operacao) {
  switch (operacao) {
    case 'somar': return x + y;
    case 'subtrair': return x - y;
    case 'multiplicar': return x * y;
    case 'dividir': return x / y;
    default: return 'Operação inválida';
  }
}

module.exports = calculadora;
```

**Exemplo 2 — Arquivo de teste:**

```javascript
// calculadora.test.js
const calculadora = require('./calculadora');

describe('Calculadora', () => {
  it('deve somar 2 e 5 e retornar 7', () => {
    expect(calculadora(2, 5, 'somar')).toBe(7);
  });

  it('deve subtrair 10 e 2 e retornar 8', () => {
    expect(calculadora(10, 2, 'subtrair')).toBe(8);
  });
});
```

**Exemplo 3 — Rodando os testes:**

```bash
npm run test
```

---

## Aula 2.8 - Explicação do Exercício

### Objetivos do exercício

- Reimplementar métodos do array do JavaScript, como `push`, `map`, `filter`, entre outros.
- Não utilizar métodos nativos do array, apenas loops e estruturas já aprendidas.
- Reutilizar os métodos que você desenvolver ao longo do exercício.

### Estrutura do projeto

1. **Clone o repositório:** siga o mesmo procedimento que você já conhece para clonar o projeto.
2. **Instale as dependências:** execute o comando abaixo para instalar as dependências necessárias:

```bash
npm install
```

3. **Estrutura de arquivos:** dentro da pasta `src` você encontrará o arquivo `superarray.js`, onde irá implementar suas funções.

### Implementação dos métodos

Você deverá implementar os seguintes métodos:

- `push`
- `pop`
- `map`
- `filter`
- `reduce`
- `find`

**Exemplo de estrutura do método `push`:**

```javascript
class SuperArray {
    constructor(itens = []) {
        this.itens = itens;
    }

    push(elemento) {
        // lógica para adicionar elemento
    }
}
```

### Testes

- Os testes devem ser desenvolvidos na pasta de testes, utilizando o Jest.
- Você pode usar o JSON de instrutores como base para os testes, que já está importado.

**Dica:** utilize a função `beforeEach` do Jest para instanciar o `SuperArray` antes de cada teste:

```javascript
beforeEach(() => {
    instrutores = new SuperArray(arrayDeInstrutores);
});
```

### Desenvolvimento Orientado a Testes (TDD)

Uma abordagem recomendada é o **TDD** (Test Driven Development), no qual você:

1. Escreve o teste primeiro.
2. Implementa a funcionalidade.
3. Roda os testes para garantir que tudo funcione conforme esperado.

### Try it out

**Exemplo 1 — Implementando o `push`:**

```javascript
class SuperArray {
    constructor(itens = []) {
        this.itens = itens;
    }

    push(elemento) {
        this.itens[this.itens.length] = elemento;
    }
}

const meuArray = new SuperArray();
meuArray.push(10);
console.log(meuArray.itens); // [10]
```

**Exemplo 2 — Testando o `push` com Jest:**

```javascript
const SuperArray = require('./superarray');

describe('SuperArray', () => {
    let instrutores;

    beforeEach(() => {
        instrutores = new SuperArray([{ nome: 'Instrutor 1' }, { nome: 'Instrutor 2' }]);
    });

    test('deve adicionar um instrutor', () => {
        instrutores.push({ nome: 'Instrutor 3' });
        expect(instrutores.itens.length).toBe(3);
    });
});
```
