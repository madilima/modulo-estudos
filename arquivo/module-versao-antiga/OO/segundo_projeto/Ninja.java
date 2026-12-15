// Ninja class (Abstraction)
// -------------------------------------------------------------
// Here we again apply the ABSTRACTION pillar: we represent
// a "Ninja" with only what we need to simulate the battle:
// a name (to identify it), chakra (its "life"), and a
// main Jutsu (the technique it uses to attack).
public class Ninja {

    // Private attributes (Encapsulation)
    // No other class can change the name, chakra, or
    // jutsuPrincipal directly. Any change to chakra, for
    // example, can only happen through the atacar() and
    // receberGolpe() methods, which control this business rule.
    private String nome;
    private int chakra;
    private Jutsu jutsuPrincipal;

    // Constructor
    // Takes the name and the main Jutsu (which must be
    // provided mandatorily at creation, as the statement
    // requires). The chakra is NOT received as a parameter: it
    // always starts at 100, because that is the exercise's rule
    // ("the Ninja's chakra must... be initialized with the value 100").
    public Ninja(String nome, Jutsu jutsuPrincipal) {
        this.nome = nome;
        this.jutsuPrincipal = jutsuPrincipal;
        this.chakra = 100;
    }

    // atacar() method
    // Represents the Ninja attacking an opponent. It does two
    // things, in the order the statement requires:
    // 1) sends the damage of its main Jutsu to the opponent,
    //    calling THEIR receberGolpe() (it is the opponent who loses
    //    chakra because of the damage);
    // 2) subtracts from its OWN chakra the cost of using the Jutsu
    //    (after all, spending chakra also has a price for the one
    //    who attacks).
    public void atacar(Ninja oponente) {
        oponente.receberGolpe(this.jutsuPrincipal.getDano());
        this.chakra = this.chakra - this.jutsuPrincipal.getChakraConsumido();
    }

    // receberGolpe() method
    // Simply subtracts the received damage value from the Ninja's
    // current chakra. This method is what actually "hurts"
    // the Ninja when it is attacked by someone.
    public void receberGolpe(int dano) {
        this.chakra = this.chakra - dano;
    }

    // Getters
    // Allow other classes (like Batalha) to
    // query the Ninja's name and current chakra, without being able to
    // change them directly (there is no setChakra(), for
    // example — the only way to change the chakra is by attacking or
    // receiving a blow).
    public String getNome() {
        return nome;
    }

    public int getChakra() {
        return chakra;
    }

    public Jutsu getJutsuPrincipal() {
        return jutsuPrincipal;
    }
}