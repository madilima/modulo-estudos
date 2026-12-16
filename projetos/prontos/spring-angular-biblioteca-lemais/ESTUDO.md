# Lê+: guia de estudo

O Lê+ controla uma biblioteca: livros, leitores, empréstimos, renovações, devoluções e multas. É o projeto ideal para entender **onde colocar as regras de negócio**. Quase todo sistema tem um "pode / não pode" assim, e aqui a resposta é sempre a mesma: **dentro das entidades**.

O [README](README.md) traz as regras completas, as rotas e como rodar. Este guia explica as ideias por trás do código.

> **Pré-requisitos:** orientação a objetos em Java (encapsulamento, enums) e a noção de API REST.

## O que você pratica

| Conceito | Onde olhar |
|---|---|
| Modelo de domínio rico (regras nas entidades) | `back/.../domain/Emprestimo.java`, `Livro.java`, `Multa.java` |
| Enum com dados e comportamento | `domain/CategoriaLivro.java` |
| Service que só orquestra | `service/EmprestimoService.java` |
| Datas testáveis com `Clock` | `config/ClockConfig.java` |
| `JOIN FETCH` contra o N+1 | `repository/EmprestimoRepository.java` |
| Lock otimista com `@Version` | `domain/Livro.java` |
| Schema versionado com Flyway | `back/src/main/resources/db/migration/` |
| 400 × 404 × 409 × 422 | `handler/ErroHandler.java` |
| Testes de domínio com AssertJ e `@ParameterizedTest` | `back/src/test/.../domain/` |
| Collection do Postman | `docs/postman/` |

## 1. Modelo anêmico × modelo rico

Existem dois jeitos de escrever uma entidade:

| Modelo anêmico | Modelo rico (o do Lê+) |
|---|---|
| A entidade só tem campos, getters e **setters** | A entidade tem campos e **métodos com regras** |
| O service faz `emprestimo.setStatus(CONCLUIDO)` | O service chama `emprestimo.devolver(hoje)` |
| Qualquer classe pode deixar o objeto num estado inválido | O objeto só muda pelos métodos que conferem as regras |

No Lê+, as entidades **não têm setters públicos**. Veja a devolução:

```java
public Optional<Multa> devolver(LocalDate hoje) {
    exigirEmAberto();

    BigDecimal valorMulta = calcularMulta(hoje);

    this.dataDevolucao = hoje;
    this.status = StatusEmprestimo.CONCLUIDO;
    livro.devolver();

    if (valorMulta.signum() > 0) {
        return Optional.of(new Multa(this, valorMulta, hoje));
    }
    return Optional.empty();
}
```

Tudo o que "devolver" significa está num lugar só: fechar o empréstimo, liberar o livro e, se houve atraso, gerar a multa. O `Optional` deixa claro no tipo que **pode ou não** haver multa.

## 2. Enum com comportamento

As regras de cada categoria de livro poderiam ser um monte de `if`. Em vez disso, cada constante do enum carrega os próprios dados:

```java
public enum CategoriaLivro {

    COMUM(14, new BigDecimal("0.50"), true),
    DIDATICO(7, new BigDecimal("1.00"), true),
    RARO(3, new BigDecimal("3.00"), false);

    private final int prazoDias;
    private final BigDecimal multaPorDia;
    private final boolean renovavel;
    ...
}
```

Assim o prazo é só `livro.getCategoria().getPrazoDias()`. Uma categoria nova é **uma linha**, sem caçar `if` pelo sistema.

## 3. O service orquestra, o domínio decide

```java
@Transactional
public EmprestimoResponse incluir(IncluirEmprestimoRequest request) {
    Usuario usuario = usuarioRepository.findById(request.usuarioId())
            .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário não encontrado"));
    Livro livro = livroRepository.findById(request.livroId())
            .orElseThrow(() -> new RecursoNaoEncontradoException("Livro não encontrado"));
    LocalDate hoje = LocalDate.now(clock);

    List<Emprestimo> emprestimosEmAberto =
            emprestimoRepository.listarPorUsuario(usuario.getId(), StatusEmprestimo.EM_ABERTO);
    boolean possuiMultaPendente = possuiMultaPendente(usuario);

    List<String> impedimentos =
            RegrasEmprestimo.impedimentos(usuario, emprestimosEmAberto, possuiMultaPendente, hoje);
    if (!impedimentos.isEmpty()) {
        throw new RegraNegocioException(String.join("; ", impedimentos));
    }

    Emprestimo emprestimo = emprestimoRepository.save(new Emprestimo(livro, usuario, hoje));

    return EmprestimoMapper.toResponse(emprestimo, hoje, BigDecimal.ZERO);
}
```

Leia o método como uma receita: **buscar** os dados → **perguntar** ao domínio → **gravar** o resultado. O `@Transactional` garante que ou tudo acontece (empréstimo criado e livro marcado como emprestado), ou nada.

`RegrasEmprestimo.impedimentos(...)` devolve **uma lista** em vez de lançar a primeira exceção. Assim a mesma regra serve em dois lugares: no empréstimo (vira um erro com todos os motivos) e na tela de situação do leitor (vira uma lista na tela).

## 4. "Hoje" como parâmetro: o `Clock`

Regras com data são difíceis de testar se o código chama `LocalDate.now()` lá dentro: o resultado muda conforme o dia. O Lê+ resolve de duas formas:

1. **No domínio, a data é parâmetro:** `emprestimo.calcularMulta(hoje)`, `emprestimo.renovar(hoje)`.
2. **No service, a data vem de um `Clock` injetado:**

