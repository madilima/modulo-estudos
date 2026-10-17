package delivery;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;

/**
 * Um Clock que só anda quando mandamos. Usado na simulação (Main) e nos testes,
 * para "passar 40 minutos" sem esperar 40 minutos.
 */
public class RelogioAjustavel extends Clock {

    private volatile Instant agora;   // volatile: outras threads sempre enxergam o valor mais recente
    private final ZoneId fuso;

    public RelogioAjustavel(Instant inicio, ZoneId fuso) {
        this.agora = inicio;
        this.fuso = fuso;
    }

    public synchronized void avancar(Duration tempo) {
        agora = agora.plus(tempo);
    }

    @Override
    public Instant instant() {
        return agora;
    }

    @Override
    public ZoneId getZone() {
        return fuso;
    }

    @Override
    public Clock withZone(ZoneId zona) {
        return new RelogioAjustavel(agora, zona);
    }
}
