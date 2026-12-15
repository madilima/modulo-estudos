package batalha;

// Cura 50 pontos de vida do Pokémon ativo (sem passar da vida inicial,
// já que quem garante isso é o método Pokemon.curar()). Acionada
// automaticamente pela Arena no turno 2 da batalha.
public class Pocao extends ItemBase {

    private static final int CURA = 50;
    private static final int TURNO_DE_ACIONAMENTO = 2;

    public Pocao() {
        super(TURNO_DE_ACIONAMENTO);
    }

    @Override
    public void usarItem(Pokemon pokemon) {
        pokemon.curar(CURA);
        marcarUsado();
    }
}
