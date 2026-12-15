# 12. Glossário, perguntas de entrevista e próximos passos

## Glossário

| Termo | Significado |
|---|---|
| **Abstração** | Representar só o que importa de algo do mundo real numa classe |
| **Atributo** | Variável que pertence a um objeto (o estado dele) |
| **`BigDecimal`** | Número decimal exato, usado para dinheiro |
| **Bytecode** | O código intermediário (`.class`) que a JVM executa |
| **Checked exception** | Exceção que o compilador obriga a tratar ou declarar (`IOException`) |
| **Classe** | O "molde" de um tipo de objeto: atributos e métodos |
| **Classe abstrata** | Classe que não pode ser instanciada e pode ter métodos sem corpo |
| **`Clock`** | Relógio injetável do `java.time`; nos testes, um relógio parado |
| **Coleção** | Estrutura que guarda vários objetos (`List`, `Set`, `Map`...) |
| **Composição** | Uma classe que **tem** outra como atributo ("tem um") |
| **Condição de corrida** | Bug em que threads alteram os mesmos dados ao mesmo tempo e o resultado depende da ordem |
| **Construtor** | Método especial que cria e inicializa o objeto |
| **Encapsulamento** | Esconder o estado e permitir mudanças só por métodos com regras |
| **`enum`** | Tipo com um conjunto fixo de valores, que pode ter atributos e métodos |
| **`equals` / `hashCode`** | Dizem se dois objetos são "iguais"; usados por `HashSet` e `HashMap` |
| **Exceção** | Objeto que representa um erro e interrompe o fluxo normal |
| **Garbage collector** | Parte da JVM que libera a memória de objetos não usados |
| **Generics** | Tipos parametrizados: `List<String>` |
| **Herança** | Uma classe que **é um** tipo de outra (`extends`) |
| **Imutável** | Objeto que não muda depois de criado (`String`, records, `LocalDate`) |
| **Interface** | Contrato com os métodos que uma classe se compromete a ter |
| **Interface funcional** | Interface com um método abstrato; pode virar uma lambda |
| **JDK / JRE / JVM** | Kit de desenvolvimento / ambiente de execução / máquina virtual |
| **JIT** | Compilador da JVM que transforma o bytecode mais usado em código de máquina enquanto o programa roda |
| **JUnit** | Biblioteca de testes |
| **Lambda** | Função escrita no lugar onde é usada: `x -> x * 2` |
| **LTS** | Versão com suporte longo (17, 21, 25) |
| **Maven** | Ferramenta de build e dependências (`pom.xml`) |
| **Método estático** | Método da classe, não de um objeto (`Math.max`) |
| **Objeto** | Uma instância de uma classe |
| **`Optional`** | Embrulho que deixa explícito que um valor pode não existir |
| **Pacote** | Agrupamento de classes (uma pasta); define a visibilidade "package-private" |
| **Pattern matching** | `instanceof` e `switch` que conferem o tipo e já extraem os dados |
| **Polimorfismo** | O mesmo método se comportando diferente conforme o objeto |
| **Primitivo** | Tipo básico que guarda o valor direto (`int`, `double`, `boolean`...) |
| **`record`** | Classe de dados imutável com construtor, getters, `equals`, `hashCode` e `toString` prontos |
| **Referência** | O "endereço" de um objeto, guardado nas variáveis de tipo objeto |
| **`sealed`** | Classe ou interface que lista exatamente quem pode herdar/implementar |
| **Sobrecarga** (*overload*) | Métodos com o mesmo nome e parâmetros diferentes |
| **Sobrescrita** (*override*) | Subclasse redefinindo um método da classe mãe |
| **Stream** | Sequência de dados processada com operações como `filter`, `map` e `collect` |
| **`synchronized`** | Garante que só uma thread por vez execute um trecho |
| **Thread** | Uma linha de execução; um programa pode ter várias ao mesmo tempo |
| **Unchecked exception** | Exceção que herda de `RuntimeException`; o compilador não obriga a tratar |
| **Virtual thread** | Thread leve gerenciada pela JVM (Java 21+), ideal para tarefas que esperam |

---

## Perguntas comuns em entrevista

Tente responder antes de abrir.

<details>
<summary><b>1. Quais são os pilares da orientação a objetos?</b></summary>

Abstração (modelar só o que importa), encapsulamento (proteger o estado e expor operações com regras), herança (reaproveitar e especializar com "é um") e polimorfismo (o mesmo método com comportamentos diferentes conforme o objeto).
</details>

<details>
<summary><b>2. Qual a diferença entre interface e classe abstrata?</b></summary>

A interface é um contrato ("sabe fazer X"): uma classe pode implementar várias, e ela não tem estado. A classe abstrata é uma base com código e estado em comum: uma classe herda de uma só. Use interface para capacidades; classe abstrata quando as subclasses compartilham implementação.
</details>

