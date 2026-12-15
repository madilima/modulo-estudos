package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Tests of the Movimento hierarchy: range by category, constructor
// validations, and the specific behavior of Rosnar and Amnesia
// (effect applied + single-use restriction).
class MovimentoTest {

    @Test
    void movimentoFisicoDeveTerAlcanceUm() {
        Movimento movimento = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        assertEquals(1, movimento.getAlcance());
    }

    @Test
    void movimentoEspecialDeveTerAlcanceTres() {
        Movimento movimento = new MovimentoDano("Rajada", 40, Tipo.NORMAL, Categoria.ESPECIAL);
        assertEquals(3, movimento.getAlcance());
    }

    @Test
    void movimentoStatusDeveTerAlcanceTres() {
        Movimento movimento = new RosnarMovimento();
        assertEquals(3, movimento.getAlcance());
    }

    // The Movimento constructor must reject power outside the 0–100 range.
    @Test
    void deveRejeitarPoderForaDoIntervaloValido() {
        assertThrows(IllegalArgumentException.class, () -> new MovimentoDano("Invalido", 101, Tipo.NORMAL, Categoria.FISICO));
        assertThrows(IllegalArgumentException.class, () -> new MovimentoDano("Invalido", -1, Tipo.NORMAL, Categoria.FISICO));
    }

    // MovimentoDano cannot be created with category STATUS (a rule contradiction).
    @Test
    void deveRejeitarMovimentoDeDanoComCategoriaStatus() {
        assertThrows(IllegalArgumentException.class, () -> new MovimentoDano("Invalido", 40, Tipo.NORMAL, Categoria.STATUS));
    }

    // Rosnar must reduce the TARGET's (opponent's) attack by 20% and, after
    // being used once, become unavailable.
    @Test
    void rosnarDeveReduzirAtaqueDoAlvoEmVinteECincoPorCentoEFicarIndisponivelAposUso() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento rosnar = new RosnarMovimento();
        Pokemon usuario = new PokemonDeTeste("Usuario", Tipo.FOGO, new Atributos(39, 52, 43, 60, 50, 65), List.of(rosnar, rosnar), sorteador);
        Pokemon alvo = new PokemonDeTeste("Alvo", Tipo.AGUA, new Atributos(44, 48, 65, 50, 64, 43), List.of(rosnar, rosnar), sorteador);

        assertTrue(rosnar.isDisponivel());
        int ataqueOriginal = alvo.getAtaque();

        rosnar.aplicarEfeito(usuario, alvo);

        assertEquals((int) Math.round(ataqueOriginal * 0.8), alvo.getAtaque());
        assertFalse(rosnar.isDisponivel());
    }

    // Amnesia must increase the USER's own defense and special defense
    // by 20% and, after being used once, become unavailable.
    @Test
    void amnesiaDeveAumentarDefesaEDefesaEspecialDoUsuarioEFicarIndisponivelAposUso() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento amnesia = new AmnesiaMovimento();
        Pokemon usuario = new PokemonDeTeste("Usuario", Tipo.GRAMA, new Atributos(45, 49, 49, 65, 65, 45), List.of(amnesia, amnesia), sorteador);

        int defesaOriginal = usuario.getDefesa();
        int defesaEspecialOriginal = usuario.getDefesaEspecial();

        assertTrue(amnesia.isAlvoProprio());
        amnesia.aplicarEfeito(usuario, usuario);

        assertEquals((int) Math.round(defesaOriginal * 1.2), usuario.getDefesa());
        assertEquals((int) Math.round(defesaEspecialOriginal * 1.2), usuario.getDefesaEspecial());
        assertFalse(amnesia.isDisponivel());
    }

    // After the first use, the "unavailable" state persists (this is how
    // the Arena knows it cannot choose this move again).
    @Test
    void movimentoDeStatusSoPodeSerUsadoUmaVezPorBatalha() {
        SorteadorFalso sorteador = new SorteadorFalso(false);
        Movimento rosnar = new RosnarMovimento();
        Pokemon usuario = new PokemonDeTeste("Usuario", Tipo.FOGO, new Atributos(39, 52, 43, 60, 50, 65), List.of(rosnar, rosnar), sorteador);
        Pokemon alvo = new PokemonDeTeste("Alvo", Tipo.AGUA, new Atributos(44, 48, 65, 50, 64, 43), List.of(rosnar, rosnar), sorteador);

        rosnar.aplicarEfeito(usuario, alvo);
        int ataqueAposPrimeiroUso = alvo.getAtaque();

        assertFalse(rosnar.isDisponivel());
        assertFalse(rosnar.isDisponivel());
        assertEquals(ataqueAposPrimeiroUso, alvo.getAtaque());
    }

    @Test
    void movimentoDanoNaoTemAlvoProprio() {
        Movimento movimento = new MovimentoDano("Golpe", 40, Tipo.NORMAL, Categoria.FISICO);
        assertFalse(movimento.isAlvoProprio());
    }
}
