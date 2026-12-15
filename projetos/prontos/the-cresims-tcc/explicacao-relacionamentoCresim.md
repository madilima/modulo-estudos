# Explicação do `relacionamentoCresim.js`

Documentação de cada parte do arquivo que implementa o **Requisito 05 - Relacionamentos**.

---

## Import

```javascript
import { consumirTempo } from './tempoCresim.js';
```

Reaproveita a função que já existe em `tempoCresim.js` para descontar o tempo gasto na interação da vida dos dois Cresims envolvidos, em vez de duplicar essa lógica aqui.

---

## `INTERACOES`

```javascript
const INTERACOES = {
  INIMIZADE: [ ... ],
  NEUTRO: [ ... ],
  AMIZADE: [ ... ],
  AMOR: [ ... ],
};
```

É o conteúdo do JSON de interações (`interacoes.json`) copiado direto para dentro do arquivo, em vez de ser buscado com `fetch` a cada interação. Cada categoria é uma lista de objetos com `id`, `interacao` (nome), `pontos` (quanto soma/subtrai do relacionamento) e `energia` (custo em energia da ação).

> Se no futuro quiserem carregar os dados direto do link em vez de deixá-los fixos aqui, dá pra trocar por uma chamada `fetch` — mantive fixo agora só pra simplificar.

---

## `calcularNivelRelacionamento(pontos)`

```javascript
function calcularNivelRelacionamento(pontos) {
  if (pontos < 0) return 'INIMIZADE';
  if (pontos <= 10) return 'NEUTRO';
  if (pontos <= 25) return 'AMIZADE';
  return 'AMOR';
}
```

Traduz uma quantidade de pontos para o nível de relacionamento correspondente, seguindo as faixas do requisito:

| Pontos | Nível |
|---|---|
| < 0 | INIMIZADE |
| 0 a 10 | NEUTRO |
| 11 a 25 | AMIZADE |
| > 25 | AMOR |

---

## `obterCategoriasDisponiveis(pontos)`

```javascript
function obterCategoriasDisponiveis(pontos) {
  const nivel = calcularNivelRelacionamento(pontos);

  if (nivel === 'INIMIZADE') return ['NEUTRO', 'INIMIZADE'];
  if (nivel === 'AMIZADE') return ['NEUTRO', 'AMIZADE'];
  if (nivel === 'AMOR') return ['NEUTRO', 'AMIZADE', 'AMOR'];
  return ['NEUTRO'];
}
```

Define quais **categorias de interação** ficam liberadas de acordo com o nível atual do relacionamento, seguindo a regra: NEUTRO está sempre disponível; AMIZADE libera NEUTRO + AMIZADE; AMOR libera NEUTRO + AMIZADE + AMOR; INIMIZADE libera apenas NEUTRO + INIMIZADE (não acumula com AMIZADE/AMOR).

---

## `obterPontos` e `definirPontos`

```javascript
function obterPontos(cresim, nomeOutroCresim) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  return cresim.relacionamentos[nomeOutroCresim] || 0;
}

function definirPontos(cresim, nomeOutroCresim, pontos) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  cresim.relacionamentos[nomeOutroCresim] = pontos;
}
```

Funções auxiliares para ler e gravar a pontuação de relacionamento. Cada Cresim guarda um objeto `relacionamentos`, onde a **chave é o nome do outro Cresim** e o **valor é a pontuação atual** com ele. Exemplo:

```javascript
joao.relacionamentos = { Sofia: 11, Pedro: -4 };
```

Ambas as funções criam o campo `relacionamentos` automaticamente se ele ainda não existir no objeto (assim como fizemos com `energia` em `criacaoCresim.js`, o ideal no futuro é já nascer com `relacionamentos: {}` direto no `criarCresim`).

---

## `buscarInteracao(categoria, idInteracao)`

```javascript
function buscarInteracao(categoria, idInteracao) {
  const lista = INTERACOES[categoria];

  if (!lista) {
    throw new Error('Categoria de interação inválida');
  }

  const interacao = lista.find((item) => item.id === idInteracao);

  if (!interacao) {
    throw new Error('Interação não encontrada nessa categoria');
  }

  return interacao;
}
```

Localiza o objeto de interação específico dentro de `INTERACOES`, a partir da categoria (ex: `"NEUTRO"`) e do `id` (ex: `4` = "Conversar"). Lança erro se a categoria não existir ou se o `id` não for encontrado nela.

---

## `validarAtributos(cresimA, cresimB, categoria, idInteracao)`

