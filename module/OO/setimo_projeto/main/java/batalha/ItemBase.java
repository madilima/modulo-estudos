package batalha;

// Implementação básica de Item que já resolve a parte "chata" e
// repetitiva: guardar o turno de acionamento e controlar se o item já
// foi usado. Cada item concreto (Pocao, XAtaque, XAtaqueEspecial) só
// precisa herdar daqui e implementar o efeito em usarItem().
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

    // "protected" porque só as subclasses (dentro de usarItem()) devem
    // poder marcar o item como usado — ninguém de fora precisa disso.
    protected void marcarUsado() {
        this.usado = true;
    }
}
