package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Testes extras de cobertura: exibirMapa(), busca de posição para
// Pokémon fora do mapa, e o comportamento de cada Personalidade na
// escolha de movimento / decisão de troca.
class ArenaMapaTest {

    private Pokemon criarPokemon(String nome, int velocidade, List<Movimento> movimentos, Sorteador sorteador) {
        return new PokemonDeTeste(nome, Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, velocidade), movimentos, sorteador);
    }

    // Confere o formato exato do enunciado: "|C| | | | | | | | |S|".
    @Test
    void exibirMapaDeveMostrarInicialDoNomeNasPosicoesOcupadas() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento m1 = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        Movimento m2 = new MovimentoDano("Rajada", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        Pokemon charmander = criarPokemon("Charmander", 65, List.of(m1, m2), sorteador);
        Pokemon squirtle = criarPokemon("Squirtle", 43, List.of(m1, m2), sorteador);

        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(charmander);
        t2.adicionarAoTime(squirtle);

        Arena arena = new Arena(t1, t2, sorteador);
        String mapa = arena.exibirMapa();

        assertEquals("|C| | | | | | | | |S|", mapa);
    }

    @Test
    void buscarPosicaoDevoRetornarMenosUmParaPokemonForaDoMapa() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento m1 = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        Movimento m2 = new MovimentoDano("Rajada", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        Pokemon dentro = criarPokemon("Dentro", 50, List.of(m1, m2), sorteador);
        Pokemon fora = criarPokemon("Fora", 50, List.of(m1, m2), sorteador);

        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(dentro);
        t2.adicionarAoTime(criarPokemon("Adversario", 50, List.of(m1, m2), sorteador));

        Arena arena = new Arena(t1, t2, sorteador);

        assertEquals(-1, arena.buscarPosicao(fora));
    }

    // ESTRATEGISTA deve preferir o movimento de status (Amnesia) sobre o
    // de dano (Golpe), enquanto o status ainda estiver disponível.
    @Test
    void estrategistaDeveUsarMovimentoDeStatusAntesDeMovimentoDeDanoQuandoDisponivel() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento golpe = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        Movimento amnesia = new AmnesiaMovimento();
        Pokemon pokemon = criarPokemon("Estrategista", 50, List.of(golpe, amnesia), sorteador);
        Pokemon adversario = criarPokemon("Adversario", 50, List.of(golpe, golpe), sorteador);

        Movimento escolhido = Personalidade.ESTRATEGISTA.escolherMovimento(List.of(golpe, amnesia), pokemon, adversario);

        assertEquals(amnesia, escolhido);
    }

    // IMPRUDENTE deve escolher o movimento de MAIOR dano entre os disponíveis.
    @Test
    void imprudenteDeveEscolherMovimentoDeMaiorDano() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento fraco = new MovimentoDano("Fraco", 20, Tipo.NORMAL, Categoria.FISICO);
        Movimento forte = new MovimentoDano("Forte", 80, Tipo.NORMAL, Categoria.ESPECIAL);
        Pokemon pokemon = criarPokemon("Atacante", 50, List.of(fraco, forte), sorteador);
        Pokemon adversario = criarPokemon("Adversario", 50, List.of(fraco, forte), sorteador);

        Movimento escolhido = Personalidade.IMPRUDENTE.escolherMovimento(List.of(fraco, forte), pokemon, adversario);

        assertEquals(forte, escolhido);
    }

    // CAUTELOSO só pode trocar voluntariamente a partir do 5º turno após
    // a última troca (aqui, a "última troca" simulada é o turno 0).
    @Test
    void cautelosoNaoPodeTrocarAntesDeCincoTurnos() {
        assertTrue(!Personalidade.CAUTELOSO.podeTrocarVoluntariamente(3, 0));
        assertTrue(Personalidade.CAUTELOSO.podeTrocarVoluntariamente(5, 0));
    }

    @Test
    void imprudenteEEstrategistaNuncaTrocamVoluntariamente() {
        assertTrue(!Personalidade.IMPRUDENTE.podeTrocarVoluntariamente(100, 0));
        assertTrue(!Personalidade.ESTRATEGISTA.podeTrocarVoluntariamente(100, 0));
    }
}
