## TCC - Explicação do Escopo

# 🎮 The Cresims

The Cresims é um jogo interativo de console feito em Node.js, inspirado em The Sims, mas totalmente adaptado para rodar no terminal.

O objetivo principal é simular a rotina e a evolução de personagens chamados Cresims, que têm uma vida útil limitada e precisam administrar recursos como energia, higiene, relacionamentos, habilidades e dinheiro ao longo do tempo.

No jogo, o jogador pode criar múltiplos Cresims, escolher aspirações de carreira (como gastronomia, pintura, música, entre outras), treinar habilidades, conseguir empregos, interagir com outros personagens e até usar cheats para modificar o jogo. Tudo é feito por meio de menus interativos no terminal, com comandos e ações baseadas em tempo real, o que simula o passar dos dias e a vida do personagem.

### 📄 Escopo

[👉 NOTION](https://pouncing-paddleboat-749.notion.site/The-Cresims-9261c42c1b00420783bc90cf49ffb7c4)

> 📌 Requisitos de entrega, regras do CI e a lista de testes obrigatórios estão em [tcc-entrega.md](./tcc-entrega.md).

---

## REQUISITO 01 - REGRAS GERAIS

- Ao criar um personagem, o jogador deverá criar um nome para o Cresim;
- O jogador pode criar quantos personagens quiser;
- O Cresim terá 60 "dias" de vida (3.600.000ms ou 1 hora);
  - O jogo termina quando o tempo de vida do personagem acaba.
- O dia de um Cresim tem 60.000ms (1 minuto);
- O Cresim começará com 1.500 Cresceleons (moeda do jogo);
- O jogador poderá escolher uma aspiração ao iniciar o jogo;
- Quando o Cresim estiver ocupado com alguma tarefa (dormindo, treinando, trabalhando...) o jogador não poderá jogar com esse personagem);
- O Cresim deve iniciar com 28 pontos de higiene.

---

## REQUISITO 02 - ENERGIA

- O Cresim tem 32 pontos de energia máximos e iniciará o jogo com a carga completa;
- O Cresim ganha 4 pontos de energia a cada 5.000ms dormidos, e ganha 2 pontos bônus a cada 5.000ms a mais que dormir direto, ou seja, se dormir 10.000ms, ganha 8 pontos + 2;
- O Cresim não deve ficar com os pontos de energia negativados, e nem passar dos pontos máximos de energia (32 pontos).

---

## REQUISITO 03 - HABILIDADES E ASPIRAÇÕES

- O Cresim pode evoluir as habilidades de gastronomia, pintura, jogos, jardinagem e musica;
- Para isso, ele deve comprar itens que vão permiti-lo praticar e acrescentar pontos de habilidade;

> 📄 **ITENS DE HABILIDADE**
> Link para requisição: https://emilyspecht.github.io/the-cresim/itens-habilidades.json

- Cada ciclo de treino dura 8.000ms. Quando completo, ele ganha os pontos de habilidade do item que ele utilizou;
- Caso a habilidade que o Cresim esteja exercitando seja sua aspiração, ele poderá acrescentar +1 ponto de habilidade a cada ciclo de treino;
- Em um ciclo de treino, o Cresim perde 4 pontos de energia;
- Na medida em que vai evoluindo nas habilidades, o nível de habilidade e salário vão aumentando;
- Cada habilidade tem 3 níveis: JUNIOR, PLENO E SÊNIOR:
  - O Cresim iniciará no nível JUNIOR, com 0 pontos de habilidade;
  - Cada nível tem uma quantidade de pontos de habilidade para alcançar. Quando o Cresim alcança os pontos de habilidade requeridos, ele passa para o próximo nível.

| Nível       | Pontos    |
| ----------- | --------- |
| 🖌️ JUNIOR   | 16 pontos |
| 🔥 PLENO    | 20 pontos |
| 👑 SENIOR   | 30 pontos |

---

## REQUISITO 04 - TRABALHO

> 📄 **EMPREGOS**
> Link para requisição: https://emilyspecht.github.io/the-cresim/empregos.json

- A jornada de trabalho padrão de um Cresim é de 20.000 ms;
- O Cresim deve perder 10 pontos de energia na jornada de trabalho padrão;
- Se um Cresim começar a trabalhar com menos de 10 pontos de energia, ele deve ganhar -10% Cresceleons a cada ponto de energia menor que 5;
- O Cresim só pode trabalhar até 2 pontos de energia, ou seja, a jornada de trabalho deve ser recalculada, juntamente ao salário, e ele deve parar antes e receber equivalente;

> 💡 Supondo que o Cresim esteja com 10 pontos de energia e ganhe 160 Cresceleons por dia de trabalho:

```
cargaDeTrabalho / pontosDeEnergiaAtuais = msParaCadaPontoDeEnergia
20.000 / 10 = 2.000ms
```

Cada ponto de energia sao 2.000ms de trabalho

```
pontosDeEnergiaAtuais - pontosDeEnergiaMinimo = pontosDeEnergiaParaGastar * msParaCadaPontoDeEnergia = maximoDeTempoParaTrabalhar
10 - 2 = 8 * 2.000 = 16.000ms
```

