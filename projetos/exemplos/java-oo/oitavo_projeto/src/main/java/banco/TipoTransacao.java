package banco;

/** Enum com dados: cada tipo sabe a sua descrição e se entra (crédito) ou sai (débito) dinheiro. */
public enum TipoTransacao {
    ABERTURA("Abertura de conta", true),
    DEPOSITO("Depósito", true),
    SAQUE("Saque", false),
    TRANSFERENCIA_ENVIADA("Transferência enviada", false),
    TRANSFERENCIA_RECEBIDA("Transferência recebida", true),
    RENDIMENTO("Rendimento", true),
    TARIFA("Tarifa", false),
    JUROS("Juros do cheque especial", false);

    private final String descricao;
    private final boolean credito;

    TipoTransacao(String descricao, boolean credito) {
        this.descricao = descricao;
        this.credito = credito;
    }

    public String descricao() {
        return descricao;
    }

    public boolean credito() {
        return credito;
    }
}
