package batalha;

import java.util.List;

// Concrete Pokémon: only defines the fixed attributes and the list of
// moves required by the statement. All the battle logic comes
// ready from the Pokemon class.
public class Charmander extends Pokemon {

    // "Production" constructor: uses real randomness.
    public Charmander() {
        super("Charmander", Tipo.FOGO, new Atributos(39, 52, 43, 60, 50, 65), List.of(
                new MovimentoDano("Brasas", 70, Tipo.FOGO, Categoria.ESPECIAL),
                new RosnarMovimento()
        ));
    }

    // "Testable" constructor: allows injecting a controlled Sorteador.
    public Charmander(Sorteador sorteador) {
        super("Charmander", Tipo.FOGO, new Atributos(39, 52, 43, 60, 50, 65), List.of(
                new MovimentoDano("Brasas", 70, Tipo.FOGO, Categoria.ESPECIAL),
                new RosnarMovimento()
        ), sorteador);
    }
}
