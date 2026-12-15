## Projeto - Exploração Espacial

Devido a eventos trágicos ocorridos no planeta Terra a raça humana se deparou com uma escacez de recursos naturais em seu habitat de origem e se viu obrigada a explorar outros planetas atrás destes recursos. O objetivo do trabalho é simular este cenário caótico.

### Recursos

Todos os recursos possuem um `valor` e um `peso`, ambos não podem ser modificados depois de sua criação. Os recursos podem ser:

>Água (valor: 180, peso: 10)  
Oxigênio (valor: 300, peso: 2)  
Silício (valor: 60, peso: 16)  
Ouro (valor: 120, peso: 25)  
Ferro (valor: 30, peso: 32)  

### Planeta

Os planetas possuem uma `posição` (int) e uma lista de `recursos`, ambos também não podem ser alterados depois de sua criação. Deve ser possível buscar o valor total e o valor por peso dos recursos deste planeta, onde o valor total é a `soma de todos os valores` e o valor por peso é a `divisão dos valores por seus respectivos pesos`.

*Exemplo: Se um planeta possuir os recursos de Água, Oxigênio e Ouro:*

> Valor total = valor de agua + valor de oxigênio + valor de ouro;  

>Valor por peso = valor de agua / peso da água + valor de oxigênio / peso do oxigênio + valor de ouro / peso do ouro;

### Nave

Ao ser criada, a nave deve receber uma quantidade de combustível, ela gasta 3L de combustível para viajar uma posição. Deve possuir um atributo chamado `posição`, que inicia em 0. Deve também implementar os seguintes métodos:

`getQuantidadeDeCombustivel`

`explorar`: Este recebe um planeta ou uma lista de planetas e retorna uma lista de recursos que conseguiu explorar caso tenha finalizado a exploração, quando a nave vai a um planeta, deve ser reduzida a quantidade de combustível gasta para chegar até sua posição. Quando não houverem mais planetas a serem explorados, a nave deve retornar a sua posição inicial, esta viagem também afeta sua quantidade de combustível. Se não houver combustível para chegar a uma posição, deve ir até a posição que sua quantidade permitir, tanto na ida quanto na volta. A quantidade de combustível deve estar atualizada no término de execução deste método.

Exemplos:

**[N _ _ P1 _ _ P2]**: Neste caso temos a nave na posição 0, um planeta P1 na posição 3 e um planeta P2 na 6. A nave irá até P1, coleta seus recursos, depois a P2, coleta os recursos e por fim volta a posição inicial 0. Se não houver combustível para chegar até P2, por exemplo, a nave deve ficar a deriva na posição que conseguir chegar.

**[N _ _ _ _ P]**: Este caso é mais simples, só precisamos explorar um planeta. A nave sai da posição 0, vai até P na posição 5, coleta os recursos e volta a 0. Faltando combustível em algum dos dois trajetos, a nave deve ir até onde conseguir.

**OBS.: Utilizem todos os valores como int **(valor dos recursos, valor por peso, posição, quantidade de combustível)

### *Exemplo de Teste*

```java
@Test
public void deveFicarADerivaQuandoFaltarCombustivelParaIrAteUmPlaneta() {
    int posicaoEsperada = 3;
    int combustivelEsperado = 1;
    Nave milleniumFalcon = new Nave(10);
    Planeta tatooine = new Planeta(4, new ArrayList&lt;&gt;());

    List<recurso> recursos = milleniumFalcon.explorar(tatooine);
    int posicaoResultante = milleniumFalcon.getPosicao();
    int combustivelFinal = milleniumFalcon.getQuantidadeDeCombustivel();

    Assert.assertTrue(recursos.isEmpty());
    Assert.assertEquals(combustivelEsperado, combustivelFinal);
    Assert.assertEquals(posicaoEsperada, posicaoResultante);
}
```

### Bônus
No método `explorar`, quando for passada uma lista de planetas, deve também haver uma "prioridade" em que a Nave irá explorar os planetas. Esta prioridade está ligada ao Planeta, pode ser a posição, o valor total de seus recursos ou o valor por peso dos mesmos. Nos exemplos acima a prioridade era a posição.

