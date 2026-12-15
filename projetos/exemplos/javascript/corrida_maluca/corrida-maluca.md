# TCC - Corrida Maluca

> Projeto de conclusão do módulo de JavaScript: simular uma corrida a partir de uma pista e de um array de corredores obtidos via API, aplicando debuffs de pista, buffs de posição, vantagem de terreno e a dinâmica de aliado/inimigo.

---

## Casos de uso

A corrida consistirá dos seguintes casos de uso:

1. Seleção de Pista
2. Seleção de Corredores
3. Realização da Corrida
4. Aliado/Inimigo

---

## Seleção de Pista

Teremos alguns tipos de pista na aplicação. Ela deve ser selecionada **antes da corrida iniciar**. Para buscar as pistas, faremos uma chamada `GET` para o endereço de **Pistas**.

**Exemplo do objeto de pista:**

```javascript
{
  id: 1,
  nome: 'Himalaia',
  tipo: 'MONTANHA',
  descricao: 'Uma montanha nevada, os corredores devem dar uma volta inteira nela, como existe muita neve eles terão dificuldade em enxergar',
  tamanho: 30,
  debuff: -2,
  posicoesBuffs: [6, 17]
}
```

**Entendendo o objeto:**

| Campo | O que é |
|---|---|
| `nome` | Nome da pista |
| `tipo` | Tipo da pista — todos os corredores têm vantagem em algum tipo de pista |
| `descricao` | Uma breve descrição do que é a corrida |
| `tamanho` | Tamanho da pista |
| `debuff` | Debuff que aquela pista sempre vai dar nos atributos do corredor |
| `posicoesBuffs` | Posições na pista onde pode ou não conter um buff de velocidade |

---

## Seleção de Corredores

Podemos selecionar os corredores que estarão na corrida. Os corredores serão os personagens padrão do Corrida Maluca e podem ser obtidos fazendo uma chamada `GET` no endereço de **Personagens**.

**Exemplo do objeto do corredor:**

```javascript
{
  id: 1,
  nome: 'Dick Vigarista',
  velocidade: 5,
  drift: 2,
  aceleracao: 4,
  vantagem: 'CIRCUITO'
}
```

**Entendendo o objeto:**

| Campo | O que é |
|---|---|
| `nome` | Nome do corredor |
| `velocidade` | O quanto o carro corre normalmente em uma pista |
| `drift` | O quanto o carro corre nas curvas |
| `aceleracao` | O quanto o carro corre nas 3 primeiras rodadas |
| `vantagem` | O tipo de terreno no qual o carro possui vantagem |

---

## Realizar Corrida

Para iniciar uma corrida necessitaremos de uma **pista** e de um **array de corredores**. O tamanho da corrida será o tamanho da pista.

### Atributo usado a cada rodada

Para um carro andar, na maior parte do tempo será usado o atributo **velocidade**, a não ser que esteja ocorrendo uma das seguintes situações:

| Situação | Atributo usado |
|---|---|
| 3 primeiras rodadas | **Aceleração** |
| Curva (a cada 4 rodadas) | **Drift** |
| Demais rodadas | **Velocidade** |

### Modificadores

- **Vantagem de terreno:** carros com vantagem no tipo da pista ganham **+2** nos atributos.
- **Debuff da pista:** o `debuff` da pista é sempre aplicado aos atributos do corredor.
- **Buffs de posição:** cada posição em `posicoesBuffs` concede **+1** de velocidade quando um corredor **passa por ela**. Se o corredor **parar exatamente** nessa posição, o buff **não** é aplicado. O buff acumula para os corredores seguintes que ainda não passaram pela posição.

### Observações

- O corredor **Dick Vigarista**, se estiver a uma rodada de ganhar, **não pode mais andar** — ele vai parar para fazer trapaça.
- Se o corredor tiver a **velocidade total em 0 ou menos**, ele não andará naquela rodada.

---

## Aliado/Inimigo

Cada corredor poderá escolher outro corredor para ser seu **aliado** ou **inimigo**. Isso ocorrerá no início da corrida. Um corredor pode ter apenas **1 aliado** e **1 inimigo**.

- Um corredor que estiver a **duas casas de distância** (para mais ou para menos) do seu **aliado** ganha **+1** ponto de velocidade total.
- Um corredor que estiver a **duas casas de distância** (para mais ou para menos) do seu **inimigo** perde **-1** ponto de velocidade total.

---

## Teste de mesa

### Pista

```javascript
{
  id: 1,
  nome: 'Himalaia',
  tipo: 'MONTANHA',
  descricao: 'Uma montanha nevada, os corredores devem dar uma volta inteira nela, como existe muita neve eles terão dificuldade em enxergar',
  tamanho: 30,
  debuff: -1,
  posicoesBuffs: [6, 17]
}
```

