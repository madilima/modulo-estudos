## Project - Pokémon Battle

Pokémon is one of the most popular entertainment franchises in the world, created by Nintendo, Game Freak, and Creatures in 1996. The first game was originally released for the Game Boy, but the series quickly expanded to other media, such as cartoons, movies, and collectible cards.

In the world of Pokémon, trainers capture creatures called Pokémon, each of which has unique types, attributes, and moves.

Trainers capture Pokémon and use them to take part in friendly battles against other trainers. During battles, the Pokémon use moves to attack the opponent and, in certain cases, the trainers can also use Items to help their Pokémon win.

In this version of the battle, the arena also has positions. Each Pokémon needs to move across the field until its moves are within range to hit the opponent. The battle ends when all of one trainer's Pokémon are defeated.

The solution must use object orientation and cannot rely on checks by the concrete name of a Pokémon.

## Part 1

### Pokémon

Every Pokémon must have:

- Name;
- Type;
- Initial and current health points;
- Attack;
- Defense;
- Special attack;
- Special defense;
- Speed;
- At least two moves.

In addition, the Pokémon must have the following methods:

- A `falar()` method that returns its own name.
- A `calcularDano()` method that takes the opponent Pokémon and the move used, returning the damage value.

The current health can never be less than zero, and a Pokémon is considered defeated when its health reaches zero.

### Charmander

Type: FOGO

```text
pontosDeSaude: 39
ataque: 52
defesa: 43
ataqueEspecial: 60
defesaEspecial: 50
velocidade: 65
```

Moves:

- Brasas — power 70, type FOGO, category ESPECIAL;
- Rosnar — power 0, type NORMAL, category STATUS. Reduces the opponent's attack by 20% until the end of the battle and can only be used once per battle.

### Squirtle

Type: AGUA

```text
pontosDeSaude: 44
ataque: 48
defesa: 65
ataqueEspecial: 50
defesaEspecial: 64
velocidade: 43
```

Moves:

- Bolhas — power 75, type AGUA, category ESPECIAL;
- Mordida — power 70, type NORMAL, category FISICO.

### Bulbasaur

Type: GRAMA

```text
pontosDeSaude: 45
ataque: 49
defesa: 49
ataqueEspecial: 65
defesaEspecial: 65
velocidade: 45
```

Moves:

- Folha Navalha — power 60, type GRAMA, category FISICO;
- Amnesia — power 0, type NORMAL, category STATUS. Increases the user's defense and special defense by 20% until the end of the battle and can only be used once per battle.

### Pikachu

Type: ELETRICO

```text
pontosDeSaude: 35
ataque: 55
defesa: 40
ataqueEspecial: 50
defesaEspecial: 50
velocidade: 90
```

Moves:

- Ataque Rapido — power 60, type NORMAL, category FISICO;
- Choque do Trovao — power 70, type ELETRICO, category ESPECIAL.

### Attributes

All Pokémon have initial attributes of health points, attack, special attack, defense, special defense, and speed.

During the battle, health points are reduced by the attacks received. Attacks and items can also change other attributes according to their rules. The current health can never exceed the initial health due to a healing effect, nor drop below zero.

### Moves

Pokémon can use moves during battles to deal damage to their opponents or change their attributes.

#### Categories and damage calculation

Every move has:

- Name;
- Power, between 0 and 100;
- Elemental type;
- Category.

Every move must belong to one of the following categories:

- Physical;
- Special;
- Status.

Physical moves use attack against defense:

```text
dano = ceil(0.5 * poder * efetividade * ataqueDoAtacante / defesaDoDefensor)
```

Special moves use special attack against special defense:

```text
dano = ceil(0.5 * poder * efetividade * ataqueEspecialDoAtacante / defesaEspecialDoDefensor)
```

Status moves do not cause direct damage and apply the effect described by the move.

The damage must be an integer and rounded up. There is no STAB bonus or power points (PP) in this exercise.

#### Random critical hit

Every FISICO or ESPECIAL move that hits the opponent has a 10% chance of causing a critical hit.

- A critical hit multiplies the final damage by 2;
- The chance must be rolled separately for each attack;
- STATUS moves cannot cause a critical hit;
- The roll happens after the move is chosen and before the damage is applied;
- The damage rounding occurs before the critical multiplication.

Example:

```text
dano calculado e arredondado: 33
acerto normal: 33
acerto crítico: 66
```

Randomness must be isolated. The implementation normally used can rely on `Random`, but it is not allowed to instantiate `Random` directly inside the damage calculation or the Pokémon. Tests must be able to provide a fake Sorteador that always returns `true` or `false`.

