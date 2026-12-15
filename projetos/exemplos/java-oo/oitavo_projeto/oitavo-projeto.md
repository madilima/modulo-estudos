## Projeto - Banco Digital

Um banco com **contas correntes** (com cheque especial) e **poupanças**: abrir contas, depositar, sacar, transferir, ver o extrato, fechar o mês (tarifa, juros e rendimento) e gerar relatórios. Os dados ficam salvos num arquivo CSV. É um app de **console**: você digita as opções num menu.

Projeto Maven com **32 testes** (JUnit 6), Java 25.

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| **Encapsulamento**: o saldo só muda por um único método, que também grava o extrato | `Conta.registrar` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| Classe abstrata **`sealed`** com duas subclasses `final` | `Conta`, `ContaCorrente`, `ContaPoupanca` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| **Polimorfismo**: cada conta fecha o mês do seu jeito | `fecharMes()` e `limite()` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| `record` com validação no construtor compacto | `Cpf`, `Cliente`, `Transacao` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| `enum` com atributos | `TipoTransacao` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| **`BigDecimal`** com 2 casas e arredondamento do banqueiro | `Dinheiro` | [4](../../../../java/fundamentos/04-strings-numeros-datas.md) |
| `java.time` e um **`Clock` injetado** | `Banco` | [4](../../../../java/fundamentos/04-strings-numeros-datas.md) |
| Hierarquia de **exceções de negócio** | `OperacaoBancariaException` e filhas | [8](../../../../java/fundamentos/08-excecoes-e-arquivos.md) |
| Visibilidade de **pacote** (sem modificador) | `Conta.registrar`, `Banco.restaurar` | [2](../../../../java/fundamentos/02-ambiente-maven.md) |
| `Optional` e `orElseThrow` | `Banco.procurar` / `buscar` | [7](../../../../java/fundamentos/07-lambdas-e-streams.md) |
| **Streams** e `Collectors.groupingBy` nos relatórios | `Banco.saldoPorCliente`, `movimentoPorTipo` | [7](../../../../java/fundamentos/07-lambdas-e-streams.md) |
| `switch` com padrões sobre tipos `sealed` | `ArquivoBanco.linhaConta` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| **Arquivos**: CSV com `Files`, `BufferedWriter` e erros com contexto | `ArquivoBanco` | [8](../../../../java/fundamentos/08-excecoes-e-arquivos.md) |
| JUnit: `@Nested`, `@ParameterizedTest`, `@CsvSource`, `@TempDir`, `assertAll`, `assertThrows` | `src/test/java/banco/` | [9](../../../../java/fundamentos/09-testes-junit.md) |

## Como rodar

Precisa do **Java 25**. Na pasta `orientacao-objetos`, se usar SDKMAN:

```bash
sdk env
```

Dentro de `oitavo_projeto`:

```bash
./mvnw test
```

```bash
./mvnw package
```

```bash
java -jar target/banco.jar
```

O `./mvnw` (Maven Wrapper) baixa o Maven sozinho na primeira vez. No Windows, use `mvnw.cmd`. Para abrir no IntelliJ: *File → Open* e escolha a pasta `oitavo_projeto`.

Exemplo de uso (saída real):

```
Opção: 6
Conta: 0001
Conta corrente 0001 de Maria Souza: R$ 749,50
17/10/2026 12:22  Depósito                        R$ 1.000,00    R$ 1.000,00
17/10/2026 12:22  Para João Lima                   -R$ 250,50      R$ 749,50

Opção: 4
Conta: 0002
Valor: 9999
⚠ Saldo insuficiente na conta 0002: pedido R$ 9.999,00, disponível R$ 250,50
```

Ao sair (opção 0), os dados vão para `dados-banco.csv`, e são carregados na próxima vez.

---

## Regras

