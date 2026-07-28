package batalha;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

// Represents a Pokémon trainer: has a name, an ordered team of
// Pokémon, at most one item, a personality, and knows which is its
// active Pokémon at the moment.
public class Treinador {

    private final String nome;
    private final List<Pokemon> time = new ArrayList<>();
    private final Item item; // may be null (not every trainer needs to have an item)
    private final Personalidade personalidade;
    private int indicePokemonAtivo = 0; // points to the position of the active Pokémon within "time"

    // Three constructors required by the statement, from the simplest to the most complete.

    // Only the name: no item, default IMPRUDENTE personality.
    public Treinador(String nome) {
        this(nome, null, Personalidade.IMPRUDENTE);
    }

    // Name and item: personality is still IMPRUDENTE.
    public Treinador(String nome, Item item) {
        this(nome, item, Personalidade.IMPRUDENTE);
    }

    // Name, item, and personality: the three constructors above always
    // "fall into" this one, avoiding code repetition (constructor chaining).
    public Treinador(String nome, Item item, Personalidade personalidade) {
        this.nome = nome;
        this.item = item;
        this.personalidade = personalidade;
    }

    // Adds a Pokémon to the end of the team. The first Pokémon
    // added automatically becomes the active one, since indicePokemonAtivo
    // starts at 0.
    public void adicionarAoTime(Pokemon pokemon) {
        time.add(pokemon);
    }

    // Returns the Pokémon currently on the field for this trainer, or null
    // if the index is out of the team's bounds (for example, an empty team).
    public Pokemon getPokemonAtual() {
        if (indicePokemonAtivo < 0 || indicePokemonAtivo >= time.size()) {
            return null;
        }
        return time.get(indicePokemonAtivo);
    }

    // True when ALL of the team's Pokémon have been defeated —
    // the trainer's defeat condition (and, in the Arena, the end-of-battle condition).
    public boolean perdeu() {
        return !time.isEmpty() && time.stream().allMatch(Pokemon::isDerrotado);
    }

    public String getNome() {
        return nome;
    }

    public Item getItem() {
        return item;
    }

    public Personalidade getPersonalidade() {
        return personalidade;
    }

    // List.copyOf returns an immutable copy: the caller can see the team,
    // but cannot change it from outside the Treinador's methods.
    public List<Pokemon> getTime() {
        return List.copyOf(time);
    }

    // Called by the Arena when the active Pokémon is defeated: advances to
    // the next LIVING Pokémon in the team (skipping the ones already
    // defeated) and returns the new active one, or null if none is left.
    // Package-private: only the Arena should call this, it is not part of the
    // Treinador's "public API" required by the statement.
    Pokemon avancarParaProximoPokemon() {
        indicePokemonAtivo++;
        while (indicePokemonAtivo < time.size() && time.get(indicePokemonAtivo).isDerrotado()) {
            indicePokemonAtivo++;
        }
        return getPokemonAtual();
    }

    // Switches the active Pokémon to the given one (used in the voluntary
    // switches that the Arena decides, according to the personality).
    // If the Pokémon was not on the team for some reason, it is added.
    void trocarPokemonAtivo(Pokemon novo) {
        int indice = time.indexOf(novo);
        if (indice == -1) {
            time.add(novo);
            indice = time.size() - 1;
        }
        this.indicePokemonAtivo = indice;
    }

    // Used by the CAUTELOSO personality: looks, among the team's Pokémon
    // that are NOT the active one and have not yet been defeated, for one whose
    // type has an advantage (multiplier > 1.0) against the given
    // opponent's type. Note that here we use the SAME
    // MatrizEfetividade as the damage calculation — we do not invent a new
    // rule just for switches.
    Optional<Pokemon> buscarPokemonComVantagem(Pokemon adversario) {
        Pokemon atual = getPokemonAtual();
        return time.stream()
                .filter(p -> !p.isDerrotado())
                .filter(p -> p != atual)
                .filter(p -> MatrizEfetividade.getMultiplicador(p.getTipo(), adversario.getTipo()) > 1.0)
                .findFirst();
    }

    // equals/hashCode/toString required by the statement. Two Treinadores
    // are considered "equal" if they have the same name — the team and the
    // personality are not part of the comparison.
    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Treinador)) {
            return false;
        }
        Treinador treinador = (Treinador) o;
        return Objects.equals(nome, treinador.nome);
    }

    @Override
    public int hashCode() {
        return Objects.hash(nome);
    }

    @Override
    public String toString() {
        return "Treinador{nome='" + nome + "', personalidade=" + personalidade + '}';
    }
}
