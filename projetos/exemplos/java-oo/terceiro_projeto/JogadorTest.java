package mercadodabola;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

 
public class JogadorTest {
 
    // Jogador e abstrata, entao usamos uma especializacao qualquer (Zagueiro)
    // apenas para exercitar as regras herdadas de Jogador.
 
    @Test
    void deveLancarExcecaoQuandoReputacaoHistoricaForMenorQueZero() {
 
        // RN02: a reputacao historica do atleta deve estar entre 0 e 10.
        // Os demais argumentos sao construidos fora do lambda para que o
        // assertThrows verifique unicamente a invocacao do construtor.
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
 
        // RN02: a reputacao historica do atleta deve estar entre 0 e 10.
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
 
        // RN02: zero e um valor valido (limite inferior da faixa).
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
 
        // RN02: dez e um valor valido (limite superior da faixa).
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
 
        // RN01: se o atleta estiver sem clube, o metodo deve retornar "Sem Clube".
        Zagueiro zagueiro = new Zagueiro("Jogador Sem Clube", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000));
 
        assertEquals("Sem Clube", zagueiro.getNomeClubeAtual());
    }
 
    @Test
    void deveRetornarNomeDoClubeQuandoJogadorPossuiClubeAtual() {
 
        // RN01: se o atleta possuir clube, o metodo deve retornar o nome do clube.
        Clube clube = new Clube("Fluminense", 7, BigDecimal.valueOf(1000000));
        Zagueiro zagueiro = new Zagueiro("Jogador Com Clube", 25, clube, 5, new Indiferente(), BigDecimal.valueOf(1000));
 
        assertEquals("Fluminense", zagueiro.getNomeClubeAtual());
    }
}