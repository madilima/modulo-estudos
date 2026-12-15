# 11. Coisas úteis: colas, erros comuns, Java antigo x moderno e receitas

Este capítulo é para consulta: deixe aberto enquanto programa. Para o básico de cada assunto, o [resumo.md](../orientacao-a-objetos/resumo.md) desta pasta responde "o que é, como usa, por que usa".

---

## Cola: comandos

| Comando | O que faz |
|---|---|
| `java -version` | Versão do Java em uso |
| `sdk list java` / `sdk use java 25.0.4+1.1-zulu` | Ver e trocar a versão (SDKMAN) |
| `sdk env` | Usar a versão do `.sdkmanrc` da pasta |
| `java Arquivo.java` | Compilar e rodar um arquivo direto |
| `javac -d out src/*.java` + `java -cp out Classe` | Compilar e rodar "na mão" |
| `jshell` | Console interativo para testar expressões |
| `./mvnw test` | Rodar os testes |
| `./mvnw package` | Gerar o `.jar` em `target/` |
| `java -jar target/app.jar` | Rodar o `.jar` |
| `./mvnw dependency:tree` | Árvore de dependências |
| `./mvnw versions:display-dependency-updates` | Quais dependências têm versão nova |
| `jcmd`, `jstack <pid>` | Ver as threads de um programa travado |

---

## Cola: sintaxe

```java
// Variáveis e tipos
var nome = "Ana";  final int MAX = 10;  long grande = 1_000_000L;

// Texto
"%s tem %d anos".formatted(nome, 30);   """ text block """;   s1.equals(s2);

// Condicionais
var tipo = switch (x) { case 1, 2 -> "baixo"; default -> "alto"; };
if (obj instanceof Cliente c && c.ativo()) { ... }

// Laços
for (var item : lista) { ... }   lista.forEach(IO::println);

// Classes
record Ponto(int x, int y) {}
enum Status { ATIVO, INATIVO }
sealed interface Forma permits Circulo, Quadrado {}
abstract class Base { abstract void fazer(); }
class Filha extends Base implements Comparable<Filha> { @Override void fazer() { } }

// Coleções
List.of(1, 2);  Set.of("a");  Map.of("k", 1);  new ArrayList<>();  new HashMap<>();
mapa.merge(chave, 1, Integer::sum);  mapa.computeIfAbsent(k, x -> new ArrayList<>()).add(v);

// Streams
lista.stream().filter(...).map(...).sorted(Comparator.comparing(X::campo)).toList();
Collectors.groupingBy(X::campo, Collectors.counting());

// Optional
repo.procurar(id).map(Cliente::nome).orElse("anônimo");

// Exceções
try (var recurso = abrir()) { ... } catch (IOException | SQLException e) { ... } finally { ... }
throw new IllegalArgumentException("mensagem clara");

// Dinheiro e datas
new BigDecimal("19.90").setScale(2, RoundingMode.HALF_EVEN);
LocalDate.of(2026, 10, 17).plusDays(30).format(DateTimeFormatter.ofPattern("dd/MM/yyyy"));
```

---

## Java antigo x moderno

Você vai encontrar os dois estilos no trabalho. A coluna da esquerda funciona, mas é o jeito antigo.

| Antigo | Moderno | Desde |
|---|---|---|
| `public static void main(String[] args)` + `System.out.println` | `void main()` + `IO.println` (arquivos compactos) | 25 |
| Classe com construtor, getters, `equals`, `hashCode`, `toString` | `record` | 16 |
| `ArrayList<String> lista = new ArrayList<String>();` | `var lista = new ArrayList<String>();` | 10 |
| `switch` com `case X:` e `break` | `switch` com `case X ->` (e como expressão) | 14 |
| `if (obj instanceof Cliente) { Cliente c = (Cliente) obj; ... }` | `if (obj instanceof Cliente c)` | 16 |
| Cadeia de `instanceof` para cada tipo | `switch` com padrões e `sealed` | 21 |
| `"linha1\n" + "linha2\n"` | Text blocks `"""` | 15 |
| `Collections.unmodifiableList(Arrays.asList(...))` | `List.of(...)` | 9 |
| `lista.get(lista.size() - 1)` | `lista.getLast()` | 21 |
| `Date`, `Calendar`, `SimpleDateFormat` | `LocalDate`, `LocalDateTime`, `DateTimeFormatter` | 8 |
| Classes anônimas (`new Runnable() { ... }`) | Lambdas | 8 |
| Laços para filtrar e somar | Streams | 8 |
| `new Thread(...)` e pools grandes para I/O | Virtual threads | 21 |
| `stream.collect(Collectors.toList())` | `stream.toList()` | 16 |
| `ThreadLocal` para dados da requisição | `ScopedValue` | 25 |
| JUnit 4 (`@Test public void`, `@Before`) | JUnit 5/6 (`@Test void`, `@BeforeEach`) | — |
| Lombok para gerar getters | `record` (para classes de dados) | 16 |

