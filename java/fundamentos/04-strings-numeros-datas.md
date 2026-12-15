# 4. Strings, dinheiro e datas

Três assuntos que aparecem em **todo** sistema, e onde moram vários bugs clássicos. Exemplo com tudo: [Cap04StringsNumerosDatas.java](exemplos/Cap04StringsNumerosDatas.java)

---

## Strings

```java
String nome = "  Maria da Silva  ";

nome.strip()                       // "Maria da Silva" (tira espaços das pontas)
nome.toUpperCase()                 // maiúsculas
nome.contains("Silva")             // true
nome.strip().startsWith("Maria")   // true
nome.strip().split(" ")            // ["Maria", "da", "Silva"]
nome.length()                      // quantidade de caracteres
nome.charAt(2)                     // um caractere
nome.substring(2, 7)               // pedaço (início incluso, fim não)
nome.replace("Silva", "Souza")
"   ".isBlank()                    // true (vazia ou só espaços)
"ab".repeat(3)                     // "ababab"
String.join(", ", "a", "b", "c")   // "a, b, c"
"%s tem %d anos".formatted("Ana", 30)
```

### `==` x `equals`

```
a == b? false | a.equals(b)? true
```

`==` em objetos pergunta "é o **mesmo objeto** na memória?". `equals` pergunta "têm o **mesmo conteúdo**?". Para comparar textos, sempre `equals` (ou `equalsIgnoreCase`).

> ⚠️ `"java" == "java"` pode dar `true` porque o Java reaproveita textos literais iguais, e isso engana quem está aprendendo. Com texto lido do teclado, de um arquivo ou de uma API, `==` dá `false`.

### Imutabilidade e `StringBuilder`

Uma `String` **nunca muda**: `toUpperCase()` devolve uma **nova** String. Concatenar com `+` dentro de um laço cria um objeto novo a cada volta. Para montar textos grandes, use `StringBuilder`:

```java
var sb = new StringBuilder();
for (int i = 1; i <= 5; i++) sb.append(i).append(i < 5 ? "-" : "");
sb.toString();   // "1-2-3-4-5"
```

---

## Dinheiro: `BigDecimal`

Saída real do exemplo:

```
double: 0.1 + 0.2 = 0.30000000000000004
BigDecimal: 0.1 + 0.2 = 0.3
new BigDecimal(0.1) = 0.1000000000000000055511151231257827021181583404541015625   (o double já veio errado!)
Preço R$ 199,90 - 15% (R$ 29,98) = R$ 169,92
3x de R$ 56,64
2.0 equals 2.00? false | compareTo == 0? true
```

**Resposta direta:** dinheiro **nunca** em `double`. Use `BigDecimal`, sempre criado a partir de **texto** (`new BigDecimal("199.90")`) ou de inteiro (`BigDecimal.valueOf(10)`).

```java
var preco = new BigDecimal("199.90");
var desconto = preco.multiply(new BigDecimal("0.15")).setScale(2, RoundingMode.HALF_EVEN);
var total = preco.subtract(desconto);
var parcela = total.divide(new BigDecimal("3"), 2, RoundingMode.HALF_EVEN);
```

| Regra | Por quê |
|---|---|
| `new BigDecimal("0.1")`, nunca `new BigDecimal(0.1)` | O `double` já chega aproximado |
| `BigDecimal` é imutável: `a.add(b)` devolve outro | `a.add(b);` sozinho não muda `a` (erro comum!) |
| `divide` sempre com escala e arredondamento | `1 / 3` não tem fim: sem isso, lança `ArithmeticException` |
| Compare com `compareTo` | `equals` considera a escala: `2.0` ≠ `2.00` |
| `setScale(2, RoundingMode.HALF_EVEN)` | Duas casas, com o arredondamento "do banqueiro" (o padrão em sistemas financeiros) |

Formatando em reais:

```java
NumberFormat.getCurrencyInstance(Locale.of("pt", "BR")).format(valor);   // "R$ 1.234,56"
```

> 💡 Outra técnica muito usada: guardar **centavos** num `long` (R$ 12,34 = `1234`). É rápido e exato, mas exige cuidado com divisões e percentuais. O [Projeto 8](../../projetos/exemplos/java-oo/oitavo_projeto/oitavo-projeto.md) usa `BigDecimal` com 2 casas em todo lugar.

---

## Datas: `java.time`

Desde o Java 8, datas ficam no pacote `java.time`. Esqueça `Date` e `Calendar` (antigos, mutáveis e confusos).