### Corredores

```javascript
[
  {
    id: 1,
    nome: 'Dick Vigarista',
    velocidade: 5,
    drift: 2,
    aceleracao: 4,
    vantagem: 'CIRCUITO',
    aliado: 'Penélope Charmosa',
    inimigo: 'Peter Perfeito',
  },
  {
    id: 6,
    nome: 'Penélope Charmosa',
    velocidade: 4,
    drift: 3,
    aceleracao: 5,
    vantagem: 'CIDADE',
    aliado: 'Irmãos Rocha',
    inimigo: 'Professor Aéreo',
  },
  {
    id: 10,
    nome: 'Peter Perfeito',
    velocidade: 7,
    drift: 1,
    aceleracao: 2,
    vantagem: 'CIRCUITO',
    aliado: 'Barão Vermelho',
    inimigo: 'Sargento Bombarda',
  },
]
```

### Dick Vigarista

| Rodada | Posição | Cálculo |
|---|---|---|
| 1 | `3/30` | aceleração (4) − debuff da pista (1) + buff aliado (1) − buff inimigo (1) |
| 2 | `6/30` | aceleração (4) − debuff da pista (1) + buff aliado (1) − buff inimigo (1) |
| 3 | `11/30` | aceleração (4) − debuff da pista (1) + buff posição-pista (1) + buff aliado (1) |
| 4 | `13/30` | drift (2) − debuff da pista (1) + buff aliado (1) |
| 5 | `18/30` | velocidade (5) − debuff da pista (1) + buff aliado (1) |
| 6 | `23/30` | velocidade (5) − debuff da pista (1) + buff aliado (1) |

### Penélope Charmosa

| Rodada | Posição | Cálculo |
|---|---|---|
| 1 | `4/30` | aceleração (5) − debuff da pista (1) |
| 2 | `8/30` | aceleração (5) − debuff da pista (1) |
| 3 | `12/30` | aceleração (5) − debuff da pista (1) |
| 4 | `14/30` | drift (3) − debuff da pista (1) |
| 5 | `18/30` | velocidade (4) − debuff da pista (1) + buff posição-pista (1) |
| 6 | `21/30` | velocidade (4) − debuff da pista (1) |

### Peter Perfeito

| Rodada | Posição | Cálculo |
|---|---|---|
| 1 | `1/30` | aceleração (2) − debuff da pista (1) |
| 2 | `2/30` | aceleração (2) − debuff da pista (1) |
| 3 | `3/30` | aceleração (2) − debuff da pista (1) |
| 4 | `3/30` | drift (1) − debuff da pista (1) |
| 5 | `11/30` | velocidade (7) − debuff da pista (1) + buff posição-pista (2) |
| 6 | `17/30` | velocidade (7) − debuff da pista (1) |


# Boa corrida!

## Observações

- Os exercícios devem ser realizados em **Node.js 24** utilizando o [test runner nativo](https://nodejs.org/docs/latest-v24.x/api/test.html) (`node:test`). Caso encontre alguma diferença em relação a exemplos antigos com Jest ou outras libs, consulte a documentação oficial.

- **Não modifique** os arquivos listados abaixo. Eles fazem parte da validação automática da entrega (CI):
  - `package.json`
  - `package-lock.json`
  - `expected_tests.txt`
  - `.node-version`
  - `.gitea/workflows/ci.yaml`

## Testes Obrigatórios

- Devem existir **obrigatoriamente** na solução entregue testes unitários com os seguintes nomes:
  - Deve conseguir obter a pista corretamente
  - Deve conseguir obter o corredor corretamente
  - Deve conseguir calcular a vantagem de tipo pista corretamente
  - Deve conseguir calcular o debuff de pista corretamente
  - Deve conseguir calcular o buff de posição de pista para 3 corredores
  - Deve conseguir calcular a próxima posição corretamente se estiver sob o buff de um aliado
  - Deve conseguir calcular a próxima posição corretamente se estiver sob o debuff de um inimigo
  - Deve conseguir completar uma corrida com um vencedor
  - Deve conseguir criar corredor corretamente somente com aliado
  - Deve conseguir criar corredor corretamente somente com inimigo
  - Deve conseguir criar corredor corretamente com aliado e inimigo
  - Deve conseguir calcular as novas posições corretamente de uma rodada para a próxima
  - Deve impedir que corredor se mova negativamente mesmo se o calculo de velocidade seja negativo
  - Deve impedir que o Dick Vigarista vença a corrida se estiver a uma rodada de ganhar
