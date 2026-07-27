package batalha;

import java.util.EnumMap;
import java.util.Map;

// Representa a "tabela de efetividade" do enunciado como uma estrutura de
// dados (mapa de mapas), e não como uma sequência de if/else.
//
// Isso é importante porque:
//   1) fica fácil registrar novas combinações de tipos sem tocar em
//      Arena, Pokemon ou Movimento;
//   2) o cálculo de dano só faz UMA chamada (getMultiplicador) e não
//      precisa saber nada sobre "quais tipos existem".
//
// Estrutura: TABELA[tipoDoMovimento][tipoDoDefensor] = multiplicador.
public final class MatrizEfetividade {

    // EnumMap é um Map otimizado para chaves que são enum (mais rápido e
    // com menos memória que um HashMap comum nesse caso).
    private static final Map<Tipo, Map<Tipo, Double>> TABELA = new EnumMap<>(Tipo.class);

    // Bloco estático: roda uma única vez, quando a classe é carregada,
    // preenchendo a tabela com os valores da tabela do enunciado.
    static {
        // Fogo é fraco contra Fogo e Água, mas forte contra Grama.
        registrar(Tipo.FOGO, Tipo.FOGO, 0.5);
        registrar(Tipo.FOGO, Tipo.AGUA, 0.5);
        registrar(Tipo.FOGO, Tipo.GRAMA, 2.0);
        registrar(Tipo.FOGO, Tipo.ELETRICO, 1.0);
        registrar(Tipo.FOGO, Tipo.NORMAL, 1.0);

        // Água é forte contra Fogo, fraca contra Água e Grama.
        registrar(Tipo.AGUA, Tipo.FOGO, 2.0);
        registrar(Tipo.AGUA, Tipo.AGUA, 0.5);
        registrar(Tipo.AGUA, Tipo.GRAMA, 0.5);
        registrar(Tipo.AGUA, Tipo.ELETRICO, 1.0);
        registrar(Tipo.AGUA, Tipo.NORMAL, 1.0);

        // Grama é forte contra Água, fraca contra Fogo e Grama.
        registrar(Tipo.GRAMA, Tipo.FOGO, 0.5);
        registrar(Tipo.GRAMA, Tipo.AGUA, 2.0);
        registrar(Tipo.GRAMA, Tipo.GRAMA, 0.5);
        registrar(Tipo.GRAMA, Tipo.ELETRICO, 1.0);
        registrar(Tipo.GRAMA, Tipo.NORMAL, 1.0);

        // Elétrico é forte contra Água, fraco contra Grama e Elétrico.
        registrar(Tipo.ELETRICO, Tipo.FOGO, 1.0);
        registrar(Tipo.ELETRICO, Tipo.AGUA, 2.0);
        registrar(Tipo.ELETRICO, Tipo.GRAMA, 0.5);
        registrar(Tipo.ELETRICO, Tipo.ELETRICO, 0.5);
        registrar(Tipo.ELETRICO, Tipo.NORMAL, 1.0);

        // Normal é sempre neutro contra todo mundo.
        registrar(Tipo.NORMAL, Tipo.FOGO, 1.0);
        registrar(Tipo.NORMAL, Tipo.AGUA, 1.0);
        registrar(Tipo.NORMAL, Tipo.GRAMA, 1.0);
        registrar(Tipo.NORMAL, Tipo.ELETRICO, 1.0);
        registrar(Tipo.NORMAL, Tipo.NORMAL, 1.0);
    }

    // Construtor privado: esta classe só tem métodos estáticos, então não
    // faz sentido alguém instanciá-la.
    private MatrizEfetividade() {
    }

    // Método auxiliar interno para popular a tabela sem repetir código.
    private static void registrar(Tipo atacante, Tipo defensor, double multiplicador) {
        TABELA.computeIfAbsent(atacante, t -> new EnumMap<>(Tipo.class)).put(defensor, multiplicador);
    }

    // Ponto de entrada usado pelo resto do sistema: dado o tipo de um
    // movimento e o tipo do Pokémon que vai receber o ataque, devolve o
    // multiplicador de dano. Combinações que não foram registradas
    // recebem 1.0 (efeito neutro) em vez de quebrar o programa — isso é
    // o que permite adicionar tipos novos sem alterar esta classe.
    public static double getMultiplicador(Tipo atacante, Tipo defensor) {
        return TABELA.getOrDefault(atacante, Map.of()).getOrDefault(defensor, 1.0);
    }
}
