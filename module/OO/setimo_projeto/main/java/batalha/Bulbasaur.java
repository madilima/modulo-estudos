package batalha;

import java.util.List;

// Note that Amnesia (a status move) is created HERE, inside the
// constructor of each Bulbasaur. This ensures that the "already
// used" control (inside MovimentoStatus) is individual for each
// Bulbasaur in the battle — two different Bulbasaur do not share the
// same "Amnesia already used" state.
public class Bulbasaur extends Pokemon {

    public Bulbasaur() {
        super("Bulbasaur", Tipo.GRAMA, new Atributos(45, 49, 49, 65, 65, 45), List.of(
                new MovimentoDano("Folha Navalha", 60, Tipo.GRAMA, Categoria.FISICO),
                new AmnesiaMovimento()
        ));
    }

    public Bulbasaur(Sorteador sorteador) {
        super("Bulbasaur", Tipo.GRAMA, new Atributos(45, 49, 49, 65, 65, 45), List.of(
                new MovimentoDano("Folha Navalha", 60, Tipo.GRAMA, Categoria.FISICO),
                new AmnesiaMovimento()
        ), sorteador);
    }
}
