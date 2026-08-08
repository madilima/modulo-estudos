# JavaScript - Aula 03 - Programação Funcional

> Introdução ao paradigma funcional em JavaScript: diferenças em relação à orientação a objetos, funções de alta ordem, funções puras, imutabilidade e um exercício com `filter`, `map` e `reduce`.

---

## Aula 3.1 - Introdução à Programação Funcional

### O que é programação funcional?

A **programação funcional** é um paradigma que se concentra em funções e suas interações. Ao contrário da orientação a objetos, que utiliza classes e objetos, a programação funcional utiliza funções como elementos centrais.

![Uma função recebe um input x e devolve um output f(x)](programacaofuncional.png)

### Diferença entre programação funcional e orientação a objetos

**Orientação a objetos:**

- Utiliza classes e objetos.
- Foca em atributos e comportamentos.
- Exemplo: várias classes se comunicando entre si.

**Programação funcional:**

- Baseia-se em funções.
- Cada função recebe um *input* e retorna um *output*.
- Exemplo: uma função pode chamar outra função, permitindo composições.

### Conceitos importantes

Nesta aula, vamos focar em dois conceitos fundamentais da programação funcional:

- **Mutabilidade:** refere-se à capacidade de um objeto ou variável de ser alterado após sua criação. Na programação funcional, é preferível trabalhar com dados **imutáveis**.
- **Funções de alta ordem:** funções que podem receber outras funções como argumentos ou retornar funções como resultado.

### Conclusão

A programação funcional é uma abordagem poderosa que pode facilitar a resolução de problemas complexos, especialmente em JavaScript e React. É importante praticar essa forma de pensar para ter sucesso nos exercícios propostos.

### Try it out

**Exemplo 1 — Função simples:**

```javascript
function soma(a, b) {
    return a + b;
}

console.log(soma(5, 3)); // Saída: 8
```

**Exemplo 2 — Função de alta ordem:**

```javascript
function aplicarOperacao(operacao, a, b) {
    return operacao(a, b);
}

const resultado = aplicarOperacao(soma, 5, 3);
console.log(resultado); // Saída: 8
```

**Exemplo 3 — Imutabilidade:**

```javascript
const numeros = [1, 2, 3];
const numerosImutaveis = [...numeros, 4];

console.log(numerosImutaveis); // Saída: [1, 2, 3, 4]
console.log(numeros);          // Saída: [1, 2, 3]
```

---

## Aula 3.2 - Funções Puras

### O que são funções puras?

Uma **função pura** é uma função que, para as mesmas entradas, sempre retorna as mesmas saídas e não possui efeitos colaterais. Isso significa que ela não depende de valores externos e não altera nenhum estado fora do seu escopo.

### Exemplo de função impura

Vamos considerar uma função que adiciona itens a um carrinho de compras:

```javascript
let itens = [];

function adicionarAoCarrinho(item) {
    itens.push(item);
    console.log(itens);
}

adicionarAoCarrinho('feijão');
```

**Problemas com funções impuras:**

- **Dependência de estado externo:** a função `adicionarAoCarrinho` depende do array `itens`, que está fora do seu escopo. Se `itens` não existir, a função falha.
- **Resultados variáveis:** ao chamar a função várias vezes com a mesma entrada, o resultado pode ser diferente, pois o estado do array é alterado:

```javascript
adicionarAoCarrinho('feijão'); // ['feijão']
adicionarAoCarrinho('feijão'); // ['feijão', 'feijão']
```

### Exemplo de função pura

Agora, vamos implementar uma função pura:

```javascript
function adicionarAoCarrinho(carrinho, item) {
    return [...carrinho, item];
}

const carrinhoInicial = [];
const carrinhoAtualizado = adicionarAoCarrinho(carrinhoInicial, 'feijão');

console.log(carrinhoInicial);    // []
console.log(carrinhoAtualizado); // ['feijão']
```

### Vantagens das funções puras

- **Imutabilidade:** a função não altera o estado do carrinho inicial, criando um novo array.
- **Previsibilidade:** para a mesma entrada, sempre haverá a mesma saída.

### Conclusão

Funções puras são fundamentais na programação funcional, pois garantem que o código seja mais previsível e fácil de testar. Na próxima aula, abordaremos o conceito de imutabilidade.

### Try it out

**Exemplo — Comparando função pura e impura:**

```javascript
// Impura: altera o array original
const carrinho = [];

function adicionarImpuro(item) {
    carrinho.push(item);
    return carrinho;
}

// Pura: devolve um novo array
function adicionarPuro(carrinho, item) {
    return [...carrinho, item];
}

const original = ['arroz'];
const novo = adicionarPuro(original, 'feijão');

console.log(original.length); // 1
console.log(novo.length);     // 2
```

---

## Aula 3.3 - Imutabilidade

### O que é imutabilidade?

