package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Tests of the base Pokemon class: health (minimum/maximum limits), validation
// of the minimum number of moves, and the fact that status never deals damage.
class PokemonTest {

    private Pokemon criarPokemon(int hp, Sorteador sorteador) {
        Movimento m1 = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        Movimento m2 = new MovimentoDano("Rajada", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        return new PokemonDeTeste("Teste", Tipo.NORMAL, new Atributos(hp, 50, 50, 50, 50, 50), List.of(m1, m2), sorteador);
    }

    @Test
    void falarDeveRetornarOProprioNome() {
        Pokemon pokemon = criarPokemon(100, new SorteadorFalso(false));
        assertEquals("Teste", pokemon.falar());
    }

    // The constructor must reject a Pokémon with fewer than 2 moves.
    // The arguments are built OUTSIDE the lambda, so that it
    // contains a single call capable of throwing an exception (the
    // PokemonDeTeste constructor) — this way, if some other call threw an
    // exception by accident, the test would not "pass" by mistake.
    @Test
    void deveExigirAoMenosDoisMovimentos() {
        Atributos atributos = new Atributos(100, 50, 50, 50, 50, 50);
        List<Movimento> apenasUmMovimento = List.of(new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO));
        Sorteador sorteador = new SorteadorFalso(false);

        assertThrows(IllegalArgumentException.class, () ->
                new PokemonDeTeste("Invalido", Tipo.NORMAL, atributos, apenasUmMovimento, sorteador));
    }

    @Test
    void vidaAtualNuncaDeveFicarAbaixoDeZero() {
        Pokemon pokemon = criarPokemon(10, new SorteadorFalso(false));
        pokemon.receberDano(1000);
        assertEquals(0, pokemon.getPontosDeSaudeAtuais());
        assertTrue(pokemon.isDerrotado());
    }

    @Test
    void vidaAtualNuncaDeveUltrapassarVidaInicialAoCurar() {
        Pokemon pokemon = criarPokemon(100, new SorteadorFalso(false));
        pokemon.receberDano(20);
        pokemon.curar(1000);
        assertEquals(100, pokemon.getPontosDeSaudeAtuais());
    }

    @Test
    void curarComQuantidadeNegativaOuZeroNaoDeveAlterarAVida() {
        Pokemon pokemon = criarPokemon(100, new SorteadorFalso(false));
        pokemon.receberDano(30);
        pokemon.curar(-10);
        pokemon.curar(0);
        assertEquals(70, pokemon.getPontosDeSaudeAtuais());
    }

    // Even with a Sorteador that would always give a critical, a status
    // move must never deal damage (the category check comes before
    // any roll).
    @Test
    void movimentoDeStatusNuncaCausaDanoNemSorteiaCritico() {
        Movimento status = new RosnarMovimento();
        Pokemon atacante = new PokemonDeTeste("Atacante", Tipo.FOGO, new Atributos(100, 50, 50, 50, 50, 50), List.of(status, status), new SorteadorFalso(true));
        Pokemon defensor = criarPokemon(100, new SorteadorFalso(false));

        int dano = atacante.calcularDano(defensor, status);

        assertEquals(0, dano);
    }

    @Test
    void isDerrotadoDeveSerFalsoEnquantoHouverVida() {
        Pokemon pokemon = criarPokemon(1, new SorteadorFalso(false));
        assertFalse(pokemon.isDerrotado());
    }

    // getMovimentos() must return an immutable list. Again, the
    // list and the new move are created outside the lambda so that it
    // contains only the call that should throw the exception (list.add(...)).
    @Test
    void getMovimentosDeveSerImutavel() {
        Pokemon pokemon = criarPokemon(100, new SorteadorFalso(false));
        List<Movimento> movimentos = pokemon.getMovimentos();
        Movimento novoMovimento = new RosnarMovimento();

        assertThrows(UnsupportedOperationException.class, () -> movimentos.add(novoMovimento));
    }
}
