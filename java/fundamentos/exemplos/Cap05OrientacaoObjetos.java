// Capítulo 5: orientação a objetos na prática (encapsulamento, herança x composição,
// interfaces, polimorfismo, equals/hashCode, records, enums e sealed + pattern matching).
// Rode com:  java Cap05OrientacaoObjetos.java

// ---------- Encapsulamento: o estado só muda pelos métodos, que garantem as regras ----------
class Conta {
    private final String titular;      // final: definido no construtor e nunca mais muda
    private BigDecimal saldo = BigDecimal.ZERO;

    Conta(String titular) {
        if (titular == null || titular.isBlank()) throw new IllegalArgumentException("Titular obrigatório");
        this.titular = titular;
    }

    void depositar(BigDecimal valor) {
        if (valor.signum() <= 0) throw new IllegalArgumentException("Depósito precisa ser positivo");
        saldo = saldo.add(valor);
    }

    void sacar(BigDecimal valor) {
        if (valor.compareTo(saldo) > 0) throw new IllegalStateException("Saldo insuficiente");
        saldo = saldo.subtract(valor);
    }

    BigDecimal getSaldo() { return saldo; }   // só leitura: não existe setSaldo
    String getTitular() { return titular; }
}

// ---------- Herança + classe abstrata + polimorfismo ----------
abstract class Funcionario {
    private final String nome;
    protected final BigDecimal salarioBase;

    Funcionario(String nome, BigDecimal salarioBase) {
        this.nome = nome;
        this.salarioBase = salarioBase;
    }

    abstract BigDecimal salario();             // cada tipo calcula do seu jeito

    String getNome() { return nome; }

    @Override
    public String toString() { return getClass().getSimpleName() + "(" + nome + ")"; }
}

class Analista extends Funcionario {
    Analista(String nome, BigDecimal base) { super(nome, base); }

    @Override
    BigDecimal salario() { return salarioBase; }
}

class Gerente extends Funcionario {
    private final BigDecimal bonus;

    Gerente(String nome, BigDecimal base, BigDecimal bonus) {
        super(nome, base);                     // chama o construtor da classe mãe
        this.bonus = bonus;
    }

    @Override
    BigDecimal salario() { return salarioBase.add(bonus); }
}

// ---------- Interface + composição ("tem um") em vez de herança ("é um") ----------
interface Notificador {
    void enviar(String destino, String mensagem);

    default void enviarParaTodos(List<String> destinos, String mensagem) {  // método default
        destinos.forEach(d -> enviar(d, mensagem));
    }
}

class NotificadorConsole implements Notificador {
    @Override
    public void enviar(String destino, String mensagem) {
        IO.println("  [para " + destino + "] " + mensagem);
    }
}

class FolhaDePagamento {
    private final Notificador notificador;    // COMPOSIÇÃO: a folha TEM um notificador (qualquer um)

    FolhaDePagamento(Notificador notificador) { this.notificador = notificador; }

    void pagar(List<Funcionario> funcionarios) {
        for (Funcionario f : funcionarios) {   // POLIMORFISMO: cada um responde salario() do seu jeito
            notificador.enviar(f.getNome(), "Salário pago: R$ " + f.salario());
        }
    }
}

// ---------- equals e hashCode ----------
class Cpf {
    private final String numero;

    Cpf(String numero) { this.numero = numero.replaceAll("\\D", ""); }

    @Override
    public boolean equals(Object outro) {
        return outro instanceof Cpf c && numero.equals(c.numero);   // pattern matching no instanceof
    }

    @Override
    public int hashCode() { return numero.hashCode(); }              // equals e hashCode andam JUNTOS
}

// ---------- record: classe de dados imutável (construtor, getters, equals, hashCode e toString prontos) ----------
record Produto(String nome, BigDecimal preco) {
    Produto {                                                         // construtor compacto: validação
        if (preco.signum() < 0) throw new IllegalArgumentException("Preço negativo");
    }

