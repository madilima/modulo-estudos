package batalha;

// Classe base de todo movimento (ataque ou status) que um Pokémon pode
// usar. A ideia central deste projeto é que a Arena NUNCA decide nada
// olhando para o nome de um movimento ou de um Pokémon: toda regra
// especial (alcance, dano, efeito, disponibilidade) vive dentro da
// própria hierarquia de Movimento. Assim, criar um movimento novo nunca
// exige mexer na Arena.
public abstract class Movimento {

    private final String nome;
    private final int poder;      // entre 0 e 100, conforme o enunciado
    private final Tipo tipo;      // tipo elemental do movimento (pode ser diferente do tipo do Pokémon)
    private final Categoria categoria; // FISICO, ESPECIAL ou STATUS

    protected Movimento(String nome, int poder, Tipo tipo, Categoria categoria) {
        // Validação simples de acordo com o enunciado: poder sempre entre 0 e 100.
        if (poder < 0 || poder > 100) {
            throw new IllegalArgumentException("Poder deve estar entre 0 e 100");
        }
        this.nome = nome;
        this.poder = poder;
        this.tipo = tipo;
        this.categoria = categoria;
    }

    public String getNome() {
        return nome;
    }

    public int getPoder() {
        return poder;
    }

    public Tipo getTipo() {
        return tipo;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    // Alcance do movimento, em número de posições na arena.
    // Regra do enunciado: FISICO alcança 1 posição; ESPECIAL e STATUS
    // alcançam até 3 posições.
    public int getAlcance() {
        return categoria == Categoria.FISICO ? 1 : 3;
    }

    // Diz se o movimento ainda pode ser usado nesta batalha.
    // Por padrão sempre pode (movimentos de dano não têm limite de uso);
    // MovimentoStatus sobrescreve isso para permitir uso único.
    public boolean isDisponivel() {
        return true;
    }

    // Marca o movimento como "já usado". Sem efeito para a maioria dos
    // movimentos; só importa para os de status de uso único.
    public void registrarUso() {
        // Implementação padrão vazia: a maioria dos movimentos não tem limite de uso.
    }

    // Diz se o efeito deve ser aplicado no PRÓPRIO usuário (ex: Amnesia,
    // que buffa quem usa) ou no adversário (o padrão, usado por ataques
    // e por movimentos como Rosnar).
    public boolean isAlvoProprio() {
        return false;
    }

    // Aplica de fato o efeito do movimento: causa dano (delegando para
    // Pokemon.calcularDano) ou altera atributos, dependendo da subclasse.
    public abstract void aplicarEfeito(Pokemon usuario, Pokemon alvo);
}
