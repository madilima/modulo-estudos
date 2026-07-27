package dicionario;

/**
 * Exceção lançada quando uma palavra pesquisada não existe no dicionário escolhido.
 *
 * Por que estender RuntimeException (e não Exception)?
 * - RuntimeException é uma exceção "unchecked" (não verificada): o código que chama
 *   traduzir() NÃO é obrigado pelo compilador a colocar um try/catch nem a declarar
 *   "throws PalavraNaoEncontradaException" na assinatura do método.
 * - Isso foi um requisito explícito do exercício ("exceção do tipo unchecked").
 * - Se estendêssemos Exception diretamente, ela seria "checked" e o compilador
 *   forçaria todo mundo que chama traduzir() a tratar ou propagar a exceção,
 *   o que tornaria o uso da classe mais burocrático do que o desejado.
 *
 * Por que criar uma classe de exceção própria em vez de lançar, por exemplo,
 * NoSuchElementException (já pronta no Java)?
 * - Ter uma exceção com nome de domínio (PalavraNaoEncontradaException) deixa o
 *   código mais expressivo e permite que quem usa o Dicionario capture
 *   especificamente esse erro, sem confundir com outras situações genéricas
 *   de "elemento não encontrado" vindas de outras partes do sistema.
 */
public class PalavraNaoEncontradaException extends RuntimeException {

    /**
     * Construtor que recebe a palavra que não foi encontrada e monta uma
     * mensagem de erro amigável, incluindo a própria palavra pesquisada.
     * Isso ajuda na depuração: ao ver a exceção no log ou no debug, já se sabe
     * exatamente qual palavra causou o problema, sem precisar inspecionar
     * o restante da pilha de chamadas.
     *
     * super(...) chama o construtor da classe pai (RuntimeException),
     * que é quem efetivamente guarda a mensagem retornada por getMessage().
     */
    public PalavraNaoEncontradaException(String palavra) {
        super("A palavra '" + palavra + "' não foi encontrada no dicionário.");
    }
}