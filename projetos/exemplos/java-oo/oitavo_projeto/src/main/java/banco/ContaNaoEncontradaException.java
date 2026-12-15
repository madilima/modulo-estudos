package banco;

public class ContaNaoEncontradaException extends OperacaoBancariaException {

    public ContaNaoEncontradaException(String numero) {
        super("Conta não encontrada: " + numero);
    }
}
