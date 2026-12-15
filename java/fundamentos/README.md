# Java e Orientação a Objetos: do básico ao intermediário

Material de estudo de Java com as **aulas** do módulo (1 a 20), um **resumo** de consulta rápida, **capítulos** do básico ao intermediário no Java atual, um capítulo só de **coisas úteis** (colas, erros comuns, Java antigo x moderno, receitas), **exemplos** que rodam com um comando e **nove projetos**: os sete do módulo e dois mini projetos novos, completos e testados.

Versões usadas nos capítulos, nos exemplos e nos projetos 8 e 9: **Java 25 (LTS), Maven 3.10 com Maven Wrapper e JUnit 6**. Todos os exemplos foram executados, e as saídas mostradas nos textos são as reais. Os projetos 8 e 9 passaram nos 63 testes.

> O back-end com Spring Boot (APIs REST) está no [resumo de back-end](../../fundamentos/web/03-backend-java-spring-python-flask.md).

## Índice (ordem sugerida de estudo)

### Capítulos

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é Java, JVM/JDK, versões LTS, ecossistema, onde é usado | [01-o-que-e-java.md](01-o-que-e-java.md) |
| 2 | Ambiente: SDKMAN, `java Arquivo.java`, arquivos compactos, **Maven**, pacotes, IntelliJ | [02-ambiente-maven.md](02-ambiente-maven.md) |
| 3 | Sintaxe essencial (revisão) + `var`, `switch` moderno, text blocks | [03-sintaxe-essencial.md](03-sintaxe-essencial.md) |
| 4 | Strings, **dinheiro com `BigDecimal`**, datas com `java.time`, `Clock` | [04-strings-numeros-datas.md](04-strings-numeros-datas.md) |
| 5 | **Orientação a objetos na prática**: encapsulamento, composição, `equals`/`hashCode`, `record`, `enum`, `sealed` + pattern matching | [05-orientacao-a-objetos.md](05-orientacao-a-objetos.md) |
| 6 | Coleções (qual usar), `Map` a fundo, `Comparator`, generics | [06-colecoes-e-generics.md](06-colecoes-e-generics.md) |
| 7 | Lambdas, **Streams**, `Collectors`, `Optional` | [07-lambdas-e-streams.md](07-lambdas-e-streams.md) |
| 8 | Exceções (checked, unchecked, de negócio), `try-with-resources`, **arquivos** e CSV | [08-excecoes-e-arquivos.md](08-excecoes-e-arquivos.md) |
| 9 | **Testes com JUnit**: parametrizados, `@Nested`, `@TempDir`, dublês, concorrência, TDD | [09-testes-junit.md](09-testes-junit.md) |
| 10 | **Concorrência**: condição de corrida, `synchronized`, atômicos, executores, **virtual threads**, `CompletableFuture` | [10-concorrencia.md](10-concorrencia.md) |
| 11 | 🧰 **Coisas úteis**: colas, Java antigo x moderno, erros comuns, receitas, padrões, bibliotecas | [11-coisas-uteis.md](11-coisas-uteis.md) |
| 12 | Glossário, 20 perguntas de entrevista e roteiro de estudos | [12-glossario-e-entrevista.md](12-glossario-e-entrevista.md) |

### Aulas do módulo

| Aula | Tema | Aula | Tema |
|---|---|---|---|
| [1](../orientacao-a-objetos/aula1.md) | Primeiro programa | [11](../orientacao-a-objetos/aula11-polimorfismo.md) | Polimorfismo |
| [2](../orientacao-a-objetos/aula2-variaveis.md) | Variáveis e tipos primitivos | [12](../orientacao-a-objetos/aula12-array.md) | Array e debug |
| [3](../orientacao-a-objetos/aula3-operadores.md) | Operadores aritméticos | [13](../orientacao-a-objetos/aula13-laco-for.md) | Laço `for` |
| [4](../orientacao-a-objetos/aula4-operadores-testes.md) | Operadores com testes | [14](../orientacao-a-objetos/aula14-laco-while.md) | Laço `while` |
| [5](../orientacao-a-objetos/aula5-operadores-logicos.md) | Operadores lógicos | [15](../orientacao-a-objetos/aula15-lista.md) | Listas |
| [6](../orientacao-a-objetos/aula6-operadores-relacionais.md) | Operadores relacionais | [16](../orientacao-a-objetos/aula16-map.md) | Map |
| [7](../orientacao-a-objetos/aula7-paradigma-pilares.md) | Paradigma e pilares de OO | [17](../orientacao-a-objetos/aula17-interfaces.md) | Interfaces |
| [8](../orientacao-a-objetos/aula8-pilar-abstracao.md) | Abstração | [18](../orientacao-a-objetos/aula18-classe-abstrata.md) | Classe abstrata |
| [9](../orientacao-a-objetos/aula9-pilar-encapsulamento.md) | Encapsulamento | [19](../orientacao-a-objetos/aula19-enum.md) | Enum |
| [10](../orientacao-a-objetos/aula10-pilar-heranca.md) | Herança e composição | [20](../orientacao-a-objetos/aula20-exceptions.md) | Exceptions |

Também nesta pasta: [criando-projeto.md](../orientacao-a-objetos/criando-projeto.md) (projeto Maven no IDE), [OO.md](../orientacao-a-objetos/OO.md) (o código das aulas reunido) e o **[resumo.md](../orientacao-a-objetos/resumo.md)**: guia de consulta rápida que responde "o que é, como usa e por que usa" para cada assunto do módulo.

