## Projeto - Delivery de Restaurante

Um sistema de pedidos de delivery: cardápio por categoria, pedidos com vários itens, **cupons** (percentual, valor fixo e frete grátis), **frete** calculado por estratégia, **estoque** que não pode vender a mesma porção duas vezes, **status** do pedido com regras de transição e **relatórios** do dia.

O `Main` simula um dia inteiro: 40 clientes pedindo **ao mesmo tempo** (uma virtual thread para cada), a cozinha e as entregas andando num relógio simulado, e o relatório no final.

Projeto Maven com **31 testes** (JUnit 6), Java 25.

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| `sealed interface` + records aninhados + **`switch` com padrões** | `Cupom`, `Pedido.desconto()` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| `enum` como **máquina de estados** | `StatusPedido.proximos()` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| **Strategy** com interface funcional e lambdas | `CalculadoraFrete` | [7](../../../../java/fundamentos/07-lambdas-e-streams.md), [11](../../../../java/fundamentos/11-coisas-uteis.md) |
| **Repository** (interface + implementação em memória) | `RepositorioPedidos`, `RepositorioEmMemoria` | [11](../../../../java/fundamentos/11-coisas-uteis.md) |
| Injeção de dependência pelo construtor | `Restaurante` | [5](../../../../java/fundamentos/05-orientacao-a-objetos.md) |
| Coleções: `LinkedHashMap`, `EnumMap`, `ConcurrentHashMap`, cópias imutáveis | `Cardapio`, `Estoque`, `Pedido` | [6](../../../../java/fundamentos/06-colecoes-e-generics.md) |
| **Streams**: `groupingBy`, `flatMap`, `summingInt`, `reducing`, `Comparator` encadeado | `Relatorios` | [7](../../../../java/fundamentos/07-lambdas-e-streams.md) |
| **Concorrência**: `synchronized`, `AtomicLong`, virtual threads | `Estoque.reservar`, `RepositorioEmMemoria`, `Main` | [10](../../../../java/fundamentos/10-concorrencia.md) |
| Herdar de uma classe abstrata do JDK (`Clock`) e `volatile` | `RelogioAjustavel` | [4](../../../../java/fundamentos/04-strings-numeros-datas.md), [10](../../../../java/fundamentos/10-concorrencia.md) |
| Exceções de negócio como **classes aninhadas** | `PedidoException.SemEstoque`... | [8](../../../../java/fundamentos/08-excecoes-e-arquivos.md) |
| `Duration` e `Optional` | `Pedido.tempoDeEntrega()` | [4](../../../../java/fundamentos/04-strings-numeros-datas.md), [7](../../../../java/fundamentos/07-lambdas-e-streams.md) |
| JUnit: `@EnumSource`, `@CsvSource` com enums, `@Nested`, **teste de concorrência** | `src/test/java/delivery/` | [9](../../../../java/fundamentos/09-testes-junit.md) |

## Como rodar

Com o Java 25 ativo (`sdk env` na pasta `orientacao-objetos`), dentro de `nono_projeto`:

```bash
./mvnw test
```

```bash
./mvnw package
```

```bash
java -jar target/delivery.jar
```

Saída real (um trecho):

```
=== Pedidos ===
Aceitos: 24 | recusados: 16
  recusa: Sem estoque de Feijoada: pedido 1, disponível acabou
  recusa: Sem estoque de Moqueca: pedido 2, disponível acabou

=== Relatório do dia ===
Por status: {SAIU_PARA_ENTREGA=2, ENTREGUE=19, CANCELADO=3}
Faturamento (entregues): R$ 2.233,15
Ticket médio: R$ 117,53
Tempo médio até a entrega: 0h44min
Mais vendidos:
  15x Bolinho de aipim
  14x Suco de caju
  13x Escondidinho

Exemplo: Pedido #1 de Cliente 15 (ENTREGUE): R$ 118.85
  1x Suco de caju = R$ 9,90
  2x Feijoada = R$ 109,80
  subtotal R$ 119,70 - desconto R$ 11,97 (BEMVINDO10) + frete R$ 11,12 = R$ 118,85
  11:00 RECEBIDO
  11:01 EM_PREPARO
  11:25 SAIU_PARA_ENTREGA
  11:26 ENTREGUE
```