Exemplo: Quero explorar esta lista de planetas com o prioridade de valor total, então minha nave deve começar pelo planeta com o maior valor total e terminar pelo menor.

Me provem, através de testes, que a prioridade altera a quantidade de combustível restante no final da exploração. Se eu escolher a prioridade posição deve sobrar mais combustível do que se eu escolher quantidade de recursos.

### Classes Obrigatórias
Devem existir obrigatoriamente na solução entregue arquivos .java em src/main/java com os seguintes nomes de classe:

>Nave  
Planeta

A pipeline de CI valida a presença desses arquivos conforme listado em expected_classes.txt na raiz do repositório.

### **Testes Obrigatórios**
Devem existir obrigatóriamente na solução entregue testes unitários com os seguintes nomes:

>deveFicarADerivaQuandoFaltarCombustivelParaIrAteUmPlaneta  
deveTerValorTotalZeradoQuandoNaoExistirNenhumRecurso  
deveTerValorTotalQuandoExistirRecursosNoPlaneta  
deveTerValorPorPesoZeradoQuandoNaoExistirNenhumRecurso  
deveTerValorPorPesoQuandoExistirRecursosNoPlaneta

---

## Anotações

### Anatomia de `private final int posicao;`

**Dúvida:** nessa linha, o `int` é o valor ou a variável?

**Resposta:** nenhum dos dois — `int` é o **tipo**. A linha tem quatro partes, e o valor não é uma delas:

```java
private final int posicao;
//  ↑      ↑    ↑     ↑
//  │      │    │     └── nome da VARIÁVEL (o atributo)
//  │      │    └──────── TIPO (que valores cabem aqui)
//  │      └───────────── modificador: só recebe valor uma vez
//  └──────────────────── modificador de acesso: só a própria classe enxerga
```

| Parte | O que é | Papel |
|---|---|---|
| `private` | Modificador de acesso | Quem pode ver |
| `final` | Modificador | Só pode ser atribuído uma vez |
| `int` | **Tipo** | Diz que aqui só cabe número inteiro, e reserva 32 bits na memória |
| `posicao` | **Variável** (atributo) | O nome pelo qual você acessa o dado |

O **valor** não aparece nessa linha. Ele chega depois, no construtor — como acontece na `Planeta` deste projeto:

```java
private final int posicao;              // declara: tipo + nome, sem valor

public Planeta(int posicao, List<Recurso> recursos) {
    this.posicao = posicao;             // AQUI o valor entra (ex.: 3)
}
```

```java
Planeta tatooine = new Planeta(4, new ArrayList<>());  // o valor é o 4
```

A leitura da linha em português é: *"crie um espaço chamado `posicao`, que guarda um número inteiro, visível só dentro desta classe, e que só pode ser preenchido uma vez."*

### Por que o `final` importa neste projeto

Como `posicao` é `final` e só é atribuída no construtor, o compilador **obriga** que todo construtor de `Planeta` preencha esse campo. É isso que garante a regra do enunciado: *"a posição e a lista de recursos não podem ser alterados depois de sua criação"*.

### Atributo × parâmetro — o mesmo `int` em outro papel

```java
public Planeta(int posicao, ...)   // aqui `int posicao` é um PARÂMETRO
```

Mesmo tipo, mesmo nome, mas é uma variável temporária que só existe enquanto o construtor roda. É justamente por os dois nomes coincidirem que a linha precisa do `this.`:

- `this.posicao` → o **atributo** do objeto
- `posicao` (sozinho) → o **parâmetro** recebido

Sem o `this.`, a linha viraria `posicao = posicao`, atribuindo o parâmetro a ele mesmo — o atributo continuaria zerado, e o compilador ainda acusaria que o campo `final` nunca foi inicializado.

---

### Anatomia de `public final class Recurso` e suas constantes

```java
public final class Recurso {
    public static final Recurso AGUA = new Recurso("Água", 180, 10);
```

