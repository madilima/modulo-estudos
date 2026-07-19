package batalha;

// Movimento FISICO ou ESPECIAL que causa dano direto ao adversário.
// Toda a matemática do dano (efetividade, arredondamento, crítico) fica
// dentro de Pokemon.calcularDano — esta classe só "aciona" o cálculo e
// aplica o resultado.
public class MovimentoDano extends Movimento {

    public MovimentoDano(String nome, int poder, Tipo tipo, Categoria categoria) {
        super(nome, poder, tipo, categoria);
        // Um movimento de dano nunca pode ser STATUS — isso seria uma
        // contradição (status não causa dano). Se alguém tentar criar um
        // MovimentoDano assim, é um erro de programação e preferimos
        // falhar cedo, com uma mensagem clara.
        if (categoria == Categoria.STATUS) {
            throw new IllegalArgumentException("MovimentoDano não pode ter categoria STATUS");
        }
    }

    @Override
    public void aplicarEfeito(Pokemon usuario, Pokemon alvo) {
        int dano = usuario.calcularDano(alvo, this);
        alvo.receberDano(dano);
    }
}
