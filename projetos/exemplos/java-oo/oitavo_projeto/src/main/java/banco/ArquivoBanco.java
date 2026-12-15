package banco;

import java.io.BufferedWriter;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Salva e carrega o banco num arquivo CSV (separado por ponto e vírgula). Duas espécies de linha:
 * <pre>
 * CONTA;0001;CORRENTE;12345678909;Maria Souza;500.00
 * TRANSACAO;0001;2026-10-17T10:00;DEPOSITO;100.00;Depósito;100.00
 * </pre>
 */
public final class ArquivoBanco {

    private static final String SEPARADOR = ";";

    private ArquivoBanco() {
    }

    public static void salvar(Banco banco, Path arquivo) throws IOException {
        try (BufferedWriter escritor = Files.newBufferedWriter(arquivo, StandardCharsets.UTF_8)) {
            for (Conta conta : banco.contas()) {
                escritor.write(linhaConta(conta));
                escritor.newLine();
                for (Transacao t : conta.extrato()) {
                    escritor.write(String.join(SEPARADOR, "TRANSACAO", conta.numero(), t.dataHora().toString(),
                            t.tipo().name(), t.valor().toPlainString(), limpar(t.descricao()),
                            t.saldoApos().toPlainString()));
                    escritor.newLine();
                }
            }
        }
    }

    public static Banco carregar(Path arquivo, Clock relogio) throws IOException {
        var banco = new Banco(relogio);
        if (Files.notExists(arquivo)) return banco;   // primeira vez: banco vazio

        List<String> linhas = Files.readAllLines(arquivo, StandardCharsets.UTF_8);
        for (int i = 0; i < linhas.size(); i++) {
            String linha = linhas.get(i);
            if (linha.isBlank()) continue;
            String[] campos = linha.split(SEPARADOR, -1);
            try {
                switch (campos[0]) {
                    case "CONTA" -> banco.restaurar(lerConta(campos));
                    case "TRANSACAO" -> banco.buscar(campos[1]).restaurar(lerTransacao(campos));
                    default -> throw new IllegalArgumentException("tipo de linha desconhecido: " + campos[0]);
                }
            } catch (RuntimeException e) {
                // Diz ONDE está o problema: uma mensagem genérica não ajudaria a consertar o arquivo
                throw new IOException("Linha " + (i + 1) + " inválida em " + arquivo.getFileName() + ": " + e.getMessage(), e);
            }
        }
        return banco;
    }

    private static String linhaConta(Conta conta) {
        // switch com padrões: o compilador sabe que Conta só tem estes dois tipos (sealed)
        String tipo = switch (conta) {
            case ContaCorrente _ -> "CORRENTE";
            case ContaPoupanca _ -> "POUPANCA";
        };
        BigDecimal extra = switch (conta) {
            case ContaCorrente cc -> cc.limiteChequeEspecial();
            case ContaPoupanca cp -> cp.taxaMensal();
        };
        return String.join(SEPARADOR, "CONTA", conta.numero(), tipo, conta.titular().cpf().numero(),
                limpar(conta.titular().nome()), extra.toPlainString());
    }

    private static Conta lerConta(String[] campos) {
        var titular = new Cliente(campos[4], new Cpf(campos[3]));
        var extra = new BigDecimal(campos[5]);
        return switch (campos[2]) {
            case "CORRENTE" -> new ContaCorrente(campos[1], titular, extra);
            case "POUPANCA" -> new ContaPoupanca(campos[1], titular, extra);
            default -> throw new IllegalArgumentException("tipo de conta desconhecido: " + campos[2]);
        };
    }

    private static Transacao lerTransacao(String[] campos) {
        return new Transacao(LocalDateTime.parse(campos[2]), TipoTransacao.valueOf(campos[3]),
                new BigDecimal(campos[4]), campos[5], new BigDecimal(campos[6]));
    }

    /** Um ";" dentro de um nome quebraria as colunas. */
    private static String limpar(String texto) {
        return texto.replace(SEPARADOR, ",");
    }
}
