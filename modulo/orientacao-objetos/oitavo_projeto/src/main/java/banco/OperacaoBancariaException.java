package banco;

/**
 * Base das exceções de NEGÓCIO do banco. É unchecked (RuntimeException): o código que chama
 * não é obrigado a escrever try/catch, mas a interface (Main) trata e mostra a mensagem.
 */
public class OperacaoBancariaException extends RuntimeException {

    public OperacaoBancariaException(String mensagem) {
        super(mensagem);
    }
}
