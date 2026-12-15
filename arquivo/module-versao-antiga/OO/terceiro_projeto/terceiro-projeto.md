
## Project - Transfer Market

### Classes

Model a solution in which the main classes are Jogador and Clube. The details of each are specified throughout this section.

### Clube
The club must have attributes such as: name, historical reputation, and available cash balance.

### Jogador
The Jogador must have attributes such as: name, age, current club, historical reputation, financial appetite, price. No object may be of type jogador. When instantiating a player, the object must be one of the specialization types detailed below in the Player Types section.

### `Player Business Rules`

`RN01`.: the player must have a method that returns the name of the club they are playing for. If the athlete has no club, it must return "Sem Clube" (No Club).  
`RN02`: the athlete's historical reputation must be in a range from zero (low reputation) to ten (high reputation).  
`RN03`: the player's financial appetite must be of only three types. They are:

>1. INDIFERENTE: the offer value must be at least the same as their price.

>2. CONSERVADOR: the offer value must be at least 40% above their price.

>3. MERCENARIO: the offer value must be at least 80% above their price.

`RN04`: the player must have a method that, given an incoming club, returns information determining whether the player is interested in being transferred to the club in question; by default, the player should only be interested in playing for a club that has a historical reputation of at least 1 point.

`RN06`: the player must have a method that returns their purchase value; by default, the calculation of the player's purchase value returns their price increased by the percentage corresponding to their financial appetite.

`RN07`: the player must have a method for transferring clubs which, as a result, will update their current club.

### *Player Types*
`Goleiro`
Goalkeeper Business Rules

`RN08`: the goalkeeper must have information about the number of penalties saved in the year.

`RN09`: the calculation of the goalkeeper's purchase value has an increase of 4% for each saved penalty over the standard calculation value (RN06).

`Zagueiro`
Defender Business Rules

`RN10`: the calculation of the defender's purchase value has a 20% discount over the standard calculation value (RN06), but only for athletes over 30 years old.

`Meio-Campo`
Midfielder Business Rules

`RN11`: the calculation of the midfielder's purchase value has a 30% discount over the standard calculation value (RN06), but only for athletes over 30 years old.

`RN12`: the midfielder is interested in changing clubs only when the team's historical reputation is at least 2 points lower than their own. (Yes, they only agree to move to a worse team, for some reason)

`Lateral`
Full-back Business Rules

`RN13`: the full-back must have information about the number of accurate crosses in the year.

`RN14`: the calculation of the full-back's purchase value has an increase of 2% for each accurate cross, calculated over the standard calculation value (RN06).

`RN15`: the calculation of the full-back's purchase value has a 30% discount over the value calculated with the RN14 increases, but only for athletes over 28 years old. (The first contract in history where the guy earns less for playing better)

`Atacante`
Forward Business Rules

`RN16`: the forward must have information about the number of goals scored in the year.

`RN17`: the calculation of the forward's purchase value has an increase of 1% for each goal over the standard calculation value (RN06).

`RN18`: the calculation of the forward's purchase value has a 25% discount over the value calculated with the increases (RN18), but only for athletes over 30 years old.

`RN19`: the forward is interested in changing clubs only when the club's historical reputation is higher than their own.

### *Negociacao*
This will be the central class of the solution, where all the checks and procedures necessary for the negotiation will be carried out.

Negotiation Business Rules

`RN20`: in the negotiation it must be checked whether the player is interested in playing for the offering club.

`RN21`: in the negotiation it must be checked whether the club can afford the player's purchase value.

`RN22`: the player's club transfer must occur in the Negociacao, provided that RN20 and RN21 are positive.

`RN23`: if the transfer is completed, the club's available cash balance must be updated.

### *General Rules*
`RN24`: the only public method of the negociação class must have the following signature: public boolean negociar(Clube clubeInteressado, Jogador jogadorDeInteresse).

`RN25`: according to the rules described throughout the statement, the negociar method must return true when it was possible to complete the transfer and false when it was not.

### Test Examples

```java
@Test
public void deveSerPossivelNegociarUmGoleiroComUmClubeQueTemSaldoEmCaixa() {

    Negociacao negociacao = new Negociacao();
    Clube clube = new Clube("Grêmio", 10, BigDecimal.valueOf(100000000));
    Goleiro goleiro = new Goleiro("Marcelo Grohe", 33, null, 8, new Indiferente(), BigDecimal.valueOf(800500), 12);

    boolean foiPossivelNegociar = negociacao.negociar(clube, goleiro);

    Assert.assertTrue(foiPossivelNegociar);
}

@Test
public void naoDeveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMenorQueASua() {

    Negociacao negociacao = new Negociacao();
    Clube clube = new Clube("Internacional", 3, BigDecimal.valueOf(100000000));
    Atacante atacante = new Atacante("Cristiano Ronaldo", 35, null, 10, new Conservador(), BigDecimal.valueOf(800500), 20);

    boolean foiPossivelNegociar = negociacao.negociar(clube, atacante);

    Assert.assertFalse(foiPossivelNegociar);
}
```


>Negociacao  
Clube  
Goleiro  
Atacante  
Indiferente  
Conservador  


### Mandatory Tests

>The submitted solution must contain unit tests with the following names:  
deveSerPossivelNegociarUmGoleiroComUmClubeQueTemSaldoEmCaixa  
naoDeveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMenorQueASua  
naoDeveSerPossivelNegociarPorFaltaDeCaixaDisponivel  
deveCalcularCorretamenteOPrecoDoMeioCampoComMenosDeTrintaAnos  
deveCalcularCorretamenteOPrecoDoMeioCampoComMaisDeTrintaAnos  


`What I changed: I removed the public keyword from all @Test methods in the 5 files (the classes remain public, only the methods became package-private). It's the pattern recommended by JUnit 5 — the test runner accesses the methods via reflection within the same package, so public was redundant.`