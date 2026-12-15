package batalha;

// Base class for status moves (Rosnar, Amnesia, and any
// other that may be created). A status move:
//   - deals no direct damage (that's why it automatically inherits type NORMAL
//     and power 0, in the constructor below);
//   - can only be used ONCE per battle (controlled by the
//     "usado" field down below);
//   - can target the user themselves (e.g., Amnesia) or the opponent
//     (e.g., Rosnar) — the alvoProprio parameter decides this.
public abstract class MovimentoStatus extends Movimento {

    // Stores whether this specific move has already been used in this battle.
    // Each Pokémon has its OWN move instance (see
    // Charmander, for example), so this control does not leak between
    // different Pokémon.
    private boolean usado = false;
    private final boolean alvoProprio;

    protected MovimentoStatus(String nome, boolean alvoProprio) {
        super(nome, 0, Tipo.NORMAL, Categoria.STATUS);
        this.alvoProprio = alvoProprio;
    }

    @Override
    public boolean isDisponivel() {
        // Can only be chosen by the Arena if it has not yet been used.
        return !usado;
    }

    @Override
    public void registrarUso() {
        this.usado = true;
    }

    @Override
    public boolean isAlvoProprio() {
        return alvoProprio;
    }
}
