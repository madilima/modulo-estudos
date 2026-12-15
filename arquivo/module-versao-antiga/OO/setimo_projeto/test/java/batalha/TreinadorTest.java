package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Tests of the Treinador class: the three constructors, adicionarAoTime,
// perdeu(), and equals/hashCode/toString.
class TreinadorTest {

    private Pokemon criarPokemon(String nome, int hp) {
        Movimento m1 = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        Movimento m2 = new MovimentoDano("Rajada", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        return new PokemonDeTeste(nome, Tipo.NORMAL, new Atributos(hp, 50, 50, 50, 50, 50), List.of(m1, m2), new SorteadorFalso(false));
    }

    @Test
    void construtorComApenasNomeDeveUsarImprudenteSemItem() {
        Treinador treinador = new Treinador("Ash");
        assertEquals("Ash", treinador.getNome());
        assertEquals(Personalidade.IMPRUDENTE, treinador.getPersonalidade());
        assertNull(treinador.getItem());
    }

    @Test
    void construtorComNomeEItemDeveManterImprudente() {
        Item pocao = new Pocao();
        Treinador treinador = new Treinador("Ash", pocao);
        assertEquals(pocao, treinador.getItem());
        assertEquals(Personalidade.IMPRUDENTE, treinador.getPersonalidade());
    }

    @Test
    void construtorComNomeItemEPersonalidadeDeveConfigurarTudo() {
        Item pocao = new Pocao();
        Treinador treinador = new Treinador("Ash", pocao, Personalidade.ESTRATEGISTA);
        assertEquals(pocao, treinador.getItem());
        assertEquals(Personalidade.ESTRATEGISTA, treinador.getPersonalidade());
    }

    @Test
    void adicionarAoTimeDeveIncluirPokemonNoTimeENoTopoComoAtivoSeForPrimeiro() {
        Treinador treinador = new Treinador("Ash");
        Pokemon pikachu = criarPokemon("Pikachu", 35);
        treinador.adicionarAoTime(pikachu);

        assertEquals(pikachu, treinador.getPokemonAtual());
        assertEquals(1, treinador.getTime().size());
    }

    @Test
    void perdeuDeveSerFalsoEnquantoHouverPokemonVivo() {
        Treinador treinador = new Treinador("Ash");
        treinador.adicionarAoTime(criarPokemon("Pikachu", 35));
        assertFalse(treinador.perdeu());
    }

    @Test
    void perdeuDeveSerVerdadeiroQuandoTodosOsPokemonForemDerrotados() {
        Treinador treinador = new Treinador("Ash");
        Pokemon pikachu = criarPokemon("Pikachu", 10);
        treinador.adicionarAoTime(pikachu);
        pikachu.receberDano(1000);

        assertTrue(treinador.perdeu());
    }

    // equals/hashCode must consider only the name — two Treinadores
    // with the same name but different personalities/items are "equal".
    @Test
    void equalsEHashCodeDevemConsiderarApenasONome() {
        Treinador ash1 = new Treinador("Ash");
        Treinador ash2 = new Treinador("Ash", new Pocao(), Personalidade.CAUTELOSO);
        Treinador misty = new Treinador("Misty");

        assertEquals(ash1, ash2);
        assertEquals(ash1.hashCode(), ash2.hashCode());
        assertNotEquals(ash1, misty);
    }

    @Test
    void toStringDeveConterNomeEPersonalidade() {
        Treinador treinador = new Treinador("Ash", null, Personalidade.ESTRATEGISTA);
        String texto = treinador.toString();
        assertTrue(texto.contains("Ash"));
        assertTrue(texto.contains("ESTRATEGISTA"));
    }
}
