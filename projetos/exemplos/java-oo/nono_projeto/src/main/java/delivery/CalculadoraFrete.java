package delivery;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Estratégia de frete (padrão Strategy). Como a interface tem UM método abstrato,
 * ela é "funcional": dá para criar uma calculadora com uma lambda.
 */
@FunctionalInterface
public interface CalculadoraFrete {

    BigDecimal calcular(double distanciaKm);

    static CalculadoraFrete fixo(BigDecimal valor) {
        return distanciaKm -> valor;
    }

    /** Taxa base + valor por km, e grátis até uma distância. */
    static CalculadoraFrete porDistancia(BigDecimal base, BigDecimal porKm, double gratisAteKm) {
        return distanciaKm -> distanciaKm <= gratisAteKm
                ? BigDecimal.ZERO.setScale(2)
                : base.add(porKm.multiply(BigDecimal.valueOf(distanciaKm))).setScale(2, RoundingMode.HALF_EVEN);
    }
}