```javascript
function validarAtributos(cresimA, cresimB, categoria, idInteracao) {
  if (typeof cresimA !== 'object' || cresimA === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }
  if (typeof cresimB !== 'object' || cresimB === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }
  if (cresimA === cresimB) {
    throw new Error('Um Cresim não pode interagir com ele mesmo');
  }
  if (typeof categoria !== 'string') {
    throw new Error('Categoria de interação inválida');
  }
  if (typeof idInteracao !== 'number') {
    throw new Error('Id da interação inválido');
  }
}
```

Validação inicial dos parâmetros recebidos, no mesmo estilo do `validaAtributos` que já existe em `criacaoCresim.js` e `tempoCresim.js`: confere se os dois Cresims são objetos válidos, se não é o mesmo Cresim interagindo consigo mesmo, e se `categoria`/`idInteracao` têm os tipos certos.

---

## `interagir(cresimA, cresimB, categoria, idInteracao)` — função principal

```javascript
export function interagir(cresimA, cresimB, categoria, idInteracao) {
  validarAtributos(cresimA, cresimB, categoria, idInteracao);

  const pontosAtuais = obterPontos(cresimA, cresimB.nome);
  const categoriasDisponiveis = obterCategoriasDisponiveis(pontosAtuais);

  if (!categoriasDisponiveis.includes(categoria)) {
    throw new Error(`A interação de categoria "${categoria}" ainda não está disponível para esse relacionamento`);
  }

  const interacao = buscarInteracao(categoria, idInteracao);

  const energiaCresimA = interacao.energia;
  const energiaCresimB = Math.ceil(interacao.energia / 2);
  const tempo = interacao.energia * 2000;

  if (cresimA.energia < energiaCresimA) {
    throw new Error(`${cresimA.nome} não tem energia suficiente para essa interação`);
  }
  if (cresimB.energia < energiaCresimB) {
    throw new Error(`${cresimB.nome} não tem energia suficiente para essa interação`);
  }

  if (tempo > 0) {
    consumirTempo(cresimA, tempo);
    consumirTempo(cresimB, tempo);
  }

  cresimA.energia -= energiaCresimA;
  cresimB.energia -= energiaCresimB;

  const novosPontos = pontosAtuais + interacao.pontos;

  definirPontos(cresimA, cresimB.nome, novosPontos);
  definirPontos(cresimB, cresimA.nome, novosPontos);

  return {
    interacao: interacao.interacao,
    pontos: novosPontos,
    nivel: calcularNivelRelacionamento(novosPontos),
  };
}
```

É a função que junta tudo. Passo a passo:

1. **Valida os parâmetros** recebidos.
2. **Lê a pontuação atual** do relacionamento entre `cresimA` e `cresimB`, e descobre quais categorias de interação estão liberadas nesse nível.
3. **Confere se a categoria pedida está liberada** — se `cresimA` só tem NEUTRO disponível e a categoria pedida for AMOR, lança erro.
4. **Busca a interação** específica (ex: "Elogiar") dentro da categoria.
5. **Calcula os custos**:
   - `energiaCresimA` = energia da interação (quem inicia gasta o valor cheio);
   - `energiaCresimB` = metade disso, arredondada pra cima (`Math.ceil`);
   - `tempo` = energia da interação × 2.000ms (gasto de vida, igual para os dois).
6. **Confere se os dois têm energia suficiente** antes de aplicar qualquer mudança — se não tiver, a interação não acontece e nada é alterado.
7. **Desconta o tempo de vida dos dois** usando `consumirTempo` (só chama se `tempo > 0`, já que algumas interações como "Cumprimentar" custam 0 de energia).
8. **Desconta a energia dos dois**.
9. **Calcula a nova pontuação** somando os pontos da interação à pontuação atual.
10. **Grava a nova pontuação nos dois lados** (`definirPontos` em `cresimA` e em `cresimB`), garantindo que o relacionamento seja **bidirecional** — os dois sempre têm o mesmo valor entre si.
11. **Retorna um resumo** do que aconteceu: nome da interação, pontuação final e o novo nível do relacionamento.

---

## Exports

```javascript
export { INTERACOES, calcularNivelRelacionamento, obterCategoriasDisponiveis };
```

Além da função principal `interagir`, também exporto os dados de `INTERACOES` e as duas funções de nível/categoria, caso outras partes do jogo (como uma tela de UI) precisem, por exemplo, listar as interações disponíveis para mostrar como botões antes de o jogador escolher uma.

---

## Ponto em aberto

A validação de energia suficiente (passo 6 acima) **não é uma regra explícita do Requisito 05** — foi uma decisão minha, seguindo a mesma lógica de validação já usada em `energiaCresim.js`. Vale confirmar com o time se é isso mesmo que deveria acontecer quando um dos Cresims não tem energia pra interação.
