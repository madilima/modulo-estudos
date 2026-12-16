# Meu Caixa: guia de estudo

O Meu Caixa é um banco digital: contas corrente e poupança, depósitos, saques, Pix, transferências, investimentos com Imposto de Renda e gráficos de gastos. Ele foi feito para mostrar **os quatro pilares da orientação a objetos num sistema de verdade**, e para responder a uma pergunta que todo sistema com dinheiro precisa responder: o que acontece quando duas operações mexem no mesmo saldo ao mesmo tempo?

O [README](README.md) traz o diagrama de classes, as regras, as rotas e como rodar.

> **Pré-requisitos:** as aulas de orientação a objetos (classe abstrata, herança, sobrescrita) e o guia do [Lê+](../spring-angular-biblioteca-lemais/ESTUDO.md), que explica o modelo rico e o `Clock`.

## O que você pratica

| Conceito | Onde olhar |
|---|---|
| Classe abstrata e herança | `back/.../domain/Conta.java`, `ContaCorrente.java`, `ContaPoupanca.java` |
| Polimorfismo sem `instanceof` | `getLimite()`, `validarPagamento()` |
| Herança no banco (`SINGLE_TABLE`) | `@Inheritance` em `Conta` |
| Encapsulamento de verdade (saldo sem setter) | `Conta.debitar` / `creditar` |
| Enum como estratégia | `domain/RegimeTributario.java`, `TipoChavePix.java` |
| `BigDecimal` para dinheiro | todo o domínio |
| Trava pessimista e prevenção de *deadlock* | `repository/ContaRepository.java`, `service/CarregadorDeContas.java` |
| Teste de concorrência | `back/src/test/.../api/MeuCaixaApiTest.java` |
| Gráficos em SVG sem biblioteca | `front/src/app/shared/` |

## 1. Abstração: não existe "conta genérica"

```java
@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "tipo")
public abstract class Conta {
    ...
    public abstract TipoConta getTipo();

    /** Quanto a conta pode ficar negativa. Só a corrente tem limite (cheque especial). */
    public BigDecimal getLimite() {
        return BigDecimal.ZERO;
    }

    /** Gancho para as regras de pagamento de cada tipo de conta (a poupança não paga contas). */
    protected void validarPagamento() {
    }

    /** Saldo + limite: quanto ainda pode sair da conta. */
    public BigDecimal saldoDisponivel() {
        return saldo.add(getLimite());
    }
}
```

`abstract` impede `new Conta(...)`: só se cria uma `ContaCorrente` ou uma `ContaPoupanca`. A classe-mãe define **o que toda conta faz** (depositar, sacar, transferir) e deixa **ganchos** para as filhas mudarem só o que é delas.

## 2. Herança e polimorfismo

A poupança sobrescreve o gancho de pagamento:

```java
@Entity
@DiscriminatorValue("POUPANCA")
public class ContaPoupanca extends Conta {

    @Override
    public TipoConta getTipo() {
        return TipoConta.POUPANCA;
    }

    @Override
    protected void validarPagamento() {
        throw new RegraNegocioException("A conta poupança não faz pagamentos. Use a conta corrente");
    }
}
```

E a corrente sobrescreve o limite (`getLimite()` devolve o cheque especial dela). O resultado: o método `saldoDisponivel()`, escrito uma vez só na classe-mãe, dá a resposta certa para os dois tipos.

> **O teste do polimorfismo:** procure `instanceof ContaPoupanca` no projeto. Não há nenhum. Quem chama `conta.pagar(...)` não precisa saber o tipo da conta: cada objeto sabe se comportar.

No banco, as duas filhas ficam **na mesma tabela** (`SINGLE_TABLE`); a coluna `tipo` diz qual classe o Hibernate deve criar ao ler a linha. Como a única diferença é a coluna `limite`, isso evita um JOIN em toda consulta.

## 3. Encapsulamento: o saldo nunca muda sem rastro

