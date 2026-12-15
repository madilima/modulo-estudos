import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;

// Test class (JUnit 5)
// -------------------------------------------------------------
// Each method with @Test is an isolated scenario. All follow the
// AAA pattern seen in class:
// Arrange -> prepares the necessary objects and values
// Act     -> runs the action we want to test
// Assert  -> checks whether the result was as expected
public class BatalhaTest {

    // Tests the "stronger Jutsu" tie-breaking rule
    // -----------------------------------------------------------
    // Naruto and Gaara spend the SAME chakra per attack (5), but
    // Naruto's Jutsu deals more damage (10 vs 8). Since both
    // attack the same number of times and lose chakra in the same
    // proportion when attacking, whoever deals more damage to the opponent
    // is "left" with more chakra at the end. That's why we expect
    // ninjaUm (Naruto) to be the winner.
    @Test
    public void deveRetornarNinjaComJutsuMaisForteSeOsDoisGastamOMesmoChakra() {
        // Arrange: sets up the two ninjas and the battle
        Jutsu jutsuNinjaUm = new Jutsu(5, 10);
        Ninja ninjaUm = new Ninja("Naruto", jutsuNinjaUm);
        Jutsu jutsuNinjaDois = new Jutsu(5, 8);
        Ninja ninjaDois = new Ninja("Gaara", jutsuNinjaDois);
        Batalha batalha = new Batalha();

        // Act: runs the fight
        Ninja ninjaVencedor = batalha.lutar(ninjaUm, ninjaDois);

        // Assert: confirms that the winner is exactly the same
        // object "ninjaUm" (that's why we use assertSame, and not
        // assertEquals: we want to guarantee it is the SAME
        // object reference, not just a "similar" object).
        assertSame(ninjaUm, ninjaVencedor);
    }

    // Tests whether the attack actually subtracts the opponent's chakra
    // -----------------------------------------------------------
    // Here we don't test the whole Battle, just a single attack.
    // ninjaOponente starts with 100 chakra. The one attacking is
    // ninjaAtacante, and ITS Jutsu (the attacker's) deals 10
    // damage. So, after ONE attack, the opponent's chakra should
    // drop to 100 - 10 = 90. The opponent's Jutsu (damage 8) doesn't even
    // come into play here, because it doesn't attack back
    // in this test — it only receives the blow.
    @Test
    public void deveAtualizarOChakraDoOponenteDeAcordoComODanoDoJutsoQuandoAtacar() {
        // Arrange
        Jutsu jutsuNinjaAtacante = new Jutsu(5, 10);
        Ninja ninjaAtacante = new Ninja("Naruto", jutsuNinjaAtacante);
        Jutsu jutsuNinjaOponente = new Jutsu(5, 8);
        Ninja ninjaOponente = new Ninja("Gaara", jutsuNinjaOponente);
        int nivelChakraEsperado = 90;

        // Act: just one attack, not a full battle
        ninjaAtacante.atacar(ninjaOponente);

        // Assert: here we use assertEquals because we are
        // comparing primitive values (int), not object
        // references.
        assertEquals(nivelChakraEsperado, ninjaOponente.getChakra());
    }

    // Tests the special rule: Itachi always wins (1st parameter)
    // -----------------------------------------------------------
    // Even if Itachi doesn't have the strongest Jutsu nor is left
    // with more chakra, he must win just for being named
    // "Itachi". Here he is passed as the FIRST parameter of the
    // lutar() method.
    @Test
    public void deveRetornarPrimeiroNinjaComoVencedorQuandoONomeForItachi() {
        Jutsu jutsu = new Jutsu(5, 10);
        Ninja itachi = new Ninja("Itachi", jutsu);
        Ninja outroNinja = new Ninja("Naruto", jutsu);

        Batalha batalha = new Batalha();
        Ninja ninjaVencedor = batalha.lutar(itachi, outroNinja);

        assertSame(itachi, ninjaVencedor);
    }

    // Tests the same special rule, but with Itachi as the
    // SECOND parameter of the lutar() method. This ensures that the
    // Itachi rule works regardless of the position in which
    // he is passed.
    @Test
    public void deveRetornarSegundoNinjaComoVencedorQuandoONomeForItachi() {
        Jutsu jutsu = new Jutsu(5, 10);
        Ninja outroNinja = new Ninja("Naruto", jutsu);
        Ninja itachi = new Ninja("Itachi", jutsu);

        Batalha batalha = new Batalha();
        Ninja ninjaVencedor = batalha.lutar(outroNinja, itachi);

        assertSame(itachi, ninjaVencedor);
    }

    // Tests the default tie-breaking rule (no Itachi involved)
    // -----------------------------------------------------------
    // Naruto and Sasuke use exactly the SAME Jutsu (same
    // chakra consumption, same damage). Since the rules are
    // symmetrical, at the end of the fight both will have the same chakra
    // — that is, it's a real tie. In this case, the one who should
    // win is always the FIRST ninja passed as a parameter
    // (ninjaUm / Naruto).
    @Test
    public void deveRetornarPrimeiroNinjaComoVencedorQuandoEmpatar() {
        Jutsu jutsu = new Jutsu(5, 10);
        Ninja ninjaUm = new Ninja("Naruto", jutsu);
        Ninja ninjaDois = new Ninja("Sasuke", jutsu);

        Batalha batalha = new Batalha();
        Ninja ninjaVencedor = batalha.lutar(ninjaUm, ninjaDois);

        assertSame(ninjaUm, ninjaVencedor);
    }
}