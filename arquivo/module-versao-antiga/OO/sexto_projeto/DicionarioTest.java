package dicionario;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Test class for the Dicionario class.
 *
 * Why don't the test methods have the "public" modifier?
 * As of JUnit 5 (Jupiter), test methods can have "package-private"
 * visibility (that is, no access modifier at all). The
 * framework itself, through reflection, can see and run these
 * methods even without them being public. This is different from JUnit 4, which
 * required "public void" on each test method. Since "public" here brings
 * no benefit (the test class is not used by other packages),
 * removing it makes the code cleaner, without changing the behavior.
 *
 * Why is the DicionarioTest class also not "public"?
 * For the same reason: Maven Surefire (the plugin that runs the tests) discovers
 * and runs the test class regardless of whether it is public, as long
 * as it is in the expected test package/directory.
 */
class DicionarioTest {

    /**
     * Main test required by the statement.
     * Registers 2 words in the "INGLES" dictionary (that is, whose translations
     * are in English) and 2 words in the "PORTUGUES" dictionary (whose
     * translations are in Portuguese), and confirms that:
     * - the search works in both directions (Portuguese->English and vice-versa);
     * - the search ignores case (e.g., "carro", "lIVRO", "pApEr",
     *   "TIGER" are all found even when registered with a different spelling).
     */
    @Test
    void deveTraduzirCarroELivroDoInglesParaPortuguesEDoPortuguesParaOIngles() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Carro", "Car", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Livro", "Book", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Tiger", "Tigre", TipoDicionario.PORTUGUES);
        dicionario.adicionarPalavra("Paper", "Papel", TipoDicionario.PORTUGUES);

