import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;

// Classe de testes (JUnit 5)
// -------------------------------------------------------------
// Cada método com @Test é um cenário isolado. Todos seguem o
// padrão AAA visto em aula:
// Arrange -> prepara os objetos e valores necessários
// Act     -> executa a ação que queremos testar
// Assert  -> confere se o resultado foi o esperado
public class BatalhaTest {

    // Testa a regra de desempate por "Jutsu mais forte"
    // -----------------------------------------------------------
    // Naruto e Gaara gastam o MESMO chakra por ataque (5), mas o
    // Jutsu do Naruto causa mais dano (10 contra 8). Como os dois
    // atacam o mesmo número de vezes e perdem chakra na mesma
    // proporção ao atacar, quem causar mais dano no oponente
    // "sobra" com mais chakra no final. Por isso esperamos que o
    // ninjaUm (Naruto) seja o vencedor.
    @Test
    public void deveRetornarNinjaComJutsuMaisForteSeOsDoisGastamOMesmoChakra() {
        // Arrange: monta os dois ninjas e a batalha
        Jutsu jutsuNinjaUm = new Jutsu(5, 10);
        Ninja ninjaUm = new Ninja("Naruto", jutsuNinjaUm);
        Jutsu jutsuNinjaDois = new Jutsu(5, 8);
        Ninja ninjaDois = new Ninja("Gaara", jutsuNinjaDois);
        Batalha batalha = new Batalha();

        // Act: executa a luta
        Ninja ninjaVencedor = batalha.lutar(ninjaUm, ninjaDois);

        // Assert: confirma que o vencedor é exatamente o mesmo
        // objeto "ninjaUm" (por isso usamos assertSame, e não
        // assertEquals: queremos garantir que é a MESMA
        // referência de objeto, não apenas um objeto "parecido").
        assertSame(ninjaUm, ninjaVencedor);
    }

    // Testa se o ataque realmente desconta o chakra do oponente
    // -----------------------------------------------------------
    // Aqui não testamos a Batalha inteira, só um único ataque.
    // O ninjaOponente começa com 100 de chakra. Quem ataca é o
    // ninjaAtacante, e o Jutsu DELE (o atacante) causa 10 de
    // dano. Logo, depois de UM ataque, o chakra do oponente deve
    // cair para 100 - 10 = 90. O Jutsu do oponente (dano 8) nem
    // chega a entrar em ação aqui, porque ele não ataca de volta
    // neste teste — só recebe o golpe.
    @Test
    public void deveAtualizarOChakraDoOponenteDeAcordoComODanoDoJutsoQuandoAtacar() {
        // Arrange
        Jutsu jutsuNinjaAtacante = new Jutsu(5, 10);
        Ninja ninjaAtacante = new Ninja("Naruto", jutsuNinjaAtacante);
        Jutsu jutsuNinjaOponente = new Jutsu(5, 8);
        Ninja ninjaOponente = new Ninja("Gaara", jutsuNinjaOponente);
        int nivelChakraEsperado = 90;

        // Act: só um ataque, não uma batalha completa
        ninjaAtacante.atacar(ninjaOponente);

        // Assert: aqui usamos assertEquals porque estamos
        // comparando valores primitivos (int), não referências
        // de objeto.
        assertEquals(nivelChakraEsperado, ninjaOponente.getChakra());
    }

    // Testa a regra especial: Itachi sempre vence (1º parâmetro)
    // -----------------------------------------------------------
    // Mesmo que o Itachi não tenha o Jutsu mais forte nem sobre
    // com mais chakra, ele precisa vencer só por se chamar
    // "Itachi". Aqui ele é passado como PRIMEIRO parâmetro do
    // método lutar().
    @Test
    public void deveRetornarPrimeiroNinjaComoVencedorQuandoONomeForItachi() {
        Jutsu jutsu = new Jutsu(5, 10);
        Ninja itachi = new Ninja("Itachi", jutsu);
        Ninja outroNinja = new Ninja("Naruto", jutsu);

        Batalha batalha = new Batalha();
        Ninja ninjaVencedor = batalha.lutar(itachi, outroNinja);

        assertSame(itachi, ninjaVencedor);
    }

    // Testa a mesma regra especial, mas com Itachi como
    // SEGUNDO parâmetro do método lutar(). Isso garante que a
    // regra do Itachi funciona independente da posição em que
    // ele é passado.
    @Test
    public void deveRetornarSegundoNinjaComoVencedorQuandoONomeForItachi() {
        Jutsu jutsu = new Jutsu(5, 10);
        Ninja outroNinja = new Ninja("Naruto", jutsu);
        Ninja itachi = new Ninja("Itachi", jutsu);

        Batalha batalha = new Batalha();
        Ninja ninjaVencedor = batalha.lutar(outroNinja, itachi);

        assertSame(itachi, ninjaVencedor);
    }

    // Testa a regra de desempate padrão (sem Itachi envolvido)
    // -----------------------------------------------------------
    // Naruto e Sasuke usam exatamente o MESMO Jutsu (mesmo
    // consumo de chakra, mesmo dano). Como as regras são
    // simétricas, ao final da luta os dois terão o mesmo chakra
    // — ou seja, é um empate de verdade. Nesse caso, quem deve
    // vencer é sempre o PRIMEIRO ninja passado como parâmetro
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