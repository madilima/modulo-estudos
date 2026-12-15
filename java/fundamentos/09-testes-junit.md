# 9. Testes com JUnit

As aulas 4 a 6 já usam testes ([aula 4](../orientacao-a-objetos/aula4-operadores-testes.md)). Aqui está o JUnit a fundo, com os recursos que os projetos 8 e 9 usam: 63 testes no total.

O JUnit atual é a versão **6** (a mesma API do JUnit 5, o "Jupiter": `org.junit.jupiter.api`). Tudo que você encontrar sobre JUnit 5 vale aqui.

---

## Configurando no Maven

```xml
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.junit</groupId>
            <artifactId>junit-bom</artifactId>   <!-- alinha as versões de todas as peças -->
            <version>6.1.3</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>

<dependencies>
    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>
```

```bash
./mvnw test
```

```bash
./mvnw test -Dtest=BancoTest
```

```bash
./mvnw test -Dtest=BancoTest#transfereDeUmaContaParaOutra
```

---

## O básico

```java
class ContaTest {

    @Test
    void depositoESaqueAtualizamSaldoEExtrato() {
        // Arrange (prepara)
        var conta = new ContaCorrente("0001", MARIA, new BigDecimal("500"));
        // Act (executa)
        conta.depositar(new BigDecimal("100"), DIA);
        conta.sacar(new BigDecimal("30"), DIA);
        // Assert (confere)
        assertEquals(new BigDecimal("70.00"), conta.saldo());
    }
}
```

| Asserção | Confere |
|---|---|
| `assertEquals(esperado, atual)` | Igualdade (com `equals`) |
| `assertTrue(cond)`, `assertFalse(cond)` | Condição |
| `assertNull`, `assertNotNull` | null |
| `assertThrows(Tipo.class, () -> ...)` | Que o código **lança** a exceção (e a devolve) |
| `assertAll(() -> ..., () -> ...)` | Várias de uma vez, mostrando **todas** as falhas |
| `assertIterableEquals`, `assertArrayEquals` | Listas e arrays |

```java
var erro = assertThrows(SaldoInsuficienteException.class, () -> conta.sacar(new BigDecimal("0.01"), DIA));
assertEquals(new BigDecimal("0.00"), erro.disponivel());   // dá para conferir a exceção também
```

> ⚠️ A ordem é `assertEquals(ESPERADO, ATUAL)`. Invertida, o teste funciona, mas a mensagem de falha fica confusa ("esperava 70, veio 100" quando era o contrário).

> 💡 Nomes de teste como frases: `transferenciaSemSaldoNaoMexeEmNenhumaConta` diz o que se espera. Para nomes com espaços e acentos no relatório, use `@DisplayName("...")`.

---

## Preparando antes de cada teste

```java
class BancoTest {
    private Banco banco;

    @BeforeEach                  // roda antes de CADA teste: cada um começa limpo
    void prepararBanco() {
        banco = new Banco(RELOGIO);
        banco.abrirContaCorrente(...);
    }
}
```

| Anotação | Roda |
|---|---|
| `@BeforeEach` / `@AfterEach` | Antes/depois de cada teste |
| `@BeforeAll` / `@AfterAll` | Uma vez, antes/depois de todos (método `static`) |
| `@Disabled("motivo")` | Pula o teste |

> ⚠️ Testes **não podem depender uns dos outros** nem da ordem em que rodam. Cada um prepara o que precisa.

---

## Testes parametrizados

Um teste, vários casos:

```java
@ParameterizedTest
@ValueSource(strings = {"123.456.789-00", "111.111.111-11", "1234567890", "abc", ""})
void recusaCpfInvalido(String cpf) {
    assertThrows(ValorInvalidoException.class, () -> new Cpf(cpf));
}

@ParameterizedTest(name = "\"{0}\" vira {1}")
@CsvSource(delimiter = '|', value = {
        "1234,56    | 1234.56",
        "1.234,56   | 1234.56",
        "R$ 10      | 10.00",
})
void entendeOsFormatosComuns(String texto, BigDecimal esperado) {   // o JUnit converte o texto
    assertEquals(esperado, Dinheiro.de(texto));
}

@ParameterizedTest
@EnumSource(value = StatusPedido.class, names = {"ENTREGUE", "CANCELADO"})
void estadosFinaisNaoTemProximo(StatusPedido status) { ... }
```

Também existe `@MethodSource("nomeDoMetodo")`, para casos montados em código.

---

## Organizando com `@Nested`

```java
class PedidoTest {
    @Nested
    class Cupons {
        @Test void percentualSobreOSubtotal() { ... }
        @Test void abaixoDoPedidoMinimoOCupomNaoVale() { ... }
    }

    @Nested
    class Status { ... }
}
```

No relatório, os testes aparecem agrupados (`PedidoTest > Cupons > percentualSobreOSubtotal`).

---

## Arquivos temporários: `@TempDir`

```java
@TempDir
Path pasta;   // o JUnit cria uma pasta nova para o teste e apaga depois

@Test
void salvaECarregaContasESaldos() throws IOException {
    Path arquivo = pasta.resolve("banco.csv");
    ArquivoBanco.salvar(banco, arquivo);
    var carregado = ArquivoBanco.carregar(arquivo, relogio);
    ...
}
```

---

## Testando o que depende do tempo

