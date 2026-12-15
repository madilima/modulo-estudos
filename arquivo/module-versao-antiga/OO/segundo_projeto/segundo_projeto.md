##  Second Project - Naruto - Ninja Battle

In this exercise, we will model and simulate a battle between two ninjas. Read the rules carefully and turn everything that is being requested into Java classes, respecting the OO principles we have seen so far.

### *Jutsu*
Jutsu (術; literally means "skills/techniques") are the mystical arts a Ninja uses in battle. To use a technique, the Ninja will need to use their chakra. In this exercise, we will consider chakra to be the energy the Ninja spends to stay alive and attacking.

#### *Modeling*
Model a `Jutsu class` whose attributes are the amount of chakra it consumes when used and the damage (amount of chakra it removes from the opponent).
All attributes must be provided at the moment the Jutsu is instantiated and cannot be changed afterward.
Regarding the attribute for the amount of chakra consumed by the Jutsu, it must be of type `int` and 5 must be the maximum value that can be assigned.
Regarding the attribute for the damage (amount of chakra the Jutsu removes from the opponent), it must be of type `int` and 10 must be the maximum value that can be assigned.

### *Ninja*
Ninjas are the main focus and the main military power in the series. Most come from a hidden village, some of whom come from specialized Ninja clans, and they will carry out the battles in our exercise.

#### *Modeling*
Model a `Ninja class` whose attributes are the name, the chakra it has, and its main Jutsu.
All attributes must be provided at the moment the Ninja is instantiated.
The Ninja's chakra must be of type `int` and initialized with the value 100.
The Ninja must have an `atacar` method that takes its opponent Ninja as a parameter.
The Ninja must have a `receberGolpe` method that takes an `int` value as a parameter corresponding to the damage of the received blow.
The `atacar` method must invoke the opponent's `receberGolpe` method, providing the damage of the Ninja's main Jutsu.
The `receberGolpe` method must subtract the received damage value from the Ninja's chakra.
When attacking an opponent, the chakra value must be updated according to the Jutsu's consumption.

### *Battle*
Model a Batalha class in which the only public method should be `lutar`, which will take the two ninjas of the fight as parameters. Here is an example method signature:  

`public Ninja lutar(Ninja primeiroNinja, Ninja segundoNinja)`.

In the `lutar` method, each Ninja attacks its opponent 3 times.
The `lutar` method must return as the winning Ninja the one with the highest chakra at the end of the fight.
If there is a tie, the Ninja from the first parameter must be returned as the winner.

General Rules

If one of the Ninjas is named Itachi, he must always win, regardless of the opponent. Note: don't you dare claim he isn't the best of all.

### **Test Examples**

```java 
@Test
public void deveRetornarNinjaComJutsuMaisForteSeOsDoisGastamOMesmoChakra() {
    Jutsu jutsuNinjaUm = new Jutsu(5, 10);
    Ninja ninjaUm = new Ninja("Naruto", jutsuNinjaUm);

    Jutsu jutsuNinjaDois = new Jutsu(5, 8);
    Ninja ninjaDois = new Ninja("Gaara", jutsuNinjaDois);

    Batalha batalha = new Batalha();

    Ninja ninjaVencedor = batalha.lutar(ninjaUm, ninjaDois);

    Assert.assertSame(ninjaUm, ninjaVencedor);
}

@Test
public void deveAtualizarOChakraDoOponenteDeAcordoComODanoDoJutsoQuandoAtacar() {
    Jutsu jutsuNinjaAtacante = new Jutsu(5, 10);
    Ninja ninjaAtacante = new Ninja("Naruto", jutsuNinjaAtacante);

    Jutsu jutsuNinjaOponente = new Jutsu(5, 8);
    Ninja ninjaOponente = new Ninja("Gaara", jutsuNinjaOponente);

    int nivelChakraEsperado = 90;

    ninjaAtacante.atacar(ninjaOponente);

    Assert.assertEquals(nivelChakraEsperado, ninjaOponente.getChakra());
}
```

### Notes

Although the demonstrations in the videos use older versions of Java and JUnit, the exercises must be done in Java 21 with JUnit 5. The test methods are very similar between versions; if you find any difference, consult the official JUnit 5 documentation.

Do not modify the files listed below. They are part of the automated validation of the submission (CI):

`pom.xml
expected_classes.txt
expected_tests.txt
.gitea/workflows/ci.yaml
`
### Mandatory Classes

The submitted solution must contain .java files in src/main/java with the following class names:

>Jutsu  
Ninja  
Batalha  

The CI pipeline validates the presence of these files as listed in expected_classes.txt at the root of the repository.

### Mandatory Tests
The submitted solution must contain unit tests with the following names:

>deveRetornarNinjaComJutsuMaisForteSeOsDoisGastamOMesmoChakra  
deveAtualizarOChakraDoOponenteDeAcordoComODanoDoJutsoQuandoAtacar  
deveRetornarPrimeiroNinjaComoVencedorQuandoONomeForItachi
deveRetornarSegundoNinjaComoVencedorQuandoONomeForItachi
deveRetornarPrimeiroNinjaComoVencedorQuandoEmpatar