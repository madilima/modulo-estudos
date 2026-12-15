# 2. Ambiente: JDK, o comando `java`, Maven e IDE

## Instalando o JDK com o SDKMAN

O **SDKMAN** instala e alterna versões do Java (e do Maven) sem mexer no sistema. É o jeito mais prático no Mac e no Linux (no Windows, use o WSL ou o instalador da [Adoptium](https://adoptium.net)).

```bash
curl -s "https://get.sdkman.io" | bash
```

```bash
sdk install java 25.0.4+1.1-zulu
```

```bash
sdk install maven
```

Para ver o que está instalado e trocar de versão:

```bash
sdk list java
```

```bash
sdk use java 25.0.4+1.1-zulu
```

> 💡 A pasta `orientacao-objetos` tem um arquivo `.sdkmanrc` dizendo que este material usa o Java 25. Entrando nela, `sdk env` troca para a versão certa só naquele terminal. Seu Java padrão continua o mesmo.

Confira:

```bash
java -version
```

---

## Rodando um arquivo direto (sem projeto)

Desde o Java 11 dá para rodar um arquivo `.java` sem compilar antes: o `java` compila na memória e executa.

```bash
java Cap02OlaMundo.java
```

E no Java 25, um arquivo pode ser **compacto**: sem declarar a classe, sem `public static`, com o pacote `java.base` (List, Map, LocalDate...) já importado e com a classe `IO` para ler e escrever no console.

```java
// Cap02OlaMundo.java
void main() {
    IO.println("Olá, mundo!");
    var linguagens = List.of("Java", "Kotlin", "Scala");   // List sem import
    IO.println("Linguagens da JVM: " + linguagens);
    String nome = IO.readln("Seu nome: ");                  // ler do teclado
}
```

O mesmo programa no formato **clássico**, que você vai ver em todo projeto existente:

```java
public class OlaMundo {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
    }
}
```

| | Arquivo compacto (Java 25) | Classe "normal" |
|---|---|---|
| Para quê | Aprender, scripts, testar uma ideia | Qualquer projeto de verdade |
| Classe | Criada automaticamente | `public class Nome` (o arquivo se chama `Nome.java`) |
| `main` | `void main()` | `public static void main(String[] args)` |
| Imports | `java.base` inteiro já vem | Um `import` por classe usada |

Os [exemplos](exemplos/) deste material são arquivos compactos. Para rodar:

```bash
cd java/fundamentos/exemplos
```

```bash
./rodar.sh Cap03Sintaxe
```

> 💡 Para testar uma linha só, use o **jshell** (o "console interativo" do Java): digite `jshell` e depois qualquer expressão, como `"java".toUpperCase()`.

---

## Maven: projetos de verdade

Um projeto real tem dezenas de classes, bibliotecas externas (como o JUnit) e testes. O **Maven** organiza isso:

- baixa as **dependências** (bibliotecas) do repositório central;
- compila, roda os testes e empacota (`.jar`);
- impõe uma **estrutura de pastas** padrão, que qualquer pessoa Java reconhece.

```
oitavo_projeto/
├── pom.xml                         a "receita" do projeto
├── mvnw, mvnw.cmd, .mvn/           Maven Wrapper: roda o Maven sem instalá-lo
└── src/
    ├── main/java/banco/            código (o pacote "banco" é uma pasta)
    │   ├── Conta.java
    │   └── ...
    └── test/java/banco/            testes, no mesmo pacote
        ├── ContaTest.java
        └── ...
```

### O `pom.xml`

```xml
<project>
    <modelVersion>4.0.0</modelVersion>
    <groupId>estudos.oo</groupId>          <!-- quem fez (como um domínio invertido) -->
    <artifactId>banco</artifactId>         <!-- o nome do projeto -->
    <version>1.0.0</version>

    <properties>
        <maven.compiler.release>25</maven.compiler.release>   <!-- versão do Java -->
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <scope>test</scope>                <!-- só para os testes, não vai no .jar -->
        </dependency>
    </dependencies>
</project>
```

O `pom.xml` completo dos projetos está em [oitavo_projeto/pom.xml](../../projetos/exemplos/java-oo/oitavo_projeto/pom.xml), com comentários.

### Comandos

| Comando | O que faz |
|---|---|
| `./mvnw compile` | Compila o código de `src/main` |
| `./mvnw test` | Compila e roda os testes |
| `./mvnw package` | Testa e gera o `.jar` em `target/` |
| `./mvnw clean` | Apaga a pasta `target/` |
| `./mvnw clean package -DskipTests` | Gera o `.jar` sem rodar os testes |
| `./mvnw test -Dtest=ContaTest` | Roda só uma classe de teste |
| `./mvnw dependency:tree` | Mostra todas as dependências (e as dependências delas) |

Esses comandos são **fases** de um ciclo: `package` roda antes `compile` e `test`. Por isso `./mvnw package` já testa tudo.

> 💡 **Maven Wrapper** (`mvnw`): um script que baixa a versão certa do Maven na primeira vez. Quem clona o projeto não precisa instalar nada além do JDK. No Windows, use `mvnw.cmd`.

> ⚠️ O Maven usa o Java do `JAVA_HOME` (ou o do `PATH`). Se aparecer `release version 25 not supported`, o terminal está com o Java 17: rode `sdk env` na pasta `orientacao-objetos`.

### Pacotes

O `package banco;` no topo do arquivo diz em que pacote (pasta) a classe está. Classes no mesmo pacote se enxergam sem `import`; de outro pacote, precisam de `import` e só veem o que é `public`.

| Modificador | Quem enxerga |
|---|---|
| `public` | Todo mundo |
| `protected` | O pacote e as subclasses |
| *(nenhum)* | Só o mesmo pacote ("package-private") |
| `private` | Só a própria classe |

> 💡 No [Projeto 8](../../projetos/exemplos/java-oo/oitavo_projeto/oitavo-projeto.md), `Conta.registrar(...)` não tem modificador: só as classes do pacote `banco` (como o `Banco`) podem registrar transações. Quem usa o banco "de fora" só tem `depositar`, `sacar` e `transferir`.

### E o Gradle?

O **Gradle** faz o mesmo que o Maven, com um arquivo `build.gradle.kts` (código Kotlin) em vez de XML. É padrão no Android e comum em projetos Spring. Os conceitos (dependências, `src/main/java`, tarefas `build` e `test`) são os mesmos.

---

## IDE: IntelliJ IDEA

O **IntelliJ IDEA Community** (gratuito) é o IDE mais usado para Java. Para abrir um projeto Maven: *File → Open* e escolha a pasta com o `pom.xml`. Em *File → Project Structure → SDK*, escolha o Java 25.

| Atalho (Mac / Windows) | O que faz |
|---|---|
| `⌘N` / `Alt+Insert` | Gerar construtor, getters, `equals`/`hashCode`, `toString` |
| `⌥⏎` / `Alt+Enter` | Correções rápidas (importar classe, criar método...) |
| `⇧F6` / `Shift+F6` | Renomear em todo o projeto |
| `⌘⌥L` / `Ctrl+Alt+L` | Formatar o código |
| `⌃⇧R` / `Ctrl+Shift+F10` | Rodar o teste ou o `main` onde está o cursor |
| `⌘B` / `Ctrl+B` | Ir para a declaração |
| `⇧⇧` | Procurar qualquer coisa |

O VS Code também funciona bem com o *Extension Pack for Java*.

---

## Exercícios

1. Instale o Java 25 com o SDKMAN e rode o [Cap02OlaMundo.java](exemplos/Cap02OlaMundo.java).
2. Mude o exemplo para perguntar o nome da pessoa com `IO.readln` e responder "Olá, <nome>!".
3. Qual a diferença entre `./mvnw test` e `./mvnw package`?
4. Num projeto Maven, onde ficam as classes de teste? Por que no mesmo pacote das classes testadas?
5. Uma classe `Conta` no pacote `banco` tem um método sem modificador de acesso. Uma classe do pacote `app` consegue chamá-lo?

<details>
<summary>Ver respostas</summary>

1. `sdk install java 25.0.4+1.1-zulu`, `sdk use java 25.0.4+1.1-zulu` e, na pasta `exemplos`, `java Cap02OlaMundo.java` (ou `./rodar.sh Cap02OlaMundo`).
2. ```java
   void main() {
       String nome = IO.readln("Seu nome: ");
       IO.println("Olá, " + nome + "!");
   }
   ```
3. `test` compila e roda os testes. `package` faz tudo isso e ainda gera o `.jar` em `target/`.
4. Em `src/test/java`, num pacote com o mesmo nome. Estando no mesmo pacote, os testes conseguem usar o que é package-private (sem modificador), e o código de teste não vai para o `.jar` final.
5. Não. Sem modificador, o método é visível só dentro do pacote `banco`.

</details>

---

⬅️ Anterior: [1. O que é Java](01-o-que-e-java.md) · ➡️ Próximo: [3. Sintaxe essencial](03-sintaxe-essencial.md)
