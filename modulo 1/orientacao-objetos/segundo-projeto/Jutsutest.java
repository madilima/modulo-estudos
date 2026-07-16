import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

// Classe de testes da classe Jutsu.
// -------------------------------------------------------------
// O objetivo aqui é cobrir os DOIS caminhos de cada "if" que
// existe no construtor de Jutsu: o caminho em que o valor
// informado é válido (menor ou igual ao máximo) e o caminho em
// que o valor ultrapassa o máximo e precisa ser "cortado".
public class JutsuTest {

    // Cobre o caminho "else" (valor dentro do limite) do
    // chakraConsumido. Como 5 não é maior que 5, o Jutsu deve
    // guardar o próprio valor informado.
    @Test
    public void deveManterChakraConsumidoQuandoValorForMenorOuIgualAoMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(5, 10);

        // Assert
        assertEquals(5, jutsu.getChakraConsumido());
    }

    // Cobre o caminho "if" (valor acima do limite) do
    // chakraConsumido. Passamos 8, que é maior que 5, então o
    // Jutsu deve limitar o valor para 5.
    @Test
    public void deveLimitarChakraConsumidoAoMaximoQuandoValorForMaiorQueOMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(8, 10);

        // Assert
        assertEquals(5, jutsu.getChakraConsumido());
    }

    // Cobre o caminho "else" (valor dentro do limite) do dano.
    // Como 10 não é maior que 10, o Jutsu deve guardar o próprio
    // valor informado.
    @Test
    public void deveManterDanoQuandoValorForMenorOuIgualAoMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(5, 10);

        // Assert
        assertEquals(10, jutsu.getDano());
    }

    // Cobre o caminho "if" (valor acima do limite) do dano.
    // Passamos 15, que é maior que 10, então o Jutsu deve
    // limitar o valor para 10.
    @Test
    public void deveLimitarDanoAoMaximoQuandoValorForMaiorQueOMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(5, 15);

        // Assert
        assertEquals(10, jutsu.getDano());
    }
}