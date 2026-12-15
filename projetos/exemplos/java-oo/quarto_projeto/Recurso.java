/**
 * Representa um recurso natural que pode ser encontrado em um planeta.
 * Todo recurso possui um valor e um peso, e nenhum dos dois pode ser
 * alterado depois que o recurso é criado (imutabilidade).
 */
public final class Recurso {

    // Recursos pré-definidos, prontos para uso em qualquer parte do código.
    public static final Recurso AGUA = new Recurso("Água", 180, 10);
    public static final Recurso OXIGENIO = new Recurso("Oxigênio", 300, 2);
    public static final Recurso SILICIO = new Recurso("Silício", 60, 16);
    public static final Recurso OURO = new Recurso("Ouro", 120, 25);
    public static final Recurso FERRO = new Recurso("Ferro", 30, 32);

    private final String nome;
    private final int valor;
    private final int peso;

    public Recurso(String nome, int valor, int peso) {
        this.nome = nome;
        this.valor = valor;
        this.peso = peso;
    }

    public String getNome() {
        return nome;
    }

    public int getValor() {
        return valor;
    }

    public int getPeso() {
        return peso;
    }

    @Override
    public String toString() {
        return nome + " (valor: " + valor + ", peso: " + peso + ")";
    }
}
