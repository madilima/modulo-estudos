import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class NegociacaoTest {

    @Test
    void deveSerPossivelNegociarUmGoleiroComUmClubeQueTemSaldoEmCaixa() {

        Negociacao negociacao = new Negociacao();
        Clube clube = new Clube("Gremio", 10, BigDecimal.valueOf(100000000));
        Goleiro goleiro = new Goleiro("Marcelo Grohe", 33, null, 8, new Indiferente(), BigDecimal.valueOf(800500), 12);

        boolean foiPossivelNegociar = negociacao.negociar(clube, goleiro);

        assertTrue(foiPossivelNegociar);
    }

    @Test
    void naoDeveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMenorQueASua() {

        Negociacao negociacao = new Negociacao();
        Clube clube = new Clube("Internacional", 3, BigDecimal.valueOf(100000000));
        Atacante atacante = new Atacante("Cristiano Ronaldo", 35, null, 10, new Conservador(), BigDecimal.valueOf(800500), 20);

        boolean foiPossivelNegociar = negociacao.negociar(clube, atacante);

        assertFalse(foiPossivelNegociar);
    }

    @Test
    void naoDeveSerPossivelNegociarPorFaltaDeCaixaDisponivel() {

        Negociacao negociacao = new Negociacao();
        // A club with a reputation high enough to satisfy the player's interest (RN20),
        // but with an insufficient cash balance to pay the purchase value (RN21).
        Clube clube = new Clube("Clube Pequeno", 10, BigDecimal.valueOf(1000));
        Zagueiro zagueiro = new Zagueiro("Jogador Caro", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000000));

        boolean foiPossivelNegociar = negociacao.negociar(clube, zagueiro);

        assertFalse(foiPossivelNegociar);
    }

    @Test
    void naoDeveSerPossivelNegociarQuandoClubeTemReputacaoHistoricaMenorQueUmPonto() {

        Negociacao negociacao = new Negociacao();
        // RN04: by default, the player is only interested in a club with a historical
        // reputation of at least 1 point. Here the club has reputation 0, even
        // though it has more than enough balance to pay the player.
        Clube clube = new Clube("Clube Sem Historico", 0, BigDecimal.valueOf(100000000));
        Lateral lateral = new Lateral("Jogador Qualquer", 24, null, 5, new Indiferente(), BigDecimal.valueOf(500000), 5);

        boolean foiPossivelNegociar = negociacao.negociar(clube, lateral);

        assertFalse(foiPossivelNegociar);
    }

    @Test
    void deveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMaiorQueASua() {

        Negociacao negociacao = new Negociacao();
        // RN19: the forward is only interested in changing clubs when the offering
        // club's historical reputation is higher than their own.
        Clube clube = new Clube("Real Madrid", 8, BigDecimal.valueOf(100000000));
        Atacante atacante = new Atacante("Erling Haaland", 25, null, 5, new Conservador(), BigDecimal.valueOf(800500), 20);

        boolean foiPossivelNegociar = negociacao.negociar(clube, atacante);

        assertTrue(foiPossivelNegociar);
    }

    @Test
    void deveAtualizarSaldoDoClubeAposUmaNegociacaoBemSucedida() {

        Negociacao negociacao = new Negociacao();
        // RN23: after the transfer, the club's cash balance must be debited
        // exactly by the player's purchase value.
        Clube clube = new Clube("Clube Comprador", 10, BigDecimal.valueOf(1000000));
        Zagueiro zagueiro = new Zagueiro("Jogador Jovem", 25, null, 5, new Indiferente(), BigDecimal.valueOf(100000));

        boolean foiPossivelNegociar = negociacao.negociar(clube, zagueiro);

        assertTrue(foiPossivelNegociar);
        assertEquals(0, BigDecimal.valueOf(900000).compareTo(clube.getSaldoDisponivel()));
    }
}