A **imutabilidade** é um conceito fundamental na programação funcional que afirma que, uma vez que um valor é criado, ele não deve ser modificado. Isso significa que, em vez de alterar o valor de uma variável ou objeto, devemos criar uma cópia e modificar essa cópia.

### Por que usar imutabilidade?

Usar imutabilidade traz várias vantagens:

- **Facilidade de rastreamento:** é mais fácil entender o fluxo do código e identificar onde as mudanças ocorrem.
- **Menos bugs:** reduz a chance de efeitos colaterais indesejados, já que os dados não são alterados diretamente.
- **Melhor manutenção:** o código se torna mais previsível e fácil de manter.

### Exemplo de uso incorreto

Vamos considerar um exemplo em que um objeto `herói` é modificado diretamente:

```javascript
let herói = { nome: 'Capitão América', grupo: 'Vingadores' };

// Modificando o objeto diretamente
herói.nome = 'Pantera Negra';
console.log(herói); // { nome: 'Pantera Negra', grupo: 'Vingadores' }
```

Ao modificar diretamente o objeto `herói`, perdemos o histórico do nome original e não conseguimos rastrear mudanças futuras.

### Exemplo de uso correto

Agora, vamos ver como aplicar a imutabilidade corretamente:

```javascript
const herói = { nome: 'Capitão América', grupo: 'Vingadores' };

// Criando um novo objeto com base no original
const outroHerói = { ...herói, nome: 'Pantera Negra' };

console.log(herói);      // { nome: 'Capitão América', grupo: 'Vingadores' }
console.log(outroHerói); // { nome: 'Pantera Negra', grupo: 'Vingadores' }
```

Aqui usamos o **operador spread** (`...`) para criar uma cópia do objeto `herói`, alterando apenas o nome. Assim, mantemos o objeto original intacto.

### Boas práticas

- Sempre que possível, use `const` para declarar variáveis, pois isso ajuda a garantir a imutabilidade.
- Utilize `let` apenas quando necessário, pois isso pode levar a mudanças indesejadas nos valores.

### Try it out

**Exemplo 1 — Copiando e alterando um objeto:**

```javascript
const herói = { nome: 'Capitão América', grupo: 'Vingadores' };
const outroHerói = { ...herói, nome: 'Pantera Negra' };

console.log(herói.nome);      // Capitão América
console.log(outroHerói.nome); // Pantera Negra
```

**Exemplo 2 — Copiando e alterando um array:**

```javascript
const herois = ['Capitão América', 'Homem de Ferro'];
const novosHerois = [...herois, 'Pantera Negra'];

console.log(herois);      // ['Capitão América', 'Homem de Ferro']
console.log(novosHerois); // ['Capitão América', 'Homem de Ferro', 'Pantera Negra']
```

---

## Exercício - Pares, Dobrados e Soma

### Objetivo

Consolidar as Aulas 3.1–3.3 usando `filter` / `map` / `reduce` (ou equivalentes), preferindo não mutar o array original.

### Entrada

- Inteiro `N`
- Linha com `N` inteiros

### Saída

Três linhas:

1. Quantidade de pares
2. Valores dobrados, separados por espaço
3. Soma total dos valores originais

### Exemplo

**Entrada:**

```text
4
1 2 3 4
```

**Saída:**

```text
2
2 4 6 8
10
```

### Solução

```javascript
const n = Number(readLine());
const valores = readLine().split(' ').map(Number);

// 1) quantidade de pares
const qtdPares = valores.filter(v => v % 2 === 0).length;

// 2) valores dobrados separados por espaço
const dobrados = valores.map(v => v * 2);

// 3) soma total dos valores originais
const somaTotal = valores.reduce((acc, v) => acc + v, 0);

console.log(qtdPares);
console.log(dobrados.join(' '));
console.log(somaTotal);
```

### Explicação

#### Leitura da entrada

```javascript
const n = Number(readLine());
const valores = readLine().split(' ').map(Number);
```

- `readLine()` lê a primeira linha (o `N`) e `Number(...)` converte de texto para número. Na prática esse `n` nem é usado no processamento — ele só indica quantos valores virão na próxima linha.
- A segunda `readLine()` lê a linha com os números, `.split(' ')` quebra a string em um array de strings usando o espaço como separador (ex: `"1 2 3 4"` → `["1","2","3","4"]`), e `.map(Number)` converte cada string em número (`["1","2","3","4"]` → `[1,2,3,4]`).

#### 1) Quantidade de pares — `filter`

```javascript
const qtdPares = valores.filter(v => v % 2 === 0).length;
```

- `filter` percorre o array e mantém apenas os elementos para os quais a função passada retorna `true`.
- `v % 2 === 0` é `true` quando `v` é par (resto da divisão por 2 é zero).
- Isso gera um novo array só com os pares (ex: `[2, 4]`), e `.length` conta quantos sobraram.
- O array `valores` original não é alterado.

