package batalha;

import java.util.List;

// Note que a Amnesia (movimento de status) é criada AQUI, dentro do
// construtor de cada Bulbasaur. Isso garante que o controle de "já foi
// usado" (dentro de MovimentoStatus) seja individual para cada
// Bulbasaur da batalha — dois Bulbasaur diferentes não compartilham o
// mesmo estado de "Amnesia já usada".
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
