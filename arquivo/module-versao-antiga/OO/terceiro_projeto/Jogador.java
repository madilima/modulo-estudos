import java.math.BigDecimal;

/**
 * Abstract class representing a football player.
 * No object can be instantiated directly as a Jogador: when creating a
 * player, the object must be one of the specialization types (Goleiro,
 * Zagueiro, MeioCampo, Lateral, or Atacante).
 */
public abstract class Jogador {

    public static final String SEM_CLUBE = "Sem Clube";

    protected String nome;
    protected int idade;
    protected Clube clubeAtual;
    protected int reputacaoHistorica;
    protected ApetiteFinanceiro apetiteFinanceiro;
    protected BigDecimal preco;

    protected Jogador(String nome, int idade, Clube clubeAtual, int reputacaoHistorica,
                      ApetiteFinanceiro apetiteFinanceiro, BigDecimal preco) {
        // RN02: the athlete's historical reputation must be in a range from zero to ten.
        if (reputacaoHistorica < 0 || reputacaoHistorica > 10) {
            throw new IllegalArgumentException("Historical reputation must be between 0 and 10");
        }
        this.nome = nome;
        this.idade = idade;
        this.clubeAtual = clubeAtual;
        this.reputacaoHistorica = reputacaoHistorica;
        this.apetiteFinanceiro = apetiteFinanceiro;
        this.preco = preco;
    }

    /**
     * RN01: returns the name of the club the player is playing for.
     * If the athlete has no club, returns "Sem Clube".
     */
    public String getNomeClubeAtual() {
        return clubeAtual == null ? SEM_CLUBE : clubeAtual.getNome();
    }

    /**
     * RN04: given an incoming club, returns whether the player is interested
     * in being transferred to the club in question. By default, the player is
     * only interested in playing for a club with a historical reputation of
     * at least 1 point. This behavior can be overridden by the
     * specializations (e.g., MeioCampo and Atacante).
     */
    public boolean possuiInteresse(Clube clube) {
        return clube.getReputacaoHistorica() >= 1;
    }

    /**
     * RN06: returns the player's purchase value. By default, the calculation
     * returns the price increased by the percentage corresponding to the
     * player's financial appetite. The specializations override this method
     * to apply their own increases/discounts, always reusing
     * this default calculation as a base.
     */
    public BigDecimal calcularValorCompra() {
        BigDecimal percentual = BigDecimal.valueOf(apetiteFinanceiro.getPercentualAcrescimo());
        return preco.add(preco.multiply(percentual));
    }

    /**
     * RN07: transfers the player to a new club, updating their current club.
     */
    public void transferir(Clube novoClube) {
        this.clubeAtual = novoClube;
    }

    public String getNome() {
        return nome;
    }

    public int getIdade() {
        return idade;
    }

    public Clube getClubeAtual() {
        return clubeAtual;
    }

    public int getReputacaoHistorica() {
        return reputacaoHistorica;
    }

    public ApetiteFinanceiro getApetiteFinanceiro() {
        return apetiteFinanceiro;
    }

    public BigDecimal getPreco() {
        return preco;
    }
}
