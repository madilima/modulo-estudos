package banco;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.LocalDateTime;
import java.time.ZoneId;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class BancoTest {

    // Relógio parado: as transações sempre têm a mesma data
    private static final ZoneId FUSO = ZoneId.of("America/Sao_Paulo");
    private static final Clock RELOGIO = Clock.fixed(
            LocalDateTime.of(2026, 10, 17, 9, 30).atZone(FUSO).toInstant(), FUSO);

    private Banco banco;
    private Conta maria;
    private Conta joao;

    @BeforeEach   // roda antes de CADA teste: cada um começa com um banco novo
    void prepararBanco() {
        banco = new Banco(RELOGIO);
        maria = banco.abrirContaCorrente(new Cliente("Maria", new Cpf("12345678909")), new BigDecimal("200"));
        joao = banco.abrirPoupanca(new Cliente("João", new Cpf("52998224725")));
        banco.depositar(maria.numero(), new BigDecimal("1000"));
    }

    @Test
    void numeraAsContasEmSequencia() {
        assertEquals("0001", maria.numero());
        assertEquals("0002", joao.numero());
    }

    @Test
    void transfereDeUmaContaParaOutra() {
        banco.transferir("0001", "0002", new BigDecimal("300"));

        assertEquals(new BigDecimal("700.00"), maria.saldo());
        assertEquals(new BigDecimal("300.00"), joao.saldo());
        assertEquals("Para João", maria.extrato().getLast().descricao());
        assertEquals(LocalDateTime.of(2026, 10, 17, 9, 30), joao.extrato().getLast().dataHora());
    }

    @Test
    void transferenciaSemSaldoNaoMexeEmNenhumaConta() {
        assertThrows(SaldoInsuficienteException.class,
                () -> banco.transferir("0002", "0001", new BigDecimal("1")));

        assertEquals(new BigDecimal("1000.00"), maria.saldo());
        assertEquals(1, maria.extrato().size());
        assertTrue(joao.extrato().isEmpty());
    }

    @Test
    void naoTransfereParaAMesmaContaNemParaContaInexistente() {
        assertThrows(ValorInvalidoException.class, () -> banco.transferir("0001", "0001", BigDecimal.TEN));
        var erro = assertThrows(ContaNaoEncontradaException.class,
                () -> banco.transferir("0001", "9999", BigDecimal.TEN));
        assertEquals("Conta não encontrada: 9999", erro.getMessage());
    }

    @Test
    void fechaOMesDeCadaTipoDeContaDoSeuJeito() {
        banco.transferir("0001", "0002", new BigDecimal("1000"));   // Maria: 0, João: 1000

        var geradas = banco.fecharMes();

        assertEquals(2, geradas.size());   // tarifa da corrente + rendimento da poupança
        assertEquals(new BigDecimal("-19.90"), maria.saldo());
        assertEquals(new BigDecimal("1005.00"), joao.saldo());
    }

    @Test
    void geraRelatorios() {
        banco.abrirContaCorrente(new Cliente("Maria", new Cpf("12345678909")), BigDecimal.ZERO);   // 2ª conta da Maria
        banco.sacar("0001", new BigDecimal("1100"));   // Maria fica com -100 na conta 0001
        banco.depositar("0003", new BigDecimal("50"));

        assertEquals(new BigDecimal("-50.00"), banco.saldoTotal());
        assertEquals(1, banco.contasNoNegativo().size());
        assertEquals(new BigDecimal("-50.00"), banco.saldoPorCliente().get("Maria"));
        assertEquals("0003", banco.maioresSaldos(1).getFirst().numero());
        assertEquals(new BigDecimal("1050.00"), banco.movimentoPorTipo().get(TipoTransacao.DEPOSITO));
    }
}