```java
@Bean
public Clock clock(@Value("${app.fuso-horario}") String fusoHorario) {
    return Clock.system(ZoneId.of(fusoHorario));
}
```

Em produção é o relógio real no fuso `America/Sao_Paulo`; num teste, um relógio fixo. E o servidor pode estar em qualquer fuso sem mudar o "hoje" da biblioteca.

## 5. Testes de domínio: sem Spring, sem banco

Como as regras são Java puro, o teste é só criar objetos e chamar métodos:

```java
@ParameterizedTest
@CsvSource({"COMUM, 2.50", "DIDATICO, 5.00", "RARO, 15.00"})
void deveCobrarMultaPorDiaDeAtrasoConformeACategoria(CategoriaLivro categoria, String multaEsperada) {
    Emprestimo emprestimo = novoEmprestimo(categoria);
    LocalDate cincoDiasDepois = emprestimo.getDataPrevistaDevolucao().plusDays(5);

    assertThat(emprestimo.calcularMulta(cincoDiasDepois)).isEqualByComparingTo(multaEsperada);
    assertThat(emprestimo.diasDeAtraso(cincoDiasDepois)).isEqualTo(5);
    assertThat(emprestimo.situacao(cincoDiasDepois)).isEqualTo(SituacaoEmprestimo.EM_ATRASO);
}
```

O `@ParameterizedTest` roda o mesmo teste três vezes, uma por linha do `@CsvSource`. Repare no `isEqualByComparingTo`: com `BigDecimal`, `2.5` e `2.50` são **diferentes** para `equals` (escalas diferentes), mas iguais para `compareTo`.

## 6. Banco de dados

### N+1 e `JOIN FETCH`

As associações são `LAZY` (só carregam quando usadas). Nas listagens, a consulta traz tudo de uma vez:

```java
@Query("""
        SELECT e FROM Emprestimo e
        JOIN FETCH e.livro
        JOIN FETCH e.usuario
        WHERE (:status IS NULL OR e.status = :status)
        ORDER BY e.dataPrevistaDevolucao, e.id
        """)
```

### Concorrência com `@Version`

Duas pessoas clicam em "emprestar" no mesmo livro no mesmo segundo. Sem proteção, nasceriam dois empréstimos. Com `@Version` no `Livro`, o Hibernate grava `WHERE id = ? AND versao = ?`: a segunda gravação não encontra a versão antiga, falha, e o `ErroHandler` responde **409**. Isso se chama **lock otimista**: não trava nada, só detecta o conflito na hora de gravar.

### Flyway

O schema não é criado pelo Hibernate. Ele mora em arquivos SQL numerados (`V1__criar_tabelas.sql`, `V2__dados_iniciais.sql`) que o Flyway aplica em ordem, uma vez cada. Com `ddl-auto: validate`, o Hibernate só **confere** se as entidades batem com o banco.

## 7. Qual status HTTP usar?

| Código | Situação | Exemplo no Lê+ |
|---|---|---|
| 400 | A requisição está mal formada | Categoria que não existe, ISBN fora do formato |
| 404 | O recurso não existe | `GET /livros/999` |
| 409 | Conflito com o estado atual | ISBN repetido, dois empréstimos simultâneos |
| 422 | A requisição é válida, mas a regra não permite | Leitor com multa pendente tentando emprestar |

```java
@ExceptionHandler(RegraNegocioException.class)
@ResponseStatus(HttpStatus.UNPROCESSABLE_CONTENT)
public ErroResponse tratarRegraNegocio(RegraNegocioException e) {
    return new ErroResponse(e.getMessage());
}
```

## Roteiro de leitura

1. `domain/CategoriaLivro.java` e `domain/Livro.java`.
2. `domain/Emprestimo.java`: o coração do sistema.
3. `domain/RegrasEmprestimo.java`.
4. `service/EmprestimoService.java`.
5. `test/.../domain/EmprestimoTest.java`.
6. `db/migration/V1__criar_tabelas.sql`: as mesmas regras, agora garantidas no banco (`UNIQUE`, `CHECK`).

## Desafios para evoluir

1. **Reserva:** um leitor reserva um livro emprestado e é avisado quando ele volta.
2. **Multa com desconto:** pagando em até 3 dias, desconto de 10%. Onde essa regra deveria morar?
3. **Feriados:** o prazo não pode cair num domingo; empurre para segunda.
4. **Autenticação:** só bibliotecários registram empréstimos (veja como o Kardex e o Konecta fazem).

## Perguntas para revisar

### 1. Em que camada fica a regra "livro RARO não pode ser renovado"?
- [ ] No controller
- [ ] No repository
- [x] Na entidade (`Emprestimo.renovar` com os dados de `CategoriaLivro`)
- [ ] No front

**Explicação:** o service só busca e grava; quem sabe se pode renovar é o próprio empréstimo.

### 2. Por que os métodos do domínio recebem `hoje` como parâmetro?
- [ ] Porque `LocalDate.now()` não existe no Java 17
- [x] Para as regras poderem ser testadas com qualquer data, sem depender do relógio
- [ ] Para economizar memória
- [ ] Porque o banco exige

**Explicação:** com a data de fora, o teste fixa um dia e o resultado é sempre o mesmo.

### 3. Qual status a API devolve quando um leitor com multa pendente tenta pegar um livro?
- [ ] 400
- [ ] 404
- [ ] 409
- [x] 422

**Explicação:** a requisição está bem formada; é a regra de negócio que não permite.
