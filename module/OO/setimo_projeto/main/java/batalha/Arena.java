package batalha;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

// The Arena is the battle's "referee": it maintains the 10-position map, knows
// the turn order, and decides the flow of each round. But it NEVER
// decides the damage value, the type effectiveness, or which move
// to choose based on a Pokémon's name — those rules already come
// ready from Pokemon, MatrizEfetividade, and Personalidade. The Arena only
// ORCHESTRATES them, in the right order.
public class Arena {

    public static final int TAMANHO_MAPA = 10;

    // Represents the arena's "floor": each position of the array is either empty
    // (null) or has a Pokémon on it.
    private final Pokemon[] mapa = new Pokemon[TAMANHO_MAPA];
    private final Treinador treinador1;
    private final Treinador treinador2;
    private final Sorteador sorteador;
    private int turnoAtual = 0;

    // Pokémon that just entered the map because of a defeat, and
    // therefore CANNOT act in the round they entered (statement
    // rule). A Pokémon stays in this set only until the next time
    // the round is recorded — after that, it acts normally again.
    private final Set<Pokemon> recemInseridos = new HashSet<>();

    // Stores in which turn each trainer made their last voluntary
    // switch, so the CAUTELOSO one respects the limit of "one switch
    // every five turns".
    private final Map<Treinador, Integer> ultimaTrocaVoluntaria = new HashMap<>();

    // "Production" constructor: uses real randomness.
    public Arena(Treinador treinador1, Treinador treinador2) {
        this(treinador1, treinador2, new SorteadorAleatorio());
    }

    // "Testable" constructor: allows injecting a controlled Sorteador,
    // essential for writing deterministic test scenarios.
    public Arena(Treinador treinador1, Treinador treinador2, Sorteador sorteador) {
        this.treinador1 = treinador1;
        this.treinador2 = treinador2;
        this.sorteador = sorteador;
        posicionarInicial();
    }

    // Statement rule: the first trainer's Pokémon enters at
    // position 0 (and advances to the right); the second's enters at
    // position 9 (and advances to the left).
    private void posicionarInicial() {
        // Propagates the Arena's Sorteador to ALL Pokémon of both
        // teams (including the ones still on the bench). This ensures
        // that, if someone builds the Arena with a controlled Sorteador
        // (for deterministic tests), that control really applies
        // to the damage calculation of any Pokémon that enters
        // the field — even concrete Pokémon like Charmander, which by
        // default come with their own SorteadorAleatorio.
        aplicarSorteadorATodoOTime(treinador1);
        aplicarSorteadorATodoOTime(treinador2);
        Pokemon pokemon1 = treinador1.getPokemonAtual();
        Pokemon pokemon2 = treinador2.getPokemonAtual();
        if (pokemon1 != null) {
            mapa[0] = pokemon1;
        }
        if (pokemon2 != null) {
            mapa[9] = pokemon2;
        }
    }

    private void aplicarSorteadorATodoOTime(Treinador treinador) {
        for (Pokemon pokemon : treinador.getTime()) {
            pokemon.setSorteador(sorteador);
        }
    }

    // Returns which Pokémon is at a position (or null if it is empty).
    public Pokemon buscarPosicao(int posicao) {
        validarPosicao(posicao);
        return mapa[posicao];
    }

    // Overload: given a Pokémon, returns which position it is at, or
    // -1 if it is not on the map (for example, already defeated and removed).
    public int buscarPosicao(Pokemon pokemon) {
        for (int i = 0; i < TAMANHO_MAPA; i++) {
            if (mapa[i] == pokemon) {
                return i;
            }
        }
        return -1;
    }

    // Builds the textual representation of the map required by the statement, like
    // "|C| | | | | | | | |S|", using the first letter of each
    // present Pokémon's name (or a blank space for empty positions).
    public String exibirMapa() {
        StringBuilder sb = new StringBuilder();
        for (Pokemon pokemon : mapa) {
            sb.append('|').append(pokemon == null ? " " : String.valueOf(pokemon.getNome().charAt(0)));
        }
        sb.append('|');
        return sb.toString();
    }

