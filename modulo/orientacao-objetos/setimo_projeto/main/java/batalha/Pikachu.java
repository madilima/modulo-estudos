package batalha;

import java.util.List;

// Pikachu tem a maior velocidade entre os quatro iniciais (90), o que
// significa que ele se desloca até 2 posições por turno (regra da
// Arena: velocidade >= 80 anda 2 posições) e costuma agir primeiro
// numa rodada, já que a ordem de ação é definida pela velocidade.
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
