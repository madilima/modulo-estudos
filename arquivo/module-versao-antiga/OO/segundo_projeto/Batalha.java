// Batalha class
// -------------------------------------------------------------
// This class represents the "game rule": it does not store
// any data about a specific Ninja, it only knows HOW a
// fight should happen between any two Ninjas we receive
// as parameters. That's why it has only one public method, as
// the statement requires.
public class Batalha {

    // lutar() method
    // Takes the two ninjas that will fight and returns the winning
    // Ninja. It is the only public method of the class because it is the
    // only thing "whoever uses" Batalha needs to know how to do:
    // have two ninjas fight and receive the result.
    public Ninja lutar(Ninja primeiroNinja, Ninja segundoNinja) {

        // Loop (for)
        // The statement requires each Ninja to attack the opponent
        // 3 times. That's why we repeat the block below 3 times
        // (i = 0, 1, 2 -> three executions in total).
        for (int i = 0; i < 3; i++) {
            // In this "round", first primeiroNinja attacks
            // segundoNinja...
            primeiroNinja.atacar(segundoNinja);
            // ...and then segundoNinja attacks primeiroNinja
            // back. This way, at the end of the loop, both
            // ninjas will have attacked exactly 3 times each.
            segundoNinja.atacar(primeiroNinja);
        }

        // Itachi special rule
        // After the fight (the attacks) has already happened, we check
        // whether one of the ninjas is named "Itachi". If so,
        // he always wins, no matter what happened
        // to the chakra during the fight. That's why this check
        // comes BEFORE we compare the chakra of the two.
        if (primeiroNinja.getNome().equals("Itachi")) {
            return primeiroNinja;
        }

        if (segundoNinja.getNome().equals("Itachi")) {
            return segundoNinja;
        }

        // Chakra comparison (Relational Operator >)
        // If neither of them is Itachi, the winner is whoever
        // is left with more chakra at the end of the fight. Here we use the
        // relational operator ">" to compare the two values.
        if (segundoNinja.getChakra() > primeiroNinja.getChakra()) {
            return segundoNinja;
        }

        // Tie (or victory of the first Ninja)
        // If the condition above is false, it means that
        // primeiroNinja has chakra greater than OR EQUAL to that of
        // segundoNinja. In both cases, the winner is
        // primeiroNinja — exactly the tie-breaking rule requested
        // in the statement ("the Ninja from the first parameter must be
        // returned as the winner").
        return primeiroNinja;
    }
}