## Project - Space Exploration

Due to tragic events that occurred on planet Earth, the human race faced a shortage of natural resources in its home habitat and was forced to explore other planets in search of these resources. The goal of the assignment is to simulate this chaotic scenario.

### Resources

All resources have a `valor` (value) and a `peso` (weight), and neither can be modified after creation. The resources can be:

>Água (value: 180, weight: 10)  
Oxigênio (value: 300, weight: 2)  
Silício (value: 60, weight: 16)  
Ouro (value: 120, weight: 25)  
Ferro (value: 30, weight: 32)  

### Planet

Planets have a `posição` (position, int) and a list of `recursos` (resources), neither of which can be changed after creation. It must be possible to fetch the total value and the value-per-weight of this planet's resources, where the total value is the `sum of all the values` and the value-per-weight is the `division of the values by their respective weights`.

*Example: If a planet has the resources Água, Oxigênio, and Ouro:*

> Total value = value of água + value of oxigênio + value of ouro;  

>Value per weight = value of água / weight of água + value of oxigênio / weight of oxigênio + value of ouro / weight of ouro;

### Ship

When created, the ship must receive an amount of fuel; it spends 3L of fuel to travel one position. It must have an attribute called `posição`, which starts at 0. It must also implement the following methods:

`getQuantidadeDeCombustivel`

`explorar`: This takes a planet or a list of planets and returns a list of resources it managed to explore if it finished the exploration. When the ship goes to a planet, the amount of fuel spent to reach its position must be reduced. When there are no more planets to explore, the ship must return to its starting position; this trip also affects its fuel amount. If there is not enough fuel to reach a position, it must go as far as its amount allows, both on the way there and back. The fuel amount must be updated at the end of this method's execution.

Examples:

**[N _ _ P1 _ _ P2]**: In this case we have the ship at position 0, a planet P1 at position 3, and a planet P2 at position 6. The ship will go to P1, collect its resources, then to P2, collect the resources, and finally return to the starting position 0. If there is not enough fuel to reach P2, for example, the ship must be left adrift at the position it manages to reach.

**[N _ _ _ _ P]**: This case is simpler; we only need to explore one planet. The ship leaves position 0, goes to P at position 5, collects the resources, and returns to 0. If fuel runs out on either of the two trips, the ship must go as far as it can.

**NOTE: Use all values as int **(resource value, value per weight, position, fuel amount)

### *Test Example*

```java
@Test
public void deveFicarADerivaQuandoFaltarCombustivelParaIrAteUmPlaneta() {
    int posicaoEsperada = 3;
    int combustivelEsperado = 1;
    Nave milleniumFalcon = new Nave(10);
    Planeta tatooine = new Planeta(4, new ArrayList<>());

    List<Recurso> recursos = milleniumFalcon.explorar(tatooine);
    int posicaoResultante = milleniumFalcon.getPosicao();
    int combustivelFinal = milleniumFalcon.getQuantidadeDeCombustivel();

    Assert.assertTrue(recursos.isEmpty());
    Assert.assertEquals(combustivelEsperado, combustivelFinal);
    Assert.assertEquals(posicaoEsperada, posicaoResultante);
}
```

### Bonus
In the `explorar` method, when a list of planets is passed, there must also be a "priority" in which the Ship will explore the planets. This priority is tied to the Planet; it can be the position, the total value of its resources, or their value-per-weight. In the examples above, the priority was the position.

Example: I want to explore this list of planets with the total-value priority, so my ship must start with the planet with the highest total value and finish with the lowest.

Prove to me, through tests, that the priority changes the amount of fuel remaining at the end of the exploration. If I choose the position priority, more fuel should be left over than if I choose the amount of resources.

### Mandatory Classes
The submitted solution must contain .java files in src/main/java with the following class names:

>Nave  
Planeta

The CI pipeline validates the presence of these files as listed in expected_classes.txt at the root of the repository.

### **Mandatory Tests**
The submitted solution must contain unit tests with the following names:

>deveFicarADerivaQuandoFaltarCombustivelParaIrAteUmPlaneta  
deveTerValorTotalZeradoQuandoNaoExistirNenhumRecurso  
deveTerValorTotalQuandoExistirRecursosNoPlaneta  
deveTerValorPorPesoZeradoQuandoNaoExistirNenhumRecurso  
deveTerValorPorPesoQuandoExistirRecursosNoPlaneta