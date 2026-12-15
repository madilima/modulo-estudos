package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Testes da classe base Pokemon: vida (limites mínimo/máximo), validação
// de movimentos mínimos, e o fato de status nunca causar dano.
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

    // O construtor deve rejeitar Pokémon com menos de 2 movimentos.
    // Os argumentos são montados FORA do lambda, de forma que ele
    // contenha uma única chamada capaz de lançar exceção (o construtor
    // de PokemonDeTeste) — assim, se alguma outra chamada lançasse uma
    // exceção por acidente, o teste não "passaria" por engano.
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

    // Mesmo com um Sorteador que sempre daria crítico, um movimento de
    // status nunca deve causar dano (a checagem de categoria vem antes
    // de qualquer sorteio).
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

    // getMovimentos() deve devolver uma lista imutável. Novamente, a
    // lista e o novo movimento são criados fora do lambda para que ele
    // contenha só a chamada que deve lançar a exceção (list.add(...)).
    @Test
    void getMovimentosDeveSerImutavel() {
        Pokemon pokemon = criarPokemon(100, new SorteadorFalso(false));
        List<Movimento> movimentos = pokemon.getMovimentos();
        Movimento novoMovimento = new RosnarMovimento();

        assertThrows(UnsupportedOperationException.class, () -> movimentos.add(novoMovimento));
    }
}
