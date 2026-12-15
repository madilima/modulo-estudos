package batalha;

// Bulbasaur's "Amnesia" status move: increases the USER's own DEFENSE
// and SPECIAL DEFENSE by 20%, until the end of the battle.
public class AmnesiaMovimento extends MovimentoStatus {

    // 1.2 because increasing by 20% is the same as multiplying by 120%.
    private static final double FATOR_AUMENTO = 1.2;

    public AmnesiaMovimento() {
        // "true" = the target of the effect is the USER themselves, not the opponent.
        super("Amnesia", true);
    }

    @Override
    public void aplicarEfeito(Pokemon usuario, Pokemon alvo) {
        // Since isAlvoProprio() is true, the Arena will call this method
        // passing the "usuario" itself as the "alvo" — for safety,
        // we work directly on "usuario" in here.
        usuario.setDefesa((int) Math.round(usuario.getDefesa() * FATOR_AUMENTO));
        usuario.setDefesaEspecial((int) Math.round(usuario.getDefesaEspecial() * FATOR_AUMENTO));
        registrarUso();
    }
}
