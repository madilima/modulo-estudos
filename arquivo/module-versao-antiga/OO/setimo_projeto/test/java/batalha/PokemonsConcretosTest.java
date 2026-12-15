package batalha;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Tests of the four required concrete Pokémon: they confirm that the
// attributes match exactly the values from the statement.
class PokemonsConcretosTest {

    @Test
    void charmanderDeveTerAtributosETipoCorretos() {
        Pokemon charmander = new Charmander();
        assertEquals("Charmander", charmander.falar());
        assertEquals(Tipo.FOGO, charmander.getTipo());
        assertEquals(39, charmander.getPontosDeSaudeIniciais());
        assertEquals(52, charmander.getAtaque());
        assertEquals(43, charmander.getDefesa());
        assertEquals(60, charmander.getAtaqueEspecial());
        assertEquals(50, charmander.getDefesaEspecial());
        assertEquals(65, charmander.getVelocidade());
        assertEquals(2, charmander.getMovimentos().size());
    }

    @Test
    void squirtleDeveTerAtributosETipoCorretos() {
        Pokemon squirtle = new Squirtle();
        assertEquals("Squirtle", squirtle.falar());
        assertEquals(Tipo.AGUA, squirtle.getTipo());
        assertEquals(44, squirtle.getPontosDeSaudeIniciais());
        assertEquals(48, squirtle.getAtaque());
        assertEquals(65, squirtle.getDefesa());
        assertEquals(50, squirtle.getAtaqueEspecial());
        assertEquals(64, squirtle.getDefesaEspecial());
        assertEquals(43, squirtle.getVelocidade());
        assertEquals(2, squirtle.getMovimentos().size());
    }

    @Test
    void bulbasaurDeveTerAtributosETipoCorretos() {
        Pokemon bulbasaur = new Bulbasaur();
        assertEquals("Bulbasaur", bulbasaur.falar());
        assertEquals(Tipo.GRAMA, bulbasaur.getTipo());
        assertEquals(45, bulbasaur.getPontosDeSaudeIniciais());
        assertEquals(49, bulbasaur.getAtaque());
        assertEquals(49, bulbasaur.getDefesa());
        assertEquals(65, bulbasaur.getAtaqueEspecial());
        assertEquals(65, bulbasaur.getDefesaEspecial());
        assertEquals(45, bulbasaur.getVelocidade());
        assertEquals(2, bulbasaur.getMovimentos().size());
    }

    @Test
    void pikachuDeveTerAtributosETipoCorretos() {
        Pokemon pikachu = new Pikachu();
        assertEquals("Pikachu", pikachu.falar());
        assertEquals(Tipo.ELETRICO, pikachu.getTipo());
        assertEquals(35, pikachu.getPontosDeSaudeIniciais());
        assertEquals(55, pikachu.getAtaque());
        assertEquals(40, pikachu.getDefesa());
        assertEquals(50, pikachu.getAtaqueEspecial());
        assertEquals(50, pikachu.getDefesaEspecial());
        assertEquals(90, pikachu.getVelocidade());
        assertEquals(2, pikachu.getMovimentos().size());
    }

    // Confirms that Charmander's constructor with a Sorteador (used in the
    // tests) really injects the controlled randomness.
    @Test
    void charmanderComSorteadorControladoDeveDobrarDanoEmAcertoCritico() {
        Pokemon charmander = new Charmander(new SorteadorFalso(true));
        Pokemon squirtle = new Squirtle(new SorteadorFalso(true));
        Movimento brasas = charmander.getMovimentos().get(0);

        int danoBase = charmander.estimarDano(squirtle, brasas);
        int danoObtido = charmander.calcularDano(squirtle, brasas);

        assertEquals(danoBase * 2, danoObtido);
    }

    @Test
    void pikachuDeveSerMaisRapidoQueTodosOsIniciais() {
        Pokemon pikachu = new Pikachu();
        assertTrue(pikachu.getVelocidade() > new Charmander().getVelocidade());
        assertTrue(pikachu.getVelocidade() > new Squirtle().getVelocidade());
        assertTrue(pikachu.getVelocidade() > new Bulbasaur().getVelocidade());
    }
}
