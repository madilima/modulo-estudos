package batalha;

import java.util.List;

// Pokémon concreto: só define os atributos fixos e a lista de
// movimentos exigidos pelo enunciado. Toda a lógica de batalha vem
// pronta da classe Pokemon.
public class Charmander extends Pokemon {

    // Construtor "de produção": usa aleatoriedade de verdade.
    public Charmander() {
        super("Charmander", Tipo.FOGO, new Atributos(39, 52, 43, 60, 50, 65), List.of(
                new MovimentoDano("Brasas", 70, Tipo.FOGO, Categoria.ESPECIAL),
                new RosnarMovimento()
        ));
    }

    // Construtor "testável": permite injetar um Sorteador controlado.
    public Charmander(Sorteador sorteador) {
        super("Charmander", Tipo.FOGO, new Atributos(39, 52, 43, 60, 50, 65), List.of(
                new MovimentoDano("Brasas", 70, Tipo.FOGO, Categoria.ESPECIAL),
                new RosnarMovimento()
        ), sorteador);
    }
}
