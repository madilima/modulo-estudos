package batalha;

// This interface exists to ISOLATE randomness from the rest of the system.
// Instead of the Pokémon calling "new Random()" directly inside the damage
// calculation (which would make the tests unpredictable), it receives a
// ready-made Sorteador and just asks "did this event happen or not?".
//
// In production we use SorteadorAleatorio (which under the hood uses a
// real Random). In the tests, we use a fake Sorteador that always
// returns true or always false, allowing us to test separately:
//   - what happens WHEN a critical hit occurs;
//   - what happens WHEN a critical hit does NOT occur.
public interface Sorteador {

    // Takes a probability between 0.0 (never) and 1.0 (always) and says
    // whether, "on this roll", the event should occur or not.
    boolean sortear(double probabilidade);
}
