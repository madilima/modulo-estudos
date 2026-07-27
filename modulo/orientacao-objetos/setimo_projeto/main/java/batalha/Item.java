package batalha;

// Um item pertence a um treinador (no máximo um por vez), pode ser
// usado uma única vez, e afeta o Pokémon ativo no início do turno de
// acionamento — antes de qualquer ataque, troca ou movimento na Arena.
public interface Item {

    // Aplica o efeito do item ao Pokémon informado (cura, buff, etc.).
    void usarItem(Pokemon pokemon);

    // Em qual turno da batalha este item deve ser automaticamente
    // usado pela Arena (ex: Poção no turno 2, X Ataque no turno 1).
    int getTurnoDeAcionamento();

    // Indica se o item já foi utilizado (para a Arena não usá-lo de novo).
    boolean isUsado();
}
