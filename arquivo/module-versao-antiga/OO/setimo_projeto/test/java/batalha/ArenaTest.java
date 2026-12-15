package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Tests of the Arena flow: positioning, movement, turn order,
// items, switches, and end of battle. Each test sets up a
// minimal scenario (with PokemonDeTeste, fully controllable) to make
// clear what is being verified.
class ArenaTest {

    // Helper methods to avoid repeating the creation of moves and
    // "generic" Pokémon in each test.
    private Movimento movimentoFisico(String nome, int poder) {
        return new MovimentoDano(nome, poder, Tipo.NORMAL, Categoria.FISICO);
    }

    private Movimento movimentoEspecial(String nome, int poder) {
        return new MovimentoDano(nome, poder, Tipo.NORMAL, Categoria.ESPECIAL);
    }

    private Pokemon criarPokemon(String nome, int velocidade, Sorteador sorteador) {
        Movimento fisico = movimentoFisico("Golpe", 40);
        Movimento especial = movimentoEspecial("Rajada", 40);
        return new PokemonDeTeste(nome, Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, velocidade), List.of(fisico, especial), sorteador);
    }

    // p1 (position 0) and p2 (position 9) start 9 positions apart,
    // well out of the range of any move (at most 3). Since
    // p1 has speed < 80, it must move exactly 1 position
    // toward p2.
    @Test
    void deveMoverPokemonEmDirecaoAoAdversarioForaDoAlcance() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Pokemon p1 = criarPokemon("P1", 50, sorteador);
        Pokemon p2 = criarPokemon("P2", 50, sorteador);
        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(p1);
        t2.adicionarAoTime(p2);

        Arena arena = new Arena(t1, t2, sorteador);
        arena.moverEmDirecaoAoAdversario(p1, p2);

        assertEquals(1, arena.buscarPosicao(p1));
    }

    // Trying to place p2 at position 0 (already occupied by p1) must fail, and
    // neither of the two should have its position changed as a side effect.
    @Test
    void deveImpedirDoisPokemonNaMesmaPosicao() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Pokemon p1 = criarPokemon("P1", 50, sorteador);
        Pokemon p2 = criarPokemon("P2", 50, sorteador);
        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(p1);
        t2.adicionarAoTime(p2);

        Arena arena = new Arena(t1, t2, sorteador);
        boolean sucesso = arena.colocarNaPosicao(p2, 0);

        assertFalse(sucesso);
        assertEquals(0, arena.buscarPosicao(p1));
        assertEquals(9, arena.buscarPosicao(p2));
    }

    // p1 has high speed (it would move up to 2 positions), but the opponent
    // is only 2 positions away: the movement must stop
    // BEFORE the opponent (1 position), never passing it.
    @Test
    void deveImpedirPokemonDeUltrapassarAdversario() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Pokemon p1 = criarPokemon("P1", 200, sorteador);
        Pokemon p2 = criarPokemon("P2", 50, sorteador);
        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(p1);
        t2.adicionarAoTime(p2);

        Arena arena = new Arena(t1, t2, sorteador);
        arena.moverPokemon(p2, 2);
        arena.moverEmDirecaoAoAdversario(p1, p2);

        assertEquals(1, arena.buscarPosicao(p1));
    }

    // Uses "counter" moves (MovimentoContador) to prove that,
    // even with two available and reachable moves, the Pokémon only
    // applies ONE effect per round — never the sum of the two.
    @Test
    void devePermitirApenasUmaAcaoPorPokemonNaRodada() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        MovimentoContador m1 = new MovimentoContador("C1", 40, Tipo.NORMAL, Categoria.FISICO);
        MovimentoContador m2 = new MovimentoContador("C2", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        Pokemon p1 = new PokemonDeTeste("P1", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 100), List.of(m1, m2), sorteador);
        Pokemon p2 = criarPokemon("P2", 50, sorteador);
        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(p1);
        t2.adicionarAoTime(p2);

        Arena arena = new Arena(t1, t2, sorteador);
        arena.moverPokemon(p1, 4);
        arena.moverPokemon(p2, 5);

        arena.executarRodada();

        assertEquals(1, m1.vezesUsado + m2.vezesUsado);
    }

    // Scenario: "primeiro" has very little health and defense, so it is
    // defeated in the very first round; "substituto" enters in its place.
    // The second round verifies that the substitute did NOT act (counters
    // remain at 0) nor moved (it stays at the position where it entered),
    // exactly because it just entered the map.
    @Test
    void deveImpedirPokemonRecemInseridoDeAgirNaMesmaRodada() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento golpeLetal = movimentoFisico("GolpeLetal", 40);
        Pokemon primeiro = new PokemonDeTeste("Primeiro", Tipo.NORMAL, new Atributos(10, 50, 1, 50, 1, 50), List.of(golpeLetal, golpeLetal), sorteador);
        MovimentoContador c1 = new MovimentoContador("C1", 40, Tipo.NORMAL, Categoria.FISICO);
        MovimentoContador c2 = new MovimentoContador("C2", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        Pokemon substituto = new PokemonDeTeste("Substituto", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(c1, c2), sorteador);
        Pokemon adversario = new PokemonDeTeste("Adversario", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(golpeLetal, golpeLetal), sorteador);

        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(primeiro);
        t1.adicionarAoTime(substituto);
        t2.adicionarAoTime(adversario);

        Arena arena = new Arena(t1, t2, sorteador);
        arena.moverPokemon(primeiro, 4);
        arena.moverPokemon(adversario, 5);

        arena.executarRodada(); // "primeiro" is defeated and "substituto" enters at the team's starting position.
        assertTrue(primeiro.isDerrotado());
        assertEquals(0, arena.buscarPosicao(substituto));

        arena.executarRodada(); // the round in which "substituto" cannot act.
        assertEquals(0, c1.vezesUsado + c2.vezesUsado);
        assertEquals(0, arena.buscarPosicao(substituto));
    }

    // "fraco" is defeated right in the first round; verifies that it is
    // immediately removed from the map (buscarPosicao now returns -1).
    @Test
    void deveRemoverPokemonDerrotadoDoMapa() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento golpeLetal = movimentoFisico("GolpeLetal", 100);
        Pokemon fraco = new PokemonDeTeste("Fraco", Tipo.NORMAL, new Atributos(5, 10, 1, 10, 1, 50), List.of(golpeLetal, golpeLetal), sorteador);
        Pokemon forte = new PokemonDeTeste("Forte", Tipo.NORMAL, new Atributos(100, 100, 50, 100, 50, 50), List.of(golpeLetal, golpeLetal), sorteador);
        Treinador t1 = new Treinador("T1");
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(fraco);
        t2.adicionarAoTime(forte);

        Arena arena = new Arena(t1, t2, sorteador);
        arena.moverPokemon(fraco, 4);
        arena.moverPokemon(forte, 5);

        arena.executarRodada();

        assertTrue(fraco.isDerrotado());
        assertEquals(-1, arena.buscarPosicao(fraco));
    }

    // t1 is CAUTELOSO and has in its team a Pokémon with a type advantage
    // (Fire) against the opponent (Grass). Verifies that the voluntary
    // switch really happens AND that, in the switch round, neither the
    // Pokémon that left nor the one that entered gets to attack (the switch
    // consumes the entire round's action).
    @Test
    void deveConsumirAcaoAoTrocarPokemon() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        MovimentoContador c1 = new MovimentoContador("C1", 40, Tipo.NORMAL, Categoria.FISICO);
        MovimentoContador c2 = new MovimentoContador("C2", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        Pokemon ativoOriginal = new PokemonDeTeste("Original", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(c1, c2), sorteador);

        MovimentoContador c3 = new MovimentoContador("C3", 40, Tipo.FOGO, Categoria.ESPECIAL);
        MovimentoContador c4 = new MovimentoContador("C4", 40, Tipo.FOGO, Categoria.FISICO);
        Pokemon vantajoso = new PokemonDeTeste("Vantajoso", Tipo.FOGO, new Atributos(100, 50, 50, 50, 50, 50), List.of(c3, c4), sorteador);

        Pokemon adversario = new PokemonDeTeste("Adversario", Tipo.GRAMA, new Atributos(100, 50, 50, 50, 50, 50), List.of(movimentoFisico("Golpe", 40), movimentoEspecial("Rajada", 40)), sorteador);

        Treinador t1 = new Treinador("T1", null, Personalidade.CAUTELOSO);
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(ativoOriginal);
        t1.adicionarAoTime(vantajoso);
        t2.adicionarAoTime(adversario);

        Arena arena = new Arena(t1, t2, sorteador);
        arena.moverPokemon(ativoOriginal, 4);
        arena.moverPokemon(adversario, 5);

        arena.executarRodada();

        assertEquals(vantajoso, t1.getPokemonAtual());
        assertEquals(4, arena.buscarPosicao(vantajoso));
        assertEquals(0, c1.vezesUsado + c2.vezesUsado);
        assertEquals(0, c3.vezesUsado + c4.vezesUsado);
    }

    // Compares round 1 (Potion not yet used, activation turn
    // is 2) with round 2 (Potion heals BEFORE the enemy's
    // attack). The expected value is computed with the same formula from the
    // statement, proving that the healing takes effect before the damage — if
    // it were after, the final result would be different.
    @Test
    void deveUsarItemAntesDasAcoesDaRodada() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento golpe = movimentoFisico("Golpe", 40);
        Pokemon alvo = new PokemonDeTeste("Alvo", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(golpe, golpe), sorteador);
        Pokemon inimigo = new PokemonDeTeste("Inimigo", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(golpe, golpe), sorteador);

        Item pocao = new Pocao();
        Treinador t1 = new Treinador("T1", pocao);
        Treinador t2 = new Treinador("T2");
        t1.adicionarAoTime(alvo);
        t2.adicionarAoTime(inimigo);

        Arena arena = new Arena(t1, t2, sorteador);
        arena.moverPokemon(alvo, 4);
        arena.moverPokemon(inimigo, 5);

        int danoPorTurno = (int) Math.ceil(0.5 * golpe.getPoder()
                * MatrizEfetividade.getMultiplicador(golpe.getTipo(), alvo.getTipo())
                * inimigo.getAtaque() / alvo.getDefesa());

        arena.executarRodada(); // turn 1: the Potion (activation turn 2) is not yet used.
        int hpAposTurno1 = alvo.getPontosDeSaudeAtuais();
        assertFalse(pocao.isUsado());
        assertEquals(100 - danoPorTurno, hpAposTurno1);

        arena.executarRodada(); // turn 2: the Potion must heal BEFORE the "inimigo" attack.
        assertTrue(pocao.isUsado());
        int hpEsperado = Math.max(0, Math.min(100, hpAposTurno1 + 50) - danoPorTurno);
        assertEquals(hpEsperado, alvo.getPontosDeSaudeAtuais());
    }

    // Simple end-to-end scenario: "fraco" has 1 defense and is
    // eliminated in the first attack from "forte" — batalhar() must
    // end the battle and return the correct winning trainer.
    @Test
    void deveEncerrarBatalhaRetornandoTreinadorVencedor() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento golpeLetal = movimentoFisico("GolpeLetal", 100);
        Pokemon fraco = new PokemonDeTeste("Fraco", Tipo.NORMAL, new Atributos(10, 10, 1, 10, 1, 30), List.of(golpeLetal, golpeLetal), sorteador);
        Pokemon forte = new PokemonDeTeste("Forte", Tipo.NORMAL, new Atributos(100, 100, 50, 100, 50, 100), List.of(golpeLetal, golpeLetal), sorteador);
        Treinador perdedor = new Treinador("Perdedor");
        Treinador vencedorEsperado = new Treinador("Vencedor");
        perdedor.adicionarAoTime(fraco);
        vencedorEsperado.adicionarAoTime(forte);

        Arena arena = new Arena(perdedor, vencedorEsperado, sorteador);
        arena.moverPokemon(fraco, 4);
        arena.moverPokemon(forte, 5);

        Treinador vencedor = arena.batalhar();

        assertEquals(vencedorEsperado, vencedor);
        assertTrue(perdedor.perdeu());
    }
}
