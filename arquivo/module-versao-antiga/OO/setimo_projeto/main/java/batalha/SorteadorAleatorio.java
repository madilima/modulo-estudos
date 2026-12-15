package batalha;

import java.util.Random;

// The only class in the project that actually instantiates java.util.Random.
// It is the "real" implementation of Sorteador, used when the battle is
// played normally (outside the tests). Isolating Random in here
// ensures that neither the damage calculation nor the Pokémon need to know about
// Random — they only see the Sorteador interface.
public class SorteadorAleatorio implements Sorteador {

    // NOSONAR: non-security-sensitive use. This Random only decides whether
    // a critical hit occurs in a Pokémon battle (a game), it does not generate
    // a password, token, or cryptographic key — there is no need for
    // SecureRandom here.
    private final Random random; // NOSONAR

    public SorteadorAleatorio() {
        this.random = new Random(); // NOSONAR
    }

    @Override
    public boolean sortear(double probabilidade) {
        // nextDouble() generates a number between 0.0 (inclusive) and 1.0 (exclusive).
        // If that number falls "within" the probability slice, the event occurs.
        // E.g.: probability 0.10 -> occurs in ~10% of the calls.
        return random.nextDouble() < probabilidade;
    }
}
