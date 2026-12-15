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


## Desafio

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



### Objetivo

Consolidar a ideia de **encadeamento** (como em Promises), de forma síncrona: aplicar uma sequência de transformações sobre uma lista.

### Entrada

- Inteiro `N`
- Linha com `N` inteiros
- Linha com operações separadas por espaço (apenas `DOBRAR`, `SOMAR1`, `NEGAR`)

### Operações

| Operação | Efeito |
|---|---|
| `DOBRAR` | `n * 2` |
| `SOMAR1` | `n + 1` |
| `NEGAR` | `-n` |

Aplique as operações **na ordem**, cada uma sobre o resultado da anterior, para todos os valores.

### Saída

Uma linha com os valores finais separados por espaço.

### Exemplo

**Entrada:**

```text
3
1 2 3
DOBRAR SOMAR1
```

Passo a passo para `1`: `1 → 2 → 3`

**Saída:**

```text
3 5 7
```

### Solução

```javascript
const n = Number(readLine());
const valores = readLine().split(' ').map(Number);
const operacoes = readLine().split(' ').filter(Boolean);

const ops = {
  DOBRAR: n => n * 2,
  SOMAR1: n => n + 1,
  NEGAR: n => -n
};

const resultado = valores.map(v =>
  operacoes.reduce((acc, op) => ops[op](acc), v)
);

console.log(resultado.join(' '));
```

### Explicação

- Para cada valor da lista, uso `reduce` sobre o array de `operacoes`, começando com o próprio valor (`v`) como acumulador inicial.
- A cada passo do `reduce`, aplico a função correspondente à operação atual (`ops[op]`) sobre o acumulador, encadeando o resultado para a próxima operação — exatamente a ideia de encadeamento síncrono pedida (cada transformação recebe a saída da anterior).
- O objeto `ops` mapeia o nome da operação para a função de transformação, evitando um `if/else` ou `switch` repetitivo.
- No final, junto os resultados com espaço e imprimo.

Testando com o exemplo: `1 → DOBRAR → 2 → SOMAR1 → 3`, `2 → 4 → 5`, `3 → 6 → 7`, dando **`3 5 7`**.



### Objetivo

Consolidar **objetos** e **agrupamentos** (dados "aninhados" por categoria).

### Entrada

- Inteiro `N`
- `N` linhas no formato `nome;setor;salario`

### Saída

Uma linha por setor, em **ordem alfabética** do setor: `{setor}: {media} ({qtd})`

- `media` = média **inteira** dos salários (`Math.trunc`)
- `qtd` = quantidade de pessoas no setor

### Exemplo

**Entrada:**

```text
4
Ana;Engenharia;1000
Bruno;Produto;2000
Carla;Engenharia;3000
Diego;Produto;1000
```

**Saída:**

```text
Engenharia: 2000 (2)
Produto: 1500 (2)
```

### Solução

```javascript
const n = Number(readLine());
const registros = [];
for (let i = 0; i < n; i++) {
  const [nome, setor, salarioRaw] = readLine().split(';');
  registros.push({ nome, setor, salario: Number(salarioRaw) });
}

const grupos = {};
for (const { setor, salario } of registros) {
  if (!grupos[setor]) {
    grupos[setor] = { soma: 0, qtd: 0 };
  }
  grupos[setor].soma += salario;
  grupos[setor].qtd += 1;
}

const setores = Object.keys(grupos).sort();

for (const setor of setores) {
  const { soma, qtd } = grupos[setor];
  const media = Math.trunc(soma / qtd);
  console.log(`${setor}: ${media} (${qtd})`);
}
```

### Explicação

- Percorro os registros e acumulo, para cada setor, a **soma** dos salários e a **quantidade** de pessoas em um objeto `grupos` (chave = setor).
- Depois pego as chaves desse objeto (`Object.keys`) e ordeno alfabeticamente com `.sort()`, garantindo a ordem exigida na saída.
- Para cada setor, calculo a média com `Math.trunc(soma / qtd)` (trunca em vez de arredondar, como pedido) e imprimo no formato `{setor}: {media} ({qtd})`.