Um teste que usa `LocalDateTime.now()` dá resultados diferentes a cada execução. A solução é **injetar o relógio** (cap. 4):

```java
private static final Clock RELOGIO = Clock.fixed(
        LocalDateTime.of(2026, 10, 17, 9, 30).atZone(FUSO).toInstant(), FUSO);

banco = new Banco(RELOGIO);
...
assertEquals(LocalDateTime.of(2026, 10, 17, 9, 30), joao.extrato().getLast().dataHora());
```

O Projeto 9 tem um `RelogioAjustavel` que "anda" sob comando: `relogio.avancar(Duration.ofMinutes(40))`.

---

## Dublês: fakes e mocks

Quando a classe testada depende de algo difícil de usar no teste (banco de dados, e-mail, API externa), você entrega um **dublê**:

| Tipo | O que é | Exemplo |
|---|---|---|
| **Fake** | Uma implementação simples e de verdade | `RepositorioEmMemoria` no lugar de um banco de dados |
| **Stub** | Devolve respostas prontas | Um `CalculadoraFrete` que sempre devolve R$ 7,00 |
| **Mock** | Grava as chamadas para você conferir depois | "o e-mail foi enviado uma vez, para este endereço" |

Os projetos usam **fakes e stubs escritos à mão**, possíveis porque as classes dependem de **interfaces** (`RepositorioPedidos`, `CalculadoraFrete`) e recebem tudo no construtor. Em projetos maiores, a biblioteca **Mockito** cria mocks automaticamente:

```java
var notificador = mock(Notificador.class);
folha.pagar(equipe);
verify(notificador).enviar(eq("Ana"), anyString());
```

---

## Testando concorrência

```java
@Test
void cemPedidosAoMesmoTempoNaoVendemMaisDoQueOEstoque() {
    estoque.definir("P1", 10);
    try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
        for (int i = 0; i < 100; i++) {
            executor.submit(() -> { ... restaurante.fazerPedido(...) ... });
        }
    }
    assertEquals(10, aceitos.get());
}
```

Para conferir que o teste realmente pega o problema, o `synchronized` do `Estoque.reservar` foi retirado de propósito (com um `Thread.yield()` entre conferir e reservar, simulando uma consulta mais lenta): o teste falhou nas três execuções, com **100** e **99** pedidos aceitos para **10** porções. Com o `synchronized` de volta, passa sempre. Um teste que nunca falha não prova nada: vale fazer esse experimento.

---

## TDD em uma frase

**TDD** (*test-driven development*): escreva o teste **antes** do código. 🔴 Escreva um teste que falha → 🟢 escreva o mínimo de código para passar → 🔵 melhore o código (refatore) com os testes garantindo que nada quebrou. Os exercícios das aulas 4 a 6 já seguem esse ritmo.

### O que testar

| Teste | Exemplos nos projetos |
|---|---|
| Regras de negócio (o mais importante) | Cheque especial, juros, cupons, transições de status, estoque |
| Casos de erro | Saldo insuficiente, conta inexistente, transição inválida |
| Casos de borda | Valor zero, lista vazia, exatamente no limite, cupom abaixo do mínimo |
| Integração com arquivos | Salvar e carregar o banco (`@TempDir`) |
| Concorrência | 100 pedidos simultâneos |

Para medir a **cobertura** (quanto do código os testes executam), o plugin **JaCoCo** gera um relatório HTML. Cobertura alta não garante testes bons, mas cobertura baixa mostra o que ninguém testou.

---

## Exercícios

1. Escreva um teste que confira que `new Cpf("52998224725").formatado()` é `"529.982.247-25"`.
2. Transforme três testes de "valor inválido" (0, -1, -100) num `@ParameterizedTest`.
3. Por que `@BeforeEach` é melhor do que criar o objeto num atributo `static` compartilhado?
4. Como testar um método que manda e-mail sem mandar e-mail de verdade?
5. Teste que uma `ContaPoupanca` com saldo zero não gera lançamento no fim do mês.

<details>
<summary>Ver respostas</summary>

1. ```java
   @Test
   void formataOCpf() {
       assertEquals("529.982.247-25", new Cpf("52998224725").formatado());
   }
   ```
2. ```java
   @ParameterizedTest
   @ValueSource(strings = {"0", "-1", "-100"})
   void naoAceitaValorZeroOuNegativo(String valor) {
       assertThrows(ValorInvalidoException.class, () -> conta.depositar(new BigDecimal(valor), DIA));
   }
   ```
3. Porque cada teste ganha um objeto novo. Com um objeto compartilhado, um teste altera o estado e outro passa ou falha dependendo da ordem: testes "intermitentes", os piores de depurar.
4. A classe recebe um `Notificador` (interface) no construtor. No teste, passa-se um fake que só guarda as mensagens numa lista (ou um mock do Mockito), e confere-se a lista.
5. ```java
   @Test
   void contaVaziaNaoGeraLancamento() {
       var conta = new ContaPoupanca("0002", MARIA, new BigDecimal("0.005"));
       assertTrue(conta.fecharMes(DIA).isEmpty());
   }
   ```
   (É um dos testes do [ContaTest.java](../../projetos/exemplos/java-oo/oitavo_projeto/src/test/java/banco/ContaTest.java).)

</details>

---

⬅️ Anterior: [8. Exceções e arquivos](08-excecoes-e-arquivos.md) · ➡️ Próximo: [10. Concorrência](10-concorrencia.md)
