# 1. O que é Java, onde e por que é usado

## O que é

**Java** é uma linguagem de programação **orientada a objetos**, **compilada** e **estaticamente tipada**, criada pela Sun Microsystems em 1995 e hoje mantida pela Oracle e pela comunidade (o projeto **OpenJDK**).

```java
void main() {
    IO.println("Olá, mundo!");
}
```

Esse é um programa Java completo no Java 25 (capítulo 2). Nas versões antigas, o mesmo programa precisava de uma classe e de um `public static void main(String[] args)`, que você vai ver em todo projeto existente.

**Resposta direta:** Java é a linguagem de **sistemas corporativos**: bancos, seguradoras, governo, varejo, telecomunicações. É verbosa comparada a Python ou JavaScript, mas é estável, rápida, com ferramentas maduras e um mercado de trabalho enorme.

---

## Como funciona: compilador e JVM

```
  Programa.java  ──javac──▶  Programa.class  ──java──▶  JVM (Windows, Linux, Mac...)
  (código-fonte)  compila     (bytecode)        roda      interpreta e compila para a máquina
```

1. O **compilador** (`javac`) confere os tipos e transforma o código em **bytecode** (`.class`).
2. A **JVM** (*Java Virtual Machine*) executa o bytecode. Existe uma JVM para cada sistema operacional, por isso o mesmo `.class` roda em qualquer lugar: *"write once, run anywhere"*.
3. Enquanto o programa roda, o **JIT** (*just-in-time compiler*) da JVM descobre os trechos mais usados e os compila para código de máquina otimizado. É por isso que um programa Java "esquenta" e fica mais rápido depois de alguns segundos.
4. O **coletor de lixo** (*garbage collector*) libera a memória de objetos que ninguém mais usa. Em Java você cria objetos com `new`, mas nunca precisa liberá-los.

| Sigla | O que é |
|---|---|
| **JVM** | A máquina virtual que executa o bytecode |
| **JRE** | JVM + bibliotecas padrão: o necessário para **rodar** |
| **JDK** | JRE + compilador e ferramentas (`javac`, `jar`, `jshell`...): o necessário para **programar** |

> 💡 Hoje em dia você instala sempre o **JDK**. Há várias "distribuições" do mesmo OpenJDK, todas gratuitas: Temurin (Eclipse), Zulu (Azul), Corretto (Amazon), Oracle OpenJDK. Este material usa a Zulu 25.

---

## Versões: o que é LTS

O Java lança uma versão nova **a cada 6 meses** (março e setembro). A cada dois anos, uma delas é **LTS** (*long-term support*): recebe correções por muitos anos e é a que as empresas usam.

| Versão | Ano | LTS | Destaques |
|---|---|---|---|
| 8 | 2014 | ✅ | Lambdas, Streams, `java.time`. Ainda aparece em sistemas antigos |
| 11 | 2018 | ✅ | `var`, cliente HTTP novo |
| 17 | 2021 | ✅ | Records, sealed classes, text blocks, switch com setas. **Muito usado hoje** |
| 21 | 2023 | ✅ | **Virtual threads**, pattern matching no switch, record patterns, coleções sequenciadas |
| 25 | 2025 | ✅ | **Arquivos compactos** (`void main()`), `IO.println`, scoped values, gatherers. **A LTS atual** |
| 26, 27 | 2026 | — | Versões intermediárias (seis meses de suporte) |

**Resposta direta:** para estudar e para projetos novos, use a **LTS mais recente (25)**. No trabalho, você vai encontrar muito 17 e 21, e ainda algum 8 e 11. O [capítulo 11](11-coisas-uteis.md) tem uma tabela "Java antigo x moderno".

---

## O ecossistema

| Peça | O que faz | Neste material |
|---|---|---|
| **JDK** | Compilador, JVM, bibliotecas padrão | Tudo |
| **Maven** | Build, dependências, testes (`pom.xml`) | Cap. 2 e os projetos 8 e 9 |
| **Gradle** | Alternativa ao Maven (muito usado no Android) | Citado no cap. 2 |
| **JUnit** | Testes automatizados | Cap. 9 e todos os projetos |
| **IntelliJ IDEA** | O IDE mais usado para Java (há a versão gratuita) | Cap. 2 |
| **Spring Boot** | Framework para APIs e sistemas web | [Resumo de back-end](../../fundamentos/web/03-backend-java-spring-python-flask.md) |
| **Hibernate / JPA** | Ligação entre objetos e banco de dados | Citado no cap. 11 |
| **Kotlin, Scala, Clojure** | Outras linguagens que rodam na JVM | — |

---

## Java x outras linguagens

| | **Java** | **Python** | **JavaScript/TypeScript** | **C#** |
|---|---|---|---|---|
| Tipagem | Estática (confere na compilação) | Dinâmica | Dinâmica (TS: estática) | Estática |
| Roda em | JVM | Interpretador | Navegador / Node.js | .NET |
| Desempenho | Alto | Menor | Bom | Alto |
| Mais usado em | Back-end corporativo, Android, big data | Dados, IA, scripts, back-end | Front-end, back-end com Node | Back-end Microsoft, jogos (Unity) |
| Verbosidade | Média (diminuiu muito nas versões novas) | Baixa | Baixa | Média |

---

## Onde o Java é usado

| Área | Exemplos |
|---|---|
| **Bancos e meios de pagamento** | Sistemas de conta corrente, cartões, Pix, antifraude ([Projeto 8](../../projetos/exemplos/java-oo/oitavo_projeto/oitavo-projeto.md)) |
| **E-commerce e varejo** | Pedidos, estoque, logística ([Projeto 9](../../projetos/exemplos/java-oo/nono_projeto/nono-projeto.md)) |
| **APIs e microsserviços** | Spring Boot é um dos frameworks de back-end mais usados do mundo |
| **Big data** | Hadoop, Kafka, Spark, Elasticsearch são escritos em Java/Scala |
| **Android** | O Android nasceu em Java (hoje o Kotlin é o preferido, também na JVM) |
| **Governo e grandes empresas** | Sistemas que precisam rodar por décadas |

### Quando Java NÃO é a melhor escolha

- **Scripts rápidos** e automações pequenas: Python ou o próprio terminal resolvem com menos código.
- **Ciência de dados e IA**: o ecossistema de Python é muito maior.
- **Interfaces web**: o front-end é JavaScript/TypeScript (React, Angular).

---

## Revisão

1. Qual a diferença entre JDK, JRE e JVM?
2. O que é bytecode e por que ele permite o "write once, run anywhere"?
3. O que significa uma versão ser LTS? Qual a LTS atual?
4. O que o coletor de lixo faz?
5. Cite dois motivos para bancos usarem Java.

<details>
<summary>Ver respostas</summary>

1. JVM executa o bytecode. JRE é a JVM mais as bibliotecas (para rodar programas). JDK é o JRE mais o compilador e as ferramentas (para programar).
2. É o código intermediário que o `javac` gera (`.class`). Ele não depende do sistema operacional: qualquer JVM, em qualquer sistema, consegue executá-lo.
3. *Long-term support*: recebe correções e atualizações de segurança por vários anos. A atual é o Java 25 (setembro de 2025).
4. Libera a memória dos objetos que não são mais usados por nenhuma parte do programa, sem você precisar fazer isso à mão.
5. Estabilidade e compatibilidade por décadas, desempenho alto, tipagem estática (erros aparecem antes de rodar), ferramentas maduras e muitos profissionais no mercado.

</details>

---

➡️ Próximo: [2. Ambiente e Maven](02-ambiente-maven.md)
