package batalha;

// Category of a Movimento. Defines WHICH damage formula will be used:
// - FISICO: uses attack against defense;
// - ESPECIAL: uses special attack against special defense;
// - STATUS: causes no damage, only changes attributes (buff/debuff).
public enum Categoria {
    FISICO,
    ESPECIAL,
    STATUS
}
