package dicionario;

/**
 * Exception thrown when a searched word does not exist in the chosen dictionary.
 *
 * Why extend RuntimeException (and not Exception)?
 * - RuntimeException is an "unchecked" exception: the code that calls
 *   traduzir() is NOT forced by the compiler to add a try/catch nor to declare
 *   "throws PalavraNaoEncontradaException" in the method signature.
 * - This was an explicit requirement of the exercise ("unchecked exception").
 * - If we extended Exception directly, it would be "checked" and the compiler
 *   would force everyone who calls traduzir() to handle or propagate the exception,
 *   which would make using the class more bureaucratic than desired.
 *
 * Why create our own exception class instead of throwing, for example,
 * NoSuchElementException (already available in Java)?
 * - Having an exception with a domain name (PalavraNaoEncontradaException) makes the
 *   code more expressive and lets whoever uses Dicionario catch
 *   this error specifically, without confusing it with other generic
 *   "element not found" situations coming from other parts of the system.
 */
public class PalavraNaoEncontradaException extends RuntimeException {

    /**
     * Constructor that takes the word that was not found and builds a
     * friendly error message, including the searched word itself.
     * This helps with debugging: when seeing the exception in the log or the debugger,
     * you already know exactly which word caused the problem, without needing to inspect
     * the rest of the call stack.
     *
     * super(...) calls the parent class's constructor (RuntimeException),
     * which is what actually stores the message returned by getMessage().
     */
    public PalavraNaoEncontradaException(String palavra) {
        super("The word '" + palavra + "' was not found in the dictionary.");
    }
}