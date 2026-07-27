import java.math.BigDecimal;

/**
 * Classe abstrata que representa um jogador de futebol.
 * Nenhum objeto pode ser instanciado diretamente como Jogador: ao criar um
 * jogador, o objeto deve ser de um dos tipos de especializacao (Goleiro,
 * Zagueiro, MeioCampo, Lateral ou Atacante).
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
        // RN02: a reputacao historica do atleta deve estar em uma faixa de zero a dez.
        if (reputacaoHistorica < 0 || reputacaoHistorica > 10) {
            throw new IllegalArgumentException("Reputacao historica deve estar entre 0 e 10");
        }
        this.nome = nome;
        this.idade = idade;
        this.clubeAtual = clubeAtual;
        this.reputacaoHistorica = reputacaoHistorica;
        this.apetiteFinanceiro = apetiteFinanceiro;
        this.preco = preco;
    }

    /**
     * RN01: retorna o nome do clube que o jogador esta atuando.
     * Se o atleta estiver sem clube, retorna "Sem Clube".
     */
    public String getNomeClubeAtual() {
        return clubeAtual == null ? SEM_CLUBE : clubeAtual.getNome();
    }

    /**
     * RN04: dado um clube de entrada, retorna se o jogador possui interesse
     * em ser transferido para o clube em questao. Por padrao, o jogador so
     * esta interessado em jogar por um clube com reputacao historica de,
     * no minimo, 1 ponto. Este comportamento pode ser sobrescrito pelas
     * especializacoes (ex: MeioCampo e Atacante).
     */
    public boolean possuiInteresse(Clube clube) {
        return clube.getReputacaoHistorica() >= 1;
    }

    /**
     * RN06: retorna o valor de compra do jogador. Por padrao, o calculo
     * retorna o preco acrescido do percentual correspondente ao apetite
     * financeiro do jogador. As especializacoes sobrescrevem este metodo
     * para aplicar seus proprios acrescimos/descontos, sempre reaproveitando
     * este calculo padrao como base.
     */
    public BigDecimal calcularValorCompra() {
        BigDecimal percentual = BigDecimal.valueOf(apetiteFinanceiro.getPercentualAcrescimo());
        return preco.add(preco.multiply(percentual));
    }

    /**
     * RN07: transfere o jogador para um novo clube, atualizando seu clube atual.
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
