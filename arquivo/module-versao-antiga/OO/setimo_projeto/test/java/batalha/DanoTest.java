package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Tests of the DAMAGE CALCULATION itself (formula, effectiveness, rounding,
// and critical hit), without involving the Arena or round flow. All the
// expected values are recomputed inside the test itself, using the
// same formula from the statement (no loose "magic" numbers).
class DanoTest {

    // Checks that the MatrizEfetividade multiplier really enters
    // the calculation: the same Fire move must deal more damage against
    // a Grass defender (weak against Fire) than against a Water one
    // (resistant to Fire).
    @Test
    void deveAplicarMatrizDeEfetividadeNoCalculoDeDano() {
        Movimento golpeDeFogo = new MovimentoDano("GolpeDeFogo", 50, Tipo.FOGO, Categoria.FISICO);
        SorteadorFalso semCritico = new SorteadorFalso(false);

        Pokemon atacante = new PokemonDeTeste("Atacante", Tipo.FOGO, new Atributos(100, 100, 50, 100, 50, 50), List.of(golpeDeFogo, golpeDeFogo), semCritico);
        Pokemon defensorGrama = new PokemonDeTeste("DefensorGrama", Tipo.GRAMA, new Atributos(100, 100, 50, 100, 50, 50), List.of(golpeDeFogo, golpeDeFogo), semCritico);
        Pokemon defensorAgua = new PokemonDeTeste("DefensorAgua", Tipo.AGUA, new Atributos(100, 100, 50, 100, 50, 50), List.of(golpeDeFogo, golpeDeFogo), semCritico);

        int danoContraGrama = atacante.calcularDano(defensorGrama, golpeDeFogo);
        int danoContraAgua = atacante.calcularDano(defensorAgua, golpeDeFogo);

        double efetividadeGrama = MatrizEfetividade.getMultiplicador(Tipo.FOGO, Tipo.GRAMA);
        double efetividadeAgua = MatrizEfetividade.getMultiplicador(Tipo.FOGO, Tipo.AGUA);
        int esperadoGrama = (int) Math.ceil(0.5 * golpeDeFogo.getPoder() * efetividadeGrama
                * atacante.getAtaque() / defensorGrama.getDefesa());
        int esperadoAgua = (int) Math.ceil(0.5 * golpeDeFogo.getPoder() * efetividadeAgua
                * atacante.getAtaque() / defensorAgua.getDefesa());

        assertEquals(esperadoGrama, danoContraGrama);
        assertEquals(esperadoAgua, danoContraAgua);
        assertTrue(danoContraGrama > danoContraAgua);
    }

    // Checks that the damage is always rounded UP (Math.ceil),
    // using numbers that deliberately produce a fractional result.
    @Test
    void deveArredondarDanoParaCima() {
        Movimento movimento = new MovimentoDano("Teste", 33, Tipo.NORMAL, Categoria.FISICO);
        SorteadorFalso semCritico = new SorteadorFalso(false);
        Pokemon atacante = new PokemonDeTeste("A", Tipo.NORMAL, new Atributos(100, 30, 40, 30, 40, 50), List.of(movimento, movimento), semCritico);
        Pokemon defensor = new PokemonDeTeste("D", Tipo.NORMAL, new Atributos(100, 30, 40, 30, 40, 50), List.of(movimento, movimento), semCritico);

        double valorBruto = 0.5 * movimento.getPoder() * 1.0 * atacante.getAtaque() / defensor.getDefesa();
        int esperado = (int) Math.ceil(valorBruto);

        int danoObtido = atacante.calcularDano(defensor, movimento);

        assertNotEquals(valorBruto, Math.floor(valorBruto), "the raw value must be fractional for this test to make sense");
        assertEquals(esperado, danoObtido);
    }

    // With a Sorteador that always says "yes" to the critical, the final damage
    // must be exactly double the base damage (without a critical).
    @Test
    void deveDobrarDanoQuandoOcorrerAcertoCritico() {
        Movimento movimento = new MovimentoDano("Teste", 60, Tipo.NORMAL, Categoria.FISICO);
        SorteadorFalso comCritico = new SorteadorFalso(true);
        Pokemon atacante = new PokemonDeTeste("A", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(movimento, movimento), comCritico);
        Pokemon defensor = new PokemonDeTeste("D", Tipo.NORMAL, new Atributos(100, 50, 40, 50, 40, 50), List.of(movimento, movimento), comCritico);

        int danoBase = (int) Math.ceil(0.5 * movimento.getPoder() * 1.0 * atacante.getAtaque() / defensor.getDefesa());
        int danoObtido = atacante.calcularDano(defensor, movimento);

        assertEquals(danoBase * 2, danoObtido);
    }

    // With a Sorteador that always says "no" to the critical, the final damage
    // must be exactly equal to the base damage.
    @Test
    void deveManterDanoNormalQuandoNaoOcorrerAcertoCritico() {
        Movimento movimento = new MovimentoDano("Teste", 60, Tipo.NORMAL, Categoria.FISICO);
        SorteadorFalso semCritico = new SorteadorFalso(false);
        Pokemon atacante = new PokemonDeTeste("A", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(movimento, movimento), semCritico);
        Pokemon defensor = new PokemonDeTeste("D", Tipo.NORMAL, new Atributos(100, 50, 40, 50, 40, 50), List.of(movimento, movimento), semCritico);

        int danoBase = (int) Math.ceil(0.5 * movimento.getPoder() * 1.0 * atacante.getAtaque() / defensor.getDefesa());
        int danoObtido = atacante.calcularDano(defensor, movimento);

        assertEquals(danoBase, danoObtido);
    }

    // Demonstrates that the randomness is fully controllable in the tests:
    // two identical Pokémon, one with an "always critical" Sorteador and another
    // "never critical", produce exactly double the damage of each other
    // — and swapping the Sorteador at runtime (setSorteador) also works.
    @Test
    void devePermitirControlarAleatoriedadeNosTestes() {
        Movimento movimento = new MovimentoDano("Teste", 60, Tipo.NORMAL, Categoria.FISICO);
        SorteadorFalso semCritico = new SorteadorFalso(false);
        SorteadorFalso comCritico = new SorteadorFalso(true);

        Pokemon atacanteSemCritico = new PokemonDeTeste("A1", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(movimento, movimento), semCritico);
        Pokemon atacanteComCritico = new PokemonDeTeste("A2", Tipo.NORMAL, new Atributos(100, 50, 50, 50, 50, 50), List.of(movimento, movimento), comCritico);
        Pokemon defensor = new PokemonDeTeste("D", Tipo.NORMAL, new Atributos(100, 50, 40, 50, 40, 50), List.of(movimento, movimento), semCritico);

        int danoSemCritico = atacanteSemCritico.calcularDano(defensor, movimento);
        int danoComCritico = atacanteComCritico.calcularDano(defensor, movimento);

        assertEquals(danoSemCritico * 2, danoComCritico);

        atacanteSemCritico.setSorteador(comCritico);
        int danoAposTrocarSorteador = atacanteSemCritico.calcularDano(defensor, movimento);
        assertEquals(danoComCritico, danoAposTrocarSorteador);
    }
}
