## Project - Army Manager

With the constant conflicts in Syria, the Islamic State terrorists, the territorial dispute between Japan and China over the Senkaku/Diaoyu islands, and the crisis in Ukraine, we have reasons to think that a third world war could break out at any moment, so WE'D BETTER BE PREPARED.

You will be responsible for building a system that simulates the costs of military missions, which must follow the rules below.

### **Rules**

### Military

There are 8 types of military personnel:

>Elite  
EspecialistaDoAr  
EspecialistaTerrestre  
PilotoAviao  
PilotoCaminhao  
PilotoHelicoptero  
PilotoTanque  
Militar

Each one has the following skills:

**Elite**: capable of piloting anything  
**Especialista Do Ar** (Air Specialist): capable of piloting any aerial vehicle  
**Especialista Terrestre** (Ground Specialist): capable of piloting any ground vehicle  
**Piloto de Aviao / Caminhão / Helicoptero / Tanque**: only pilots their respective vehicle  
**Militar**: does not know how to pilot any vehicle.

All types of military personnel have a salary attribute. The military personnel who know how to pilot some vehicle have an attribute that is the validity of the piloting license for it. For example:

*Tank Pilot*

>salary  
expiration date of the tank piloting license  

*Ground Specialist*

>salary  
expiration date of the tank piloting license  
expiration date of the truck piloting license

NOTE: Research Java's LocalDate class for the date attributes

### Vehicles
There are 4 types of vehicles:

>Avião  
Caminhão  
Helicoptero  
Tanque  

All vehicles have the following attributes:

>pilot  
crew (any type of military personnel can be a crew member)  
mileage per liter  
fuel price per liter  

**The initialization of vehicles must follow these rules:**

To initialize an `avião`, a pilot capable of piloting an airplane must be provided in the constructor, that is, one of three types:  
`Elite`  
`Especialista do Ar`  
`Piloto de Avião`  


To initialize a `tanque`, a pilot capable of piloting a tank must be provided in the constructor  
`The same applies to all other vehicle types`

### Crew Validation

All vehicles must have a `tripulacaoValida` method, which returns true or false according to the following rules:

**All vehicles**: The pilot's license expiration date must be later than the current date  

`Avião`:
At most one person in the crew  
`Caminhão`:
At most 30 people in the crew, at least 5  
`Helicoptero`:
At most 10 people in the crew  
`Tanque`:
The crew must always have 3 people  

Note: An elite pilot may have their helicopter license up to date, but the truck one expired, for example.

### Financial Simulation

The financial simulation class has the following attributes:

>Trip distance  
Mission vehicles  
Mission duration (in months)  

And it must have the following methods:

`getCustoTotalMissao`, calculated as follows:
`sum of the salary of all pilots and crew members * mission duration + total fuel expenditure of all vehicles`

The fuel expenditure for a vehicle is obtained through the calculation:
`trip distance / vehicle's mileage per liter * fuel price per liter for the vehicle`

`todasTripulacoesValidas`, which returns true if the crews of all vehicles that make up the mission are valid;

### Test Example

```java
@Test
void deveCalcularOCustoTotalDaMissaoCorretamente() {

    ArrayList<Veiculo> veiculos = new ArrayList<>();

    veiculos.add(criarAviao());
    veiculos.add(criarTanque());
    veiculos.add(criarTanque());
    veiculos.add(criarTanque());
    veiculos.add(criarTanque());
    veiculos.add(criarTanque());

    SimulacaoFinanceira simulacao = new SimulacaoFinanceira(1137, veiculos, 1);

    BigDecimal custoTotal = simulacao.getCustoTotalMissao();

    // If this test fails by a difference of cents (small rounding differences), the test value can be adjusted.
    assertEquals(BigDecimal.valueOf(213623.81), custoTotal);
    assertFalse(simulacao.todasTripulacoesValidas());
}

private Tanque criarTanque() {

    Elite piloto = new Elite(BigDecimal.valueOf(3000),
            LocalDate.now().plusDays(20),
            LocalDate.now().plusDays(20),
            LocalDate.now().plusDays(20),
            LocalDate.now().plusDays(20));

    ArrayList<Militar> tripulacao = new ArrayList<>();

    tripulacao.add(new PilotoTanqueImpl(BigDecimal.valueOf(2500), LocalDate.now().minusYears(1)));
    tripulacao.add(new Militar(BigDecimal.valueOf(600)));
    tripulacao.add(new Militar(BigDecimal.valueOf(600)));

    return new Tanque(piloto, tripulacao, 0.22, BigDecimal.valueOf(3.46));
}

private Aviao criarAviao() {

    EspecialistaDoAr piloto = new EspecialistaDoAr(BigDecimal.valueOf(7000), LocalDate.now().plusDays(-20), LocalDate.now().plusDays(20));

    ArrayList<Militar> tripulacao = new ArrayList<>();

    tripulacao.add(new Militar(BigDecimal.valueOf(2500)));

    return new Aviao(piloto, tripulacao, 0.14, BigDecimal.valueOf(10));
}
```

### Mandatory Classes

The submitted solution must contain .java files in src/main/java with the following class names:

>SimulacaoFinanceira  
Elite  
Militar  
EspecialistaDoAr  
Tanque  
Aviao  

The CI pipeline validates the presence of these files as listed in expected_classes.txt at the root of the repository.

### Mandatory Tests
The submitted solution must contain unit tests with the following names:

>deveCalcularOCustoTotalDaMissaoCorretamente 
deveCalcularOCustoTotalComCombustivelCorretamente  
deveCalcularOCustoTotalComSalariosCorretamente  