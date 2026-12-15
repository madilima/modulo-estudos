package dicionario;

/**
 * Enum (enumerator) that represents the two languages supported by the dictionary.
 *
 * Why use an enum here instead of, for example, a String "ingles"/"portugues"?
 * - An enum limits the possible values to only INGLES and PORTUGUES, avoiding
 *   typos (e.g., "ingles", "Ingles", "INGLES " with a space) that a String would allow.
 * - The Java compiler validates the value at compile time, so it is impossible
 *   to pass a "language" that does not exist.
 *
 * This type is used in both Dicionario.adicionarPalavra() and
 * Dicionario.traduzir() to indicate which of the two internal maps
 * (dicionarioIngles or dicionarioPortugues) the operation should act on.
 */
public enum TipoDicionario {
    INGLES,
    PORTUGUES
}