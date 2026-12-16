# Kardex: guia de estudo

O Kardex controla o estoque de uma loja: produtos, lotes com validade, entradas, saídas, perdas, ajustes de inventário, alertas diários e relatórios. O nome vem da **ficha kardex**, o registro em papel onde cada entrada e saída de mercadoria era anotada, linha por linha, sem rasura.

Esse é o espírito do sistema: o estoque é a soma de um **histórico que nunca é apagado**. O [README](README.md) traz as regras, os perfis de acesso, as rotas e como rodar.

> **Pré-requisitos:** os guias do [Lê+](../spring-angular-biblioteca-lemais/ESTUDO.md) (modelo rico, `Clock`) e do [Meu Caixa](../spring-angular-meu-caixa/ESTUDO.md) (trava pessimista). O Kardex junta as duas ideias e acrescenta segurança, tarefas agendadas e relatórios.

## O que você pratica

| Conceito | Onde olhar |
|---|---|
| Ordenação com `Comparator` (FEFO/FIFO) | `back/.../domain/Lote.java` |
| Algoritmo de baixa em vários lotes | `domain/Produto.java`, método `darSaida` |
| Histórico imutável em três camadas | `domain/Movimentacao.java`, `repository/MovimentacaoRepository.java`, `db/mysql/` |
| Spring Security com HTTP Basic e perfis | `config/SecurityConfig.java` |
| Tarefa agendada com `@Scheduled` | `service/VerificadorDeAlertas.java` |
| Interface + várias implementações injetadas | `notificacao/` |
| Bean condicional (`@ConditionalOnProperty`) | `notificacao/EmailNotificador.java` |
| Relatórios com `GROUP BY` e exportação CSV/PDF | `relatorio/`, `service/RelatorioService.java` |
| E-mail de teste com Mailpit no Docker | `docker-compose.yaml` |

## 1. FEFO e FIFO com um `Comparator`

Quando o caixa vende 12 pacotes de pão, **de qual lote** eles saem? A regra do Kardex:

1. **FEFO** (*First Expired, First Out*): sai primeiro o que vence primeiro.
2. **FIFO** (*First In, First Out*): sem validade, ou empatado, sai o que entrou primeiro.
3. Lote vencido não é vendido.

Os dois primeiros itens viram **uma constante**:

```java
public static final Comparator<Lote> ORDEM_DE_SAIDA = Comparator
        .comparing(Lote::getValidade, Comparator.nullsLast(Comparator.naturalOrder()))
        .thenComparing(Lote::getDataEntrada)
        .thenComparing(Lote::getCodigo);
```

Leia de cima para baixo: compara pela validade (lotes sem validade vão para o fim, com `nullsLast`); se empatar, pela data de entrada; se ainda empatar, pelo código, para a ordem nunca depender do acaso.

> **Por que no Java e não no `ORDER BY`?** No MySQL, `NULL` vem **primeiro** num `ORDER BY` crescente; no H2 dos testes, a regra pode ser outra. Com o `Comparator`, a ordem é a mesma em qualquer banco e dá para testar sem banco nenhum.

## 2. O algoritmo da saída

```java
List<Lote> disponiveis = lotes.stream()
        .filter(Lote::temSaldo)
        .filter(lote -> !lote.isVencido(hoje))
        .sorted(Lote.ORDEM_DE_SAIDA)
        .toList();

BigDecimal disponivel = somarSaldos(disponiveis);
if (disponivel.compareTo(quantidade) < 0) {
    throw new RegraNegocioException(mensagemDeEstoqueInsuficiente(lotes, disponivel, hoje));
}

String codigoOperacao = novoCodigoDeOperacao();
List<Movimentacao> movimentacoes = new ArrayList<>();
BigDecimal falta = quantidade;
for (Lote lote : disponiveis) {
    if (falta.signum() == 0) {
        break;
    }
    BigDecimal retirada = falta.min(lote.getSaldo());
    lote.retirar(retirada);
    estoqueAtual = estoqueAtual.subtract(retirada);
    movimentacoes.add(new Movimentacao(lote, TipoMovimentacao.SAIDA, retirada, observacao, responsavel,
            codigoOperacao));
    falta = falta.subtract(retirada);
}
return movimentacoes;
```

É um algoritmo **guloso**: percorre os lotes na ordem de saída e tira de cada um o máximo possível (`falta.min(saldo)`) até zerar o que falta. Simule no papel:

| Lote | Validade | Saldo | `falta` antes | Retirada | `falta` depois |
|---|---|---|---|---|---|
| A | 27/12 | 10 | 12 | 10 | 2 |
| B | 05/02 | 10 | 2 | 2 | 0 |

Uma venda virou **duas movimentações** (uma por lote), ligadas pelo mesmo `codigoOperacao`. E a conferência de estoque vem **antes** do laço: se não houver o suficiente, nada é alterado.

## 3. Histórico imutável em três camadas

Uma movimentação registrada nunca muda. Um erro se corrige com **outra** movimentação (um ajuste), como um lançamento de estorno na contabilidade. A garantia é feita em três lugares:

| Camada | Como |
|---|---|
| Java | Sem setters, e o construtor de `Movimentacao` tem visibilidade de pacote: só os métodos de `Produto` criam uma |
| Hibernate / Spring Data | `@Immutable` na entidade, e o repositório estende `Repository` (não `JpaRepository`), declarando só `save` e consultas: não existe `delete` |
| MySQL | Triggers que recusam `UPDATE` e `DELETE`, até para quem conecta direto no banco |

```sql
CREATE TRIGGER movimentacao_sem_delete
    BEFORE DELETE ON movimentacao
    FOR EACH ROW
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'O histórico de movimentações não pode ser apagado';
```

