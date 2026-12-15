package mercadodabola;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;


public class JogadorTest {

    // Jogador is abstract, so we use any specialization (Zagueiro)
    // just to exercise the rules inherited from Jogador.

    @Test
    void deveLancarExcecaoQuandoReputacaoHistoricaForMenorQueZero() {

        // RN02: the athlete's historical reputation must be between 0 and 10.
        // The other arguments are built outside the lambda so that
        // assertThrows verifies only the constructor invocation.
        String nome = "Jogador Invalido";
        int idade = 25;
        Clube clubeAtual = null;
        int reputacaoInvalida = -1;
        ApetiteFinanceiro apetite = new Indiferente();
        BigDecimal preco = BigDecimal.valueOf(1000);

        assertThrows(IllegalArgumentException.class, () ->
                new Zagueiro(nome, idade, clubeAtual, reputacaoInvalida, apetite, preco)
        );
    }

    @Test
    void deveLancarExcecaoQuandoReputacaoHistoricaForMaiorQueDez() {

        // RN02: the athlete's historical reputation must be between 0 and 10.
        String nome = "Jogador Invalido";
        int idade = 25;
        Clube clubeAtual = null;
        int reputacaoInvalida = 11;
        ApetiteFinanceiro apetite = new Indiferente();
        BigDecimal preco = BigDecimal.valueOf(1000);

        assertThrows(IllegalArgumentException.class, () ->
                new Zagueiro(nome, idade, clubeAtual, reputacaoInvalida, apetite, preco)
        );
    }

    @Test
    void naoDeveLancarExcecaoQuandoReputacaoHistoricaForOLimiteInferiorValido() {

        // RN02: zero is a valid value (lower bound of the range).
        String nome = "Jogador Valido";
        int idade = 25;
        Clube clubeAtual = null;
        int reputacaoValida = 0;
        ApetiteFinanceiro apetite = new Indiferente();
        BigDecimal preco = BigDecimal.valueOf(1000);

        assertDoesNotThrow(() ->
                new Zagueiro(nome, idade, clubeAtual, reputacaoValida, apetite, preco)
        );
    }

    @Test
    void naoDeveLancarExcecaoQuandoReputacaoHistoricaForOLimiteSuperiorValido() {

        // RN02: ten is a valid value (upper bound of the range).
        String nome = "Jogador Valido";
        int idade = 25;
        Clube clubeAtual = null;
        int reputacaoValida = 10;
        ApetiteFinanceiro apetite = new Indiferente();
        BigDecimal preco = BigDecimal.valueOf(1000);

        assertDoesNotThrow(() ->
                new Zagueiro(nome, idade, clubeAtual, reputacaoValida, apetite, preco)
        );
    }

    @Test
    void deveRetornarSemClubeQuandoJogadorNaoPossuiClubeAtual() {

        // RN01: if the athlete has no club, the method must return "Sem Clube".
        Zagueiro zagueiro = new Zagueiro("Jogador Sem Clube", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000));

        assertEquals("Sem Clube", zagueiro.getNomeClubeAtual());
    }

    @Test
    void deveRetornarNomeDoClubeQuandoJogadorPossuiClubeAtual() {

        // RN01: if the athlete has a club, the method must return the club's name.
        Clube clube = new Clube("Fluminense", 7, BigDecimal.valueOf(1000000));
        Zagueiro zagueiro = new Zagueiro("Jogador Com Clube", 25, clube, 5, new Indiferente(), BigDecimal.valueOf(1000));

        assertEquals("Fluminense", zagueiro.getNomeClubeAtual());
    }
}