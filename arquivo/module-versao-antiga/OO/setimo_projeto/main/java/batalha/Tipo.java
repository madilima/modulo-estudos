package batalha;

// Simple enum with the elemental types used in the exercise.
// Each Pokémon has a Tipo, and each Movimento also has its own Tipo
// (the move's type may differ from the type of whoever uses it).
// To add a new type (e.g., VENENO), just include the constant here
// and register its multipliers in MatrizEfetividade — no other
// class needs to be changed.
public enum Tipo {
    FOGO,
    AGUA,
    GRAMA,
    ELETRICO,
    NORMAL
}