Por que três? Cada camada protege contra um tipo de erro: um programador distraído (Java), um `save` acidental (Hibernate) e alguém com acesso ao banco (trigger).

### Relatórios a partir do histórico

Se tudo está no histórico, o estoque de **qualquer dia do passado** é a soma das movimentações até aquele dia. Por isso o relatório de giro e o balanço não precisam de "fotos" do estoque: são duas consultas com `GROUP BY produto, tipo`. E cada formato (CSV, PDF) sabe desenhar qualquer `Tabela`, então um relatório novo não mexe nos exportadores.

## 4. Segurança: HTTP Basic e perfis

O Kardex usa **HTTP Basic**: usuário e senha vão em cada requisição, no cabeçalho `Authorization: Basic <base64>`. A senha fica no banco como hash BCrypt. Compare com o Konecta:

| | Kardex (HTTP Basic) | Konecta (JWT) |
|---|---|---|
| O que viaja | Usuário e senha em toda requisição | Um token assinado |
| Estado no servidor | Nenhum | Nenhum |
| Custo | BCrypt a cada requisição | Conferir uma assinatura |
| Bom para | APIs internas, simples de testar | Apps públicos, login com expiração |

As regras de acesso ficam todas num lugar:

```java
.authorizeHttpRequests(regras -> regras
        .requestMatchers("/error").permitAll()

        .requestMatchers(HttpMethod.POST, "/movimentacoes/entradas", "/movimentacoes/saidas")
        .hasAnyRole(ADMIN, OPERADOR)
        .requestMatchers(HttpMethod.GET, "/categorias/**", "/produtos/**", "/movimentacoes/**",
                "/alertas", "/painel", "/usuarios/eu")
        .hasAnyRole(ADMIN, OPERADOR)

        .anyRequest().hasRole(ADMIN))
```

A ordem importa: o Spring usa a **primeira** regra que casar. Por isso o `anyRequest()` fica por último, como um "todo o resto".

## 5. Alertas agendados e o padrão Strategy

Todo dia às 7h o sistema procura produtos abaixo do mínimo e lotes perto de vencer:

```java
@Scheduled(cron = "${app.alertas.cron}", zone = "${app.fuso-horario}")
public void verificarTodoDia() {
    verificar();
}
```

| Campo do cron `0 0 7 * * *` | Valor |
|---|---|
| segundo | 0 |
| minuto | 0 |
| hora | 7 |
| dia do mês, mês, dia da semana | qualquer (`*`) |

Para onde vão os alertas? Para **todos** os `Notificador`:

```java
public interface Notificador {

    void enviar(AlertasResponse alertas);
}
```

```java
private final List<Notificador> notificadores;
...
for (Notificador notificador : notificadores) {
    try {
        notificador.enviar(alertas);
    } catch (RuntimeException e) {
        log.error("Falha ao enviar os alertas por {}", notificador.getClass().getSimpleName(), e);
    }
}
```

O Spring injeta na `List` **todos** os beans que implementam a interface. O `LogNotificador` existe sempre; o `EmailNotificador` só existe quando a configuração liga:

```java
@ConditionalOnProperty(name = "app.alertas.email.ativo", havingValue = "true")
public class EmailNotificador implements Notificador { ... }
```

Mandar também para o Slack seria só **mais uma classe**, sem tocar no `VerificadorDeAlertas`. É o princípio **aberto/fechado**: aberto para extensão, fechado para modificação. E o `try/catch` dentro do laço garante que um canal fora do ar não impede os outros.

## Roteiro de leitura

1. `domain/Lote.java`: a `ORDEM_DE_SAIDA`.
2. `domain/Produto.java`: `darEntrada`, `darSaida`, `registrarPerda`, `ajustarLote`.
3. `domain/Movimentacao.java` e `repository/MovimentacaoRepository.java`.
4. `config/SecurityConfig.java`.
5. `service/VerificadorDeAlertas.java` e a pasta `notificacao/`.
6. `service/RelatorioService.java` e a pasta `relatorio/`.

## Desafios para evoluir

1. **Fornecedores:** cadastre fornecedores e ligue cada entrada a um. Mostre o custo médio por fornecedor.
2. **Notificador do Telegram ou Slack:** implemente mais um `Notificador`, ligado por uma propriedade.
3. **Curva ABC:** um relatório que classifica os produtos pelo valor vendido (A = 80% do valor, B = 15%, C = 5%).
4. **Inventário por contagem cega:** o operador conta sem ver o saldo do sistema, e só o admin vê a diferença.

## Perguntas para revisar

### 1. O que significa FEFO?
- [ ] O primeiro que entra é o primeiro que sai
- [x] O que vence primeiro sai primeiro
- [ ] O último que entra é o primeiro que sai
- [ ] O lote mais barato sai primeiro

**Explicação:** *First Expired, First Out*. O FIFO entra só como critério de desempate.

### 2. Como se corrige uma movimentação registrada com a quantidade errada?
- [ ] Editando a movimentação no banco
- [ ] Apagando e registrando de novo
- [x] Registrando uma nova movimentação de ajuste
- [ ] Mudando o estoque do produto direto

**Explicação:** o histórico é imutável em três camadas; o passado nunca é editado.

### 3. Como o `VerificadorDeAlertas` recebe o notificador de e-mail?
- [ ] Criando um `new EmailNotificador()`
- [x] O Spring injeta numa `List<Notificador>` todos os beans que implementam a interface
- [ ] Lendo o nome da classe no application.yaml
- [ ] Por herança

**Explicação:** o verificador conhece só a interface; quais implementações existem é decisão da configuração.