`saldo` não tem setter. Os únicos métodos que mexem nele são `debitar` e `creditar`, com **visibilidade de pacote** (sem `public`), e os dois devolvem o `Lancamento` gerado. Depositar, sacar, pagar, transferir e aplicar passam por eles.

Consequência: é impossível alterar o saldo sem criar uma linha no extrato. O saldo guardado e a soma do extrato nunca se desencontram.

## 4. Enum como estratégia

Cada constante de um enum pode implementar um método abstrato do seu jeito. É o padrão **Strategy** sem criar uma classe por estratégia:

```java
public enum RegimeTributario {

    REGRESSIVO {
        @Override
        public BigDecimal aliquota(long dias) {
            if (dias <= 180) {
                return new BigDecimal("0.225");
            }
            if (dias <= 360) {
                return new BigDecimal("0.200");
            }
            if (dias <= 720) {
                return new BigDecimal("0.175");
            }
            return new BigDecimal("0.150");
        }
    },

    ISENTO {
        @Override
        public BigDecimal aliquota(long dias) {
            return BigDecimal.ZERO;
        }
    };

    public abstract BigDecimal aliquota(long dias);
}
```

O mesmo vale para `TipoChavePix`: o CPF se normaliza tirando a pontuação, o e-mail vai para minúsculas e o celular vira `+5551999998888`. Cada tipo de chave carrega a própria regra.

## 5. Dinheiro é `BigDecimal`, nunca `double`

```java
System.out.println(0.1 + 0.2); // 0.30000000000000004
```

`double` guarda números em binário e não representa exatamente 0,1. Em dinheiro, esse erro aparece no centavo. `BigDecimal` guarda o número em decimal, com a escala que você escolher. A única conta em `double` no projeto é a potência fracionária dos juros compostos, e o resultado volta logo para `BigDecimal` arredondado em centavos.

## 6. Concorrência: dois Pix ao mesmo tempo

Imagine uma conta com R$ 100 e dois saques de R$ 80 chegando no mesmo milissegundo:

```
Saque A: lê saldo = 100 ─┐
Saque B: lê saldo = 100 ─┤  os dois acham que há dinheiro
Saque A: grava 20       ─┤
Saque B: grava 20       ─┘  saiu R$ 160 de uma conta com R$ 100!
```

