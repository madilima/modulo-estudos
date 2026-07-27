import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Representa a nave espacial responsável por explorar os planetas.
 *
 * A nave inicia sempre na posição 0 e gasta 3L de combustível para cada
 * posição percorrida. Ao final de uma exploração ela sempre tenta retornar
 * à posição em que estava antes de iniciar a viagem; se faltar combustível
 * em qualquer trecho (ida ou volta), ela vai até onde o combustível
 * disponível permitir e fica à deriva ali.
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
     * Explora um único planeta. Retorna a lista de recursos coletados
     * (vazia caso a nave não tenha conseguido chegar até ele).
     */
    public List<Recurso> explorar(Planeta planeta) {
        List<Planeta> planetas = new ArrayList<>();
        planetas.add(planeta);
        return explorar(planetas);
    }

    /**
     * Explora uma lista de planetas, respeitando a prioridade configurada
     * na nave, e retorna todos os recursos coletados. Ao final, a nave
     * tenta retornar à posição em que estava antes de começar a exploração.
     */
    public List<Recurso> explorar(List<Planeta> planetas) {
        List<Recurso> recursosColetados = new ArrayList<>();
        int posicaoInicial = this.posicao;

        List<Planeta> planetasOrdenados = new ArrayList<>(planetas);
        planetasOrdenados.sort(getComparadorDePrioridade());

        for (Planeta planeta : planetasOrdenados) {
            boolean chegouAoDestino = viajarAte(planeta.getPosicao());
            if (!chegouAoDestino) {
                // Ficou sem combustível no meio do caminho: fica à deriva.
                return recursosColetados;
            }
            recursosColetados.addAll(planeta.getRecursos());
        }

        // Todos os planetas foram explorados: tenta voltar para a posição inicial.
        viajarAte(posicaoInicial);

        return recursosColetados;
    }

    /**
     * Move a nave em direção a uma posição de destino, gastando combustível
     * proporcionalmente à distância percorrida. Caso não haja combustível
     * suficiente para completar o trajeto, a nave anda o quanto conseguir.
     *
     * @return true se a nave conseguiu chegar até o destino, false caso
     *         tenha ficado à deriva no meio do caminho.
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
