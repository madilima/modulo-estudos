package batalha;

import java.util.EnumMap;
import java.util.Map;

// Represents the "effectiveness table" from the statement as a data
// structure (map of maps), and not as a sequence of if/else.
//
// This is important because:
//   1) it becomes easy to register new type combinations without touching
//      Arena, Pokemon, or Movimento;
//   2) the damage calculation only makes ONE call (getMultiplicador) and does
//      not need to know anything about "which types exist".
//
// Structure: TABELA[moveType][defenderType] = multiplier.
public final class MatrizEfetividade {

    // EnumMap is a Map optimized for keys that are enums (faster and
    // with less memory than a regular HashMap in this case).
    private static final Map<Tipo, Map<Tipo, Double>> TABELA = new EnumMap<>(Tipo.class);

    // Static block: runs only once, when the class is loaded,
    // filling the table with the values from the statement's table.
    static {
        // Fire is weak against Fire and Water, but strong against Grass.
        registrar(Tipo.FOGO, Tipo.FOGO, 0.5);
        registrar(Tipo.FOGO, Tipo.AGUA, 0.5);
        registrar(Tipo.FOGO, Tipo.GRAMA, 2.0);
        registrar(Tipo.FOGO, Tipo.ELETRICO, 1.0);
        registrar(Tipo.FOGO, Tipo.NORMAL, 1.0);

        // Water is strong against Fire, weak against Water and Grass.
        registrar(Tipo.AGUA, Tipo.FOGO, 2.0);
        registrar(Tipo.AGUA, Tipo.AGUA, 0.5);
        registrar(Tipo.AGUA, Tipo.GRAMA, 0.5);
        registrar(Tipo.AGUA, Tipo.ELETRICO, 1.0);
        registrar(Tipo.AGUA, Tipo.NORMAL, 1.0);

        // Grass is strong against Water, weak against Fire and Grass.
        registrar(Tipo.GRAMA, Tipo.FOGO, 0.5);
        registrar(Tipo.GRAMA, Tipo.AGUA, 2.0);
        registrar(Tipo.GRAMA, Tipo.GRAMA, 0.5);
        registrar(Tipo.GRAMA, Tipo.ELETRICO, 1.0);
        registrar(Tipo.GRAMA, Tipo.NORMAL, 1.0);

        // Electric is strong against Water, weak against Grass and Electric.
        registrar(Tipo.ELETRICO, Tipo.FOGO, 1.0);
        registrar(Tipo.ELETRICO, Tipo.AGUA, 2.0);
        registrar(Tipo.ELETRICO, Tipo.GRAMA, 0.5);
        registrar(Tipo.ELETRICO, Tipo.ELETRICO, 0.5);
        registrar(Tipo.ELETRICO, Tipo.NORMAL, 1.0);

        // Normal is always neutral against everyone.
        registrar(Tipo.NORMAL, Tipo.FOGO, 1.0);
        registrar(Tipo.NORMAL, Tipo.AGUA, 1.0);
        registrar(Tipo.NORMAL, Tipo.GRAMA, 1.0);
        registrar(Tipo.NORMAL, Tipo.ELETRICO, 1.0);
        registrar(Tipo.NORMAL, Tipo.NORMAL, 1.0);
    }

    // Private constructor: this class only has static methods, so it
    // makes no sense for anyone to instantiate it.
    private MatrizEfetividade() {
    }

    // Internal helper method to populate the table without repeating code.
    private static void registrar(Tipo atacante, Tipo defensor, double multiplicador) {
        TABELA.computeIfAbsent(atacante, t -> new EnumMap<>(Tipo.class)).put(defensor, multiplicador);
    }

    // Entry point used by the rest of the system: given a move's
    // type and the type of the Pokémon that will receive the attack, returns the
    // damage multiplier. Combinations that were not registered
    // get 1.0 (neutral effect) instead of breaking the program — this is
    // what allows adding new types without changing this class.
    public static double getMultiplicador(Tipo atacante, Tipo defensor) {
        return TABELA.getOrDefault(atacante, Map.of()).getOrDefault(defensor, 1.0);
    }
}
