package batalha;

// Aumenta o ataque do Pokémon ativo em 200 pontos, valendo até o fim
// da batalha. Acionado automaticamente pela Arena no turno 1.
public class XAtaque extends ItemBase {

    private static final int BONUS = 200;
    private static final int TURNO_DE_ACIONAMENTO = 1;

    public XAtaque() {
        super(TURNO_DE_ACIONAMENTO);
    }

    @Override
    public void usarItem(Pokemon pokemon) {
        pokemon.setAtaque(pokemon.getAtaque() + BONUS);
        marcarUsado();
    }
}