### Types

Every Pokémon has a type attached to it. Each move also has its own type.

This typing plays a crucial role in battles, since it determines whether a move is resisted, neutral, or very effective against the opponent Pokémon.

#### Effectiveness matrix

The types used in this exercise are:

- Fogo;
- Água;
- Grama;
- Elétrico;
- Normal.

The damage multiplier must be obtained from the matrix below, comparing the move's type with the defending Pokémon's type.

| Move / Defender | Fogo | Água | Grama | Elétrico | Normal |
| --- | --- | --- | --- | --- | --- |
| Fogo | 0.5 | 0.5 | 2.0 | 1.0 | 1.0 |
| Água | 2.0 | 0.5 | 0.5 | 1.0 | 1.0 |
| Grama | 0.5 | 2.0 | 0.5 | 1.0 | 1.0 |
| Elétrico | 1.0 | 2.0 | 0.5 | 0.5 | 1.0 |
| Normal | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 |

Constraints:

- the matrix must be represented by a data structure;
- it is not allowed to implement effectiveness with a sequence of if/else;
- new moves and new type combinations must work without any change to the Arena.

## Part 2

### Trainer

Each trainer has:

- Name;
- Ordered list of Pokémon;
- At most one item;
- Personality;
- Active Pokémon.

In addition, the Treinador class must have:

- Three constructors: the first providing only the name, the second providing name and item, and the third providing name, item, and personality.
- An `adicionarAoTime()` method that takes a Pokémon.
- A `getPokemonAtual()` method that returns the active Pokémon.
- A `perdeu()` method that reports whether all of the trainer's Pokémon have been defeated.

Treinador must override `equals()`, `hashCode()`, and `toString()`.

### Personalities

- **Imprudente** (Reckless): never makes a voluntary switch and chooses the physical or special move that deals the most damage. If only a status move is available, it uses the first one.
- **Cauteloso** (Cautious): can voluntarily switch at most once every five turns. When possible, it switches to a Pokémon with an advantage over the opponent and chooses the move that deals the most damage.
- **Estrategista** (Strategist): when the effect has not yet been used, it uses a status move before damage-dealing moves; then it chooses the move that deals the most damage.

A voluntary switch consumes the trainer's action. The substitute Pokémon takes the same position as the previous one and cannot attack or move in that round.

## Part 3

### Item

During battles, trainers have the possibility of using an item on their active Pokémon.

Every item must have:

- A `usarItem()` method that takes the Pokémon on which the item will be used.
- A `getTurnoDeAcionamento()` method that returns the turn on which the item must be used.

The item belongs to the trainer, can be used only once, and affects their active Pokémon. It is used at the start of the activation turn, before any attack, switch, or movement in the arena.

### Potion

- Heals 50 health points, without exceeding the initial health;
- Activation turn: 2.

### Attack X

- Increases attack by 200 points until the end of the battle;
- Activation turn: 1.

### Special Attack X

- Increases special attack by 200 points until the end of the battle;
- Activation turn: 1.

## Part 4

### Arena

The arena is where two Pokémon trainers face off, each using their own team. During the battle, each trainer uses only one Pokémon at a time.

#### Arena map

The arena has ten positions, numbered from 0 to 9, and each position holds at most one Pokémon.

- the first trainer's Pokémon enters at position 0 and advances to the right;
- the second trainer's Pokémon enters at position 9 and advances to the left;
- Pokémon cannot leave the bounds, cross another Pokémon, or occupy the same position;
- when a Pokémon is defeated, it is removed immediately;
- the trainer's next living Pokémon enters at the starting position of its side (0 or 9);
- if the starting position is occupied, the entry occurs at the first free position found toward the center;
- a Pokémon that entered due to a defeat does not act in the round it entered.

The map representation must be a structure with ten positions. In addition, the Arena must have:

- A `buscarPosicao()` method that takes a position and returns the Pokémon in it.
- An overload of the `buscarPosicao()` method that takes a Pokémon and returns its position, or -1 if it is not on the map.
- An `exibirMapa()` method that returns a textual representation of the ten positions.

Example:

```text
|C| | | | | | | | |S|
```

#### Move range

- FISICO move: reaches an opponent one position away;
- ESPECIAL move: reaches an opponent up to three positions away;
- STATUS move: reaches the user itself or an opponent up to three positions away, depending on the effect.

The distance is the absolute difference between the positions. It is not possible to hit a target out of range.

#### Movement

On the Pokémon's turn:

