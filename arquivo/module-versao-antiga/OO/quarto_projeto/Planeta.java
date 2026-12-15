import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Represents a planet to be explored. It has a position and a list of
 * resources, both defined at creation and cannot be changed afterward.
 */
public final class Planeta {

    private final int posicao;
    private final List<Recurso> recursos;

    public Planeta(int posicao, List<Recurso> recursos) {
        this.posicao = posicao;
        this.recursos = new ArrayList<>(recursos);
    }

    public int getPosicao() {
        return posicao;
    }

    public List<Recurso> getRecursos() {
        return Collections.unmodifiableList(recursos);
    }

    /**
     * Sums the value of all the planet's resources.
     */
    public int getValorTotal() {
        int valorTotal = 0;
        for (Recurso recurso : recursos) {
            valorTotal += recurso.getValor();
        }
        return valorTotal;
    }

    /**
     * Sums the value-per-weight (value / weight) of each of the planet's resources.
     */
    public int getValorPorPeso() {
        int valorPorPeso = 0;
        for (Recurso recurso : recursos) {
            valorPorPeso += recurso.getValor() / recurso.getPeso();
        }
        return valorPorPeso;
    }
}
