package batalha;

// Movimento de status "Rosnar" do Charmander: reduz o ATAQUE do
// ADVERSÁRIO em 20%, valendo até o fim da batalha. Como herda de
// MovimentoStatus, o controle de "só uma vez por batalha" já vem pronto
// — aqui só precisamos implementar o efeito em si.
public class RosnarMovimento extends MovimentoStatus {

    // 0.8 porque reduzir 20% equivale a multiplicar por (100% - 20%) = 80%.
    private static final double FATOR_REDUCAO = 0.8;

    public RosnarMovimento() {
        // "false" = o alvo do efeito é o ADVERSÁRIO, não quem usa o movimento.
        super("Rosnar", false);
    }

    @Override
    public void aplicarEfeito(Pokemon usuario, Pokemon alvo) {
        // Aqui "alvo" já é o adversário (a Arena decide isso com base em
        // isAlvoProprio()), então só precisamos reduzir o ataque dele.
        alvo.setAtaque((int) Math.round(alvo.getAtaque() * FATOR_REDUCAO));
        registrarUso();
    }
}
