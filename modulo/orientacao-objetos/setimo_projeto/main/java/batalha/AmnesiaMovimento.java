package batalha;

// Movimento de status "Amnesia" do Bulbasaur: aumenta a DEFESA e a
// DEFESA ESPECIAL do PRÓPRIO usuário em 20%, até o fim da batalha.
public class AmnesiaMovimento extends MovimentoStatus {

    // 1.2 porque aumentar 20% equivale a multiplicar por 120%.
    private static final double FATOR_AUMENTO = 1.2;

    public AmnesiaMovimento() {
        // "true" = o alvo do efeito é o PRÓPRIO usuário, não o adversário.
        super("Amnesia", true);
    }

    @Override
    public void aplicarEfeito(Pokemon usuario, Pokemon alvo) {
        // Como isAlvoProprio() é true, a Arena vai chamar este método
        // passando o próprio "usuario" como "alvo" — por segurança,
        // trabalhamos direto em cima de "usuario" aqui dentro.
        usuario.setDefesa((int) Math.round(usuario.getDefesa() * FATOR_AUMENTO));
        usuario.setDefesaEspecial((int) Math.round(usuario.getDefesaEspecial() * FATOR_AUMENTO));
        registrarUso();
    }
}