| Classe | Representa | Exemplo |
|---|---|---|
| `LocalDate` | Uma data, sem hora | Vencimento, aniversário |
| `LocalTime` | Uma hora, sem data | Horário de abertura |
| `LocalDateTime` | Data e hora, sem fuso | Data de um pedido (no fuso da loja) |
| `ZonedDateTime` | Data e hora **com fuso** | Reunião entre países |
| `Instant` | Um ponto exato no tempo (UTC) | Registro de log, banco de dados |
| `Duration` | Quantidade de tempo em horas/minutos/segundos | Tempo de entrega |
| `Period` | Quantidade de tempo em anos/meses/dias | Idade |
| `YearMonth` | Um mês de um ano | Extrato de outubro/2026 |

```java
var hoje = LocalDate.of(2026, 10, 17);
var vencimento = hoje.plusDays(30);                        // datas são imutáveis: devolve outra
Period.between(aniversario, hoje).getYears();             // idade
ChronoUnit.DAYS.between(hoje, LocalDate.of(2026, 12, 31)); // dias entre duas datas
Duration.between(inicio, fim).toMinutes();

var formato = DateTimeFormatter.ofPattern("dd/MM/yyyy");
hoje.format(formato);                                      // "17/10/2026"
LocalDate.parse("25/12/2026", formato);                    // texto -> data
```

Saída real:

```
Hoje: 17/10/2026 | vencimento em 30 dias: 16/11/2026
Dia da semana do vencimento: segunda-feira
Idade: 28 anos
Data por extenso: sábado, 17 de outubro de 2026
Mesmo instante em Lisboa: 13:00
```

### "Agora" injetável: `Clock`

`LocalDateTime.now()` dentro de uma regra de negócio deixa o código difícil de testar (o resultado muda a cada execução). O jeito profissional é receber um `Clock`:

```java
public class Banco {
    private final Clock relogio;
    public Banco(Clock relogio) { this.relogio = relogio; }

    LocalDateTime agora() { return LocalDateTime.now(relogio); }
}

// produção
new Banco(Clock.systemDefaultZone());
// teste: o tempo parado
new Banco(Clock.fixed(Instant.parse("2026-10-17T12:30:00Z"), ZoneId.of("America/Sao_Paulo")));
```

Os dois projetos fazem isso. O [Projeto 9](../../projetos/exemplos/java-oo/nono_projeto/nono-projeto.md) vai além: cria um `RelogioAjustavel` (herdando de `Clock`) que "anda" só quando mandamos.

---

## Exercícios

1. O que há de errado com `total.add(frete);` numa linha sozinha?
2. Calcule 3 parcelas de R$ 100,00 com `BigDecimal`. Quanto dá cada uma? E a soma das três?
3. Um boleto vence 10 dias úteis depois de hoje (pule sábados e domingos). Escreva o cálculo com `LocalDate`.
4. Por que `new BigDecimal("2.50").equals(new BigDecimal("2.5"))` é `false`?
5. Monte com `StringBuilder` a linha `"1, 2, 3, ..., 10"` (sem vírgula no final).

<details>
<summary>Ver respostas</summary>

1. `BigDecimal` é imutável: `add` devolve um valor novo, e ele foi jogado fora. Correção: `total = total.add(frete);`
2. ```java
   var parcela = new BigDecimal("100.00").divide(BigDecimal.valueOf(3), 2, RoundingMode.HALF_EVEN); // 33.33
   var soma = parcela.multiply(BigDecimal.valueOf(3));   // 99.99: falta 1 centavo!
   ```
   Na prática, a diferença vai para a primeira (ou a última) parcela: 33,34 + 33,33 + 33,33.
3. ```java
   LocalDate data = LocalDate.of(2026, 10, 17);
   int uteis = 0;
   while (uteis < 10) {
       data = data.plusDays(1);
       if (data.getDayOfWeek() != DayOfWeek.SATURDAY && data.getDayOfWeek() != DayOfWeek.SUNDAY) uteis++;
   }
   ```
   (Um sistema real também consultaria uma lista de feriados.)
4. Porque o `equals` do `BigDecimal` compara o valor **e a escala** (2.50 tem duas casas; 2.5, uma). Para comparar só o valor, use `compareTo(...) == 0`.
5. ```java
   var sb = new StringBuilder();
   for (int i = 1; i <= 10; i++) {
       if (i > 1) sb.append(", ");
       sb.append(i);
   }
   ```
   (Ou, sem laço: `IntStream.rangeClosed(1, 10).mapToObj(String::valueOf).collect(Collectors.joining(", "))`.)

</details>

---

⬅️ Anterior: [3. Sintaxe essencial](03-sintaxe-essencial.md) · ➡️ Próximo: [5. Orientação a objetos](05-orientacao-a-objetos.md)
