package batalha;

// Movimento de teste que conta quantas vezes foi efetivamente aplicado.
// Usado para PROVAR que um Pokémon age no máximo uma vez por rodada:
// basta somar vezesUsado de todos os movimentos de um Pokémon e
// verificar que o total nunca passa de 1 após executarRodada().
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
