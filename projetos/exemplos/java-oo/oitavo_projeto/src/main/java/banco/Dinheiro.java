package banco;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.NumberFormat;
import java.util.Locale;

/**
 * Funções utilitárias para valores em dinheiro.
 * Todo valor do sistema é um BigDecimal com 2 casas: nunca double (0.1 + 0.2 != 0.3).
 */
public final class Dinheiro {

    public static final BigDecimal ZERO = new BigDecimal("0.00");
    private static final Locale BRASIL = Locale.of("pt", "BR");

    private Dinheiro() {
        // classe utilitária: só métodos estáticos, ninguém cria objetos dela
    }

    /** "1234,56", "1234.56" ou "1.234,56" -> 1234.56 */
    public static BigDecimal de(String texto) {
        String limpo = texto.strip().replace("R$", "").strip();
        if (limpo.contains(",")) {
            limpo = limpo.replace(".", "").replace(",", ".");   // formato brasileiro
        }
        try {
            return arredondar(new BigDecimal(limpo));
        } catch (NumberFormatException e) {
            throw new ValorInvalidoException("Valor inválido: " + texto);
        }
    }

    public static BigDecimal arredondar(BigDecimal valor) {
        return valor.setScale(2, RoundingMode.HALF_EVEN);   // arredondamento "do banqueiro"
    }

    public static String formatar(BigDecimal valor) {
        // NumberFormat usa um espaço especial (não separável); trocamos por um espaço comum
        return NumberFormat.getCurrencyInstance(BRASIL).format(valor).replace(' ', ' ');
    }

    public static boolean positivo(BigDecimal valor) {
        return valor != null && valor.signum() > 0;
    }
}
