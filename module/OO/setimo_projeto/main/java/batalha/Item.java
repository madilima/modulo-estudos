package batalha;

// An item belongs to a trainer (at most one at a time), can be
// used only once, and affects the active Pokémon at the start of the
// activation turn — before any attack, switch, or movement in the Arena.
public interface Item {

    // Applies the item's effect to the given Pokémon (heal, buff, etc.).
    void usarItem(Pokemon pokemon);

    // On which turn of the battle this item should be automatically
    // used by the Arena (e.g., Potion on turn 2, X Attack on turn 1).
    int getTurnoDeAcionamento();

    // Indicates whether the item has already been used (so the Arena doesn't use it again).
    boolean isUsado();
}
