/**
 * Represents a natural resource that can be found on a planet.
 * Every resource has a value and a weight, and neither can be
 * changed after the resource is created (immutability).
 */
public final class Recurso {

    // Predefined resources, ready to use anywhere in the code.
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
        return nome + " (value: " + valor + ", weight: " + peso + ")";
    }
}
