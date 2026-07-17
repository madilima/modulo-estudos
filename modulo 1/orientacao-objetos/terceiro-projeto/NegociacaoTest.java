import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class NegociacaoTest {

    @Test
    public void deveSerPossivelNegociarUmGoleiroComUmClubeQueTemSaldoEmCaixa() {

        Negociacao negociacao = new Negociacao();
        Clube clube = new Clube("Gremio", 10, BigDecimal.valueOf(100000000));
        Goleiro goleiro = new Goleiro("Marcelo Grohe", 33, null, 8, new Indiferente(), BigDecimal.valueOf(800500), 12);

        boolean foiPossivelNegociar = negociacao.negociar(clube, goleiro);

        assertTrue(foiPossivelNegociar);
    }

    @Test
    public void naoDeveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMenorQueASua() {

        Negociacao negociacao = new Negociacao();
        Clube clube = new Clube("Internacional", 3, BigDecimal.valueOf(100000000));
        Atacante atacante = new Atacante("Cristiano Ronaldo", 35, null, 10, new Conservador(), BigDecimal.valueOf(800500), 20);

        boolean foiPossivelNegociar = negociacao.negociar(clube, atacante);

        assertFalse(foiPossivelNegociar);
    }

    @Test
    public void naoDeveSerPossivelNegociarPorFaltaDeCaixaDisponivel() {

        Negociacao negociacao = new Negociacao();
        // Clube com reputacao alta o suficiente para satisfazer o interesse do jogador (RN20),
        // porem com saldo em caixa insuficiente para pagar o valor de compra (RN21).
        Clube clube = new Clube("Clube Pequeno", 10, BigDecimal.valueOf(1000));
        Zagueiro zagueiro = new Zagueiro("Jogador Caro", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000000));

        boolean foiPossivelNegociar = negociacao.negociar(clube, zagueiro);

        assertFalse(foiPossivelNegociar);
    }

    @Test
    public void naoDeveSerPossivelNegociarQuandoClubeTemReputacaoHistoricaMenorQueUmPonto() {

        Negociacao negociacao = new Negociacao();
        // RN04: por padrao, o jogador so tem interesse em um clube com reputacao
        // historica de, no minimo, 1 ponto. Aqui o clube tem reputacao 0, mesmo
        // possuindo saldo de sobra para pagar o jogador.
        Clube clube = new Clube("Clube Sem Historico", 0, BigDecimal.valueOf(100000000));
        Lateral lateral = new Lateral("Jogador Qualquer", 24, null, 5, new Indiferente(), BigDecimal.valueOf(500000), 5);

        boolean foiPossivelNegociar = negociacao.negociar(clube, lateral);

        assertFalse(foiPossivelNegociar);
    }

    @Test
    public void deveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMaiorQueASua() {

        Negociacao negociacao = new Negociacao();
        // RN19: o atacante so tem interesse em mudar de clube quando a reputacao
        // historica do clube ofertante e maior que a sua propria.
        Clube clube = new Clube("Real Madrid", 8, BigDecimal.valueOf(100000000));
        Atacante atacante = new Atacante("Erling Haaland", 25, null, 5, new Conservador(), BigDecimal.valueOf(800500), 20);

        boolean foiPossivelNegociar = negociacao.negociar(clube, atacante);

        assertTrue(foiPossivelNegociar);
    }

    @Test
    public void deveAtualizarSaldoDoClubeAposUmaNegociacaoBemSucedida() {

        Negociacao negociacao = new Negociacao();
        // RN23: apos a transferencia, o saldo em caixa do clube deve ser debitado
        // exatamente no valor de compra do jogador.
        Clube clube = new Clube("Clube Comprador", 10, BigDecimal.valueOf(1000000));
        Zagueiro zagueiro = new Zagueiro("Jogador Jovem", 25, null, 5, new Indiferente(), BigDecimal.valueOf(100000));

        boolean foiPossivelNegociar = negociacao.negociar(clube, zagueiro);

        assertTrue(foiPossivelNegociar);
        assertEquals(0, BigDecimal.valueOf(900000).compareTo(clube.getSaldoDisponivel()));
    }
}