    // Places a Pokémon at a free position, removing it from where it
    // was before (if it was somewhere). If the position is already
    // occupied by ANOTHER Pokémon, it does nothing and returns false — this is
    // what prevents two Pokémon from occupying the same position.
    public boolean colocarNaPosicao(Pokemon pokemon, int posicao) {
        validarPosicao(posicao);
        if (mapa[posicao] != null && mapa[posicao] != pokemon) {
            return false;
        }
        int posicaoAntiga = buscarPosicao(pokemon);
        if (posicaoAntiga != -1) {
            mapa[posicaoAntiga] = null;
        }
        mapa[posicao] = pokemon;
        return true;
    }

    // Moves a Pokémon already present on the map directly to a destination
    // position (used internally and also by the tests, to set up
    // specific scenarios).
    public boolean moverPokemon(Pokemon pokemon, int destino) {
        validarPosicao(destino);
        int origem = buscarPosicao(pokemon);
        if (origem == -1) {
            return false;
        }
        if (mapa[destino] != null && mapa[destino] != pokemon) {
            return false;
        }
        mapa[origem] = null;
        mapa[destino] = pokemon;
        return true;
    }

    // Implements the statement's movement rule: the Pokémon moves
    // toward the opponent, 1 position if its speed is less than
    // 80, or up to 2 positions if it is greater than or equal to 80 — but it can never
    // pass the opponent nor enter an already-occupied position.
    public void moverEmDirecaoAoAdversario(Pokemon pokemon, Pokemon adversario) {
        int posicaoAtual = buscarPosicao(pokemon);
        int posicaoAdversario = buscarPosicao(adversario);
        if (posicaoAtual == -1 || posicaoAdversario == -1) {
            return;
        }
        // Integer.compare returns -1, 0, or 1: it is the "direction" of the movement
        // (to the right or to the left).
        int direcao = Integer.compare(posicaoAdversario, posicaoAtual);
        if (direcao == 0) {
            return; // already at the same position as the opponent (should not happen)
        }
        int passosMaximos = pokemon.getVelocidade() >= 80 ? 2 : 1;
        int posicaoFinal = posicaoAtual;
        // Moves step by step, stopping as soon as it finds an obstacle:
        // end of the map, the opponent itself, or another Pokémon in the way.
        for (int passo = 0; passo < passosMaximos; passo++) {
            int proximaPosicao = posicaoFinal + direcao;
            if (proximaPosicao < 0 || proximaPosicao >= TAMANHO_MAPA) {
                break; // cannot leave the arena's bounds
            }
            if (proximaPosicao == posicaoAdversario) {
                break; // cannot pass (nor occupy the opponent's position)
            }
            if (mapa[proximaPosicao] != null) {
                break; // position already occupied by another Pokémon
            }
            posicaoFinal = proximaPosicao;
        }
        if (posicaoFinal != posicaoAtual) {
            mapa[posicaoAtual] = null;
            mapa[posicaoFinal] = pokemon;
        }
    }

    public int getTurnoAtual() {
        return turnoAtual;
    }

    // Runs the entire battle, round by round, until one of the two
    // trainers has all their Pokémon defeated. It is the method the
    // statement asks for as the battle's entry point.
    public Treinador batalhar() {
        while (!treinador1.perdeu() && !treinador2.perdeu()) {
            executarRodada();
        }
        return treinador1.perdeu() ? treinador2 : treinador1;
    }

