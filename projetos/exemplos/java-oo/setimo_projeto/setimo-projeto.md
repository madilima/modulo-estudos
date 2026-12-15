## Projeto - Batalha Pokémon

Pokémon é uma das franquias de entretenimento mais populares do mundo, criada pela Nintendo, Game Freak e Creatures em 1996. O primeiro jogo foi originalmente lançado para o Game Boy, mas a série rapidamente se expandiu para outras mídias, como desenhos animados, filmes e cartas colecionáveis.

No mundo de Pokémon, treinadores capturam criaturas chamadas Pokémon, sendo que cada uma delas possui tipos, atributos e movimentos únicos.

Os treinadores capturam Pokémon e os utilizam para participar de batalhas amistosas contra outros treinadores. Durante as batalhas, os Pokémon utilizam movimentos para atacar o adversário e, em certos casos, os treinadores também podem utilizar Itens para ajudar seu Pokémon a vencer.

Nesta versão da batalha, a arena também possui posições. Cada Pokémon precisa se deslocar pelo campo até que seus movimentos tenham alcance para atingir o adversário. A batalha termina quando todos os Pokémon de um dos treinadores forem derrotados.

A solução deve utilizar orientação a objetos e não pode depender de verificações pelo nome concreto de um Pokémon.

## Parte 1

### Pokémon

Todo Pokémon deve possuir:

- Nome;
- Tipo;
- Pontos de saúde iniciais e atuais;
- Ataque;
- Defesa;
- Ataque especial;
- Defesa especial;
- Velocidade;
- Ao menos dois movimentos.

Além disso, os Pokémon devem possuir os seguintes métodos:

- Um método `falar()` que retorna o próprio nome.
- Um método `calcularDano()` que recebe o Pokémon adversário e o movimento utilizado, retornando o valor do dano.

A vida atual nunca pode ser menor que zero e um Pokémon é considerado derrotado quando sua vida chega a zero.

### Charmander

Tipo: FOGO

```text
pontosDeSaude: 39
ataque: 52
defesa: 43
ataqueEspecial: 60
defesaEspecial: 50
velocidade: 65
```

Movimentos:

- Brasas — poder 70, tipo FOGO, categoria ESPECIAL;
- Rosnar — poder 0, tipo NORMAL, categoria STATUS. Reduz o ataque do oponente em 20% até o fim da batalha e só pode ser usado uma vez por batalha.

### Squirtle

Tipo: AGUA

```text
pontosDeSaude: 44
ataque: 48
defesa: 65
ataqueEspecial: 50
defesaEspecial: 64
velocidade: 43
```

Movimentos:

- Bolhas — poder 75, tipo AGUA, categoria ESPECIAL;
- Mordida — poder 70, tipo NORMAL, categoria FISICO.

### Bulbasaur

Tipo: GRAMA

```text
pontosDeSaude: 45
ataque: 49
defesa: 49
ataqueEspecial: 65
defesaEspecial: 65
velocidade: 45
```

Movimentos:

- Folha Navalha — poder 60, tipo GRAMA, categoria FISICO;
- Amnesia — poder 0, tipo NORMAL, categoria STATUS. Aumenta defesa e defesa especial do usuário em 20% até o fim da batalha e só pode ser usado uma vez por batalha.

### Pikachu

Tipo: ELETRICO

```text
pontosDeSaude: 35
ataque: 55
defesa: 40
ataqueEspecial: 50
defesaEspecial: 50
velocidade: 90
```

Movimentos:

- Ataque Rapido — poder 60, tipo NORMAL, categoria FISICO;
- Choque do Trovao — poder 70, tipo ELETRICO, categoria ESPECIAL.

### Atributos

Todos os Pokémon possuem atributos iniciais de pontos de saúde, ataque, ataque especial, defesa, defesa especial e velocidade.

Durante a batalha, os pontos de saúde são reduzidos pelos ataques recebidos. Ataques e itens também podem alterar outros atributos conforme suas regras. A vida atual nunca pode ultrapassar a vida inicial por efeito de cura nem ficar abaixo de zero.

