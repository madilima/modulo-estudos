package banco;

import java.io.IOException;
import java.nio.file.Path;
import java.time.Clock;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

/**
 * Interface de texto (console) do banco. Toda a regra de negócio está nas outras classes:
 * aqui só se lê o que a pessoa digita e se mostra o resultado.
 */
public class Main {

    private static final Path ARQUIVO = Path.of("dados-banco.csv");
    private static final DateTimeFormatter DATA_HORA = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

    private final Scanner entrada = new Scanner(System.in);
    private final Banco banco;

    private Main(Banco banco) {
        this.banco = banco;
    }

    public static void main(String[] args) throws IOException {
        var banco = ArquivoBanco.carregar(ARQUIVO, Clock.systemDefaultZone());
        new Main(banco).executar();
        ArquivoBanco.salvar(banco, ARQUIVO);
        System.out.println("Dados salvos em " + ARQUIVO.toAbsolutePath());
    }

    private void executar() {
        System.out.println("=== Banco Digital ===");
        while (true) {
            System.out.println("""

                    1) Abrir conta corrente   2) Abrir poupança     3) Depositar
                    4) Sacar                  5) Transferir         6) Extrato
                    7) Listar contas          8) Fechar o mês       9) Relatório
                    0) Sair""");
            String opcao = ler("Opção: ");
            if (opcao.equals("0")) return;
            try {
                switch (opcao) {
                    case "1" -> abrirCorrente();
                    case "2" -> abrirPoupanca();
                    case "3" -> {
                        banco.depositar(ler("Conta: "), Dinheiro.de(ler("Valor: ")));
                        System.out.println("Depósito feito.");
                    }
                    case "4" -> {
                        banco.sacar(ler("Conta: "), Dinheiro.de(ler("Valor: ")));
                        System.out.println("Saque feito.");
                    }
                    case "5" -> {
                        banco.transferir(ler("De (conta): "), ler("Para (conta): "), Dinheiro.de(ler("Valor: ")));
                        System.out.println("Transferência feita.");
                    }
                    case "6" -> extrato(banco.buscar(ler("Conta: ")));
                    case "7" -> banco.contas().forEach(System.out::println);
                    case "8" -> System.out.println(banco.fecharMes().size() + " lançamento(s) de fim de mês.");
                    case "9" -> relatorio();
                    default -> System.out.println("Opção inválida.");
                }
            } catch (OperacaoBancariaException e) {
                System.out.println("⚠ " + e.getMessage());   // erro de negócio: mostra e continua
            }
        }
    }

    private void abrirCorrente() {
        var conta = banco.abrirContaCorrente(lerCliente(), Dinheiro.de(ler("Limite do cheque especial: ")));
        System.out.println("Aberta: " + conta);
    }

    private void abrirPoupanca() {
        System.out.println("Aberta: " + banco.abrirPoupanca(lerCliente()));
    }

    private Cliente lerCliente() {
        return new Cliente(ler("Nome: "), new Cpf(ler("CPF: ")));
    }

    private void extrato(Conta conta) {
        System.out.println(conta);
        for (Transacao t : conta.extrato()) {
            System.out.printf("%s  %-28s %14s %14s%n", t.dataHora().format(DATA_HORA), t.descricao(),
                    Dinheiro.formatar(t.valor()), Dinheiro.formatar(t.saldoApos()));
        }
    }

    private void relatorio() {
        System.out.println("Saldo total do banco: " + Dinheiro.formatar(banco.saldoTotal()));
        System.out.println("Por cliente:");
        banco.saldoPorCliente().forEach((nome, saldo) -> System.out.println("  " + nome + ": " + Dinheiro.formatar(saldo)));
        System.out.println("Contas no negativo: " + banco.contasNoNegativo().size());
        System.out.println("Movimento por tipo:");
        banco.movimentoPorTipo().forEach((tipo, total) ->
                System.out.println("  " + tipo.descricao() + ": " + Dinheiro.formatar(total)));
    }

    private String ler(String pergunta) {
        System.out.print(pergunta);
        return entrada.hasNextLine() ? entrada.nextLine().strip() : "0";   // sem entrada (Ctrl+D) = sair
    }
}
