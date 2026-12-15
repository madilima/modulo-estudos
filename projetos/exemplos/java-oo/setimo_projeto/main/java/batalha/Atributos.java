package batalha;

// Agrupa os seis atributos numéricos de um Pokémon (vida, ataque,
// defesa, ataque especial, defesa especial e velocidade) em um único
// objeto imutável (record).
//
// Por que isso existe: o construtor de Pokemon precisava desses 6
// valores um a um, o que deixava o construtor com 9 ou 10 parâmetros —
// o SonarQube reclama de construtores com mais de 7 parâmetros
// ("brain overload"), porque fica fácil o programador trocar a ordem de
// dois números sem perceber. Agrupando os atributos aqui, o construtor
// de Pokemon cai para 4-5 parâmetros e o "pacote de atributos" vira
// autoexplicativo (new Atributos(hp, ataque, defesa, ...)).
public record Atributos(int pontosDeSaude, int ataque, int defesa,
                         int ataqueEspecial, int defesaEspecial, int velocidade) {
}