### Projetos

| # | Projeto | Assuntos principais |
|---|---|---|
| 1 | [Calculadora](../../projetos/exemplos/java-oo/primeiro_projeto/primeiro-projeto.md) | Métodos, operadores, primeiros testes |
| 2 | [Naruto: batalha ninja](../../projetos/exemplos/java-oo/segundo_projeto/segundo_projeto.md) | Classes, atributos imutáveis, validação, composição (Ninja tem um Jutsu) |
| 3 | [Mercado da bola](../../projetos/exemplos/java-oo/terceiro_projeto/terceiro-projeto.md) | Herança (posições de jogador), polimorfismo, regras de negócio |
| 4 | [Exploração espacial](../../projetos/exemplos/java-oo/quarto_projeto/quarto-projeto.md) | Listas, composição, cálculos sobre coleções, enum |
| 5 | [Army manager](../../projetos/exemplos/java-oo/quinto_projeto/quinto-projeto.md) | Interfaces (quem pode pilotar o quê), classe abstrata, polimorfismo |
| 6 | [Dicionário](../../projetos/exemplos/java-oo/sexto_projeto/sexto-projeto.md) | Map, enum, exceção unchecked própria |
| 7 | [Batalha Pokémon](../../projetos/exemplos/java-oo/setimo_projeto/setimo-projeto.md) | Tudo junto: tipos, movimentos, itens, arena, estratégias, sem `if` pelo nome do Pokémon |
| 🛠️ 8 | **[Banco digital](../../projetos/exemplos/java-oo/oitavo_projeto/oitavo-projeto.md)** | `sealed`, records, `BigDecimal`, exceções de negócio, arquivos CSV, Streams, `Clock` (32 testes) |
| 🛠️ 9 | **[Delivery de restaurante](../../projetos/exemplos/java-oo/nono_projeto/nono-projeto.md)** | `sealed` + `switch` com padrões, Strategy, Repository, Streams, **concorrência** com virtual threads (31 testes) |

Legenda: **Resposta direta** = o resumo do que importa · ✅ certo / ❌ errado / ⚠️ cuidado / 💡 dica · gabaritos escondidos em "Ver respostas".

---

## Preparando o ambiente

O material novo usa o **Java 25**. Com o [SDKMAN](https://sdkman.io) (instala ao lado de outras versões, sem trocar o seu padrão):

```bash
sdk install java 25.0.4+1.1-zulu
```

Nesta pasta há um `.sdkmanrc`. Para usar o Java 25 só no terminal atual:

```bash
cd java/fundamentos
```

```bash
sdk env
```

```bash
java -version
```

### Exemplos

```bash
cd exemplos
```

```bash
./rodar.sh Cap05OrientacaoObjetos
```

```bash
./rodar.sh todos
```

| Exemplo | Assunto | Capítulo |
|---|---|---|
| [Cap02OlaMundo.java](exemplos/Cap02OlaMundo.java) | Arquivo compacto: `void main()`, `IO.println` | 2 |
| [Cap03Sintaxe.java](exemplos/Cap03Sintaxe.java) | Tipos, `var`, operadores e pegadinhas, `switch` moderno, laços, arrays, text blocks | 3 |
| [Cap04StringsNumerosDatas.java](exemplos/Cap04StringsNumerosDatas.java) | Strings, `BigDecimal`, moeda e datas em pt-BR | 4 |
| [Cap05OrientacaoObjetos.java](exemplos/Cap05OrientacaoObjetos.java) | Encapsulamento, herança, composição, `equals`/`hashCode`, record, enum, `sealed` | 5 |
| [Cap06Colecoes.java](exemplos/Cap06Colecoes.java) | List, Set, Map, filas, pilhas, `Comparator`, generics | 6 |
| [Cap07LambdasStreams.java](exemplos/Cap07LambdasStreams.java) | Lambdas, Streams, `Collectors`, `Optional`, gatherers | 7 |
| [Cap08ExcecoesArquivos.java](exemplos/Cap08ExcecoesArquivos.java) | Exceções próprias, multi-catch, `try-with-resources`, CSV com `Files` | 8 |
| [Cap10Concorrencia.java](exemplos/Cap10Concorrencia.java) | Condição de corrida, `synchronized`, `AtomicInteger`, virtual threads, `CompletableFuture` | 10 |

### Projetos 8 e 9 (Maven)

```bash
cd oitavo_projeto
```

```bash
./mvnw test
```

```bash
./mvnw package
```

```bash
java -jar target/banco.jar
```

O `./mvnw` baixa o Maven sozinho na primeira vez (no Windows, `mvnw.cmd`). Para abrir no IntelliJ: *File → Open* e escolha a pasta do projeto.

---

## Estrutura da pasta

```
orientacao-objetos/
├── README.md                     este índice
├── .sdkmanrc                     "este material usa Java 25" (para o sdk env)
├── 01 ... 12-*.md                capítulos (o 11 é o de coisas úteis)
├── aula1.md ... aula20-*.md      aulas do módulo
├── resumo.md, OO.md, criando-projeto.md
├── exemplos/                     Cap*.java + rodar.sh
├── primeiro_projeto/ ... setimo_projeto/
├── oitavo_projeto/               banco digital (Maven + JUnit)
└── nono_projeto/                 delivery (Maven + JUnit)
```

As pastas `target/` (geradas pelo Maven) ficam fora do Git pelo `.gitignore` de cada projeto.
