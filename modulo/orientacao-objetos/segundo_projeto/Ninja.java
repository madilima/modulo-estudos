// Classe Ninja (Abstração)
// -------------------------------------------------------------
// Aqui aplicamos novamente o pilar de ABSTRAÇÃO: representamos
// um "Ninja" com apenas o que precisamos para simular a batalha:
// um nome (para identificá-lo), um chakra (a "vida" dele) e um
// Jutsu principal (a técnica que ele usa para atacar).
public class Ninja {

    // Atributos privados (Encapsulamento)
    // Nenhuma outra classe pode alterar o nome, o chakra ou o
    // jutsuPrincipal diretamente. Toda alteração de chakra, por
    // exemplo, só pode acontecer através dos métodos atacar() e
    // receberGolpe(), que controlam essa regra de negócio.
    private String nome;
    private int chakra;
    private Jutsu jutsuPrincipal;

    // Construtor
    // Recebe o nome e o Jutsu principal (que devem ser
    // informados obrigatoriamente na criação, como pede o
    // enunciado). O chakra NÃO é recebido por parâmetro: ele
    // sempre começa em 100, porque essa é a regra do exercício
    // ("o chakra do Ninja deve... inicializar com valor 100").
    public Ninja(String nome, Jutsu jutsuPrincipal) {
        this.nome = nome;
        this.jutsuPrincipal = jutsuPrincipal;
        this.chakra = 100;
    }

    // Método atacar()
    // Representa o Ninja atacando um oponente. Ele faz duas
    // coisas, na ordem que o enunciado pede:
    // 1) manda o dano do seu Jutsu principal para o oponente,
    //    chamando o receberGolpe() DELE (é o oponente quem perde
    //    chakra por causa do dano);
    // 2) desconta do PRÓPRIO chakra o custo de usar o Jutsu
    //    (afinal, gastar chakra também tem um preço para quem
    //    ataca).
    public void atacar(Ninja oponente) {
        oponente.receberGolpe(this.jutsuPrincipal.getDano());
        this.chakra = this.chakra - this.jutsuPrincipal.getChakraConsumido();
    }

    // Método receberGolpe()
    // Simplesmente abate o valor do dano recebido do chakra
    // atual do Ninja. Esse método é o que efetivamente "machuca"
    // o Ninja quando ele é atacado por alguém.
    public void receberGolpe(int dano) {
        this.chakra = this.chakra - dano;
    }

    // Getters
    // Permitem que outras classes (como a Batalha) consigam
    // consultar o nome e o chakra atual do Ninja, sem poder
    // alterá-los diretamente (não existe um setChakra(), por
    // exemplo — a única forma de mudar o chakra é atacando ou
    // recebendo golpe).
    public String getNome() {
        return nome;
    }

    public int getChakra() {
        return chakra;
    }

    public Jutsu getJutsuPrincipal() {
        return jutsuPrincipal;
    }
}