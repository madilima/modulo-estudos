package batalha;

import java.util.List;

public class Squirtle extends Pokemon {

    public Squirtle() {
        super("Squirtle", Tipo.AGUA, new Atributos(44, 48, 65, 50, 64, 43), List.of(
                new MovimentoDano("Bolhas", 75, Tipo.AGUA, Categoria.ESPECIAL),
                new MovimentoDano("Mordida", 70, Tipo.NORMAL, Categoria.FISICO)
        ));
    }

    public Squirtle(Sorteador sorteador) {
        super("Squirtle", Tipo.AGUA, new Atributos(44, 48, 65, 50, 64, 43), List.of(
                new MovimentoDano("Bolhas", 75, Tipo.AGUA, Categoria.ESPECIAL),
                new MovimentoDano("Mordida", 70, Tipo.NORMAL, Categoria.FISICO)
        ), sorteador);
    }
}