A solução é **travar a linha da conta** antes de ler:

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("SELECT c FROM Conta c WHERE c.id = :id")
Optional<Conta> buscarParaAtualizar(@Param("id") Long id);
```

Isso vira um `SELECT ... FOR UPDATE`: o saque B espera o A terminar a transação e então lê o saldo já atualizado.

### E o *deadlock*?

Numa transferência são duas contas. Se A transfere para B enquanto B transfere para A, cada operação poderia travar "a sua" conta e esperar a outra para sempre. A saída é travar **sempre na mesma ordem**, do menor id para o maior:

```java
public Par travarPar(Long origemId, Long destinoId) {
    if (origemId.equals(destinoId)) {
        throw new RegraNegocioException("A conta de origem e a de destino são a mesma");
    }
    if (origemId < destinoId) {
        Conta origem = travar(origemId);
        return new Par(origem, travar(destinoId));
    }
    Conta destino = travar(destinoId);
    return new Par(travar(origemId), destino);
}
```

### Provando com um teste

```java
@Test
void saquesSimultaneosNaoDeixamOSaldoFicarNegativo() throws Exception {
    long contaId = abrirConta(cadastrarCliente("Elisa Prado"), "POUPANCA", null);
    enviar(post("/contas/{id}/depositos", contaId), "{\"valor\": 100.00}").andExpect(status().isCreated());

    List<Callable<Integer>> saques = new ArrayList<>();
    for (int i = 0; i < 10; i++) {
        saques.add(() -> enviar(post("/contas/{id}/saques", contaId), "{\"valor\": 20.00}")
                .andReturn().getResponse().getStatus());
    }

    ExecutorService executor = Executors.newFixedThreadPool(10);
    List<Integer> respostas = new ArrayList<>();
    for (Future<Integer> resposta : executor.invokeAll(saques)) {
        respostas.add(resposta.get());
    }
    executor.shutdown();

    assertThat(respostas).filteredOn(codigo -> codigo == 201).hasSize(5);
    assertThat(respostas).filteredOn(codigo -> codigo == 422).hasSize(5);
    mockMvc.perform(get("/contas/{id}", contaId)).andExpect(jsonPath("$.saldo").value(0));
}
```

Dez threads sacam R$ 20 ao mesmo tempo de uma conta com R$ 100: exatamente cinco passam, cinco recebem 422, e o saldo termina em zero.

| Trava | Como funciona | Usada em |
|---|---|---|
| Pessimista (`FOR UPDATE`) | Trava a linha antes; os outros esperam | Operações de saldo do Meu Caixa |
| Otimista (`@Version`) | Não trava; detecta o conflito ao gravar e falha | Lê+ e, como segunda proteção, aqui |

## 7. Juros compostos

```
rendimento = valor × ((1 + taxa)^(dias/365) − 1)
```

R$ 1.000 a 11,5% ao ano, por 180 dias: `1000 × (1,115^(180/365) − 1) ≈ R$ 55,15`. O IR regressivo (22,5% até 180 dias) leva cerca de R$ 12,41, e voltam R$ 1.042,74. Enquanto o investimento está ativo, esses valores são **calculados** a cada consulta ("se resgatasse hoje"); só no resgate eles são gravados.

## Roteiro de leitura

1. `domain/Conta.java`, depois `ContaCorrente` e `ContaPoupanca`.
2. `domain/Lancamento.java` e `Categoria.java`.
3. `domain/RegimeTributario.java`, `ProdutoInvestimento.java`, `Investimento.java`.
4. `service/CarregadorDeContas.java` e `PixService.java`.
5. `test/.../api/MeuCaixaApiTest.java`, o teste de concorrência.
6. `config/DadosIniciais.java`: os dados de exemplo criados chamando o próprio domínio.

## Desafios para evoluir

1. **Conta salário:** um terceiro tipo que só recebe de um empregador e não aceita depósito. Quantos arquivos você precisa mudar?
2. **Agendamento:** Pix agendado para uma data futura, executado por um `@Scheduled` (veja o Kardex).
3. **Rendimento da poupança:** a poupança passa a render todo mês; em que classe fica a regra?
4. **Cartão de crédito:** fatura, limite próprio e pagamento da fatura pela conta corrente.

## Perguntas para revisar

### 1. Por que `Conta` é uma classe abstrata?
- [ ] Para o Hibernate conseguir salvar
- [x] Porque não existe conta genérica: só corrente ou poupança
- [ ] Para deixar o código mais rápido
- [ ] Porque classes abstratas não precisam de construtor

**Explicação:** `abstract` impede criar uma `Conta` direta e obriga as filhas a definir o que é delas, como `getTipo()`.

### 2. Como a poupança recusa pagamentos sem nenhum `instanceof`?
- [ ] Com um `if` no service
- [ ] Com uma coluna no banco
- [x] Sobrescrevendo o gancho `validarPagamento()` para lançar a exceção
- [ ] Com uma anotação do Spring

**Explicação:** é polimorfismo: `pagar` chama `validarPagamento()`, e cada tipo de conta responde do seu jeito.

### 3. O que evita o deadlock numa transferência entre duas contas?
- [ ] Usar `double` em vez de `BigDecimal`
- [ ] Não usar transação
- [x] Travar as contas sempre na mesma ordem, do menor id para o maior
- [ ] Usar `@Version`

**Explicação:** se todas as operações travam na mesma ordem, uma sempre espera a outra, e ninguém fica preso segurando uma conta e esperando a outra.
