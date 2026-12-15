# 5. Orientação a objetos na prática

As aulas explicam cada pilar com calma: [paradigma e pilares](../orientacao-a-objetos/aula7-paradigma-pilares.md), [abstração](../orientacao-a-objetos/aula8-pilar-abstracao.md), [encapsulamento](../orientacao-a-objetos/aula9-pilar-encapsulamento.md), [herança e composição](../orientacao-a-objetos/aula10-pilar-heranca.md), [polimorfismo](../orientacao-a-objetos/aula11-polimorfismo.md), [interfaces](../orientacao-a-objetos/aula17-interfaces.md), [classe abstrata](../orientacao-a-objetos/aula18-classe-abstrata.md) e [enum](../orientacao-a-objetos/aula19-enum.md). Este capítulo junta tudo com **boas práticas** e os recursos modernos: `record`, `sealed` e pattern matching.

Exemplo com tudo: [Cap05OrientacaoObjetos.java](exemplos/Cap05OrientacaoObjetos.java)

---

## Os quatro pilares em uma tabela

| Pilar | Ideia | Em Java |
|---|---|---|
| **Abstração** | Representar só o que importa do mundo real | Classes com os atributos e métodos necessários |
| **Encapsulamento** | O objeto protege o próprio estado | `private` nos atributos; métodos que validam |
| **Herança** | Uma classe "é um" tipo mais geral | `extends` |
| **Polimorfismo** | O mesmo método, comportamentos diferentes | `@Override`, interfaces |

---

## Encapsulamento de verdade

Encapsular não é "gerar getter e setter para tudo". É garantir que o objeto **nunca fique num estado inválido**:

```java
class Conta {
    private final String titular;
    private BigDecimal saldo = BigDecimal.ZERO;

    Conta(String titular) {
        if (titular == null || titular.isBlank()) throw new IllegalArgumentException("Titular obrigatório");
        this.titular = titular;
    }

    void sacar(BigDecimal valor) {
        if (valor.compareTo(saldo) > 0) throw new IllegalStateException("Saldo insuficiente");
        saldo = saldo.subtract(valor);
    }

    BigDecimal getSaldo() { return saldo; }   // leitura, sim; setSaldo, NÃO
}
```

✅ O construtor só cria contas válidas. ✅ O saldo só muda por operações com regras. ❌ Um `setSaldo(...)` público deixaria qualquer parte do sistema "inventar" dinheiro.

> 💡 No [Projeto 8](../../projetos/exemplos/java-oo/oitavo_projeto/oitavo-projeto.md), o saldo só muda pelo método `registrar`, que também grava a transação no extrato. Assim, saldo e extrato **nunca** ficam diferentes.

Coleções devolvidas por getters também vazam o estado: devolva uma cópia imutável (`List.copyOf(lista)`), senão quem recebe pode fazer `getItens().clear()`.

---

## Herança, classe abstrata e polimorfismo

```java
abstract class Funcionario {
    protected final BigDecimal salarioBase;
    abstract BigDecimal salario();          // cada tipo calcula do seu jeito
}

class Gerente extends Funcionario {
    @Override
    BigDecimal salario() { return salarioBase.add(bonus); }
}

for (Funcionario f : equipe) {
    total = total.add(f.salario());         // POLIMORFISMO: não importa se é Analista ou Gerente
}
```

### Composição em vez de herança

Herança cria um vínculo forte: a subclasse depende de todos os detalhes da mãe. Prefira **composição** ("tem um") quando a relação não for claramente "é um":

```java
class FolhaDePagamento {
    private final Notificador notificador;   // TEM um notificador: e-mail, SMS, console...

    FolhaDePagamento(Notificador notificador) { this.notificador = notificador; }
}
```

| Use herança quando | Use composição quando |
|---|---|
| A relação é "é um" de verdade e estável (Gerente **é um** Funcionário) | A relação é "tem um" ou "usa um" (Folha **usa um** Notificador) |
| As subclasses compartilham código e regras | Você quer trocar o comportamento (inclusive nos testes) |

### Interfaces

```java
interface Notificador {
    void enviar(String destino, String mensagem);

    default void enviarParaTodos(List<String> destinos, String mensagem) {   // método com corpo
        destinos.forEach(d -> enviar(d, mensagem));
    }
}

// Interface com UM método abstrato pode virar uma lambda:
Notificador sms = (destino, mensagem) -> IO.println("SMS " + destino + ": " + mensagem);
```

| Interface | Classe abstrata |
|---|---|
| Um **contrato**: "sabe fazer X" | Uma **base** com código e estado em comum |
| Uma classe implementa **várias** | Uma classe herda de **uma só** |
| Sem atributos de instância | Pode ter atributos e construtor |

---

## `equals`, `hashCode` e `toString`

Todo objeto herda de `Object` três métodos que quase sempre vale sobrescrever:

```java
class Cpf {
    private final String numero;

    @Override
    public boolean equals(Object outro) {
        return outro instanceof Cpf c && numero.equals(c.numero);   // pattern matching no instanceof
    }

    @Override
    public int hashCode() { return numero.hashCode(); }

    @Override
    public String toString() { return formatado(); }
}
```

> ⚠️ **Regra de ouro:** sobrescreveu `equals`, sobrescreva `hashCode` (com os mesmos campos). Sem isso, `HashSet` e `HashMap` tratam objetos "iguais" como diferentes. No exemplo, dois CPFs iguais viram **um** só no `HashSet` justamente por isso.

---

## `record`: classes de dados