Testando com o exemplo:

- **Engenharia:** `1000 + 3000 = 4000`, qtd `2` → média `2000`
- **Produto:** `2000 + 1000 = 3000`, qtd `2` → média `1500`

Saída: `Engenharia: 2000 (2)` / `Produto: 1500 (2)`


### Objetivo

Consolidar a seção de HTTP simulando um **roteador simples**: você cadastra rotas e responde a chamadas (*requests*).

Pense nisso como um mini servidor: cada rota conhecida devolve um status; se a chamada não existir, responda `404`.

### Entrada

- Inteiro `R` — quantidade de rotas cadastradas
- `R` linhas no formato `METHOD PATH STATUS` — ex.: `GET /users 200`, `POST /users 201`
- Inteiro `C` — quantidade de chamadas
- `C` linhas no formato `METHOD PATH` — ex.: `GET /users`, `DELETE /users`

A chave da rota é a combinação exata `METHOD` + espaço + `PATH` (*case-sensitive*).

### Saída

- Para cada chamada, uma linha com o status correspondente, ou `404` se a rota não existir
- Ao final: `RESUMO ok={ok} not_found={nf}`
  - `ok` = quantidade de respostas diferentes de `404`
  - `not_found` = quantidade de `404`

### Exemplo

**Entrada:**

```text
3
GET /users 200
POST /users 201
GET /health 200
4
GET /users
POST /users
DELETE /users
GET /health
```

**Saída:**

```text
200
201
404
200
RESUMO ok=3 not_found=1
```

**Por quê?**

- `GET /users` e `POST /users` existem → `200` e `201`
- `DELETE /users` não foi cadastrada → `404`
- `GET /health` existe → `200`

### Solução

```javascript
const r = Number(readLine());
const rotas = new Map();
for (let i = 0; i < r; i++) {
  const [method, path, statusRaw] = readLine().split(' ');
  rotas.set(`${method} ${path}`, statusRaw);
}

const c = Number(readLine());
let ok = 0;
let notFound = 0;
for (let i = 0; i < c; i++) {
  const [method, path] = readLine().split(' ');
  const chave = `${method} ${path}`;
  if (rotas.has(chave)) {
    console.log(rotas.get(chave));
    ok++;
  } else {
    console.log('404');
    notFound++;
  }
}

console.log(`RESUMO ok=${ok} not_found=${notFound}`);
```

### Explicação

- Cadastro as rotas em um `Map`, usando `METHOD + ' ' + PATH` como chave (exatamente o formato da chamada) e guardando o status como valor. O `Map` é adequado aqui porque a chave é dinâmica e o `has`/`get` deixam a busca clara.
- Para cada chamada, monto a mesma chave (`METHOD PATH`) e verifico com `rotas.has(chave)`:
  - Se existir, imprimo o status cadastrado (`rotas.get(chave)`) e incremento `ok`.
  - Se não existir, imprimo `404` e incremento `notFound`.
- Note que guardo `statusRaw` como **string** (não converto para número), já que só preciso reimprimir o valor — isso evita conversões desnecessárias.
- No final, imprimo o resumo com os contadores acumulados.

Testando com o exemplo:

- `GET /users` → cadastrada com `200` → imprime `200`, `ok=1`
- `POST /users` → cadastrada com `201` → imprime `201`, `ok=2`
- `DELETE /users` → não cadastrada → imprime `404`, `notFound=1`
- `GET /health` → cadastrada com `200` → imprime `200`, `ok=3`

Saída: `200` / `201` / `404` / `200` / `RESUMO ok=3 not_found=1`


### Objetivo

Preparação para o projeto **Films Array**: filtrar, ordenar e listar títulos.

### Entrada

- Rating mínimo `M` (número)
- Inteiro `N`
- `N` linhas no formato `titulo|ano|rating`

### Regras

- Mantenha só os filmes com `rating >= M`
- Ordene por **rating decrescente**; em caso de empate, **título A–Z** (`localeCompare`)
- Imprima um título por linha
- Se a lista filtrada ficar vazia, imprima `NENHUM`

### Exemplo

**Entrada:**

