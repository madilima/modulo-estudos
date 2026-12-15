package batalha;

import java.util.Random;

// Única classe do projeto que efetivamente instancia java.util.Random.
// É a implementação "de verdade" do Sorteador, usada quando a batalha é
// jogada normalmente (fora dos testes). Isolar o Random aqui dentro
// garante que nem o cálculo de dano nem os Pokémon precisem conhecer
// Random — eles só enxergam a interface Sorteador.
public class SorteadorAleatorio implements Sorteador {

    // NOSONAR: uso não sensível a segurança. Este Random só decide se
    // ocorre acerto crítico numa batalha de Pokémon (jogo), não gera
    // senha, token ou chave criptográfica — não há necessidade de
    // SecureRandom aqui.
    private final Random random; // NOSONAR

    public SorteadorAleatorio() {
        this.random = new Random(); // NOSONAR
    }

    @Override
    public boolean sortear(double probabilidade) {
        // nextDouble() gera um número entre 0.0 (inclusive) e 1.0 (exclusive).
        // Se esse número cair "dentro" da fatia de probabilidade, o evento ocorre.
        // Ex: probabilidade 0.10 -> ocorre em ~10% das chamadas.
        return random.nextDouble() < probabilidade;
    }
}
