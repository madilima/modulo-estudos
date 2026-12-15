package delivery;

public enum Categoria {
    ENTRADA("Entradas"),
    PRATO_PRINCIPAL("Pratos principais"),
    SOBREMESA("Sobremesas"),
    BEBIDA("Bebidas");

    private final String titulo;

    Categoria(String titulo) {
        this.titulo = titulo;
    }

    public String titulo() {
        return titulo;
    }
}
