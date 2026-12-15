package dicionario;

import java.util.HashMap;
import java.util.Map;

/**
 * Central class of the exercise: represents a bidirectional
 * Portuguese <-> English dictionary.
 *
 * Design decision: instead of a single Map<String, String> mixing
 * words from both languages, we use TWO separate maps (one "facing"
 * English and another "facing" Portuguese). This reflects exactly the
 * exercise statement: "create a map for the Portuguese words and a
 * map for the English words". It also avoids ambiguity: if the same
 * spelling exists in both languages (e.g., "banco" in Portuguese and a word
 * that looks the same in another context), each map keeps its own translation,
 * without conflict.
 *
 * The class only exposes two public methods (adicionarPalavra and traduzir),
 * as required by the statement — everything else (the maps and the helper
 * method getMapa) is private, hiding the implementation details from whoever uses
 * the class (this is the Encapsulation pillar seen in the lessons).
 */
public class Dicionario {

    // Map used when the operation is done with TipoDicionario.INGLES.
    // Key = registered word (always lowercase), Value = translation.
    // We store the key in lowercase to allow "case insensitive" search
    // (e.g., "Carro", "CARRO", and "carro" must be treated as the same key).
    private final Map<String, String> dicionarioIngles;

    // Same idea as the map above, but for when the operation uses
    // TipoDicionario.PORTUGUES.
    private final Map<String, String> dicionarioPortugues;

    /**
     * Constructor: creates the two empty maps.
     * We use HashMap because it is the simplest and most efficient Map implementation
     * for key lookup (O(1) on average), which is exactly the most-used operation
     * here: "given a word, find its translation".
     * The insertion order does not matter for this problem, so there is no
     * need for a LinkedHashMap or TreeMap.
     */
    public Dicionario() {
        this.dicionarioIngles = new HashMap<>();
        this.dicionarioPortugues = new HashMap<>();
    }

    /**
     * Registers a new word and its translation in the indicated dictionary.
     *
     * @param palavra   the original word to be registered.
     * @param traducao  the translation corresponding to that word.
     * @param dicionario indicates in which of the two internal maps the entry
     *                    should be stored (INGLES or PORTUGUES).
     *
     * Why convert the word to lowercase before storing?
     * Because the traduzir() method also converts the searched word to
     * lowercase before looking it up. If we didn't normalize here at registration,
     * "Carro" and "carro" would become different keys inside the HashMap, and the
     * case-insensitive search would break.
     *
     * Why don't we use a switch or a third Map<TipoDicionario, Map<...>>?
     * A simple if/else already solves it with only two possible values in the enum,
     * keeping the code readable. If more languages came up in the future, it would
     * be worth migrating to a Map<TipoDicionario, Map<String,String>>.
     */
    public void adicionarPalavra(String palavra, String traducao, TipoDicionario dicionario) {
        String chave = palavra.toLowerCase();

        if (dicionario == TipoDicionario.INGLES) {
            dicionarioIngles.put(chave, traducao);
        } else if (dicionario == TipoDicionario.PORTUGUES) {
            dicionarioPortugues.put(chave, traducao);
        }
    }

    /**
     * Looks up the translation of a word in one of the two internal dictionaries.
     *
     * @param palavra           the word to be translated.
     * @param dicionarioDeBusca in which internal map the search should occur
     *                          (INGLES or PORTUGUES) — the same map used
     *                          when registering that word.
     * @return the translation found.
     * @throws PalavraNaoEncontradaException if the word does not exist in the
     *         searched map.
     *
     * Step by step:
     * 1. Normalizes the searched word to lowercase, ensuring that the
     *    search is not case-sensitive (statement requirement:
     *    "translate the word without distinguishing between uppercase
     *    and lowercase letters").
     * 2. Selects the correct map through the helper method getMapa().
     * 3. Checks whether the key exists with containsKey() BEFORE calling get().
     *    This is necessary because, if we simply called get() and it
     *    returned null (nonexistent key), we couldn't distinguish
     *    "word not found" from "word registered with a null translation".
     *    Checking containsKey() explicitly makes the intent clear and
     *    allows throwing the custom exception required by the exercise.
     * 4. If it does not exist, throws PalavraNaoEncontradaException (unchecked),
     *    interrupting the method's execution and informing the caller which
     *    word caused the error.
     * 5. If it exists, returns the translation associated with the key.
     */
    public String traduzir(String palavra, TipoDicionario dicionarioDeBusca) {
        String chave = palavra.toLowerCase();
        Map<String, String> mapaDeBusca = getMapa(dicionarioDeBusca);

        if (!mapaDeBusca.containsKey(chave)) {
            throw new PalavraNaoEncontradaException(palavra);
        }

        return mapaDeBusca.get(chave);
    }

    /**
     * PRIVATE helper method (internal detail, not part of the class's public
     * "contract") that translates a TipoDicionario enum value into the
     * corresponding Map stored in the class's attributes.
     *
     * We extract this logic into its own method to avoid duplicating the same
     * if/else in adicionarPalavra() and in traduzir() — if one day we need
     * to change the way the maps are chosen, we change it in a single
     * place (DRY principle: "Don't Repeat Yourself").
     */
    private Map<String, String> getMapa(TipoDicionario dicionario) {
        if (dicionario == TipoDicionario.INGLES) {
            return dicionarioIngles;
        }
        return dicionarioPortugues;
    }
}