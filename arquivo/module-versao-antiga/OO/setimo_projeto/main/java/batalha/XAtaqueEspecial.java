package batalha;

// Same as XAtaque, but increases the SPECIAL ATTACK instead of the physical
// attack. Also triggered on turn 1.
public class XAtaqueEspecial extends ItemBase {

    private static final int BONUS = 200;
    private static final int TURNO_DE_ACIONAMENTO = 1;

    public XAtaqueEspecial() {
        super(TURNO_DE_ACIONAMENTO);
    }

    @Override
    public void usarItem(Pokemon pokemon) {
        pokemon.setAtaqueEspecial(pokemon.getAtaqueEspecial() + BONUS);
        marcarUsado();
    }
}
