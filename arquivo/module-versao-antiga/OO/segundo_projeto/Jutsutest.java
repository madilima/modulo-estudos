import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

// Test class for the Jutsu class.
// -------------------------------------------------------------
// The goal here is to cover BOTH paths of each "if" that
// exists in the Jutsu constructor: the path where the value
// provided is valid (less than or equal to the maximum) and the path where
// the value exceeds the maximum and needs to be "clamped".
public class JutsuTest {

    // Covers the "else" path (value within the limit) of
    // chakraConsumido. Since 5 is not greater than 5, the Jutsu should
    // keep the value provided.
    @Test
    public void deveManterChakraConsumidoQuandoValorForMenorOuIgualAoMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(5, 10);

        // Assert
        assertEquals(5, jutsu.getChakraConsumido());
    }

    // Covers the "if" path (value above the limit) of
    // chakraConsumido. We pass 8, which is greater than 5, so the
    // Jutsu should clamp the value to 5.
    @Test
    public void deveLimitarChakraConsumidoAoMaximoQuandoValorForMaiorQueOMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(8, 10);

        // Assert
        assertEquals(5, jutsu.getChakraConsumido());
    }

    // Covers the "else" path (value within the limit) of dano.
    // Since 10 is not greater than 10, the Jutsu should keep the
    // value provided.
    @Test
    public void deveManterDanoQuandoValorForMenorOuIgualAoMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(5, 10);

        // Assert
        assertEquals(10, jutsu.getDano());
    }

    // Covers the "if" path (value above the limit) of dano.
    // We pass 15, which is greater than 10, so the Jutsu should
    // clamp the value to 10.
    @Test
    public void deveLimitarDanoAoMaximoQuandoValorForMaiorQueOMaximo() {
        // Arrange + Act
        Jutsu jutsu = new Jutsu(5, 15);

        // Assert
        assertEquals(10, jutsu.getDano());
    }
}