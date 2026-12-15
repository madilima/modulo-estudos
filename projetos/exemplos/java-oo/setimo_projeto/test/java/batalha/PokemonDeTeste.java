package batalha;

import java.util.List;

// Pokémon "genérico" de teste, com todos os atributos totalmente
// controláveis. Serve para validar as regras de domínio e da Arena de
// forma isolada, sem depender de nenhum Pokémon concreto (Charmander,
// Squirtle, etc.) — assim os testes continuam válidos mesmo que os
// atributos do Charmander, por exemplo, mudem no futuro.
class PokemonDeTeste extends Pokemon {

    PokemonDeTeste(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos, Sorteador sorteador) {
        super(nome, tipo, atributos, movimentos, sorteador);
    }
}
