package batalha;

// Test move that counts how many times it was actually applied.
// Used to PROVE that a Pokémon acts at most once per round:
// just sum up vezesUsado of all of a Pokémon's moves and
// check that the total never exceeds 1 after executarRodada().
class MovimentoContador extends Movimento {

    int vezesUsado = 0;

    MovimentoContador(String nome, int poder, Tipo tipo, Categoria categoria) {
        super(nome, poder, tipo, categoria);
    }

    @Override
    public void aplicarEfeito(Pokemon usuario, Pokemon alvo) {
        vezesUsado++;
        if (getCategoria() != Categoria.STATUS) {
            int dano = usuario.calcularDano(alvo, this);
            alvo.receberDano(dano);
        }
    }
}