    // Runs ONE complete round, following exactly the statement's flow:
    //   1) record the active Pokémon that are able to act;
    //   2) use the items whose activation turn has arrived;
    //   3) decide any voluntary switches;
    //   4) define the action order by speed;
    //   5) execute one action for each recorded Pokémon, if still alive;
    //   6) remove the defeated ones and insert the substitutes;
    //   7) the victory check happens in batalhar(), in the outer loop.
    public void executarRodada() {
        turnoAtual++;

        List<Pokemon> ativos = registrarAtivosAptos();
        usarItens();
        decidirTrocasVoluntarias(ativos);

        // Sorts from fastest to slowest. Since the "ativos" list
        // was built putting treinador1's Pokémon before
        // treinador2's (see registrarAtivosAptos), and List.sort is stable,
        // in case of a speed tie the one provided first in the
        // Arena constructor acts first — exactly as the statement requires.
        ativos.sort(Comparator.comparingInt(Pokemon::getVelocidade).reversed());

        Set<Pokemon> jaAgiram = new HashSet<>();
        for (Pokemon pokemon : ativos) {
            // A Pokémon may have been defeated BEFORE its turn arrived
            // (by another Pokémon that acted before it in the same round) —
            // in that case, it simply loses its action.
            if (pokemon.isDerrotado() || jaAgiram.contains(pokemon)) {
                continue;
            }
            Treinador dono = obterTreinador(pokemon);
            Treinador treinadorAdversario = (dono == treinador1) ? treinador2 : treinador1;
            Pokemon adversario = treinadorAdversario.getPokemonAtual();
            // Marks it as "already acted" BEFORE executing the action, ensuring
            // that it never acts twice in the same round even if
            // something triggers this loop again for it.
            jaAgiram.add(pokemon);
            if (adversario == null || adversario.isDerrotado()) {
                continue;
            }
            executarAcao(pokemon, adversario, dono);
        }

        removerDerrotadosEInserirSubstitutos();
    }