```text
8
4
Matrix|1999|9
Duna|2021|8
Interestelar|2014|9
Avatar|2009|7
```

**Saída:**

```text
Interestelar
Matrix
Duna
```

Avatar sai porque `7 < 8`; Interestelar vem antes de Matrix no empate em `9`.

### Solução

```javascript
const minimo = Number(readLine());
const n = Number(readLine());
const filmes = [];
for (let i = 0; i < n; i++) {
  const [titulo, anoRaw, ratingRaw] = readLine().split('|');
  filmes.push({
    titulo,
    ano: Number(anoRaw),
    rating: Number(ratingRaw),
  });
}

const filtrados = filmes
  .filter(f => f.rating >= minimo)
  .sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    return a.titulo.localeCompare(b.titulo);
  });

if (filtrados.length === 0) {
  console.log('NENHUM');
} else {
  filtrados.forEach(f => console.log(f.titulo));
}
```

### Explicação

- `filter(f => f.rating >= minimo)` — mantém apenas os filmes que atendem ao rating mínimo.
- `sort(...)` — compara primeiro por **rating decrescente** (`b.rating - a.rating`); se os ratings forem iguais, usa `localeCompare` para ordenar os títulos alfabeticamente (A–Z).
- Se o array resultante estiver vazio, imprime `NENHUM`; caso contrário, imprime um título por linha com `forEach`.

Testando com o exemplo — a primeira linha é o rating mínimo (`M = 8`) e a segunda é a quantidade de filmes (`N = 4`):

```text
Interestelar
Matrix
Duna
```

Avatar (`7`) é excluído por ser menor que `8`, e entre Matrix e Interestelar (ambos com rating `9`), Interestelar vem primeiro por ordem alfabética.


### Objetivo

Desafio de **estado mutável**: produtos + fila de operações (parecido com um pequeno serviço de pedidos).

### Entrada

- Inteiro `P`
- `P` produtos no formato `sku;nome;preco;estoque`
- Inteiro `Q`
- `Q` operações (uma por linha)

### Operações

| Operação | Comportamento | Saída |
|---|---|---|
| `VENDER sku qtd` | Se houver estoque, debita e soma `preco * qtd` ao total vendido | `OK {total}` ou `ESTOQUE_INSUFICIENTE` |
| `REPOR sku qtd` | Soma `qtd` ao estoque | `REPOSTO {estoque}` |
| `CONSULTAR sku` | Mostra os dados do produto | `{nome} \| estoque={n} \| preco={p}` ou `DESCONHECIDO` |

Ao final, imprima `TOTAL_VENDIDO {soma}`.

### Exemplo (resumido)

Produto `A1;Mouse;50;3` + `VENDER A1 2` → `OK 100` (estoque fica em `1`). Uma nova `VENDER A1 2` → `ESTOQUE_INSUFICIENTE`.

### Solução

```javascript
const p = Number(readLine());
const produtos = new Map();
for (let i = 0; i < p; i++) {
  const [sku, nome, precoRaw, estoqueRaw] = readLine().split(';');
  produtos.set(sku, {
    nome,
    preco: Number(precoRaw),
    estoque: Number(estoqueRaw),
  });
}

const q = Number(readLine());
let totalVendido = 0;

for (let i = 0; i < q; i++) {
  const partes = readLine().split(' ');
  const op = partes[0];

  if (op === 'VENDER') {
    const sku = partes[1];
    const qtd = Number(partes[2]);
    const produto = produtos.get(sku);

    if (!produto) {
      console.log('DESCONHECIDO');
    } else if (produto.estoque >= qtd) {
      produto.estoque -= qtd;
      const total = produto.preco * qtd;
      totalVendido += total;
      console.log(`OK ${total}`);
    } else {
      console.log('ESTOQUE_INSUFICIENTE');
    }
  } else if (op === 'REPOR') {
    const sku = partes[1];
    const qtd = Number(partes[2]);
    const produto = produtos.get(sku);

    if (!produto) {
      console.log('DESCONHECIDO');
    } else {
      produto.estoque += qtd;
      console.log(`REPOSTO ${produto.estoque}`);
    }
  } else if (op === 'CONSULTAR') {
    const sku = partes[1];
    const produto = produtos.get(sku);

    if (!produto) {
      console.log('DESCONHECIDO');
    } else {
      console.log(`${produto.nome} | estoque=${produto.estoque} | preco=${produto.preco}`);
    }
  }
}

console.log(`TOTAL_VENDIDO ${totalVendido}`);
```

