import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Representa um planeta a ser explorado. Possui uma posição e uma lista de
 * recursos, ambos definidos na criação e não podem ser alterados depois.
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
     * Soma o valor de todos os recursos do planeta.
     */
    public int getValorTotal() {
        int valorTotal = 0;
        for (Recurso recurso : recursos) {
            valorTotal += recurso.getValor();
        }
        return valorTotal;
    }

    /**
     * Soma o valor por peso (valor / peso) de cada recurso do planeta.
     */
    public int getValorPorPeso() {
        int valorPorPeso = 0;
        for (Recurso recurso : recursos) {
            valorPorPeso += recurso.getValor() / recurso.getPeso();
        }
        return valorPorPeso;
    }
}
