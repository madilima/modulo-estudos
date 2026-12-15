package batalha;

// Charmander's "Rosnar" status move: reduces the OPPONENT's
// ATTACK by 20%, lasting until the end of the battle. Since it inherits from
// MovimentoStatus, the "once per battle" control already comes ready
// — here we only need to implement the effect itself.
public class RosnarMovimento extends MovimentoStatus {

    // 0.8 because reducing by 20% is the same as multiplying by (100% - 20%) = 80%.
    private static final double FATOR_REDUCAO = 0.8;

    public RosnarMovimento() {
        // "false" = the target of the effect is the OPPONENT, not the one using the move.
        super("Rosnar", false);
    }

    @Override
    public void aplicarEfeito(Pokemon usuario, Pokemon alvo) {
        // Here "alvo" is already the opponent (the Arena decides this based on
        // isAlvoProprio()), so we just need to reduce its attack.
        alvo.setAtaque((int) Math.round(alvo.getAtaque() * FATOR_REDUCAO));
        registrarUso();
    }
}