<details>
<summary><b>3. Por que sobrescrever `equals` exige sobrescrever `hashCode`?</b></summary>

Porque coleções como `HashMap` e `HashSet` primeiro usam o `hashCode` para achar o "balde" e só depois o `equals`. Objetos iguais precisam ter o mesmo `hashCode`; senão, dois objetos iguais ficam em baldes diferentes e a coleção os trata como diferentes.
</details>

<details>
<summary><b>4. Qual a diferença entre `==` e `equals`?</b></summary>

Em objetos, `==` compara as referências (se é o mesmo objeto na memória) e `equals` compara o conteúdo, conforme a classe definir. Em primitivos, `==` compara os valores.
</details>

<details>
<summary><b>5. `ArrayList` x `LinkedList` x `HashSet` x `HashMap`?</b></summary>

`ArrayList`: lista com acesso rápido por posição (a escolha padrão). `LinkedList`: inserção/remoção rápida nas pontas, acesso por posição lento (raramente vale a pena; para fila, prefira `ArrayDeque`). `HashSet`: elementos sem repetir, busca rápida. `HashMap`: pares chave-valor, busca rápida pela chave.
</details>

<details>
<summary><b>6. Exceções checked x unchecked?</b></summary>

Checked (herdam de `Exception`) obrigam a tratar ou declarar com `throws`: são falhas externas previsíveis, como I/O. Unchecked (herdam de `RuntimeException`) não obrigam: erros de programação e, por escolha comum, regras de negócio.
</details>

<details>
<summary><b>7. Por que não usar `double` para dinheiro?</b></summary>

Porque `double` é binário e aproximado: `0.1 + 0.2` dá `0.30000000000000004`. Para dinheiro, use `BigDecimal` (criado a partir de texto, com escala e arredondamento definidos) ou centavos em `long`.
</details>

<details>
<summary><b>8. O que é um `record` e quando usar?</b></summary>

Uma classe de dados imutável que já tem construtor, getters, `equals`, `hashCode` e `toString`. Use para objetos definidos pelo conteúdo (um item de pedido, uma transação, um DTO). Não use para entidades com identidade e estado que muda (uma conta, um pedido).
</details>

<details>
<summary><b>9. O que são classes `sealed` e para que servem com o `switch`?</b></summary>

Classes/interfaces que listam exatamente quem pode herdar delas. Com isso, um `switch` com padrões cobre todos os tipos sem `default`, e se um tipo novo for criado, o compilador aponta todos os `switch` que precisam tratá-lo.
</details>

<details>
<summary><b>10. O que é um Stream? Ele altera a lista original?</b></summary>

Uma sequência de dados processada por operações encadeadas (`filter`, `map`, `sorted`, `collect`). Não altera a coleção de origem: produz um resultado novo. É preguiçoso (só executa na operação final) e só pode ser percorrido uma vez.
</details>

<details>
<summary><b>11. Para que serve o `Optional`?</b></summary>

Para deixar explícito, no tipo de retorno, que um valor pode não existir, e forçar quem chama a decidir o que fazer (`orElse`, `orElseThrow`, `map`), evitando `NullPointerException`. Não deve ser usado como atributo nem parâmetro.
</details>

<details>
<summary><b>12. O que é uma condição de corrida? Como evitar?</b></summary>

Quando threads acessam e alteram os mesmos dados ao mesmo tempo e o resultado depende da ordem (ex.: `contador++` perdendo incrementos). Evita-se com `synchronized`, classes atômicas (`AtomicInteger`), coleções concorrentes e, sempre que possível, objetos imutáveis.
</details>

<details>
<summary><b>13. O que são virtual threads?</b></summary>

Threads leves gerenciadas pela JVM (Java 21+). Dá para criar milhões delas; quando uma espera (rede, banco), a thread real do sistema é liberada para outra. Ideais para servidores com muitas tarefas que esperam; não aceleram cálculos pesados.
</details>

<details>
<summary><b>14. O que significa `static`? E `final`?</b></summary>

`static`: pertence à classe, não a cada objeto (constantes, métodos utilitários, contadores da classe). `final`: não pode mudar. Variável `final` não recebe outro valor; método `final` não pode ser sobrescrito; classe `final` não pode ser herdada.
</details>

<details>
<summary><b>15. Composição ou herança?</b></summary>

Prefira composição ("tem um"): é mais flexível, permite trocar comportamentos (inclusive nos testes) e não acopla as classes aos detalhes da mãe. Use herança quando a relação "é um" for verdadeira e estável.
</details>

<details>
<summary><b>16. Como você testaria um código que depende da data atual?</b></summary>

