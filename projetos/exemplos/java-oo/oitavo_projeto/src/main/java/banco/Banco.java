package banco;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.TreeMap;
import java.util.stream.Collectors;

/**
 * O "serviço" do banco: abre contas, faz operações entre contas e gera relatórios.
 *
 * O relógio (Clock) é recebido no construtor em vez de chamar LocalDateTime.now() direto:
 * nos testes, passamos um relógio parado e as datas ficam previsíveis.
 */
public class Banco {

    public static final BigDecimal TAXA_POUPANCA = new BigDecimal("0.005");   // 0,5% ao mês

    private final Clock relogio;
    private final Map<String, Conta> contas = new LinkedHashMap<>();   // mantém a ordem de abertura
    private int proximoNumero = 1;

    public Banco(Clock relogio) {
        this.relogio = relogio;
    }

    // ---------- Abertura ----------

    public ContaCorrente abrirContaCorrente(Cliente titular, BigDecimal limiteChequeEspecial) {
        var conta = new ContaCorrente(gerarNumero(), titular, limiteChequeEspecial);
        return adicionar(conta);
    }

    public ContaPoupanca abrirPoupanca(Cliente titular) {
        return adicionar(new ContaPoupanca(gerarNumero(), titular, TAXA_POUPANCA));
    }

    private <T extends Conta> T adicionar(T conta) {
        contas.put(conta.numero(), conta);
        return conta;
    }

    private String gerarNumero() {
        return "%04d".formatted(proximoNumero++);
    }

    // ---------- Operações ----------

    public Conta buscar(String numero) {
        return procurar(numero).orElseThrow(() -> new ContaNaoEncontradaException(numero));
    }

    public Optional<Conta> procurar(String numero) {
        return Optional.ofNullable(contas.get(numero));
    }

    public void depositar(String numero, BigDecimal valor) {
        buscar(numero).depositar(valor, agora());
    }

    public void sacar(String numero, BigDecimal valor) {
        buscar(numero).sacar(valor, agora());
    }

    /**
     * Transfere entre contas. Tudo é validado ANTES de mexer em qualquer saldo:
     * ou as duas contas mudam, ou nenhuma muda.
     */
    public void transferir(String origem, String destino, BigDecimal valor) {
        var de = buscar(origem);
        var para = buscar(destino);
        if (de == para) throw new ValorInvalidoException("Origem e destino são a mesma conta");
        de.exigirDisponivel(valor);

        var quando = agora();
        de.registrar(TipoTransacao.TRANSFERENCIA_ENVIADA, valor.negate(), "Para " + para.titular().nome(), quando);
        para.registrar(TipoTransacao.TRANSFERENCIA_RECEBIDA, valor, "De " + de.titular().nome(), quando);
    }

    /** Fecha o mês de todas as contas: cada tipo de conta sabe o que fazer (polimorfismo). */
    public List<Transacao> fecharMes() {
        var quando = agora();
        var geradas = new ArrayList<Transacao>();
        for (Conta conta : contas.values()) {
            geradas.addAll(conta.fecharMes(quando));
        }
        return geradas;
    }

    // ---------- Relatórios (Streams) ----------

    public Collection<Conta> contas() {
        return List.copyOf(contas.values());
    }

    public BigDecimal saldoTotal() {
        return contas.values().stream().map(Conta::saldo).reduce(Dinheiro.ZERO, BigDecimal::add);
    }

    public List<Conta> contasNoNegativo() {
        return contas.values().stream().filter(c -> c.saldo().signum() < 0).toList();
    }

    public List<Conta> maioresSaldos(int quantidade) {
        return contas.values().stream()
                .sorted(Comparator.comparing(Conta::saldo).reversed())
                .limit(quantidade)
                .toList();
    }

    /** Patrimônio de cada cliente somando todas as contas dele, em ordem alfabética. */
    public Map<String, BigDecimal> saldoPorCliente() {
        return contas.values().stream().collect(Collectors.groupingBy(
                c -> c.titular().nome(),
                TreeMap::new,
                Collectors.reducing(Dinheiro.ZERO, Conta::saldo, BigDecimal::add)));
    }

    /** Quanto entrou e saiu, por tipo de transação, somando todas as contas. */
    public Map<TipoTransacao, BigDecimal> movimentoPorTipo() {
        return contas.values().stream()
                .flatMap(c -> c.extrato().stream())
                .collect(Collectors.groupingBy(Transacao::tipo, TreeMap::new,
                        Collectors.reducing(Dinheiro.ZERO, Transacao::valor, BigDecimal::add)));
    }

    // ---------- Usado ao carregar do arquivo ----------

    void restaurar(Conta conta) {
        adicionar(conta);
        int numero = Integer.parseInt(conta.numero());
        proximoNumero = Math.max(proximoNumero, numero + 1);
    }

    LocalDateTime agora() {
        return LocalDateTime.now(relogio).truncatedTo(ChronoUnit.SECONDS);   // sem frações de segundo no extrato
    }
}
