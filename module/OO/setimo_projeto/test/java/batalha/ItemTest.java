package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Testes dos itens: cura sem ultrapassar a vida inicial, bônus fixo de
// ataque/ataque especial, e os turnos de acionamento corretos.
class ItemTest {

    private Pokemon criarPokemon(int hp, int ataque, int ataqueEspecial) {
        Movimento m1 = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        Movimento m2 = new MovimentoDano("Rajada", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        return new PokemonDeTeste("Teste", Tipo.NORMAL, new Atributos(hp, ataque, 50, ataqueEspecial, 50, 50), List.of(m1, m2), new SorteadorFalso(false));
    }

    @Test
    void pocaoDeveCurarCinquentaPontosSemUltrapassarVidaInicial() {
        Pokemon pokemon = criarPokemon(100, 50, 50);
        pokemon.receberDano(80);
        Item pocao = new Pocao();

        pocao.usarItem(pokemon);

        assertEquals(70, pokemon.getPontosDeSaudeAtuais());
        assertTrue(pocao.isUsado());
    }

    @Test
    void pocaoNaoDeveUltrapassarVidaInicialAoCurar() {
        Pokemon pokemon = criarPokemon(100, 50, 50);
        pokemon.receberDano(10);
        Item pocao = new Pocao();

        pocao.usarItem(pokemon);

        assertEquals(100, pokemon.getPontosDeSaudeAtuais());
    }

    @Test
    void pocaoDeveAcionarNoTurnoDois() {
        Item pocao = new Pocao();
        assertEquals(2, pocao.getTurnoDeAcionamento());
    }

    @Test
    void xAtaqueDeveAumentarAtaqueEmDuzentosPontos() {
        Pokemon pokemon = criarPokemon(100, 50, 50);
        Item xAtaque = new XAtaque();

        xAtaque.usarItem(pokemon);

        assertEquals(250, pokemon.getAtaque());
        assertEquals(1, xAtaque.getTurnoDeAcionamento());
        assertTrue(xAtaque.isUsado());
    }

    @Test
    void xAtaqueEspecialDeveAumentarAtaqueEspecialEmDuzentosPontos() {
        Pokemon pokemon = criarPokemon(100, 50, 50);
        Item xAtaqueEspecial = new XAtaqueEspecial();

        xAtaqueEspecial.usarItem(pokemon);

        assertEquals(250, pokemon.getAtaqueEspecial());
        assertEquals(1, xAtaqueEspecial.getTurnoDeAcionamento());
        assertTrue(xAtaqueEspecial.isUsado());
    }

    @Test
    void itemDeveComecarComoNaoUsado() {
        Item pocao = new Pocao();
        assertFalse(pocao.isUsado());
    }
}