### Movimentos

Os Pokémon podem utilizar movimentos durante as batalhas para causar dano a seus adversários ou alterar seus atributos.

#### Categorias e cálculo de dano

Todo movimento possui:

- Nome;
- Poder, entre 0 e 100;
- Tipo elemental;
- Categoria.

Todo movimento deve pertencer a uma das seguintes categorias:

- Físico;
- Especial;
- Status.

Movimentos físicos usam ataque contra defesa:

```text
dano = ceil(0.5 * poder * efetividade * ataqueDoAtacante / defesaDoDefensor)
```

Movimentos especiais usam ataque especial contra defesa especial:

```text
dano = ceil(0.5 * poder * efetividade * ataqueEspecialDoAtacante / defesaEspecialDoDefensor)
```

Movimentos de status não causam dano direto e aplicam o efeito descrito pelo movimento.

O dano deve ser inteiro e arredondado para cima. Não há bônus STAB nem pontos de poder (PP) neste exercício.

#### Acerto crítico aleatório

Todo movimento FISICO ou ESPECIAL que acertar o adversário possui 10% de chance de causar um acerto crítico.

- Um acerto crítico multiplica o dano final por 2;
- A chance deve ser sorteada separadamente para cada ataque;
- Movimentos de STATUS não podem causar acerto crítico;
- O sorteio acontece depois da escolha do movimento e antes da aplicação do dano;
- O arredondamento do dano ocorre antes da multiplicação do crítico.

Exemplo:

```text
dano calculado e arredondado: 33
acerto normal: 33
acerto crítico: 66
```

A aleatoriedade deve estar isolada. A implementação usada normalmente pode utilizar `Random`, mas não é permitido instanciar `Random` diretamente dentro do cálculo de dano ou dos Pokémon. Testes devem poder fornecer um Sorteador falso que sempre retorne `true` ou `false`.

### Tipos

Todo Pokémon possui um tipo atrelado a ele. Cada movimento também possui seu próprio tipo.

Essa tipagem tem um papel crucial nas batalhas, pois determina se um movimento é resistente, neutro ou muito efetivo contra o Pokémon adversário.

#### Matriz de efetividade

Os tipos utilizados neste exercício são:

- Fogo;
- Água;
- Grama;
- Elétrico;
- Normal.

O multiplicador de dano deve ser obtido da matriz abaixo, comparando o tipo do movimento com o tipo do Pokémon defensor.

| Movimento / Defensor | Fogo | Água | Grama | Elétrico | Normal |
| --- | --- | --- | --- | --- | --- |
| Fogo | 0.5 | 0.5 | 2.0 | 1.0 | 1.0 |
| Água | 2.0 | 0.5 | 0.5 | 1.0 | 1.0 |
| Grama | 0.5 | 2.0 | 0.5 | 1.0 | 1.0 |
| Elétrico | 1.0 | 2.0 | 0.5 | 0.5 | 1.0 |
| Normal | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 |

Restrições:

- a matriz deve ser representada por uma estrutura de dados;
- não é permitido implementar a efetividade com uma sequência de if/else;
- novos movimentos e novas combinações de tipos devem funcionar sem alteração na Arena.

## Parte 2

### Treinador

Cada treinador possui:

- Nome;
- Lista ordenada de Pokémon;
- No máximo um item;
- Personalidade;
- Pokémon ativo.

Além disso, a classe Treinador deve possuir:

- Três construtores: o primeiro informando apenas o nome, o segundo informando nome e item e o terceiro informando nome, item e personalidade.
- Um método `adicionarAoTime()` que recebe um Pokémon.
- Um método `getPokemonAtual()` que retorna o Pokémon ativo.
- Um método `perdeu()` que informa se todos os Pokémon do treinador foram derrotados.

Treinador deve sobrescrever `equals()`, `hashCode()` e `toString()`.

### Personalidades