O Cresim vai poder trabalhar até 16.000ms

```
cargaDeTrabalho / salarioDiario = tempoEmMsParaCadaCresceleon
20.000 / 160 = 125ms
```

A cada 125ms o Cresim ganha 1 Cresceleon

```
msParaCadaPontoDeEnergia / tempoEmMsParaCadaCresceleon = cresceleonParaCadaPontoDeEnergia
2.000ms / 125ms = 16 cresceleons
```

A cada 2.000ms o Cresim ganha 16 Cresceleons

```
pontosDeEnergiaParaDesconto - pontosDeEnergiaMinimo = pontosDeEnergiaParaRecalculo
5 - 2 = 3
```

3 pontos de energia servirão para o recálculo (desconto de 10%) do salário do Cresim

```
pontosDeEnergiaParaRecalculo * (cresceleonParaCadaPontoDeEnergia - porcentagemDeDesconto) = recalculoSalarioCresimCansado
3 * (16 - 10 porcento) = 43,2
```

O Cresim receberá 43,2 Cresceleons referente ao tempo em que trabalhou cansado

```
pontosDeEnergiaAtuais - pontosDeEnergiaParaDesconto = pontosDeEnergiaCresimDescansado
10 - 5 = 5
```

O Cresim ainda tem 5 pontos de energia descansado para trabalhar

```
pontosDeEnergiaCresimDescansado * cresceleonParaCadaPontoDeEnergia = salarioCresimDescansado
5 * 16 = 80 cresceleons
```

O Cresim receberá 80 Cresceleons referente ao tempo em que trabalhou descansado

```
recalculoSalarioCresimCansado + salarioCresimDescansado = salarioTotal
43,2 + 80 = 123,2
```

O Cresim receberá 123,2 Cresceleons recalculados ao fim de um turno de trabalho

- O Cresim não deve conseguir COMEÇAR a trabalhar com os pontos de energia menores que 4;

---

## REQUISITO 05 - RELACIONAMENTOS

> 📄 **INTERAÇÕES**
> Link para requisição: https://emilyspecht.github.io/the-cresim/interacoes.json

- Um Cresim pode se comunicar com outro;
- Ao comunicar-se, o relacionamento dos Cresims vai evoluindo de acordo com os pontos de cada tipo de interação;
- Cada nível de relacionamento desbloqueia novas interações para os Cresims;
- Os níveis de relacionamento consistem em:

| Nível         | Pontos         |
| ------------- | -------------- |
| 💔 INIMIZADE  | < 0 pontos     |
| 🌱 NEUTRO     | 0 - 10 pontos  |
| 🤝 AMIZADE    | 11 - 25 pontos |
| ❤️ AMOR       | > 25 pontos    |

- O Cresim vai iniciar com apenas as interações NEUTRAS disponíveis, e de acordo de como ele ir evoluindo, outras categorias de interações vão liberando, assim surgindo mais opções para que os Cresims interajam;
  - Se o Cresim evoluir do NEUTRO para AMIZADE, então ele terá as interações de NEUTRO e AMIZADE; se ele evoluir para amor, então ele terá as categorias NEUTRO, AMIZADE E AMOR; se ele evoluir para INIMIZADE, então ele terá NEUTRO e INIMIZADE.
- O Cresim perde pontos de energia referente a cada interação;
  - O outro Cresim envolvido na interação gasta METADE dos pontos de energia da interação.
- O tempo gasto em cada interação é o numero de pontos de energia multiplicado por 2000ms;
  - Ambos os Cresims envolvidos gastam o mesmo tempo de energia.

---

## REQUISITO 06 - CHEATS

> 📄 **CHEATS**
> Link para requisição: https://emilyspecht.github.io/the-cresim/cheats.json

- Durante qualquer momento onde o jogador tiver realizando algum input de dado no jogo ele poderá realizar um cheat.
  - Esse cheat é um texto pré-definido que irá habilitar certas recompensas para o personagem;
  - Caso o usuário tenha inputado algum comando de cheat, a aplicação deve aplicar o cheat e continuar de onde parou.

---

## REQUISITO 07 - HIGIENE

- O Cresim deve perder 4 pontos de higiene quando trabalhar um turno inteiro;
  - Caso ele não trabalhe um turno inteiro, deve ser feito o cálculo para descontar os pontos de higiene equivalente.
- O Cresim deve perder 2 pontos de higiene a cada ciclo de treino;
- O Cresim deve poder tomar banho;
  - Quando o Cresim tomar banho, deve ser descontado 10 Cresceleons.
- A higiene do Cresim não pode ficar menor que 4: caso isso aconteça, seu desempenho no trabalho será reduzido, ou seja, deve ser descontado 10% do salário do dia do Cresim.

---

## FLUXO DO JOGO

