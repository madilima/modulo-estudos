package banco;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Uma linha do extrato. Imutável: o extrato de um banco nunca é "editado", só recebe linhas novas.
 *
 * @param valor     positivo para crédito, negativo para débito
 * @param saldoApos o saldo da conta logo depois desta transação
 */
public record Transacao(LocalDateTime dataHora, TipoTransacao tipo, BigDecimal valor, String descricao,
                        BigDecimal saldoApos) {
}
