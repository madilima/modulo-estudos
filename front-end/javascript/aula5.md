# JavaScript - Aula 05 - Explicação da Avaliação Final do Módulo

> Dinâmica do projeto de conclusão de curso (PCC): o jogo **Corrida Maluca**, seus casos de uso, a estrutura dos objetos de pista e corredor, e as regras de movimentação.

---

## Introdução ao PCC

Nesta aula, vamos discutir a dinâmica do **projeto de conclusão de curso (PCC)**, que envolve o desenvolvimento de um jogo de **Corrida Maluca** utilizando JavaScript. O objetivo é consolidar o conhecimento adquirido ao longo do módulo.

---

## Estrutura do PCC

- O PCC será realizado através de um **repositório** que deve ser clonado pelo Moodle.
- Os alunos devem seguir os **requisitos especificados no repositório**, que incluirão os testes esperados.
- O projeto pode ser desenvolvido **sem interface gráfica (UI)**, mas os alunos têm a liberdade de implementar uma, se desejarem.

---

## Casos de uso do jogo

O jogo de Corrida Maluca terá os seguintes casos de uso:

1. Seleção de pistas
2. Seleção de corredores
3. Realização da corrida
4. Dinâmica de aliado e inimigo

---

## Seleção de pistas

As pistas terão características como **nome**, **tipo**, **descrição**, **tamanho** e **debuffs**.

**Exemplo de objeto de pista:**

```json
{
  "nome": "Montanha Nevada",
  "tipo": "montanha",
  "tamanho": 30,
  "debuff": -2
}
```

Os corredores sofrerão **debuffs** dependendo do tipo de pista em que estão competindo.

---

## Seleção de corredores

Os corredores terão atributos como **nome**, **velocidade**, **drift** e **aceleração**.

**Exemplo de objeto de corredor:**

```json
{
  "nome": "Dick Pigarista",
  "velocidade": 5,
  "drift": 2,
  "aceleracao": 4
}
```

---

## Realização da corrida

A corrida será iniciada com a seleção de uma **pista** e um **array de corredores**.

A movimentação dos corredores será baseada em diferentes atributos a cada rodada:

| Rodada | Atributo usado |
|---|---|
| 1 a 3 (as 3 primeiras) | **Aceleração** |
| A cada 4 rodadas | **Drift** |
| Demais rodadas | **Velocidade** |

---

## Dinâmica de aliado e inimigo

Cada corredor pode escolher um **aliado** e um **inimigo**. A distância entre eles influenciará a velocidade:

- A **2 casas de distância do aliado**, o corredor ganha **+1** de velocidade.
- A **2 casas de distância do inimigo**, o corredor perde **-1** de velocidade.

---

## Exemplo de teste de mesa

Durante a corrida, os corredores terão suas velocidades ajustadas com base nos **debuffs** e **buffs** recebidos. Um exemplo de cálculo de movimentação pode incluir:

- **Rodada 1:** Dick Pigarista tem `4` de aceleração, mas sofre um debuff de `-2`, resultando em **3 casas percorridas**.
- **Rodada 2:** aceleração de `4`, com buffs e debuffs aplicados, resultando em nova posição.

---

## Conclusão

O PCC é uma oportunidade de aplicar o conhecimento em JavaScript em um projeto prático. Os alunos devem garantir que **todas as funcionalidades estejam implementadas e testadas** conforme os requisitos.

---

## Try it out

**Exemplo 1 — Iniciando o jogo:**

```javascript
class CorridaMaluca {
    constructor() {
        this.corredores = [];
        this.pista = null;
    }

    iniciarCorrida() {
        // Lógica para iniciar a corrida
    }
}

const corrida = new CorridaMaluca();
corrida.iniciarCorrida();
```

**Exemplo 2 — Seleção de corredores:**

```javascript
function selecionarCorredores() {
    const corredores = [
        { nome: 'Dick Pigarista', velocidade: 5 },
        { nome: 'Penélope Charmosa', velocidade: 4 }
    ];

    return corredores;
}
```

**Exemplo 3 — Seleção de pistas:**

```javascript
function selecionarPista() {
    return {
        nome: 'Montanha Nevada',
        debuff: -2
    };
}
```


---

## Exercício - Controle de Estoque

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

---

## Exercício - Detectar Anagramas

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