### Atualizando a versão de um projeto

1. Instale o JDK novo (SDKMAN) e mude `maven.compiler.release` no `pom.xml`.
2. Rode `./mvnw clean test`. Leia os avisos de APIs descontinuadas (*deprecated*).
3. Atualize as bibliotecas (principalmente Spring, Lombok e Mockito, que acompanham as versões do Java).
4. Suba de LTS em LTS (17 → 21 → 25), com os testes passando em cada passo.
5. A ferramenta **OpenRewrite** automatiza boa parte das mudanças.

---

## Erros comuns e como resolver

| Erro | Causa provável | Solução |
|---|---|---|
| `NullPointerException` | Chamou um método numa variável `null` | Inicialize os campos; `Optional` em buscas; `Objects.requireNonNull` no construtor. A mensagem do Java aponta qual variável era `null` |
| `ArrayIndexOutOfBoundsException` / `IndexOutOfBoundsException` | Posição fora do array/lista (lembre: começa em 0) | Use `for-each` ou confira `i < tamanho` |
| `ClassCastException` | Conversão `(Tipo) obj` de um objeto de outro tipo | `instanceof` com padrão antes de converter |
| `ConcurrentModificationException` | Alterou a lista enquanto a percorria | `removeIf`, `Iterator.remove()` ou crie outra lista |
| `NumberFormatException` | `Integer.parseInt("abc")` ou `""` | Valide a entrada e trate a exceção |
| `ArithmeticException: Non-terminating decimal expansion` | `BigDecimal.divide` sem escala | `divide(outro, 2, RoundingMode.HALF_EVEN)` |
| `ArithmeticException: / by zero` | Divisão inteira por zero | Confira antes de dividir |
| `UnsupportedOperationException` | Tentou alterar uma lista imutável (`List.of`, `toList()`) | Copie para um `ArrayList` se precisar alterar |
| Valor duplicado num `HashSet` / chave não encontrada num `HashMap` | Faltou `equals`/`hashCode` | Sobrescreva os dois, ou use um `record` |
| `StackOverflowError` | Recursão sem fim (ou `toString` que chama a si mesmo) | Confira a condição de parada |
| `OutOfMemoryError` | Guardou objetos demais (às vezes, um cache que nunca esvazia) | Processe em partes; aumente a memória com `-Xmx` só se fizer sentido |
| `error: cannot find symbol` | Nome errado, falta de `import` ou variável fora do escopo | Confira o nome e o `import` |
| `error: incompatible types` | Tipo diferente do esperado | Converta (`Integer.parseInt`, `String.valueOf`) ou ajuste o tipo |
| `error: unreported exception IOException; must be caught or declared to be thrown` | Exceção *checked* sem tratamento | `try/catch` ou `throws IOException` no método |
| `release version 25 not supported` | O Maven está rodando com um Java mais antigo | `sdk env` (ou ajuste o `JAVA_HOME`) |
| `Could not find or load main class` | Nome/pacote errado, ou faltou compilar | `java -cp target/classes pacote.Classe`, ou configure o `mainClass` no `pom.xml` |
| Testes não rodam no Maven | Classe de teste fora de `src/test/java`, ou nome sem `Test` no fim | Siga a convenção `NomeTest.java` |
| Resultado muda a cada execução | Condição de corrida ou dependência do horário atual | Sincronize (cap. 10); injete um `Clock` (cap. 4) |

---

## Receitas prontas

### Ler números do teclado com validação

```java
int lerInteiro(String pergunta) {
    while (true) {
        try {
            return Integer.parseInt(IO.readln(pergunta).strip());
        } catch (NumberFormatException e) {
            IO.println("Digite um número inteiro.");
        }
    }
}
```

### Validar argumentos no construtor

```java
public Cliente(String nome, String email) {
    this.nome = Objects.requireNonNull(nome, "nome é obrigatório");
    if (!email.contains("@")) throw new IllegalArgumentException("E-mail inválido: " + email);
    this.email = email;
}
```

### Medir quanto tempo algo demora

```java
long inicio = System.nanoTime();
fazerAlgo();
IO.println("Levou " + Duration.ofNanos(System.nanoTime() - inicio).toMillis() + " ms");
```

### Números aleatórios previsíveis (para testes e simulações)

```java
var aleatorio = new Random(42);   // mesma semente = mesma sequência
int dado = 1 + aleatorio.nextInt(6);
```

### Formatar tabelas no console

```java
System.out.printf("%-20s %10s%n", "Produto", "Preço");       // - = alinhar à esquerda
System.out.printf("%-20s %10.2f%n", "Caneca", 39.9);
```

### Ler um arquivo de propriedades (configuração)