```java
record Produto(String nome, BigDecimal preco) {
    Produto {                                   // construtor compacto: validação
        if (preco.signum() < 0) throw new IllegalArgumentException("Preço negativo");
    }

    Produto comDesconto(int percentual) {       // "alterar" = criar outro
        return new Produto(nome, preco.multiply(...));
    }
}

var caneca = new Produto("Caneca", new BigDecimal("40.00"));
caneca.nome();       // getter sem "get"
caneca.toString();   // Produto[nome=Caneca, preco=40.00]
```

Um `record` já vem com construtor, getters, `equals`, `hashCode` e `toString`, e é **imutável** (os campos são `final`). Use para dados que se comparam pelo conteúdo: um item de pedido, uma transação, uma coordenada, a resposta de uma API.

| Use `record` | Use classe "normal" |
|---|---|
| Dados imutáveis, comparados pelo conteúdo | Objetos com **identidade** e estado que muda (uma Conta, um Pedido) |
| `Transacao`, `ItemPedido`, `Cliente`, `Cpf` | `Conta`, `Pedido`, `Banco` |

---

## `enum` com comportamento

```java
enum Plano {
    BASICO(new BigDecimal("29.90"), 1),
    PREMIUM(new BigDecimal("79.90"), 4);

    private final BigDecimal mensalidade;
    private final int telas;

    Plano(BigDecimal mensalidade, int telas) { ... }

    BigDecimal anual() { return mensalidade.multiply(BigDecimal.valueOf(12)); }
}
```

Enums são classes: podem ter atributos, construtor e métodos. O `StatusPedido` do [Projeto 9](../../projetos/exemplos/java-oo/nono_projeto/nono-projeto.md) guarda as regras de transição ("de RECEBIDO pode ir para EM_PREPARO ou CANCELADO") dentro do próprio enum.

---

## `sealed` + pattern matching

Uma interface (ou classe) `sealed` diz **exatamente** quem pode implementá-la:

```java
sealed interface Pagamento permits Pix, Cartao, Boleto {}
record Pix(String chave) implements Pagamento {}
record Cartao(String bandeira, int parcelas) implements Pagamento {}
record Boleto(LocalDate vencimento) implements Pagamento {}

String descrever(Pagamento pagamento) {
    return switch (pagamento) {                        // sem default: o compilador sabe que são só 3
        case Pix(var chave) -> "Pix para " + chave;
        case Cartao(var bandeira, var parcelas) when parcelas > 1 -> bandeira + " em " + parcelas + "x";
        case Cartao(var bandeira, _) -> bandeira + " à vista";   // _ = "não me importa"
        case Boleto(var vencimento) -> "Boleto vence em " + vencimento;
    };
}
```

- `case Pix(var chave)` é um **record pattern**: confere o tipo **e** já extrai os campos.
- `when` acrescenta uma condição ao caso.
- Se alguém criar um quarto tipo de pagamento, **todo `switch` que esqueceu dele para de compilar**. É o compilador lembrando você.

> 💡 Polimorfismo (cada classe com seu método) ou `switch` com padrões? Polimorfismo quando o comportamento é **da** classe (`conta.fecharMes()`). `switch` quando a regra é de **outro lugar** e olha para vários tipos (salvar no arquivo, calcular o desconto de cada tipo de cupom). O Projeto 8 usa os dois.

---

## Exercícios

1. Por que `setSaldo(BigDecimal)` público é uma má ideia numa classe `Conta`?
2. Crie um `record Ponto(int x, int y)` com um método `distancia(Ponto outro)`.
3. Escreva uma classe `Aluno` com `equals` e `hashCode` pela matrícula. O que acontece num `HashSet` se você esquecer o `hashCode`?
4. Modele com `sealed` + records as formas `Circulo(raio)`, `Retangulo(largura, altura)` e `Triangulo(base, altura)`, e um `switch` que calcula a área.
5. Uma `Impressora` precisa mandar um aviso quando o papel acaba, às vezes por e-mail, às vezes por SMS. Herança ou composição? Por quê?

<details>
<summary>Ver respostas</summary>

1. Porque qualquer parte do sistema poderia colocar qualquer valor no saldo, sem passar pelas regras (saldo suficiente, registro no extrato). O saldo deve mudar só por operações com significado: depositar, sacar, transferir.
2. ```java
   record Ponto(int x, int y) {
       double distancia(Ponto outro) {
           return Math.hypot(x - outro.x, y - outro.y);
       }
   }
   ```
3. ```java
   class Aluno {
       private final String matricula;
       @Override public boolean equals(Object o) { return o instanceof Aluno a && matricula.equals(a.matricula); }
       @Override public int hashCode() { return matricula.hashCode(); }
   }
   ```
   Sem o `hashCode`, dois alunos "iguais" caem em posições diferentes da tabela interna do `HashSet`, e os dois ficam no conjunto (o `contains` também falha).
4. ```java
   sealed interface Forma permits Circulo, Retangulo, Triangulo {}
   record Circulo(double raio) implements Forma {}
   record Retangulo(double largura, double altura) implements Forma {}
   record Triangulo(double base, double altura) implements Forma {}

   double area(Forma forma) {
       return switch (forma) {
           case Circulo(var r) -> Math.PI * r * r;
           case Retangulo(var l, var a) -> l * a;
           case Triangulo(var b, var a) -> b * a / 2;
       };
   }
   ```
5. Composição: a `Impressora` **tem um** `Notificador` (interface) recebido no construtor. Trocar e-mail por SMS vira passar outro objeto, sem criar `ImpressoraComEmail` e `ImpressoraComSms`, e nos testes dá para passar um notificador falso.

</details>

---

⬅️ Anterior: [4. Strings, números e datas](04-strings-numeros-datas.md) · ➡️ Próximo: [6. Coleções e generics](06-colecoes-e-generics.md)