- It attacks if it has a valid move that reaches the opponent;
- If no move can reach the opponent, it moves toward it;
- Pokémon with speed less than 80 advance one position;
- Pokémon with speed equal to or greater than 80 advance up to two positions;
- The movement stops before an occupied position and can never pass the opponent.

If there is more than one valid attack option, the trainer's personality defines the chosen move.

#### Turns and position changes

At the start of each round, the Arena must record which Pokémon were active and able to act. This record represents the initial state of the round and must not be changed when a Pokémon moves, is switched, or is replaced.

Mandatory rules:

- Only the Pokémon recorded at the start of the round can act;
- Each recorded Pokémon can act at most once in the round;
- The order of actions is defined by the highest speed;
- In a tie, the Pokémon of the first trainer provided in the Arena constructor acts first;
- If a Pokémon is defeated before its turn, it loses its action;
- Switching or moving a Pokémon does not grant it a new action;
- A Pokémon that enters during the round can only act in the following round;
- After acting, a Pokémon does not act again in that round.

Flow of each round:

1. Record the active Pokémon that are able to act;
2. Use the items whose activation turn has been reached;
3. Decide any voluntary switches;
4. Define the order of action by speed;
5. Execute one action for each recorded Pokémon that is still alive and able to act;
6. Remove the defeated ones and insert the substitutes;
7. Check the victory condition.

### Battle

In addition, the Arena class must have:

- A constructor that takes two trainers.
- A second constructor that takes two trainers and a Sorteador, allowing randomness to be controlled in the tests.
- A `batalhar()` method that runs the battle and returns the winning trainer.

The battle ends when all of a trainer's Pokémon are defeated. `batalhar()` returns the winning trainer.

The Arena coordinates the rounds, but the damage calculation, the effectiveness matrix, and the move selection must be separate and testable in isolation.

The first constructor uses the default random Sorteador. The second exists to allow deterministic scenarios and tests.

### Important

- A defeated Pokémon does not act and does not remain on the map.
- Attacking and moving are alternatives: the Pokémon performs only one of these actions on its turn.
- Switching consumes the full action of the round.
- The turn count affects only items and the switch interval of the cautious trainer.
- The battle does not end based on the number of turns.
- It is not allowed to use concrete Pokémon names inside the Arena to decide damage, range, move, or switch.
- The solution must accept new Pokémon and moves created in the tests.
- Randomness cannot make the tests unstable: scenarios that validate exact values must inject a controlled Sorteador.

### Notes

Although the demonstrations in the videos use older versions of Java and JUnit, the exercises must be done in Java 21 with JUnit 5. The test methods are very similar between versions; if you find any difference, consult the official JUnit 5 documentation.

Do not modify the files listed below. They are part of the automated validation of the submission (CI):

```text
pom.xml
expected_classes.txt
expected_tests.txt
.gitea/workflows/ci.yaml
```

### Mandatory Classes

The submitted solution must contain .java files in `src/main/java` with the following class names:

>Charmander  
Squirtle  
Bulbasaur  
Pikachu  
Treinador  
Arena  
Pocao  
XAtaqueEspecial

The CI pipeline validates the presence of these files as listed in expected_classes.txt at the root of the repository.

### Mandatory Tests

The submitted solution must contain unit tests with the following names:

>deveAplicarMatrizDeEfetividadeNoCalculoDeDano  
deveArredondarDanoParaCima  
deveDobrarDanoQuandoOcorrerAcertoCritico  
deveManterDanoNormalQuandoNaoOcorrerAcertoCritico  
devePermitirControlarAleatoriedadeNosTestes  
deveMoverPokemonEmDirecaoAoAdversarioForaDoAlcance  
deveImpedirDoisPokemonNaMesmaPosicao  
deveImpedirPokemonDeUltrapassarAdversario  
devePermitirApenasUmaAcaoPorPokemonNaRodada  
deveImpedirPokemonRecemInseridoDeAgirNaMesmaRodada  
deveRemoverPokemonDerrotadoDoMapa  
deveConsumirAcaoAoTrocarPokemon  
deveUsarItemAntesDasAcoesDaRodada  
deveEncerrarBatalhaRetornandoTreinadorVencedor

### Evaluation criteria

- Correctness of the damage calculation and the effectiveness matrix;
- Isolation and control of randomness;
- Consistency of positions after attacks, movements, switches, and defeats;
- Guarantee of a single action per Pokémon in each round;
- Correct application of range, direction, and speed;
- Separation between domain rules and Arena coordination;
- Unit tests;
- Absence of hardcoded values or results.
