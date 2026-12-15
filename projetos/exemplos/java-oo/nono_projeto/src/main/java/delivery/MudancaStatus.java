package delivery;

import java.time.LocalDateTime;

public record MudancaStatus(StatusPedido status, LocalDateTime quando) {
}