Nessas duas linhas há **dois `final` com significados diferentes** e um `static` que muda tudo.

#### `final` numa classe

`final` **numa classe** não tem relação com `final` numa variável. Aqui significa: **ninguém pode estender esta classe.**

```java
public class RecursoRaro extends Recurso { }  // ❌ nem compila
```

**Por que travar:** `Recurso` é imutável de propósito (`valor` e `peso` nunca mudam, como o enunciado exige). Se alguém pudesse herdar, poderia sobrescrever `getValor()` para devolver outra coisa a cada chamada — e a imutabilidade seria só aparente. `final` na classe fecha essa porta. É pelo mesmo motivo que `String` é `final` no Java.

#### A constante

```java
public static final Recurso AGUA = new Recurso("Água", 180, 10);
//  ↑      ↑      ↑      ↑      ↑          ↑
//  │      │      │      │      │          └── VALOR (o objeto criado agora)
//  │      │      │      │      └───────────── nome da VARIÁVEL (constante: MAIÚSCULA)
//  │      │      │      └──────────────────── TIPO — aqui é a própria classe
//  │      │      └─────────────────────────── só recebe valor uma vez
//  │      └────────────────────────────────── pertence à CLASSE, não a um objeto
//  └───────────────────────────────────────── visível de qualquer lugar
```

| Parte | O que é |
|---|---|
| `public` | Modificador de acesso — todo mundo enxerga |
| `static` | Pertence à **classe**. Existe **uma única** Água no programa inteiro |
| `final` | A variável `AGUA` não pode ser reapontada para outro recurso |
| `Recurso` | **Tipo** — desta vez não é `int`, é a própria classe |
| `AGUA` | **Variável** (constante, por isso MAIÚSCULA) |
| `new Recurso("Água", 180, 10)` | **Valor** — e aqui, diferente do caso do `posicao`, ele está na mesma linha |

Comparando com a anotação anterior: em `private final int posicao;` só havia tipo e nome — o valor vinha do construtor. Aqui a linha traz o valor junto, e o valor é **um objeto**, criado pelo construtor da própria classe.

#### "A classe cria um objeto dela mesma, dentro dela mesma?"

Sim, e funciona por causa do `static`. Campos `static` são inicializados **uma única vez, quando a JVM carrega a classe** — antes de qualquer código seu rodar. Nesse momento os cinco recursos são criados e ficam prontos na memória para sempre.

Não é recursão: `new Recurso(...)` chama o construtor comum, que só preenche três campos. Se o construtor tentasse criar outro `Recurso`, aí sim seria loop infinito.

#### Como se usa

Sem `new`, direto pela classe — como nos testes deste projeto:

```java
recursos.add(Recurso.AGUA);       // valor 180
recursos.add(Recurso.OXIGENIO);   // valor 300
```

`Recurso.AGUA` é sempre **o mesmo objeto**. Chamar em dez lugares diferentes não cria dez águas — é uma só, compartilhada. Isso é seguro justamente porque a classe é imutável: como ninguém consegue alterar aquele objeto, não há risco em todos usarem a mesma instância.

#### Por que assim, e não com `enum`

O enunciado lista cinco recursos fixos — cenário clássico de `enum`. Mas o construtor aqui é `public`, o que permite criar recursos avulsos nos testes:

```java
Recurso inventado = new Recurso("Netherita", 500, 1);  // possível
Recurso.AGUA;                                          // e as constantes continuam lá
```

Com `enum`, o construtor é obrigatoriamente privado e o conjunto fica fechado. Este desenho dá as duas coisas: constantes prontas para o uso normal **e** liberdade para criar casos de teste.

#### Os três `final` do arquivo

| Onde | Linha | Significa |
|---|---|---|
| Na classe | `public final class Recurso` | Não pode ser estendida |
| Na constante | `public static final Recurso AGUA` | `AGUA` não pode apontar para outro recurso |
| Nos atributos | `private final int valor;` | Cada recurso trava seu valor no construtor |