> 💡 Rode duas vezes: os números mudam um pouco. Os 40 pedidos são sempre os mesmos (`Random` com semente fixa), mas **quais** conseguem estoque depende da ordem em que as threads chegam. É a natureza da concorrência, e o motivo de o estoque precisar ser seguro.

---

## Regras

| Regra | Onde |
|---|---|
| O pedido precisa de pelo menos um item; prato inexistente é recusado | `Pedido`, `Restaurante.fazerPedido` |
| O estoque é reservado **inteiro ou nada** (se faltar um item, nenhum é reservado) | `Estoque.reservar` |
| Cancelar devolve as porções ao estoque | `Restaurante.cancelar` |
| Status: RECEBIDO → EM_PREPARO → SAIU_PARA_ENTREGA → ENTREGUE; cancelar só antes de sair | `StatusPedido` |
| Cupom só vale com o **pedido mínimo** (subtotal, sem frete) | `Pedido.desconto()`, `frete()` |
| Desconto de valor fixo nunca passa do subtotal | `Pedido.desconto()` |
| Frete: grátis até 2 km; depois, R$ 5,00 + R$ 1,20 por km | `CalculadoraFrete.porDistancia` (no `Main`) |
| Relatórios de faturamento contam só pedidos **entregues**; mais vendidos ignoram cancelados | `Relatorios` |

---

## Estrutura

```
nono_projeto/src/main/java/delivery/
├── Main.java                   simulação de um dia (virtual threads + relógio simulado)
├── Restaurante.java            o serviço: fazer pedido, mudar status, cancelar
├── Pedido.java                 itens, cupom, frete, histórico de status, totais
├── ItemPedido.java             record: prato + quantidade + observação
├── StatusPedido.java           enum com as transições permitidas
├── MudancaStatus.java          record: status + quando
├── Cupom.java                  sealed: Percentual, ValorFixo, FreteGratis
├── CalculadoraFrete.java       estratégia de frete (interface funcional)
├── Cardapio.java, Prato.java, Categoria.java
├── Estoque.java                reserva atômica (synchronized)
├── RepositorioPedidos.java     interface
├── RepositorioEmMemoria.java   ConcurrentHashMap + AtomicLong
├── RelogioAjustavel.java       um Clock que anda quando mandamos
├── Relatorios.java             relatórios com Streams
└── PedidoException.java        exceções de negócio (aninhadas)
```

### O `switch` dos cupons

```java
BigDecimal desconto = switch (cupom) {
    case Cupom.Percentual p -> subtotal().multiply(BigDecimal.valueOf(p.percentual())).divide(...);
    case Cupom.ValorFixo v -> v.valor().min(subtotal());
    case Cupom.FreteGratis _ -> BigDecimal.ZERO;   // o benefício está no frete
};
```

Sem `default`: como `Cupom` é `sealed`, o compilador sabe que são só três tipos. Crie um quarto tipo (por exemplo, "leve 3 pague 2") e o código para de compilar até você tratar o caso novo.

### Por que o `Estoque.reservar` é `synchronized` se o mapa já é um `ConcurrentHashMap`?

Porque reservar um pedido são **várias** operações: conferir cada item e depois descontar cada um. Cada operação do mapa é segura, mas outra thread pode agir **entre** a conferência e o desconto. O teste `cemPedidosAoMesmoTempoNaoVendemMaisDoQueOEstoque` dispara 100 pedidos simultâneos para 10 porções. Sem o `synchronized` (e com uma pausa entre conferir e reservar), ele falhou nas três tentativas: **100**, **100** e **99** pedidos aceitos.

---

## Desafios para evoluir

1. **Cupom "leve 3, pague 2"** numa categoria: um quarto tipo de `Cupom`. Veja o compilador apontar onde tratá-lo.
2. **Cupom de uso único** por cliente: guarde quem já usou cada cupom (cuidado com a concorrência!).
3. **Tempo estimado:** cada prato tem um tempo de preparo; o pedido mostra a previsão de entrega.
4. **Cozinha com capacidade:** no máximo 3 pedidos em preparo ao mesmo tempo (`Semaphore` ou um pool de 3 threads).
5. **Avaliações:** depois de entregue, o cliente dá uma nota de 1 a 5; o relatório mostra a média por prato.
6. **Persistência:** um `RepositorioCsv` implementando a mesma interface `RepositorioPedidos`. O `Restaurante` não muda.
