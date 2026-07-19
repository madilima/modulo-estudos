package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Testes do fluxo da Arena: posicionamento, deslocamento, ordem de
// turnos, itens, trocas e fim de batalha. Cada teste monta um cenário
// mínimo (com PokemonDeTeste, totalmente controlável) para deixar bem
// claro o que está sendo verificado.
class ArenaTest {

    // Métodos auxiliares para não repetir a criação de movimentos e
    // Pokémon "genéricos" em cada teste.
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

    // p1 (posição 0) e p2 (posição 9) começam a 9 posições de distância,
    // bem fora do alcance de qualquer movimento (no máximo 3). Como
    // p1 tem velocidade < 80, ele deve se deslocar exatamente 1 posição
    // em direção a p2.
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

    // Tentar colocar p2 na posição 0 (já ocupada por p1) deve falhar, e
    // nenhum dos dois deve ter sua posição alterada como efeito colateral.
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

    // p1 tem velocidade alta (andaria até 2 posições), mas o adversário
    // está a apenas 2 posições de distância: o deslocamento deve parar
    // ANTES do adversário (1 posição), nunca ultrapassando-o.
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

    // Usa movimentos "contadores" (MovimentoContador) para provar que,
    // mesmo com dois movimentos disponíveis e alcançáveis, o Pokémon só
    // aplica UM efeito por rodada — nunca a soma dos dois.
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

    // Cenário: "primeiro" tem pouquíssima vida e defesa, então é
    // derrotado já na primeira rodada; "substituto" entra em seu lugar.
    // A segunda rodada verifica que o substituto NÃO agiu (contadores
    // continuam em 0) e nem se moveu (continua na posição em que entrou),
    // exatamente porque acabou de entrar no mapa.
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

        arena.executarRodada(); // "primeiro" é derrotado e "substituto" entra na posição inicial do time.
        assertTrue(primeiro.isDerrotado());
        assertEquals(0, arena.buscarPosicao(substituto));

        arena.executarRodada(); // rodada em que "substituto" não pode agir.
        assertEquals(0, c1.vezesUsado + c2.vezesUsado);
        assertEquals(0, arena.buscarPosicao(substituto));
    }

    // "fraco" é derrotado logo na primeira rodada; verifica que ele é
    // imediatamente removido do mapa (buscarPosicao passa a devolver -1).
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

    // t1 é CAUTELOSO e tem no time um Pokémon com vantagem de tipo
    // (Fogo) contra o adversário (Grama). Verifica que a troca
    // voluntária realmente acontece E que, na rodada da troca, nem o
    // Pokémon que saiu nem o que entrou chegam a atacar (a troca
    // consome a ação inteira da rodada).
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

    // Compara a rodada 1 (Poção ainda não foi usada, turno de
    // acionamento é 2) com a rodada 2 (Poção já cura ANTES do ataque do
    // inimigo). O valor esperado é calculado com a mesma fórmula do
    // enunciado, provando que a cura entra em ação antes do dano — se
    // fosse depois, o resultado final seria diferente.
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

        arena.executarRodada(); // turno 1: Poção (turno de acionamento 2) ainda não é usada.
        int hpAposTurno1 = alvo.getPontosDeSaudeAtuais();
        assertFalse(pocao.isUsado());
        assertEquals(100 - danoPorTurno, hpAposTurno1);

        arena.executarRodada(); // turno 2: a Poção deve curar ANTES do ataque de "inimigo".
        assertTrue(pocao.isUsado());
        int hpEsperado = Math.max(0, Math.min(100, hpAposTurno1 + 50) - danoPorTurno);
        assertEquals(hpEsperado, alvo.getPontosDeSaudeAtuais());
    }

    // Cenário simples de ponta a ponta: "fraco" tem 1 de defesa e é
    // eliminado no primeiro ataque de "forte" — batalhar() deve
    // encerrar a batalha e devolver o treinador vencedor correto.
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
