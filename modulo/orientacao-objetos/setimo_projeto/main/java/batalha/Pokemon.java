package batalha;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

// Classe base para todo Pokémon (Charmander, Squirtle, Bulbasaur,
// Pikachu, ou qualquer outro criado nos testes). Concentra:
//   - os atributos (vida, ataque, defesa, ataque especial, defesa
//     especial, velocidade);
//   - a lógica de cálculo de dano (efetividade + arredondamento +
//     acerto crítico);
//   - as regras de vida (nunca abaixo de 0, nunca acima do máximo).
//
// A coordenação da batalha (posições, turnos, trocas) fica de fora
// desta classe, na Arena — assim o cálculo de dano pode ser testado
// isoladamente, sem precisar montar uma batalha inteira.
public abstract class Pokemon {

    private final String nome;
    private final Tipo tipo;
    private final int pontosDeSaudeIniciais; // vida máxima, nunca muda
    private int pontosDeSaudeAtuais;         // vida atual, varia durante a batalha
    private int ataque;
    private int defesa;
    private int ataqueEspecial;
    private int defesaEspecial;
    private final int velocidade;
    private final List<Movimento> movimentos;
    private Sorteador sorteador; // fonte de aleatoriedade para o acerto crítico

    // Construtor "de produção": usado pelos Pokémon concretos (Charmander,
    // Squirtle, etc.) quando ninguém precisa controlar a aleatoriedade —
    // nesse caso, cria um sorteador aleatório de verdade por baixo dos panos.
    //
    // Repare que os 6 atributos numéricos (vida, ataque, defesa, ataque
    // especial, defesa especial, velocidade) vêm agrupados em um único
    // objeto Atributos, em vez de 6 parâmetros soltos — isso é o que
    // mantém este construtor com poucos parâmetros (regra de qualidade
    // de código: construtores/métodos não devem ter parâmetros demais).
    protected Pokemon(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos) {
        this(nome, tipo, atributos, movimentos, new SorteadorAleatorio());
    }

    // Construtor "testável": permite injetar um Sorteador controlado
    // (por exemplo, um que sempre retorna true ou sempre false), para que
    // os testes não dependam de sorte.
    protected Pokemon(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos,
                       Sorteador sorteador) {
        // Regra do enunciado: todo Pokémon precisa ter pelo menos 2 movimentos.
        if (movimentos == null || movimentos.size() < 2) {
            throw new IllegalArgumentException("Um Pokémon deve possuir ao menos dois movimentos");
        }
        this.nome = nome;
        this.tipo = tipo;
        // "Descompactamos" o objeto Atributos aqui dentro, copiando cada
        // valor para o campo correspondente — o resto da classe Pokemon
        // continua trabalhando com campos individuais normalmente.
        this.pontosDeSaudeIniciais = atributos.pontosDeSaude();
        this.pontosDeSaudeAtuais = atributos.pontosDeSaude();
        this.ataque = atributos.ataque();
        this.defesa = atributos.defesa();
        this.ataqueEspecial = atributos.ataqueEspecial();
        this.defesaEspecial = atributos.defesaEspecial();
        this.velocidade = atributos.velocidade();
        // Copiamos a lista para dentro de uma ArrayList própria, assim
        // ninguém de fora consegue alterar a lista original do Pokémon
        // sem passar pelos métodos dele.
        this.movimentos = new ArrayList<>(movimentos);
        this.sorteador = sorteador;
    }

    // Método pedido no enunciado: só devolve o próprio nome.
    public String falar() {
        return nome;
    }

    // Calcula o dano BASE (sem acerto crítico) de um movimento contra um
    // adversário. É público e não usa nenhuma aleatoriedade de propósito:
    // as personalidades dos treinadores usam este método para COMPARAR
    // movimentos ("qual causa mais dano?") sem gastar nenhum sorteio de
    // crítico só para decidir o que vai ser usado.
    public int estimarDano(Pokemon adversario, Movimento movimento) {
        return calcularDanoBase(adversario, movimento);
    }

