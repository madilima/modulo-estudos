package batalha;

// Basic Item implementation that already handles the "boring" and
// repetitive part: storing the activation turn and controlling whether the item has
// already been used. Each concrete item (Pocao, XAtaque, XAtaqueEspecial) only
// needs to inherit from here and implement the effect in usarItem().
public abstract class ItemBase implements Item {

    private final int turnoDeAcionamento;
    private boolean usado = false;

    protected ItemBase(int turnoDeAcionamento) {
        this.turnoDeAcionamento = turnoDeAcionamento;
    }

    @Override
    public int getTurnoDeAcionamento() {
        return turnoDeAcionamento;
    }

    @Override
    public boolean isUsado() {
        return usado;
    }

    // "protected" because only the subclasses (inside usarItem()) should
    // be able to mark the item as used — no one from the outside needs this.
    protected void marcarUsado() {
        this.usado = true;
    }
}
