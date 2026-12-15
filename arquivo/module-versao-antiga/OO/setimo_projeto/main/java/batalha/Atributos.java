package batalha;

// Groups a Pokémon's six numeric attributes (health, attack,
// defense, special attack, special defense, and speed) into a single
// immutable object (record).
//
// Why this exists: the Pokemon constructor needed these 6
// values one by one, which left the constructor with 9 or 10 parameters —
// SonarQube complains about constructors with more than 7 parameters
// ("brain overload"), because it becomes easy for the programmer to swap the order of
// two numbers without noticing. By grouping the attributes here, the Pokemon
// constructor drops to 4-5 parameters and the "attribute package" becomes
// self-explanatory (new Atributos(hp, attack, defense, ...)).
public record Atributos(int pontosDeSaude, int ataque, int defesa,
                         int ataqueEspecial, int defesaEspecial, int velocidade) {
}