#### 2) Valores dobrados — `map`

```javascript
const dobrados = valores.map(v => v * 2);
```

- `map` também percorre o array, mas em vez de filtrar, **transforma** cada elemento e retorna um novo array do mesmo tamanho.
- Aqui cada valor `v` vira `v * 2` (ex: `[1,2,3,4]` → `[2,4,6,8]`).
- De novo, `valores` continua intacto — `dobrados` é um array separado.

#### 3) Soma total — `reduce`

```javascript
const somaTotal = valores.reduce((acc, v) => acc + v, 0);
```

- `reduce` "reduz" o array inteiro a um único valor, acumulando o resultado a cada passo.
- `acc` é o acumulador (começa em `0`, que é o segundo argumento do `reduce`).
- `v` é o elemento atual da iteração.
- A cada passo, `acc + v` é o novo valor do acumulador.

**Passo a passo com `[1,2,3,4]`:**

| Iteração | `acc` | `v` | Resultado |
| -------- | ----- | --- | --------- |
| 1        | 0     | 1   | 1         |
| 2        | 1     | 2   | 3         |
| 3        | 3     | 3   | 6         |
| 4        | 6     | 4   | 10        |

Resultado final: `10`.

#### Saída

```javascript
console.log(qtdPares);
console.log(dobrados.join(' '));
console.log(somaTotal);
```

- `qtdPares` e `somaTotal` são números, então `console.log` os imprime diretamente.
- `dobrados` é um array, então usamos `.join(' ')` para transformá-lo numa string com os valores separados por espaço (ex: `[2,4,6,8]` → `"2 4 6 8"`), como pede o formato de saída.

#### Por que não mutar o array original?

`filter`, `map` e `reduce` são métodos **imutáveis**: eles sempre retornam um novo array (ou valor) e nunca modificam o array em que foram chamados. Isso é diferente de métodos como `sort()`, `splice()` ou `push()`, que alteram o array original. Preferir essa abordagem evita efeitos colaterais inesperados, o que é especialmente importante quando o mesmo array (`valores`) precisa ser reaproveitado várias vezes, como acontece aqui.

## Aula 3.4 - Explicação Exercício

Estrutura do Exercício
A ideia central é criar um treinador que terá um nome, uma idade e um Pokémon inicial. À medida que o treinador captura novos Pokémons, devemos seguir alguns passos:

Subir o nível de todos os Pokémons.
Evoluir os Pokémons que atingirem o nível necessário.
Adicionar o Pokémon capturado a uma nova instância do treinador, sem modificar o treinador existente.
Detalhes dos Pokémons
Os Pokémons têm as seguintes propriedades:

id: identificador único do Pokémon.
nome: nome do Pokémon.
poder de ataque: atributo que não influencia na lógica do jogo.
level: nível inicial do Pokémon quando capturado.
evolução: objeto que contém o nível necessário para evoluir e o id do Pokémon que ele se tornará.
Exemplo de Estrutura de Pokémon
javascript

const pokemon = {
  id: 1,
  nome: 'Bulbasaur',
  poderDeAtaque: 49,
  level: 1,
  evolucao: { level: 5, id: 2 }
};
Regras de Evolução
Um Pokémon só evolui se atingir o nível especificado.
Se não houver evolução, o objeto de evolução será null.
Estrutura de Testes
Os testes esperados para o exercício incluem:

O nível do Pokémon deve ser atualizado corretamente.
O Pokémon deve evoluir quando atingir o nível necessário.
O treinador deve ser criado com o nome, idade e Pokémon inicial corretos.
Os Pokémons do treinador devem ser atualizados após cada nova captura.
Exemplo de Teste
javascript

// Teste de exemplo
function testEvolucao() {
  const treinador = criarTreinador('Ash', 10, pokemon);
  const novoTreinador = capturarPokemon(treinador, novoPokemon);
  // Adicione suas asserções aqui
}
Dicas para o Exercício
Evite criar ligações entre objetos; mantenha a abordagem funcional.
Sempre crie novas instâncias ao invés de modificar instâncias existentes.
Utilize a lista pré-definida de Pokémons para facilitar o desenvolvimento.
Try it out
Experimente em Java

Run
class PokemonGame {
    public static void main(String[] args) {
        // Exemplo de código para iniciar o jogo
        Treinador treinador = new Treinador("Ash", 10, new Pokemon("Bulbasaur", 1));
        // Lógica para capturar Pokémon e evoluir
    }
}
class PokemonGame {
    public static void main(String[] args) {
        // Exemplo de código para iniciar o jogo
        Treinador treinador = new Treinador("Ash", 10, new Pokemon("Bulbasaur", 1));
        // Lógica para capturar Pokémon e evoluir
    }
}
