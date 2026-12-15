package delivery;

import java.math.BigDecimal;
import java.math.RoundingMode;

public record Prato(String codigo, String nome, Categoria categoria, BigDecimal preco) {

    public Prato {
        if (codigo == null || codigo.isBlank()) throw new IllegalArgumentException("Código obrigatório");
        if (preco == null || preco.signum() <= 0) throw new IllegalArgumentException("Preço precisa ser positivo: " + nome);
        preco = preco.setScale(2, RoundingMode.HALF_EVEN);
    }
}