    // Step 1 of the flow: builds the list of Pokémon that can act this
    // round. A Pokémon is left out if: it does not exist, has already been defeated,
    // or just entered the map through substitution (recemInseridos).
    // Note that, when finding a recently-inserted one, we REMOVE it from the
    // set here — this way it is only left out of this round, being able to
    // act normally from the next one on.
    private List<Pokemon> registrarAtivosAptos() {
        List<Pokemon> ativos = new ArrayList<>();
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Pokemon atual = treinador.getPokemonAtual();
            if (atual == null || atual.isDerrotado()) {
                continue;
            }
            if (recemInseridos.remove(atual)) {
                continue;
            }
            ativos.add(atual);
        }
        return ativos;
    }

    // Step 2 of the flow: for each trainer, if they have an item not yet
    // used and its activation turn is exactly the current turn,
    // the item is applied to the active Pokémon NOW — before
    // any switch, movement, or attack this round.
    private void usarItens() {
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Item item = treinador.getItem();
            Pokemon pokemonAtual = treinador.getPokemonAtual();
            if (item != null && !item.isUsado() && pokemonAtual != null && !pokemonAtual.isDerrotado()
                    && item.getTurnoDeAcionamento() == turnoAtual) {
                item.usarItem(pokemonAtual);
            }
        }
    }

    // Step 3 of the flow: for each trainer whose active Pokémon is still
    // able to act this round, asks its Personalidade whether it
    // CAN switch voluntarily now and, if so, looks (via
    // Treinador.buscarPokemonComVantagem) for a substitute with a type
    // advantage against the current opponent.
    private void decidirTrocasVoluntarias(List<Pokemon> ativos) {
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Pokemon atual = treinador.getPokemonAtual();
            if (atual == null || !ativos.contains(atual)) {
                continue;
            }
            Treinador treinadorAdversario = (treinador == treinador1) ? treinador2 : treinador1;
            Pokemon pokemonAdversario = treinadorAdversario.getPokemonAtual();
            if (pokemonAdversario == null) {
                continue;
            }
            int ultimaTroca = ultimaTrocaVoluntaria.getOrDefault(treinador, -100);
            if (!treinador.getPersonalidade().podeTrocarVoluntariamente(turnoAtual, ultimaTroca)) {
                continue;
            }
            Optional<Pokemon> substituto = treinador.buscarPokemonComVantagem(pokemonAdversario);
            if (substituto.isEmpty()) {
                continue;
            }
            // Completes the switch: the substitute takes the SAME position as the
            // previous Pokémon (statement rule).
            int posicaoAtual = buscarPosicao(atual);
            treinador.trocarPokemonAtivo(substituto.get());
            if (posicaoAtual != -1) {
                mapa[posicaoAtual] = null;
                colocarNaPosicao(treinador.getPokemonAtual(), posicaoAtual);
            }
            // The switch CONSUMES the round's action: we remove the old
            // Pokémon from the "ativos" list (so it will not attack), and
            // the substitute was never in that list (it was built before
            // the switch), so it does not act in this same round either —
            // exactly as the statement requires.
            ativos.remove(atual);
            ultimaTrocaVoluntaria.put(treinador, turnoAtual);
        }
    }

    // Executes ONE Pokémon's action: first it tries to attack; if no
    // move reaches the opponent, it moves toward it.
    private void executarAcao(Pokemon pokemon, Pokemon adversario, Treinador dono) {
        int posicaoPokemon = buscarPosicao(pokemon);
        int posicaoAdversario = buscarPosicao(adversario);
        if (posicaoPokemon == -1 || posicaoAdversario == -1) {
            return;
        }
        int distancia = Math.abs(posicaoPokemon - posicaoAdversario);

        // Filters the moves that: are still available (for
        // single-use status) AND have enough range for this
        // distance (moves with a self target always "reach",
        // since the target is the user itself).
        List<Movimento> alcancaveis = pokemon.getMovimentos().stream()
                .filter(Movimento::isDisponivel)
                .filter(m -> m.isAlvoProprio() || m.getAlcance() >= distancia)
                .toList();

        if (!alcancaveis.isEmpty()) {
            // If there is more than one reachable move, the one who decides
            // which to use is the trainer's Personalidade — the Arena does not
            // know (nor needs to know) which is the "best" choice.
            Movimento escolhido = dono.getPersonalidade().escolherMovimento(alcancaveis, pokemon, adversario);
            Pokemon alvo = escolhido.isAlvoProprio() ? pokemon : adversario;
            escolhido.aplicarEfeito(pokemon, alvo);
        } else {
            // No move reaches: instead of attacking, the Pokémon moves.
            moverEmDirecaoAoAdversario(pokemon, adversario);
        }
    }

    // Step 6 of the flow: for each trainer whose active Pokémon was
    // defeated during this round, removes it from the map and calls the next
    // living Pokémon of the team, placing it at the starting position of its side
    // (0 for treinador1, 9 for treinador2) or, if it is already
    // occupied, at the first free position toward the center.
    private void removerDerrotadosEInserirSubstitutos() {
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Pokemon atual = treinador.getPokemonAtual();
            if (atual == null || !atual.isDerrotado()) {
                continue;
            }
            int posicao = buscarPosicao(atual);
            if (posicao != -1) {
                mapa[posicao] = null; // removes the defeated one from the map immediately
            }
            Pokemon proximo = treinador.avancarParaProximoPokemon();
            if (proximo == null) {
                continue; // trainer has no more living Pokémon (lost the battle)
            }
            int posicaoInicial = (treinador == treinador1) ? 0 : 9;
            int direcao = (treinador == treinador1) ? 1 : -1;
            int posicaoLivre = encontrarPrimeiraLivre(posicaoInicial, direcao);
            if (posicaoLivre != -1) {
                mapa[posicaoLivre] = proximo;
                // Marks the substitute so that it CANNOT act on the
                // next time the round is recorded (the round in
                // which it just entered).
                recemInseridos.add(proximo);
            }
        }
    }

    // Walks from "inicio" in the given direction until finding an
    // empty position on the map (used to insert a substitute Pokémon
    // when the team's starting position is already occupied).
    private int encontrarPrimeiraLivre(int inicio, int direcao) {
        int posicao = inicio;
        while (posicao >= 0 && posicao < TAMANHO_MAPA) {
            if (mapa[posicao] == null) {
                return posicao;
            }
            posicao += direcao;
        }
        return -1;
    }

    // Finds out which trainer a given Pokémon belongs to,
    // comparing with who is active at the moment in each one.
    private Treinador obterTreinador(Pokemon pokemon) {
        return treinador1.getPokemonAtual() == pokemon ? treinador1 : treinador2;
    }

    private void validarPosicao(int posicao) {
        if (posicao < 0 || posicao >= TAMANHO_MAPA) {
            throw new IllegalArgumentException("Invalid position: " + posicao);
        }
    }
}
