package delivery;

/** Base das exceções de negócio do delivery (unchecked). As específicas ficam como classes aninhadas. */
public class PedidoException extends RuntimeException {

    public PedidoException(String mensagem) {
        super(mensagem);
    }

    public static class PratoNaoEncontrado extends PedidoException {
        public PratoNaoEncontrado(String codigo) {
            super("Prato não existe no cardápio: " + codigo);
        }
    }

    public static class SemEstoque extends PedidoException {
        public SemEstoque(String prato, int pedido, int disponivel) {
            super("Sem estoque de " + prato + ": pedido " + pedido + ", disponível " + disponivel);
        }
    }

    public static class TransicaoInvalida extends PedidoException {
        public TransicaoInvalida(long pedido, StatusPedido de, StatusPedido para) {
            super("Pedido " + pedido + " não pode ir de " + de + " para " + para);
        }
    }

    public static class NaoEncontrado extends PedidoException {
        public NaoEncontrado(long id) {
            super("Pedido não encontrado: " + id);
        }
    }

    public static class CupomInvalido extends PedidoException {
        public CupomInvalido(String codigo) {
            super("Cupom inválido: " + codigo);
        }
    }
}