Injetando um `java.time.Clock` no construtor. Em produção, `Clock.systemDefaultZone()`; nos testes, `Clock.fixed(...)`, que deixa o "agora" fixo e os resultados previsíveis.
</details>

<details>
<summary><b>17. O que é o Maven e o que é o `pom.xml`?</b></summary>

Ferramenta de build: baixa as dependências, compila, roda os testes e empacota. O `pom.xml` descreve o projeto (nome, versão do Java, dependências, plugins). A estrutura padrão é `src/main/java` e `src/test/java`.
</details>

<details>
<summary><b>18. Diferença entre JDK, JRE e JVM?</b></summary>

JVM executa o bytecode; JRE é a JVM mais as bibliotecas (para rodar); JDK é o JRE mais o compilador e as ferramentas (para desenvolver).
</details>

<details>
<summary><b>19. O que é sobrecarga e sobrescrita?</b></summary>

Sobrecarga (*overload*): métodos com o mesmo nome e parâmetros diferentes na mesma classe, escolhidos na compilação. Sobrescrita (*override*): a subclasse redefine um método herdado, escolhido em tempo de execução conforme o objeto (polimorfismo).
</details>

<details>
<summary><b>20. Como garantir que uma transferência bancária não deixe o sistema inconsistente?</b></summary>

Validar tudo (contas existem, valor positivo, saldo suficiente) **antes** de alterar qualquer saldo; manter o saldo encapsulado e alterado num único método; e, com banco de dados, fazer as duas alterações numa **transação** (as duas acontecem ou nenhuma). Em sistemas concorrentes, também é preciso travar as contas envolvidas.
</details>

---

## Roteiro de estudos

| Etapa | O que fazer | Material |
|---|---|---|
| 1 | Fundamentos (se ainda não fez) | [Aulas 1 a 6](../orientacao-a-objetos/aula2-variaveis.md), [12 a 14](../orientacao-a-objetos/aula12-array.md), cap. [1](01-o-que-e-java.md), [2](02-ambiente-maven.md), [3](03-sintaxe-essencial.md) |
| 2 | Orientação a objetos | [Aulas 7 a 11 e 17 a 19](../orientacao-a-objetos/aula7-paradigma-pilares.md), cap. [5](05-orientacao-a-objetos.md) |
| 3 | Projetos 1 a 5 | [Primeiro](../../projetos/exemplos/java-oo/primeiro_projeto/primeiro-projeto.md) ao [quinto](../../projetos/exemplos/java-oo/quinto_projeto/quinto-projeto.md) |
| 4 | Strings, dinheiro, datas, coleções | Cap. [4](04-strings-numeros-datas.md), [6](06-colecoes-e-generics.md), aulas [15](../orientacao-a-objetos/aula15-lista.md) e [16](../orientacao-a-objetos/aula16-map.md) |
| 5 | Lambdas, Streams, exceções e arquivos | Cap. [7](07-lambdas-e-streams.md), [8](08-excecoes-e-arquivos.md), [aula 20](../orientacao-a-objetos/aula20-exceptions.md) |
| 6 | Projetos 6 e 7 | [Dicionário](../../projetos/exemplos/java-oo/sexto_projeto/sexto-projeto.md), [Batalha Pokémon](../../projetos/exemplos/java-oo/setimo_projeto/setimo-projeto.md) |
| 7 | Testes | Cap. [9](09-testes-junit.md) |
| 8 | **Projeto 8** + desafios | [Banco digital](../../projetos/exemplos/java-oo/oitavo_projeto/oitavo-projeto.md) |
| 9 | Concorrência | Cap. [10](10-concorrencia.md) |
| 10 | **Projeto 9** + desafios | [Delivery](../../projetos/exemplos/java-oo/nono_projeto/nono-projeto.md) |
| 11 | Back-end com Spring Boot | [Resumo de back-end](../../fundamentos/web/03-backend-java-spring-python-flask.md) |

### Ideias de próximos projetos

1. **API REST do banco**: transforme o Projeto 8 numa API com Spring Boot (`GET /contas/{numero}/extrato`, `POST /transferencias`).
2. **Biblioteca**: empréstimos com prazo (`LocalDate`), multa por atraso (`BigDecimal`), fila de reservas (`Queue`).
3. **Agenda de consultas**: horários livres, conflitos, lembretes (com `java.time` e `sealed` para tipos de consulta).
4. **Leitor de extratos**: importe um CSV de banco real e gere relatórios por categoria com Streams.
5. **Simulador de elevadores**: várias threads (elevadores) atendendo chamadas de uma fila concorrente.

---

⬅️ Anterior: [11. Coisas úteis](11-coisas-uteis.md) · 🏠 [Índice](README.md)
