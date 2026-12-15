package batalha;

// Heals 50 health points of the active Pokémon (without exceeding the initial health,
// since that is guaranteed by the Pokemon.curar() method). Triggered
// automatically by the Arena on turn 2 of the battle.
public class Pocao extends ItemBase {

    private static final int CURA = 50;
    private static final int TURNO_DE_ACIONAMENTO = 2;

    public Pocao() {
        super(TURNO_DE_ACIONAMENTO);
    }

    @Override
    public void usarItem(Pokemon pokemon) {
        pokemon.curar(CURA);
        marcarUsado();
    }
}