        assertEquals("Car", dicionario.traduzir("carro", TipoDicionario.INGLES));
        assertEquals("Book", dicionario.traduzir("lIVRO", TipoDicionario.INGLES));
        assertEquals("Papel", dicionario.traduzir("pApEr", TipoDicionario.PORTUGUES));
        assertEquals("Tigre", dicionario.traduzir("TIGER", TipoDicionario.PORTUGUES));
    }

    /**
     * Main test required by the statement.
     * Ensures that, when trying to translate a word that was never registered
     * ("Caneta"), the traduzir() method throws PalavraNaoEncontradaException,
     * exactly as specified.
     * assertThrows() runs the passed lambda and fails the test if the expected
     * exception is NOT thrown; if it is thrown, the test passes.
     */
    @Test
    void deveLancarExceptionQuandoUmaPalavraNaoForEncontrada() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Carro", "Car", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Livro", "Book", TipoDicionario.INGLES);

        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("Caneta", TipoDicionario.INGLES));
    }

    /**
     * Extra edge case: a freshly created Dicionario (with no registered
     * words) must throw the exception on ANY search, both in the
     * INGLES map and in the PORTUGUES one. This covers the "inverse happy path":
     * ensuring that containsKey() correctly returns false when the map
     * is empty, and not only when it has items but is missing the searched key.
     */
    @Test
    void deveLancarExceptionQuandoODicionarioEstiverVazio() {
        Dicionario dicionario = new Dicionario();

        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("qualquerPalavra", TipoDicionario.INGLES));
        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("qualquerPalavra", TipoDicionario.PORTUGUES));
    }

    /**
     * Checks the CONTENT of the error message, not just the exception type.
     * This covers the internal logic of PalavraNaoEncontradaException (the
     * constructor that builds the message based on the received word),
     * ensuring that the searched word really appears in the message —
     * useful for anyone debugging a real error in production/logs.
     */
    @Test
    void mensagemDaExcecaoDeveConterAPalavraNaoEncontrada() {
        Dicionario dicionario = new Dicionario();

        PalavraNaoEncontradaException excecao = assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("Caneta", TipoDicionario.INGLES));

        assertTrue(excecao.getMessage().contains("Caneta"));
    }

    /**
     * Confirms that "case insensitive" also holds at REGISTRATION time,
     * not only at search time. We register "CACHORRO" (all uppercase) and can
     * find it by searching with completely different spellings
     * ("cachorro", "CaChOrRo"). This validates the normalization done with
     * toLowerCase() in both adicionarPalavra() and traduzir().
     */
    @Test
    void deveSerCaseInsensitiveAoCadastrarPalavraComLetrasMaiusculas() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("CACHORRO", "DOG", TipoDicionario.INGLES);

        assertEquals("DOG", dicionario.traduzir("cachorro", TipoDicionario.INGLES));
        assertEquals("DOG", dicionario.traduzir("CaChOrRo", TipoDicionario.INGLES));
    }

    /**
     * Tests the HashMap's behavior when using put() with an already
     * existing key: the old value is replaced by the new one. Here we ensure that
     * registering "Casa" twice with different translations ("House" then
     * "Home") makes the dictionary "forget" the old translation and keep only the
     * most recent one — correct behavior for a registration that allows
     * updating.
     */
    @Test
    void deveSobrescreverTraducaoQuandoAMesmaPalavraForAdicionadaNovamente() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Casa", "House", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Casa", "Home", TipoDicionario.INGLES);

        assertEquals("Home", dicionario.traduzir("casa", TipoDicionario.INGLES));
    }

    /**
     * Ensures that the two internal maps (English and Portuguese) are
     * really independent: a word registered in the INGLES dictionary
     * cannot "leak" and be found when the search is done in the
     * PORTUGUES dictionary. This prevents, for example, a future bug from
     * unintentionally merging the two maps into one.
     */
    @Test
    void naoDeveEncontrarPalavraCadastradaEmOutroDicionario() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Mesa", "Table", TipoDicionario.INGLES);

        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("Mesa", TipoDicionario.PORTUGUES));
    }

    /**
     * Extra case that reinforces the previous test from another angle: we register
     * the SAME spelling ("banco") in both dictionaries, each with a
     * different translation ("bank" in INGLES and "bench" in PORTUGUES), and
     * confirm that each search returns the correct translation, without mixing the
     * two maps.
     */
    @Test
    void deveManterDicionariosIndependentesParaInglesEPortugues() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("banco", "bank", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("banco", "bench", TipoDicionario.PORTUGUES);

        assertEquals("bank", dicionario.traduzir("banco", TipoDicionario.INGLES));
        assertEquals("bench", dicionario.traduzir("banco", TipoDicionario.PORTUGUES));
    }

    /**
     * Checks that words with accents (a common feature of
     * Portuguese) work normally, including with case
     * normalization (Java's toLowerCase() already handles accented
     * characters correctly, such as "É" -> "é").
     */
    @Test
    void devePermitirPalavrasComAcentuacao() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Café", "Coffee", TipoDicionario.INGLES);

        assertEquals("Coffee", dicionario.traduzir("café", TipoDicionario.INGLES));
        assertEquals("Coffee", dicionario.traduzir("CAFÉ", TipoDicionario.INGLES));
    }

    /**
     * Registers several words in sequence and confirms that ALL remain
     * accessible afterward. This test covers scenarios where the HashMap could,
     * in theory, suffer hash collisions or internal resizing (rehash)
     * as it grows — ensuring that no entry is lost or corrupted
     * as the map increases in size.
     */
    @Test
    void deveContinuarEncontrandoPalavrasAntigasAposVariasInsercoes() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Um", "One", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Dois", "Two", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Três", "Three", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Quatro", "Four", TipoDicionario.INGLES);

        assertEquals("One", dicionario.traduzir("um", TipoDicionario.INGLES));
        assertEquals("Two", dicionario.traduzir("dois", TipoDicionario.INGLES));
        assertEquals("Three", dicionario.traduzir("três", TipoDicionario.INGLES));
        assertEquals("Four", dicionario.traduzir("quatro", TipoDicionario.INGLES));
    }
}