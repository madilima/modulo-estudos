package batalha;

// Base class for every move (attack or status) that a Pokémon can
// use. The central idea of this project is that the Arena NEVER decides anything
// by looking at the name of a move or a Pokémon: every special
// rule (range, damage, effect, availability) lives inside the
// Movimento hierarchy itself. This way, creating a new move never
// requires touching the Arena.
public abstract class Movimento {

    private final String nome;
    private final int poder;      // between 0 and 100, as per the statement
    private final Tipo tipo;      // elemental type of the move (may differ from the Pokémon's type)
    private final Categoria categoria; // FISICO, ESPECIAL, or STATUS

    protected Movimento(String nome, int poder, Tipo tipo, Categoria categoria) {
        // Simple validation according to the statement: power always between 0 and 100.
        if (poder < 0 || poder > 100) {
            throw new IllegalArgumentException("Power must be between 0 and 100");
        }
        this.nome = nome;
        this.poder = poder;
        this.tipo = tipo;
        this.categoria = categoria;
    }

    public String getNome() {
        return nome;
    }

    public int getPoder() {
        return poder;
    }

    public Tipo getTipo() {
        return tipo;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    // Range of the move, in number of positions on the arena.
    // Statement rule: FISICO reaches 1 position; ESPECIAL and STATUS
    // reach up to 3 positions.
    public int getAlcance() {
        return categoria == Categoria.FISICO ? 1 : 3;
    }

    // Says whether the move can still be used in this battle.
    // By default it always can (damage moves have no usage limit);
    // MovimentoStatus overrides this to allow single use.
    public boolean isDisponivel() {
        return true;
    }

    // Marks the move as "already used". No effect for most
    // moves; it only matters for single-use status ones.
    public void registrarUso() {
        // Default empty implementation: most moves have no usage limit.
    }

    // Says whether the effect should be applied to the USER themselves (e.g., Amnesia,
    // which buffs the user) or to the opponent (the default, used by attacks
    // and by moves like Rosnar).
    public boolean isAlvoProprio() {
        return false;
    }

    // Actually applies the move's effect: deals damage (delegating to
    // Pokemon.calcularDano) or changes attributes, depending on the subclass.
    public abstract void aplicarEfeito(Pokemon usuario, Pokemon alvo);
}
