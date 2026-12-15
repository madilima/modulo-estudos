package batalha;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

// Helper functions for move selection, reused by the
// different Personalidades (several of them need to "choose the
// move that deals the most damage").
//
// Important: the comparison uses Pokemon.estimarDano() (WITHOUT rolling
// for a critical), and not Pokemon.calcularDano(). This is intentional — if
// we used calcularDano() here, every time the Arena decided
// WHICH move to use, it would "spend" a critical-hit roll just to
// compare, and the real critical (when applying the effect) would be
// a different roll. By using estimarDano(), choosing the
// move does not consume any randomness.
final class EstrategiaMovimento {

    private EstrategiaMovimento() {
    }

    // Among the available moves (already filtered by the Arena regarding
    // range and availability), returns the one that deals the most damage,
    // ignoring the status ones (which cause no damage).
    static Optional<Movimento> escolherComMaiorDano(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario) {
        return disponiveis.stream()
                .filter(m -> m.getCategoria() != Categoria.STATUS)
                .max(Comparator.comparingInt(m -> atual.estimarDano(adversario, m)));
    }
}
