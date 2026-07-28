package batalha;

// Increases the active Pokémon's attack by 200 points, lasting until the end
// of the battle. Triggered automatically by the Arena on turn 1.
public class XAtaque extends ItemBase {

    private static final int BONUS = 200;
    private static final int TURNO_DE_ACIONAMENTO = 1;

    public XAtaque() {
        super(TURNO_DE_ACIONAMENTO);
    }

    @Override
    public void usarItem(Pokemon pokemon) {
        pokemon.setAtaque(pokemon.getAtaque() + BONUS);
        marcarUsado();
    }
}
