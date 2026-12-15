import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Represents the spaceship responsible for exploring the planets.
 *
 * The ship always starts at position 0 and spends 3L of fuel for each
 * position traveled. At the end of an exploration it always tries to return
 * to the position it was in before starting the trip; if fuel runs out
 * on any leg (outbound or return), it goes as far as the available
 * fuel allows and is left adrift there.
 */
public class Nave {

    private static final int CUSTO_COMBUSTIVEL_POR_POSICAO = 3;

    private int combustivel;
    private int posicao;
    private final Prioridade prioridade;

    public Nave(int combustivel) {
        this(combustivel, Prioridade.POSICAO);
    }

    public Nave(int combustivel, Prioridade prioridade) {
        this.combustivel = combustivel;
        this.posicao = 0;
        this.prioridade = prioridade;
    }

    public int getQuantidadeDeCombustivel() {
        return combustivel;
    }

    public int getPosicao() {
        return posicao;
    }

    /**
     * Explores a single planet. Returns the list of collected resources
     * (empty if the ship could not reach it).
     */
    public List<Recurso> explorar(Planeta planeta) {
        List<Planeta> planetas = new ArrayList<>();
        planetas.add(planeta);
        return explorar(planetas);
    }

    /**
     * Explores a list of planets, respecting the priority configured
     * on the ship, and returns all collected resources. At the end, the ship
     * tries to return to the position it was in before starting the exploration.
     */
    public List<Recurso> explorar(List<Planeta> planetas) {
        List<Recurso> recursosColetados = new ArrayList<>();
        int posicaoInicial = this.posicao;

        List<Planeta> planetasOrdenados = new ArrayList<>(planetas);
        planetasOrdenados.sort(getComparadorDePrioridade());

        for (Planeta planeta : planetasOrdenados) {
            boolean chegouAoDestino = viajarAte(planeta.getPosicao());
            if (!chegouAoDestino) {
                // Ran out of fuel in the middle of the way: left adrift.
                return recursosColetados;
            }
            recursosColetados.addAll(planeta.getRecursos());
        }

        // All planets were explored: tries to go back to the starting position.
        viajarAte(posicaoInicial);

        return recursosColetados;
    }

    /**
     * Moves the ship toward a destination position, spending fuel
     * in proportion to the distance traveled. If there is not enough fuel
     * to complete the route, the ship moves as far as it can.
     *
     * @return true if the ship managed to reach the destination, false if
     *         it was left adrift in the middle of the way.
     */
    private boolean viajarAte(int destino) {
        int distancia = Math.abs(destino - this.posicao);
        int combustivelNecessario = distancia * CUSTO_COMBUSTIVEL_POR_POSICAO;

        if (this.combustivel >= combustivelNecessario) {
            this.combustivel -= combustivelNecessario;
            this.posicao = destino;
            return true;
        }

        int distanciaPossivel = this.combustivel / CUSTO_COMBUSTIVEL_POR_POSICAO;
        int direcao = Integer.compare(destino, this.posicao);
        this.posicao += direcao * distanciaPossivel;
        this.combustivel -= distanciaPossivel * CUSTO_COMBUSTIVEL_POR_POSICAO;
        return false;
    }

    private Comparator<Planeta> getComparadorDePrioridade() {
        switch (prioridade) {
            case VALOR_TOTAL:
                return Comparator.comparingInt(Planeta::getValorTotal).reversed();
            case VALOR_POR_PESO:
                return Comparator.comparingInt(Planeta::getValorPorPeso).reversed();
            case POSICAO:
            default:
                return Comparator.comparingInt(Planeta::getPosicao);
        }
    }
}