- **Imprudente**: nunca realiza troca voluntária e escolhe o movimento físico ou especial que causa mais dano. Se só houver movimento de status disponível, usa o primeiro.
- **Cauteloso**: pode trocar voluntariamente no máximo uma vez a cada cinco turnos. Quando possível, troca para um Pokémon com vantagem contra o adversário e escolhe o movimento que causa mais dano.
- **Estrategista**: quando o efeito ainda não foi usado, utiliza um movimento de status antes de movimentos que causam dano; depois escolhe o movimento que causa mais dano.

Uma troca voluntária consome a ação do treinador. O Pokémon substituto ocupa a mesma posição do anterior e não pode atacar nem se movimentar naquela rodada.

## Parte 3

### Item

Durante as batalhas, os treinadores têm a possibilidade de utilizar um item no seu Pokémon ativo.

Todo item deve possuir:

- Um método `usarItem()` que recebe o Pokémon no qual o item será utilizado.
- Um método `getTurnoDeAcionamento()` que retorna o turno em que o item deve ser usado.

O item pertence ao treinador, pode ser usado uma única vez e afeta seu Pokémon ativo. Ele é utilizado no início do turno de acionamento, antes de qualquer ataque, troca ou movimento na arena.

### Poção

- Cura 50 pontos de saúde, sem ultrapassar a vida inicial;
- Turno de acionamento: 2.

### Ataque X

- Aumenta o ataque em 200 pontos até o fim da batalha;
- Turno de acionamento: 1.

### Ataque Especial X

- Aumenta o ataque especial em 200 pontos até o fim da batalha;
- Turno de acionamento: 1.

## Parte 4

### Arena

A arena é onde dois treinadores Pokémon se enfrentam, cada um utilizando seu próprio time. Durante a batalha, cada treinador utiliza apenas um Pokémon por vez.

#### Mapa da arena

A arena possui dez posições, numeradas de 0 a 9, e cada posição comporta no máximo um Pokémon.

- o Pokémon do primeiro treinador entra na posição 0 e avança para a direita;
- o Pokémon do segundo treinador entra na posição 9 e avança para a esquerda;
- Pokémon não podem sair dos limites, atravessar outro Pokémon ou ocupar a mesma posição;
- quando um Pokémon é derrotado, ele é removido imediatamente;
- o próximo Pokémon vivo do treinador entra na posição inicial de seu lado (0 ou 9);
- se a posição inicial estiver ocupada, a entrada ocorre na primeira posição livre encontrada em direção ao centro;
- um Pokémon que entrou por derrota não age na rodada em que entrou.

A representação do mapa deve ser uma estrutura com dez posições. Além disso, a Arena deve possuir:

- Um método `buscarPosicao()` que recebe uma posição e retorna o Pokémon que está nela.
- Uma sobrecarga do método `buscarPosicao()` que recebe um Pokémon e retorna sua posição, ou -1 caso ele não esteja no mapa.
- Um método `exibirMapa()` que retorna uma representação textual das dez posições.

Exemplo:

```text
|C| | | | | | | | |S|
```

#### Alcance dos movimentos

- Movimento FISICO: alcança um adversário a uma posição de distância;
- Movimento ESPECIAL: alcança um adversário a até três posições de distância;
- Movimento STATUS: alcança o próprio usuário ou um adversário a até três posições, conforme o efeito.

A distância é a diferença absoluta entre as posições. Não é possível atingir um alvo fora do alcance.

#### Deslocamento

No turno do Pokémon:

- Ele ataca se possuir um movimento válido que alcance o adversário;
- Se nenhum movimento puder alcançar o adversário, ele se desloca em direção a ele;
- Pokémon com velocidade menor que 80 avançam uma posição;
- Pokémon com velocidade igual ou maior que 80 avançam até duas posições;
- O deslocamento termina antes de uma posição ocupada e nunca pode ultrapassar o adversário.

Se houver mais de uma opção de ataque válida, a personalidade do treinador define o movimento escolhido.

#### Turnos e mudança de posição

No início de cada rodada, a Arena deve registrar quais Pokémon estavam ativos e aptos a agir. Esse registro representa o estado inicial da rodada e não deve ser alterado quando um Pokémon se movimentar, for trocado ou for substituído.