```mermaid
flowchart LR
    CRIAR[CRIAR PERSONAGEM] --> NOME[NOME]
    NOME --> ASP[ASPIRAÇÃO]
    ASP --> HAB[HABILIDADES]

    HAB --> GAS[GASTRONOMIA]
    HAB --> PIN[PINTURA]
    HAB --> GAM[GAMES]
    HAB --> JAR[JARDINAGEM]
    HAB --> MUS[MUSICA]
    HAB --> COMPRAR[COMPRAR ITENS]

    PERS[PERSONAGEM] --> CRIAR
    PERS --> TRAB[TRABALHAR]
    PERS --> INTER[INTERAGIR]

    TRAB --> DIN[DINHEIRO]
    DIN --> COMPRAR
    COMPRAR --> TREINAR[TREINAR]
    TREINAR --> EVOL[EVOLUIR HABILIDADE]

    TRAB --> CANSAR[CANSAR]
    TRAB --> SUJAR[SUJAR]
    TREINAR --> CANSAR
    TREINAR --> SUJAR
    INTER --> CANSAR

    CANSAR --> DORMIR[DORMIR]
    SUJAR --> HIGIENE[FAZER HIGIENE]

    INTER --> REL[EVOLUIR RELAÇÕES]
    REL --> NEUTRO[NEUTRO]
    NEUTRO --> INIMIZADE[INIMIZADE]
    NEUTRO --> AMIZADE[AMIZADE]
    AMIZADE --> AMOR[ROMANCE/AMOR]
```

---

## TCC - useQuestion e useLocalStorage

Dois "hooks" (funções utilitárias) usados no projeto para as duas necessidades básicas do jogo em terminal: **ler uma resposta do jogador** e **guardar/recuperar dados entre execuções**.

### useQuestion

**O que é:** função que faz uma pergunta no terminal e devolve o que o jogador digitou. Ela é **assíncrona** — retorna uma `Promise` —, porque precisa esperar o usuário terminar de digitar e apertar Enter.

**Como usa:**

```js
import { useQuestion } from './src/services/question/use-question'

const nome = await useQuestion('Qual o seu nome?')
```

- Recebe a pergunta como texto (`string`);
- Devolve a resposta do jogador como texto (`string`);
- Precisa de `await` (ou `.then()`), e o `await` só funciona dentro de uma função `async`.

**Exemplos:**

```js
// Pergunta simples
const nome = await useQuestion('Qual o seu nome?')

// Convertendo a resposta para número
const idade = Number(await useQuestion('Qual a sua idade?'))

// Menu de opções
const opcao = await useQuestion(
  'O que deseja fazer?\n1 - Trabalhar\n2 - Treinar\n3 - Dormir\n'
)
```

### useLocalStorage

**O que é:** função que devolve um objeto de armazenamento local — funciona como o `localStorage` do navegador, guardando os dados em pares **chave → valor**. É usado para persistir o estado do jogo (personagens, dinheiro, energia, habilidades...).

**Como usa:**

```js
import { useLocalStorage } from './src/services/local-storage/use-local-storage'

const localStorage = useLocalStorage()
```

Métodos usados no projeto:

| Método                  | Para que serve                                           |
| ----------------------- | -------------------------------------------------------- |
| `setString(chave, valor)` | Guarda um texto                                         |
| `getString(chave)`        | Lê um texto guardado                                    |
| `setObject(chave, valor)` | Guarda um objeto ou array (serializa em JSON)           |
| `getObject(chave)`        | Lê um objeto ou array guardado (já devolve desserializado) |

> ⚠️ Use `setObject`/`getObject` para objetos e arrays, e `setString`/`getString` para textos. Salvar um objeto com `setString` guardaria algo como `[object Object]`.

**Exemplos:**

```js
const localStorage = useLocalStorage()
const nome = await useQuestion('Qual o seu nome?')

// Guardando
localStorage.setString('nome-string', nome)
localStorage.setObject('nome-obj', { nome })
localStorage.setObject('nome-array', [{ nome }])

// Lendo
console.log(localStorage.getString('nome-string')) // "Maria"
console.log(localStorage.getObject('nome-obj'))    // { nome: 'Maria' }
console.log(localStorage.getObject('nome-array'))  // [ { nome: 'Maria' } ]
```

### Exemplo completo (`index.js`)

```js
import { useQuestion } from './src/services/question/use-question'
import { useLocalStorage } from './src/services/local-storage/use-local-storage'

const main = async () => {
  const localStorage = useLocalStorage()
  const nome = await useQuestion('Qual o seu nome?')

  localStorage.setString('nome-string', nome)
  localStorage.setObject('nome-obj', { nome })
  localStorage.setObject('nome-array', [{ nome }])

  console.log(localStorage.getString('nome-string'))
  console.log(localStorage.getObject('nome-obj'))
  console.log(localStorage.getObject('nome-array'))
}

main()
```

**Pontos de atenção:**

- Todo o código que usa `useQuestion` precisa estar dentro de uma função `async` — daí o padrão `const main = async () => { ... }` seguido de `main()`;
- Esquecer o `await` faz a variável receber uma `Promise` em vez da resposta do jogador;
- As chaves (`'nome-string'`, `'nome-obj'`...) são livres, mas convém padronizá-las, já que é por elas que o dado é recuperado depois.
