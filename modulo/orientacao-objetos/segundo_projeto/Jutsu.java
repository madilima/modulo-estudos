// Classe Jutsu (Abstração)
// -------------------------------------------------------------
// Aqui aplicamos o pilar de ABSTRAÇÃO: pegamos o conceito do
// mundo (uma "técnica ninja") e o transformamos em uma classe
// com apenas os dados que realmente importam para o exercício:
// quanto de chakra ela gasta e quanto dano ela causa.
public class Jutsu {

    // Atributos privados (Encapsulamento)
    // Deixamos os atributos como "private" para que nenhuma outra
    // classe consiga alterar o chakraConsumido ou o dano depois
    // que o Jutsu já foi criado. A única forma de "ler" esses
    // valores de fora é através dos métodos getChakraConsumido()
    // e getDano(), lá embaixo.
    private int chakraConsumido;
    private int dano;

    // Construtor
    // O construtor é executado uma única vez, no momento em que
    // fazemos "new Jutsu(...)". É aqui que os atributos recebem
    // seus valores iniciais (e, no nosso caso, também são
    // validados), conforme pedido no enunciado: "todos os
    // atributos devem ser informados no momento em que o Jutsu
    // é instanciado".
    public Jutsu(int chakraConsumido, int dano) {

        // Condicional (if/else) para limitar o consumo de chakra
        // Regra do exercício: o consumo de chakra do Jutsu não
        // pode passar de 5. Então, se o valor recebido for maior
        // que 5, "forçamos" o valor para 5. Caso contrário,
        // usamos o valor que foi passado normalmente.
        if (chakraConsumido > 5) {
            this.chakraConsumido = 5;
        } else {
            this.chakraConsumido = chakraConsumido;
        }

        // Mesma lógica acima, mas agora para o dano do Jutsu,
        // que não pode ultrapassar 10.
        if (dano > 10) {
            this.dano = 10;
        } else {
            this.dano = dano;
        }
    }

    // Getters
    // Como os atributos são privados, precisamos desses métodos
    // públicos para que outras classes (como Ninja e Batalha)
    // consigam "ler" esses valores sem conseguir alterá-los
    // diretamente. Isso é o encapsulamento na prática: os dados
    // ficam protegidos, mas ainda acessíveis de forma controlada.
    public int getChakraConsumido() {
        return chakraConsumido;
    }

    public int getDano() {
        return dano;
    }
}