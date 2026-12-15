package batalha;

import java.util.List;

// Pikachu has the highest speed among the four starters (90), which
// means it moves up to 2 positions per turn (Arena rule:
// speed >= 80 moves 2 positions) and usually acts first
// in a round, since the action order is defined by speed.
public class Pikachu extends Pokemon {

    public Pikachu() {
        super("Pikachu", Tipo.ELETRICO, new Atributos(35, 55, 40, 50, 50, 90), List.of(
                new MovimentoDano("Ataque Rapido", 60, Tipo.NORMAL, Categoria.FISICO),
                new MovimentoDano("Choque do Trovao", 70, Tipo.ELETRICO, Categoria.ESPECIAL)
        ));
    }

    public Pikachu(Sorteador sorteador) {
        super("Pikachu", Tipo.ELETRICO, new Atributos(35, 55, 40, 50, 50, 90), List.of(
                new MovimentoDano("Ataque Rapido", 60, Tipo.NORMAL, Categoria.FISICO),
                new MovimentoDano("Choque do Trovao", 70, Tipo.ELETRICO, Categoria.ESPECIAL)
        ), sorteador);
    }
}