    Produto comDesconto(int percentual) {                             // "mudar" = criar outro
        var fator = BigDecimal.valueOf(100 - percentual).divide(BigDecimal.valueOf(100));
        return new Produto(nome, preco.multiply(fator).setScale(2, RoundingMode.HALF_EVEN));
    }
}

// ---------- enum com comportamento ----------
enum Plano {
    BASICO(new BigDecimal("29.90"), 1),
    PADRAO(new BigDecimal("49.90"), 2),
    PREMIUM(new BigDecimal("79.90"), 4);

    private final BigDecimal mensalidade;
    private final int telas;

    Plano(BigDecimal mensalidade, int telas) {
        this.mensalidade = mensalidade;
        this.telas = telas;
    }

    BigDecimal anual() { return mensalidade.multiply(BigDecimal.valueOf(12)); }
    int telas() { return telas; }
}

// ---------- sealed + record + switch com padrões ----------
sealed interface Pagamento permits Pix, Cartao, Boleto {}
record Pix(String chave) implements Pagamento {}
record Cartao(String bandeira, int parcelas) implements Pagamento {}
record Boleto(LocalDate vencimento) implements Pagamento {}

String descrever(Pagamento pagamento) {
    // O compilador sabe que só existem Pix, Cartao e Boleto: não precisa de "default"
    return switch (pagamento) {
        case Pix(var chave) -> "Pix para " + chave;
        case Cartao(var bandeira, var parcelas) when parcelas > 1 -> bandeira + " em " + parcelas + "x";
        case Cartao(var bandeira, _) -> bandeira + " à vista";      // _ = "não me importa este campo"
        case Boleto(var vencimento) -> "Boleto vence em " + vencimento;
    };
}

void main() {
    IO.println("--- Encapsulamento ---");
    var conta = new Conta("Maria");
    conta.depositar(new BigDecimal("100.00"));
    conta.sacar(new BigDecimal("30.00"));
    IO.println(conta.getTitular() + " tem R$ " + conta.getSaldo());
    try {
        conta.sacar(new BigDecimal("500"));
    } catch (IllegalStateException e) {
        IO.println("Não deixou: " + e.getMessage());
    }

    IO.println("--- Herança, polimorfismo e composição ---");
    List<Funcionario> equipe = List.of(
            new Analista("Ana", new BigDecimal("6000")),
            new Gerente("Bruno", new BigDecimal("9000"), new BigDecimal("2500")));
    IO.println("Equipe: " + equipe);
    new FolhaDePagamento(new NotificadorConsole()).pagar(equipe);
    // Uma interface com um método só pode ser implementada com uma lambda:
    Notificador sms = (destino, mensagem) -> IO.println("  SMS " + destino + ": " + mensagem);
    sms.enviarParaTodos(List.of("51 99999-0000", "51 98888-0000"), "Reunião às 15h");

    IO.println("--- equals e hashCode ---");
    var cpf1 = new Cpf("123.456.789-09");
    var cpf2 = new Cpf("12345678909");
    IO.println("Mesmo CPF? " + cpf1.equals(cpf2) + " | no HashSet viram 1: " + new HashSet<>(List.of(cpf1, cpf2)).size());

    IO.println("--- record ---");
    var caneca = new Produto("Caneca", new BigDecimal("40.00"));
    IO.println(caneca + " -> " + caneca.comDesconto(10) + " | igual a outro com os mesmos dados? "
            + caneca.equals(new Produto("Caneca", new BigDecimal("40.00"))));

    IO.println("--- enum ---");
    for (Plano plano : Plano.values()) {
        IO.println(plano + " (" + plano.ordinal() + "): " + plano.telas() + " tela(s), R$ " + plano.anual() + " por ano");
    }
    IO.println("Plano.valueOf(\"PADRAO\") = " + Plano.valueOf("PADRAO"));

    IO.println("--- sealed + pattern matching ---");
    List<Pagamento> pagamentos = List.of(new Pix("maria@email.com"), new Cartao("Visa", 3),
            new Cartao("Elo", 1), new Boleto(LocalDate.of(2026, 11, 5)));
    pagamentos.forEach(p -> IO.println(descrever(p)));
}
