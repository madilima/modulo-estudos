package banco;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ArquivoBancoTest {

    @TempDir   // o JUnit cria uma pasta temporária para o teste e apaga no fim
    Path pasta;

    @Test
    void salvaECarregaContasESaldos() throws IOException {
        var banco = new Banco(Clock.systemDefaultZone());
        var maria = banco.abrirContaCorrente(new Cliente("Maria; Souza", new Cpf("12345678909")), new BigDecimal("300"));
        var joao = banco.abrirPoupanca(new Cliente("João", new Cpf("52998224725")));
        banco.depositar(maria.numero(), new BigDecimal("500"));
        banco.transferir(maria.numero(), joao.numero(), new BigDecimal("120.50"));
        Path arquivo = pasta.resolve("banco.csv");

        ArquivoBanco.salvar(banco, arquivo);
        var carregado = ArquivoBanco.carregar(arquivo, Clock.systemDefaultZone());

        assertEquals(2, carregado.contas().size());
        assertEquals(new BigDecimal("379.50"), carregado.buscar("0001").saldo());
        assertEquals(new BigDecimal("120.50"), carregado.buscar("0002").saldo());
        assertEquals("Maria, Souza", carregado.buscar("0001").titular().nome());   // ";" não quebrou o arquivo
        assertTrue(carregado.buscar("0001") instanceof ContaCorrente cc
                && cc.limiteChequeEspecial().compareTo(new BigDecimal("300")) == 0);

        // A numeração continua de onde parou
        assertEquals("0003", carregado.abrirPoupanca(new Cliente("Ana", new Cpf("52998224725"))).numero());
    }

    @Test
    void semArquivoComecaVazio() throws IOException {
        assertTrue(ArquivoBanco.carregar(pasta.resolve("nao-existe.csv"), Clock.systemDefaultZone()).contas().isEmpty());
    }

    @Test
    void arquivoComDefeitoDizALinha() throws IOException {
        Path arquivo = pasta.resolve("ruim.csv");
        Files.writeString(arquivo, "CONTA;0001;CORRENTE;12345678909;Maria;100\nCONTA;0002;OUTRO;12345678909;Ana;0\n");

        var erro = assertThrows(IOException.class, () -> ArquivoBanco.carregar(arquivo, Clock.systemDefaultZone()));
        assertTrue(erro.getMessage().startsWith("Linha 2 inválida"), erro.getMessage());
    }
}
