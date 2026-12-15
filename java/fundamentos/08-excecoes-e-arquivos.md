# 8. Exceções e arquivos

A [aula 20](../orientacao-a-objetos/aula20-exceptions.md) apresenta as exceções. Aqui está como usá-las bem num sistema e como ler e gravar arquivos.

Exemplo com tudo: [Cap08ExcecoesArquivos.java](exemplos/Cap08ExcecoesArquivos.java)

---

## Exceções: a hierarquia

```
Throwable
├── Error                       problemas da JVM (falta de memória): não se trata
└── Exception
    ├── IOException, SQLException...      CHECKED: o compilador obriga a tratar ou declarar
    └── RuntimeException                  UNCHECKED: não obriga
        ├── NullPointerException
        ├── IllegalArgumentException      argumento inválido
        ├── IllegalStateException         o objeto não está num estado que permita isso
        ├── ArithmeticException, NumberFormatException, IndexOutOfBoundsException...
        └── suas exceções de negócio
```

| | Checked | Unchecked |
|---|---|---|
| Herda de | `Exception` | `RuntimeException` |
| O compilador obriga a tratar? | Sim (`try/catch` ou `throws`) | Não |
| Típico de | Coisas **de fora** que podem falhar: arquivo, rede, banco | **Erros de programação** e **regras de negócio** |

**Resposta direta:** exceções de **negócio** (saldo insuficiente, sem estoque) costumam ser **unchecked**, com uma classe base própria. Exceções de **I/O** são checked e precisam ser tratadas perto de onde acontecem (ou convertidas).

---

## Lançando e tratando

```java
void retirar(Map<String, Integer> estoque, String produto, int quantidade) {
    int disponivel = estoque.getOrDefault(produto, 0);
    if (quantidade > disponivel) throw new EstoqueInsuficienteException(produto, quantidade, disponivel);
    estoque.put(produto, disponivel - quantidade);
}

try {
    retirar(estoque, "caneta", 50);
} catch (EstoqueInsuficienteException e) {
    IO.println("Erro: " + e.getMessage());
} finally {
    IO.println("roda sempre, com ou sem erro");
}
```

```java
// vários tipos no mesmo catch
catch (NumberFormatException | ArithmeticException e) { ... }
```

### Exceções de negócio próprias

```java
public class OperacaoBancariaException extends RuntimeException {
    public OperacaoBancariaException(String mensagem) { super(mensagem); }
}

public class SaldoInsuficienteException extends OperacaoBancariaException {
    private final BigDecimal disponivel;            // informação extra para quem trata
    public SaldoInsuficienteException(String conta, BigDecimal pedido, BigDecimal disponivel) {
        super("Saldo insuficiente na conta " + conta + ": pedido " + pedido + ", disponível " + disponivel);
        this.disponivel = disponivel;
    }
}
```

Com uma **classe base**, a interface do sistema trata todas de uma vez (`catch (OperacaoBancariaException e)`), como faz o `Main` do [Projeto 8](../../projetos/exemplos/java-oo/oitavo_projeto/src/main/java/banco/Main.java). Ele mostra a mensagem e o programa continua.

### Boas práticas

| ✅ Faça | ❌ Não faça |
|---|---|
| Mensagens que dizem **o que** e **por quê**: "Saldo insuficiente na conta 0002: pedido R$ 9.999,00, disponível R$ 250,50" | `throw new Exception("erro")` |
| Validar no começo do método ("falhar cedo") | Descobrir o problema no meio, com metade dos dados já alterada |
| Guardar a causa ao converter: `new UncheckedIOException("...", e)` | Perder a exceção original |
| Tratar onde dá para **fazer algo** (mostrar, tentar de novo, desfazer) | `catch (Exception e) {}` vazio: o erro some sem deixar rastro |
| Usar exceções para situações excepcionais | Usar exceção para controle de fluxo normal |

> 💡 **Validar tudo antes de alterar.** No `Banco.transferir` do Projeto 8, a origem, o destino e o saldo são conferidos **antes** de mexer em qualquer conta. Se algo falhar, nada mudou. O teste `transferenciaSemSaldoNaoMexeEmNenhumaConta` garante isso.

---

## `try-with-resources`

Arquivos, conexões e streams de arquivo precisam ser **fechados**. Tudo que implementa `AutoCloseable` pode ser aberto no `try (...)`, e o Java fecha sozinho, mesmo se der erro:

```java
try (var conexao = new Conexao()) {
    conexao.consultar();
    throw new IllegalStateException("falhou no meio");
} catch (IllegalStateException e) {
    IO.println("tratado: " + e.getMessage());
}
```