### Explicação

- **`VENDER sku qtd`** — busca o produto no `Map`. Se não existir, `DESCONHECIDO`; se o estoque for suficiente (`estoque >= qtd`), debita o estoque, calcula `preco * qtd`, acumula em `totalVendido` e imprime `OK {total}`; caso contrário, `ESTOQUE_INSUFICIENTE`.
- **`REPOR sku qtd`** — soma `qtd` ao estoque existente e imprime o novo valor com `REPOSTO {estoque}`.
- **`CONSULTAR sku`** — imprime nome, estoque e preço formatados, ou `DESCONHECIDO` se o SKU não existir.
- Ao final do laço, imprime `TOTAL_VENDIDO {soma}` com o total acumulado de todas as vendas bem-sucedidas.

Testando com o exemplo:

Com `Mouse;50;3` e as operações `VENDER A1 2` → `OK 100` (estoque vira `1`), seguida de `VENDER A1 2` → `ESTOQUE_INSUFICIENTE` (só resta `1` no estoque). No final: `TOTAL_VENDIDO 100`.


### Objetivo

Desafio de **strings**: validar formato e detectar anagramas.

### Entrada

- Inteiro `N` (quantidade de casos)
- Para cada caso, duas linhas: palavra `A` e palavra `B`

### Regra

Imprima `ANAGRAMA` se:

- `A` e `B` tiverem **somente letras** `a-z` / `A-Z` (sem dígitos, espaços ou símbolos)
- forem anagramas **ignorando maiúsculas/minúsculas** (mesmas letras com a mesma frequência)

Caso contrário, imprima `INVALIDO`.

### Exemplos

| A | B | Saída |
|---|---|---|
| `roma` | `amor` | `ANAGRAMA` |
| `Abc` | `cba` | `ANAGRAMA` |
| `123` | `321` | `INVALIDO` |
| `hello` | `world` | `INVALIDO` |

### Solução

```javascript
const n = Number(readLine());

function normalizarESordenar(str) {
  return str.toLowerCase().split('').sort().join('');
}

const soLetras = /^[a-zA-Z]+$/;

for (let i = 0; i < n; i++) {
  const a = readLine();
  const b = readLine();

  if (!soLetras.test(a) || !soLetras.test(b)) {
    console.log('INVALIDO');
    continue;
  }

  if (normalizarESordenar(a) === normalizarESordenar(b)) {
    console.log('ANAGRAMA');
  } else {
    console.log('INVALIDO');
  }
}
```

### Explicação

- **`soLetras.test(a) || soLetras.test(b)`** — verifica se cada palavra contém apenas letras `a-z`/`A-Z`. Se `a` ou `b` tiver dígitos, espaços ou símbolos, já imprime `INVALIDO` e passa para o próximo caso (`continue`).
- **`normalizarESordenar`** — converte a palavra para minúsculas e ordena as letras alfabeticamente, gerando uma **"assinatura"** única para cada conjunto de letras (ex: `roma` e `amor` viram ambas `amor`).
- Se as assinaturas de `a` e `b` forem iguais, são anagramas → `ANAGRAMA`; caso contrário, `INVALIDO`.

Testando com os exemplos:

| Caso | Assinaturas | Resultado |
|---|---|---|
| `roma` / `amor` | ambas viram `amor` | `ANAGRAMA` ✓ |
| `Abc` / `cba` | ambas viram `abc` (*case-insensitive*) | `ANAGRAMA` ✓ |
| `123` / `321` | falha no regex (são dígitos, não letras) | `INVALIDO` ✓ |
| `hello` / `world` | letras válidas, mas assinaturas diferentes (`ehllo` vs `dlorw`) | `INVALIDO` ✓ |