Regras obrigatórias:

- Somente os Pokémon registrados no início da rodada podem agir;
- Cada Pokémon registrado pode agir no máximo uma vez na rodada;
- A ordem das ações é definida pela maior velocidade;
- Em empate, age primeiro o Pokémon do primeiro treinador informado no construtor da Arena;
- Se um Pokémon for derrotado antes de sua vez, ele perde a ação;
- Trocar ou deslocar um Pokémon não lhe concede uma nova ação;
- Um Pokémon que entrar durante a rodada só poderá agir na rodada seguinte;
- Depois de agir, um Pokémon não volta a agir naquela rodada.

Fluxo de cada rodada:

1. Registrar os Pokémon ativos e aptos a agir;
2. Usar os itens cujo turno de acionamento foi alcançado;
3. Decidir eventuais trocas voluntárias;
4. Definir a ordem de ação pela velocidade;
5. Executar uma ação de cada Pokémon registrado que ainda esteja vivo e apto a agir;
6. Remover derrotados e inserir os substitutos;
7. Verificar a condição de vitória.

### Batalha

Além disso, a classe Arena deve possuir:

- Um construtor que recebe dois treinadores.
- Um segundo construtor que recebe dois treinadores e um Sorteador, permitindo controlar a aleatoriedade nos testes.
- Um método `batalhar()` que executa a batalha e retorna o treinador vencedor.

A batalha termina quando todos os Pokémon de um treinador forem derrotados. `batalhar()` retorna o treinador vencedor.

A Arena coordena as rodadas, mas o cálculo de dano, a matriz de efetividade e a escolha de movimento devem estar separados e ser testáveis isoladamente.

O primeiro construtor utiliza o sorteador aleatório padrão. O segundo existe para permitir cenários e testes determinísticos.

### Importante

- Um Pokémon derrotado não age e não permanece no mapa.
- Atacar e deslocar são alternativas: o Pokémon realiza apenas uma dessas ações em seu turno.
- Trocar consome a ação completa da rodada.
- A contagem de turnos influencia apenas itens e o intervalo de trocas do treinador cauteloso.
- A batalha não termina por quantidade de turnos.
- Não é permitido usar nomes concretos de Pokémon dentro da Arena para decidir dano, alcance, movimento ou troca.
- A solução deve aceitar novos Pokémon e movimentos criados nos testes.
- A aleatoriedade não pode tornar os testes instáveis: cenários que validam valores exatos devem injetar um Sorteador controlado.

### Observações

Apesar de que nos vídeos as demonstrações utilizam versões mais antigas do Java e do JUnit, os exercícios devem ser realizados em Java 21 com JUnit 5. Os métodos de teste são muito similares entre as versões; caso encontre alguma diferença, consulte a documentação oficial do JUnit 5.

Não modifique os arquivos listados abaixo. Eles fazem parte da validação automática da entrega (CI):

```text
pom.xml
expected_classes.txt
expected_tests.txt
.gitea/workflows/ci.yaml
```

### Classes Obrigatórias

Devem existir obrigatoriamente na solução entregue arquivos .java em `src/main/java` com os seguintes nomes de classe:

>Charmander  
Squirtle  
Bulbasaur  
Pikachu  
Treinador  
Arena  
Pocao  
XAtaqueEspecial

A pipeline de CI valida a presença desses arquivos conforme listado em expected_classes.txt na raiz do repositório.

### Testes Obrigatórios

Devem existir obrigatóriamente na solução entregue testes unitários com os seguintes nomes:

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

### Critérios de avaliação

- Correção do cálculo de dano e da matriz de efetividade;
- Isolamento e controle da aleatoriedade;
- Consistência das posições após ataques, deslocamentos, trocas e derrotas;
- Garantia de uma única ação por Pokémon em cada rodada;
- Aplicação correta de alcance, direção e velocidade;
- Separação entre regras de domínio e coordenação da Arena;
- Testes unitários;
- Ausência de valores ou resultados hardcoded.
