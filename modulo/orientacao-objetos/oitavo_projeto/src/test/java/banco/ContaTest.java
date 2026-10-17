package banco;

import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;

import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ContaTest {

    private static final Cliente MARIA = new Cliente("Maria", new Cpf("12345678909"));
    private static final LocalDateTime DIA = LocalDateTime.of(2026, 10, 17, 10, 0);

    private static BigDecimal reais(String valor) {
        return new BigDecimal(valor);
    }

    @Nested   // agrupa testes relacionados (aparecem juntos no relatório)
    class ContaCorrenteTest {

        private final ContaCorrente conta = new ContaCorrente("0001", MARIA, reais("500"));

        @Test
        void depositoESaqueAtualizamSaldoEExtrato() {
            conta.depositar(reais("100"), DIA);
            conta.sacar(reais("30"), DIA);

            assertAll(   // confere tudo e mostra TODAS as falhas de uma vez
                    () -> assertEquals(reais("70.00"), conta.saldo()),
                    () -> assertEquals(2, conta.extrato().size()),
                    () -> assertEquals(reais("-30.00"), conta.extrato().getLast().valor()),
                    () -> assertEquals(reais("70.00"), conta.extrato().getLast().saldoApos()));
        }

        @Test
        void podeUsarOChequeEspecialAteOLimite() {
            conta.sacar(reais("500"), DIA);
            assertEquals(reais("-500.00"), conta.saldo());

            var erro = assertThrows(SaldoInsuficienteException.class, () -> conta.sacar(reais("0.01"), DIA));
            assertEquals(reais("0.00"), erro.disponivel());
        }

        @Test
        void naoAceitaValorZeroOuNegativo() {
            assertThrows(ValorInvalidoException.class, () -> conta.depositar(reais("0"), DIA));
            assertThrows(ValorInvalidoException.class, () -> conta.sacar(reais("-10"), DIA));
        }

        @Test
        void fimDoMesCobraJurosSobreONegativoETarifa() {
            conta.sacar(reais("100"), DIA);   // saldo -100

            var geradas = conta.fecharMes(DIA.plusDays(14));

            assertEquals(2, geradas.size());
            assertEquals(reais("-8.00"), geradas.get(0).valor());   // 8% de 100
            assertEquals(reais("-19.90"), geradas.get(1).valor());
            assertEquals(reais("-127.90"), conta.saldo());
        }

        @Test
        void extratoNaoPodeSerAlteradoPorFora() {
            conta.depositar(reais("10"), DIA);
            assertThrows(UnsupportedOperationException.class, () -> conta.extrato().clear());
        }

        @Test
        void filtraOExtratoPorMes() {
            conta.depositar(reais("10"), DIA);
            conta.depositar(reais("20"), DIA.plusMonths(1));
            assertEquals(1, conta.extrato(YearMonth.of(2026, 11)).size());
        }
    }

    @Nested
    class ContaPoupancaTest {

        private final ContaPoupanca conta = new ContaPoupanca("0002", MARIA, new BigDecimal("0.005"));

        @Test
        void naoTemChequeEspecial() {
            conta.depositar(reais("50"), DIA);
            assertThrows(SaldoInsuficienteException.class, () -> conta.sacar(reais("50.01"), DIA));
        }

        @Test
        void rendeMeioPorCentoNoFimDoMes() {
            conta.depositar(reais("1000"), DIA);
            var geradas = conta.fecharMes(DIA);

            assertEquals(TipoTransacao.RENDIMENTO, geradas.getFirst().tipo());
            assertEquals(reais("1005.00"), conta.saldo());
        }

        @Test
        void contaVaziaNaoGeraLancamento() {
            assertTrue(conta.fecharMes(DIA).isEmpty());
        }
    }
}