```java
var config = new Properties();
try (var entrada = Files.newBufferedReader(Path.of("app.properties"))) {
    config.load(entrada);
}
String url = config.getProperty("api.url", "http://localhost:8080");
```

### Chamar uma API HTTP (sem bibliotecas)

```java
var cliente = HttpClient.newHttpClient();
var requisicao = HttpRequest.newBuilder(URI.create("https://viacep.com.br/ws/01001000/json/")).build();
String json = cliente.send(requisicao, HttpResponse.BodyHandlers.ofString()).body();
```

---

## Padrões de projeto que aparecem nos projetos

| Padrão | Ideia | Onde |
|---|---|---|
| **Strategy** | Trocar um algoritmo por outro (uma interface, várias implementações) | `CalculadoraFrete` (Projeto 9) |
| **Repository** | Esconder onde os dados ficam guardados atrás de uma interface | `RepositorioPedidos` (Projeto 9) |
| **Template method** | A classe mãe define o roteiro; as filhas, os detalhes | `Conta.sacar` usa o `limite()` de cada tipo (Projeto 8) |
| **State machine** | Regras de "de qual estado pode ir para qual" | `StatusPedido` (Projeto 9) |
| **Injeção de dependência** | Receber as dependências no construtor | `Banco(Clock)`, `Restaurante(...)` |
| **Factory method** | Métodos estáticos que criam objetos com nome claro | `CalculadoraFrete.fixo(...)`, `List.of(...)` |
| **Value object** | Objetos pequenos e imutáveis, iguais pelo conteúdo | `Cpf`, `Cliente`, `Transacao` |

---

## Bibliotecas e ferramentas úteis

| Biblioteca | Para quê |
|---|---|
| **Spring Boot** | APIs REST, injeção de dependência, segurança, acesso a banco |
| **Hibernate / JPA**, **Spring Data** | Gravar objetos num banco de dados relacional |
| **Flyway**, **Liquibase** | Versionar o esquema do banco |
| **Jackson**, **Gson** | JSON ↔ objetos |
| **Mockito** | Mocks nos testes |
| **AssertJ** | Asserções mais legíveis: `assertThat(lista).hasSize(3).contains("a")` |
| **Testcontainers** | Testes com um banco de dados de verdade dentro de um container |
| **SLF4J + Logback** | Logs (em vez de `System.out.println`) |
| **Lombok** | Gera getters/construtores com anotações (menos necessário depois dos records) |
| **JaCoCo** | Cobertura de testes |
| **Checkstyle**, **SpotBugs**, **SonarQube** | Qualidade e bugs comuns |

| Ferramenta | Para quê |
|---|---|
| IntelliJ IDEA | IDE (versão Community gratuita) |
| VisualVM, JDK Mission Control | Ver memória, threads e desempenho de um programa rodando |
| [dev.java](https://dev.java) | Tutoriais oficiais e novidades da linguagem |
| [docs.oracle.com/en/java/javase/25](https://docs.oracle.com/en/java/javase/25/) | Documentação da API (Javadoc) |
| [openjdk.org/jeps](https://openjdk.org/jeps/0) | As propostas (JEPs) de cada recurso novo |

---

## Exercícios

1. Um colega recebeu `ConcurrentModificationException` neste código: `for (var p : pedidos) if (p.cancelado()) pedidos.remove(p);`. Como corrigir?
2. Converta para Java moderno: uma classe `Endereco` com `rua`, `numero` e `cidade`, construtor, getters, `equals`, `hashCode` e `toString`.
3. Seu teste passa no seu computador e falha às vezes no servidor de CI. Cite duas causas comuns.
4. Você quer frete grátis para pedidos acima de R$ 150. Por que a `CalculadoraFrete` do Projeto 9 não consegue fazer isso sozinha? Como mudaria o design?

<details>
<summary>Ver respostas</summary>

1. `pedidos.removeIf(Pedido::cancelado);`
2. ```java
   record Endereco(String rua, int numero, String cidade) {}
   ```
3. Dependência do horário atual (use um `Clock` injetado), condição de corrida entre threads, dependência da ordem dos testes, ou diferença de fuso horário e idioma (`Locale`) entre as máquinas.
4. Porque ela só recebe a distância, e a regra precisa do valor do pedido. A estratégia precisa de mais informação: mude a interface para receber o pedido (ou um objeto com distância **e** subtotal), por exemplo `BigDecimal calcular(double distanciaKm, BigDecimal subtotal)`. Aí: `(km, subtotal) -> subtotal.compareTo(new BigDecimal("150")) >= 0 ? BigDecimal.ZERO : new BigDecimal("8.00")`.

</details>

---

⬅️ Anterior: [10. Concorrência](10-concorrencia.md) · ➡️ Próximo: [12. Glossário e entrevista](12-glossario-e-entrevista.md)
