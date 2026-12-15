package batalha;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

// Testes do CÁLCULO DE DANO em si (fórmula, efetividade, arredondamento
// e acerto crítico), sem envolver a Arena ou fluxo de rodadas. Todos os
// valores esperados são recalculados dentro do próprio teste, usando a
// mesma fórmula do enunciado (nada de números "mágicos" soltos).
class DanoTest {

    // Verifica que o multiplicador de MatrizEfetividade realmente entra
    // na conta: o mesmo movimento de Fogo deve causar mais dano contra
    // um defensor de Grama (fraco contra Fogo) do que contra um de Água
    // (resistente a Fogo).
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

    // Verifica que o dano é sempre arredondado PARA CIMA (Math.ceil),
    // usando números que propositalmente geram um resultado fracionário.
    @Test
    void deveArredondarDanoParaCima() {
        Movimento movimento = new MovimentoDano("Teste", 33, Tipo.NORMAL, Categoria.FISICO);
        SorteadorFalso semCritico = new SorteadorFalso(false);
        Pokemon atacante = new PokemonDeTeste("A", Tipo.NORMAL, new Atributos(100, 30, 40, 30, 40, 50), List.of(movimento, movimento), semCritico);
        Pokemon defensor = new PokemonDeTeste("D", Tipo.NORMAL, new Atributos(100, 30, 40, 30, 40, 50), List.of(movimento, movimento), semCritico);

        double valorBruto = 0.5 * movimento.getPoder() * 1.0 * atacante.getAtaque() / defensor.getDefesa();
        int esperado = (int) Math.ceil(valorBruto);

        int danoObtido = atacante.calcularDano(defensor, movimento);

        assertNotEquals(valorBruto, Math.floor(valorBruto), "o valor bruto precisa ser fracionário para este teste fazer sentido");
        assertEquals(esperado, danoObtido);
    }

    // Com um Sorteador que sempre diz "sim" ao crítico, o dano final
    // deve ser exatamente o dobro do dano base (sem crítico).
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

    // Com um Sorteador que sempre diz "não" ao crítico, o dano final
    // deve ser exatamente igual ao dano base.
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

    // Demonstra que a aleatoriedade é totalmente controlável nos testes:
    // dois Pokémon idênticos, um com Sorteador "sempre crítico" e outro
    // "nunca crítico", produzem exatamente o dobro de dano um do outro
    // — e trocar o Sorteador em tempo de execução (setSorteador) também funciona.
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