| Regra | Onde |
|---|---|
| Valores sempre positivos e com 2 casas | `Conta.depositar/sacar`, `Dinheiro` |
| **Conta corrente**: pode ficar negativa até o limite do cheque especial | `ContaCorrente.limite()` |
| No fim do mês, a corrente paga **R$ 19,90** de tarifa e **8%** de juros sobre o saldo negativo | `ContaCorrente.fecharMes` |
| **Poupança**: não fica negativa e rende **0,5%** no fim do mês | `ContaPoupanca` |
| Transferência: valida tudo antes de mexer em qualquer saldo; não transfere para a mesma conta | `Banco.transferir` |
| CPF validado pelos dígitos verificadores | `Cpf` |
| Números de conta em sequência (`0001`, `0002`...), continuando depois de carregar o arquivo | `Banco.gerarNumero`, `Banco.restaurar` |

---

## Estrutura

```
oitavo_projeto/
├── pom.xml                         Java 25, JUnit 6, jar com a classe Main
├── mvnw, mvnw.cmd, .mvn/           Maven Wrapper
└── src/
    ├── main/java/banco/
    │   ├── Main.java               menu de console (só lê e mostra; nenhuma regra aqui)
    │   ├── Banco.java              abre contas, opera, fecha o mês, relatórios
    │   ├── Conta.java              sealed: saldo encapsulado + extrato
    │   ├── ContaCorrente.java      cheque especial, tarifa, juros
    │   ├── ContaPoupanca.java      rendimento
    │   ├── Transacao.java          record: uma linha do extrato
    │   ├── TipoTransacao.java      enum (crédito ou débito)
    │   ├── Cliente.java, Cpf.java  records com validação
    │   ├── Dinheiro.java           ler, arredondar e formatar valores
    │   ├── ArquivoBanco.java       salvar e carregar em CSV
    │   └── *Exception.java         exceções de negócio
    └── test/java/banco/            32 testes
```

### Por que `Conta.registrar` não tem modificador de acesso?

```java
Transacao registrar(TipoTransacao tipo, BigDecimal valorComSinal, String descricao, LocalDateTime quando)
```

Sem `public`, só as classes do pacote `banco` enxergam o método. O `Banco` precisa dele para registrar os dois lados de uma transferência; o `Main` (e qualquer código "de fora") não pode criar uma transação qualquer: só depositar, sacar e transferir, com as regras.

### Por que o `Banco` recebe um `Clock`?

Para os testes terem datas fixas. Em `BancoTest`, o relógio está parado em 17/10/2026 às 9h30, então dá para conferir a data de cada transação. Em produção, o `Main` passa `Clock.systemDefaultZone()`.

---

## Detalhes que fazem diferença

- **Frações de segundo no extrato** (encontrado ao rodar o app): o CSV saía com `2026-10-17T12:22:22.952432`. O `Banco.agora()` passou a cortar em segundos (`truncatedTo(ChronoUnit.SECONDS)`).
- **Espaço especial no "R$":** o `NumberFormat` em pt-BR coloca um espaço não separável (`\u00A0`) depois do "R$", e um teste comparando com `"R$ 1.234,50"` falharia sem motivo aparente. O `Dinheiro.formatar` troca por um espaço comum.
- **";" no nome do cliente** quebraria as colunas do CSV. O `ArquivoBanco` troca por vírgula, e um teste cria a cliente "Maria; Souza" para garantir.

---

## Desafios para evoluir

1. **Limite de saques:** a poupança permite 3 saques grátis por mês; a partir do 4º, cobra R$ 2,50.
2. **Pix agendado:** uma transferência com data futura, executada quando o mês "passa" por ela.
3. **Extrato em arquivo:** exportar o extrato de um mês para um `.txt` formatado, com saldo inicial e final.
4. **Senha da conta:** pedir a senha para sacar e transferir (guarde só um hash, nunca a senha em texto).
5. **Concorrência:** duas threads transferindo entre as mesmas contas ao mesmo tempo. Escreva um teste que mostre o problema e resolva (cap. 10). Cuidado com o *deadlock* (trave as contas sempre na mesma ordem).
6. **API REST:** exponha o banco com Spring Boot. O `Main` vira um `@RestController`; as outras classes quase não mudam.
