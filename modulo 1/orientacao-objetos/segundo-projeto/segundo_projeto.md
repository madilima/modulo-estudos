##  Segundo Projeto - Naruto - Batalha Ninja

Neste exercício, vamos modelar e simular uma batalha entre dois nijas. Leia atentamente as regras e transforme tudo o que está sendo solicitado em classes Java respeitando os princípios da OO que vimos até aqui.

### *Jutsu*
Jutsu (術; Literalmente significa "habilidades/técnicas") são as artes místicas que um Ninja utiliza na batalha. Para usar uma técnica, o Ninja precisará usar seu chakra. Neste exercício, vamos considerar o chakra como a energia que o Ninja gasta para se manter vivo e atacando.

#### *Modelagem*
Modele uma `classe Jutsu` que possui como atributos a quantidade de chakra que consome quando utilizado e o dano (quantidade de chakra que abate do oponente).
Todos os atributos devem ser informados no momento em que o Jutsu é instanciado e não pode ser alterado posteriormente.
Sobre o atributo que se refere a quantidade de chakra consumido pelo Jutsu, ele deve ser do tipo `int` e valor 5 deve deve ser o máximo que pode ser atribuído.
Sobre o atributo que se refere ao dano (quantidade de chakra que o Jutsu remove do oponente), ele deve ser do tipo `int` e valor 10 deve deve ser o máximo que pode ser atribuído.

### *Ninja*
Ninjas são o foco principal e a principal potência militar na série. A maioria vem de uma aldeia oculta, alguns dos quais vêm de clãs Ninja especializados, e irão realizar as batalhas do nosso exercício.

#### *Modelagem*
Modele uma `classe Ninja` que possui como atributos o nome, o chakra que possui e o seu Jutsu principal.
Todos os atributos devem ser informados no momento em que o Ninja é instanciado.
O chakra do Ninja deve ser do tipo `int` e inicializar com valor 100.
O Ninja deve possuir um método `atacar` que recebe como parâmetro o seu Ninja oponente.
O Ninja deve possuir um método `receberGolpe` que recebe por parâmetro um valor do tipo `int` correspondente ao dano do golpe recebido.
O método `atacar` deve invocar o método `receberGolpe` do oponente, informando o dano do Jutsu principal do Ninja.
O metodo `receberGolpe` deve abater do chakra do Ninja o valor do dano recebido.
Quando atacar um oponente, o valor do chakra deve ser atualizado de acordo com o consumo do Jutsu.

### *Batalha*
Modele uma classe Batalha na qual o único método público deverá ser o lutar que receberá como parâmetro os dois nijas da luta. Segue exemplo de assinatura do método:  

`public Ninja lutar(Ninja primeiroNinja, Ninja segundoNinja)`.

No método `lutar`, cada Ninja ataca o seu oponente 3 vezes.
O método `lutar` deve retornar como Ninja vencedor aquele que possuir o maior chakra ao final da luta.
Se houver empate, o Ninja do primeiro parâmetro deve ser retornado como vencedor.

Regras Gerais

Se um dos Ninjas se chamar Itachi, ele deve vencer sempre, independentemente do oponente. Obs: não ouse afirmar que ele não é o melhor de todos.

### **Exemplos de Teste**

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

### Observações

Apesar de que nos vídeos as demonstrações utilizam versões mais antigas do Java e do JUnit, os exercícios devem ser realizados em Java 21 com JUnit 5. Os métodos de teste são muito similares entre as versões; caso encontre alguma diferença, consulte a documentação oficial do JUnit 5.

Não modifique os arquivos listados abaixo. Eles fazem parte da validação automática da entrega (CI):

`pom.xml
expected_classes.txt
expected_tests.txt
.gitea/workflows/ci.yaml
`
### Classes Obrigatórias

Devem existir obrigatoriamente na solução entregue arquivos .java em src/main/java com os seguintes nomes de classe:

>Jutsu  
Ninja  
Batalha  

A pipeline de CI valida a presença desses arquivos conforme listado em expected_classes.txt na raiz do repositório.

### Testes Obrigatórios
Devem existir obrigatóriamente na solução entregue testes unitários com os seguintes nomes:

>deveRetornarNinjaComJutsuMaisForteSeOsDoisGastamOMesmoChakra  
deveAtualizarOChakraDoOponenteDeAcordoComODanoDoJutsoQuandoAtacar  
deveRetornarPrimeiroNinjaComoVencedorQuandoONomeForItachi
deveRetornarSegundoNinjaComoVencedorQuandoONomeForItachi
deveRetornarPrimeiroNinjaComoVencedorQuandoEmpatar