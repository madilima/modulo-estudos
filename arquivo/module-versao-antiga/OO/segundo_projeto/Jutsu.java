// Jutsu class (Abstraction)
// -------------------------------------------------------------
// Here we apply the ABSTRACTION pillar: we take the concept from
// the world (a "ninja technique") and turn it into a class
// with only the data that really matters for the exercise:
// how much chakra it spends and how much damage it deals.
public class Jutsu {

    // Private attributes (Encapsulation)
    // We leave the attributes as "private" so that no other
    // class can change chakraConsumido or dano after
    // the Jutsu has been created. The only way to "read" these
    // values from the outside is through the getChakraConsumido()
    // and getDano() methods, down below.
    private int chakraConsumido;
    private int dano;

    // Constructor
    // The constructor runs only once, at the moment we
    // do "new Jutsu(...)". This is where the attributes receive
    // their initial values (and, in our case, are also
    // validated), as requested in the statement: "all
    // attributes must be provided at the moment the Jutsu
    // is instantiated".
    public Jutsu(int chakraConsumido, int dano) {

        // Conditional (if/else) to limit the chakra consumption
        // Exercise rule: the Jutsu's chakra consumption cannot
        // exceed 5. So, if the received value is greater
        // than 5, we "force" the value to 5. Otherwise,
        // we use the value that was passed normally.
        if (chakraConsumido > 5) {
            this.chakraConsumido = 5;
        } else {
            this.chakraConsumido = chakraConsumido;
        }

        // Same logic as above, but now for the Jutsu's damage,
        // which cannot exceed 10.
        if (dano > 10) {
            this.dano = 10;
        } else {
            this.dano = dano;
        }
    }

    // Getters
    // Since the attributes are private, we need these public
    // methods so that other classes (like Ninja and Batalha)
    // can "read" these values without being able to change them
    // directly. This is encapsulation in practice: the data
    // is protected, but still accessible in a controlled way.
    public int getChakraConsumido() {
        return chakraConsumido;
    }

    public int getDano() {
        return dano;
    }
}