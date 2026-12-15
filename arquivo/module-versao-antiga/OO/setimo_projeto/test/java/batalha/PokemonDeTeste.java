package batalha;

import java.util.List;

// "Generic" test Pokémon, with all attributes fully
// controllable. It serves to validate the domain rules and the Arena in
// isolation, without depending on any concrete Pokémon (Charmander,
// Squirtle, etc.) — this way the tests remain valid even if the
// attributes of Charmander, for example, change in the future.
class PokemonDeTeste extends Pokemon {

    PokemonDeTeste(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos, Sorteador sorteador) {
        super(nome, tipo, atributos, movimentos, sorteador);
    }
}