```
  conexão aberta
  consultando...
  conexão FECHADA (mesmo se der erro)
  tratado: falhou no meio
```

---

## Arquivos com `java.nio.file`

```java
Path pasta = Path.of("dados");
Path arquivo = pasta.resolve("pedido.csv");      // dados/pedido.csv

Files.exists(arquivo);
Files.createDirectories(pasta);

// Textos pequenos: de uma vez
Files.writeString(arquivo, "conteúdo");
String texto = Files.readString(arquivo);
List<String> linhas = Files.readAllLines(arquivo);
Files.writeString(arquivo, "mais\n", StandardOpenOption.APPEND);   // acrescentar

// Arquivos grandes: linha a linha
try (BufferedWriter escritor = Files.newBufferedWriter(arquivo)) {
    escritor.write("produto;quantidade;preco");
    escritor.newLine();
}
try (Stream<String> linhas = Files.lines(arquivo)) {       // Stream de linhas: também precisa fechar
    total = linhas.skip(1).map(...).reduce(...);
}

Files.delete(arquivo);
try (var itens = Files.list(pasta)) { ... }                // conteúdo de uma pasta
```

> ⚠️ Sempre indique o **encoding** quando o arquivo vai ser lido em outro sistema (`StandardCharsets.UTF_8`). Os métodos de `Files` já usam UTF-8 por padrão.

### CSV na mão

O [ArquivoBanco.java](../../projetos/exemplos/java-oo/oitavo_projeto/src/main/java/banco/ArquivoBanco.java) do Projeto 8 grava e lê o banco num CSV com dois tipos de linha:

```
CONTA;0001;CORRENTE;12345678909;Maria Souza;500.00
TRANSACAO;0001;2026-10-17T12:22:22;DEPOSITO;1000.00;Depósito;1000.00
```

Dois cuidados que o código mostra:
- **Escapar o separador:** um `;` dentro de um nome quebraria as colunas, então ele é trocado por vírgula antes de gravar.
- **Erro com contexto:** uma linha inválida gera `IOException("Linha 2 inválida em ruim.csv: ...")`, com a causa original guardada. "Erro ao ler arquivo" não ajudaria ninguém a consertar.

Para CSV de verdade (com aspas, quebras de linha nos campos), use uma biblioteca como OpenCSV ou Apache Commons CSV. Para JSON, Jackson ou Gson.

---

## Exercícios

1. Qual a diferença entre `IllegalArgumentException` e `IllegalStateException`? Dê um exemplo de cada numa classe `Pedido`.
2. Crie uma exceção `CpfInvalidoException` (unchecked) com o CPF que causou o erro.
3. O que há de errado com `catch (Exception e) { }`?
4. Leia um arquivo `notas.txt` (um número por linha) e mostre a média, tratando linhas que não são números.
5. Por que o `Files.lines(...)` precisa estar num `try-with-resources`, mas o `Files.readAllLines(...)` não?

<details>
<summary>Ver respostas</summary>

1. `IllegalArgumentException`: o **argumento** é inválido (`pedido.adicionarItem(prato, -2)`). `IllegalStateException`: o argumento até é válido, mas o **objeto** não está num estado que permita a operação (`pedido.adicionarItem(...)` num pedido já entregue).
2. ```java
   public class CpfInvalidoException extends RuntimeException {
       private final String cpf;
       public CpfInvalidoException(String cpf) {
           super("CPF inválido: " + cpf);
           this.cpf = cpf;
       }
       public String cpf() { return cpf; }
   }
   ```
3. Ele engole qualquer erro, inclusive bugs (`NullPointerException`), sem mostrar nem registrar nada. O programa segue num estado errado e ninguém descobre o porquê.
4. ```java
   double soma = 0;
   int validas = 0;
   for (String linha : Files.readAllLines(Path.of("notas.txt"))) {
       try {
           soma += Double.parseDouble(linha.strip().replace(",", "."));
           validas++;
       } catch (NumberFormatException e) {
           IO.println("Ignorando linha inválida: " + linha);
       }
   }
   IO.println("Média: " + (validas == 0 ? 0 : soma / validas));
   ```
5. `Files.lines` devolve um Stream que mantém o arquivo **aberto** enquanto é percorrido; alguém precisa fechá-lo. `readAllLines` lê tudo, fecha o arquivo e devolve uma lista pronta.

</details>

---

⬅️ Anterior: [7. Lambdas e Streams](07-lambdas-e-streams.md) · ➡️ Próximo: [9. Testes com JUnit](09-testes-junit.md)