    // Calcula o dano FINAL de um movimento, incluindo o sorteio de
    // acerto crítico. Este é o método que a Arena de fato usa quando o
    // movimento é executado de verdade.
    public int calcularDano(Pokemon adversario, Movimento movimento) {
        // Movimentos de status nunca causam dano nem sorteiam crítico.
        if (movimento.getCategoria() == Categoria.STATUS) {
            return 0;
        }
        int danoBase = calcularDanoBase(adversario, movimento);
        // Regra do enunciado: 10% de chance de acerto crítico, que dobra o dano.
        boolean critico = sorteador.sortear(0.10);
        return critico ? danoBase * 2 : danoBase;
    }

    // Aqui mora a fórmula do enunciado:
    //   FISICO:   dano = ceil(0.5 * poder * efetividade * ataque / defesa)
    //   ESPECIAL: dano = ceil(0.5 * poder * efetividade * ataqueEspecial / defesaEspecial)
    private int calcularDanoBase(Pokemon adversario, Movimento movimento) {
        if (movimento.getCategoria() == Categoria.STATUS) {
            return 0;
        }
        // Escolhe qual par de atributos usar, dependendo da categoria do movimento.
        double ataqueUsado = movimento.getCategoria() == Categoria.FISICO ? this.ataque : this.ataqueEspecial;
        double defesaUsada = movimento.getCategoria() == Categoria.FISICO ? adversario.defesa : adversario.defesaEspecial;
        // A efetividade compara o TIPO DO MOVIMENTO com o TIPO DO DEFENSOR
        // (não o tipo de quem ataca!), conforme a matriz do enunciado.
        double efetividade = MatrizEfetividade.getMultiplicador(movimento.getTipo(), adversario.tipo);
        // Math.ceil arredonda sempre para cima, como pedido no enunciado.
        return (int) Math.ceil(0.5 * movimento.getPoder() * efetividade * ataqueUsado / defesaUsada);
    }

    // Aplica dano à vida atual, nunca deixando ela ficar negativa.
    public void receberDano(int dano) {
        int danoAplicado = Math.max(0, dano);
        this.pontosDeSaudeAtuais = Math.max(0, this.pontosDeSaudeAtuais - danoAplicado);
    }

    // Cura a vida atual, nunca deixando ela ultrapassar a vida inicial
    // (usado pela Poção, por exemplo).
    public void curar(int quantidade) {
        if (quantidade <= 0) {
            return;
        }
        this.pontosDeSaudeAtuais = Math.min(this.pontosDeSaudeIniciais, this.pontosDeSaudeAtuais + quantidade);
    }

    // Um Pokémon é considerado derrotado quando a vida chega a zero.
    public boolean isDerrotado() {
        return pontosDeSaudeAtuais <= 0;
    }

    public String getNome() {
        return nome;
    }

    public Tipo getTipo() {
        return tipo;
    }

    public int getPontosDeSaudeIniciais() {
        return pontosDeSaudeIniciais;
    }

    public int getPontosDeSaudeAtuais() {
        return pontosDeSaudeAtuais;
    }

    public int getAtaque() {
        return ataque;
    }

    // Setters de atributos existem porque movimentos de status (Rosnar,
    // Amnesia) e itens (X Ataque, X Ataque Especial) precisam alterá-los
    // durante a batalha.
    public void setAtaque(int ataque) {
        this.ataque = ataque;
    }

    public int getDefesa() {
        return defesa;
    }

    public void setDefesa(int defesa) {
        this.defesa = defesa;
    }

    public int getAtaqueEspecial() {
        return ataqueEspecial;
    }

    public void setAtaqueEspecial(int ataqueEspecial) {
        this.ataqueEspecial = ataqueEspecial;
    }

    public int getDefesaEspecial() {
        return defesaEspecial;
    }

    public void setDefesaEspecial(int defesaEspecial) {
        this.defesaEspecial = defesaEspecial;
    }

    public int getVelocidade() {
        return velocidade;
    }

    // unmodifiableList: quem chama este método pode LER a lista de
    // movimentos, mas não pode adicionar/remover itens dela por fora.
    public List<Movimento> getMovimentos() {
        return Collections.unmodifiableList(movimentos);
    }

    // Permite trocar o Sorteador em tempo de execução (útil em testes que
    // querem alternar entre "sempre crítico" e "nunca crítico" no meio do teste).
    public void setSorteador(Sorteador sorteador) {
        this.sorteador = sorteador;
    }

    @Override
    public String toString() {
        return nome + " (" + tipo + ") HP:" + pontosDeSaudeAtuais + "/" + pontosDeSaudeIniciais;
    }
}
