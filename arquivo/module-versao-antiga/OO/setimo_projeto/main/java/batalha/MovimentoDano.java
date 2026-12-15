package batalha;

// A FISICO or ESPECIAL move that deals direct damage to the opponent.
// All the damage math (effectiveness, rounding, critical) lives
// inside Pokemon.calcularDano — this class only "triggers" the calculation and
// applies the result.
public class MovimentoDano extends Movimento {

    public MovimentoDano(String nome, int poder, Tipo tipo, Categoria categoria) {
        super(nome, poder, tipo, categoria);
        // A damage move can never be STATUS — that would be a
        // contradiction (status causes no damage). If someone tries to create a
        // MovimentoDano like that, it is a programming error and we prefer to
        // fail early, with a clear message.
        if (categoria == Categoria.STATUS) {
            throw new IllegalArgumentException("MovimentoDano cannot have category STATUS");
        }
    }

    @Override
    public void aplicarEfeito(Pokemon usuario, Pokemon alvo) {
        int dano = usuario.calcularDano(alvo, this);
        alvo.receberDano(dano);
    }
}
