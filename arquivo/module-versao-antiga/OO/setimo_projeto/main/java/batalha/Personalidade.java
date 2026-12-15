package batalha;

import java.util.List;

// Defines HOW a trainer chooses their moves and decides voluntary
// switches during the battle. Each personality is a constant of the
// enum with its own behavior (enum with a body per constant) —
// this avoids any if/else like "if (personalidade == CAUTELOSO)"
// scattered across the Arena, and also avoids deciding anything by looking
// at a Pokémon's name.
public enum Personalidade {

    // Never switches voluntarily and chooses the physical or
    // special move that deals the most damage. If only a status move is
    // available, it uses the first one in the list.
    IMPRUDENTE {
        @Override
        public Movimento escolherMovimento(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario) {
            return EstrategiaMovimento.escolherComMaiorDano(disponiveis, atual, adversario)
                    .orElseGet(() -> disponiveis.get(0));
        }

        @Override
        public boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca) {
            return false;
        }
    },

    // Can switch voluntarily at most once every five turns.
    // When possible, it switches to a Pokémon with a type advantage against
    // the opponent and, when attacking, chooses the move that deals the most damage.
    CAUTELOSO {
        @Override
        public Movimento escolherMovimento(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario) {
            return EstrategiaMovimento.escolherComMaiorDano(disponiveis, atual, adversario)
                    .orElseGet(() -> disponiveis.get(0));
        }

        @Override
        public boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca) {
            // "every 5 turns" = at least 5 turns must have passed
            // since this trainer's last voluntary switch.
            return turnoAtual - turnoUltimaTroca >= 5;
        }
    },

    // When the effect has not yet been used, it uses a
    // status move before damage-dealing moves; after that, it starts
    // choosing the move that deals the most damage, like the others.
    ESTRATEGISTA {
        @Override
        public Movimento escolherMovimento(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario) {
            return disponiveis.stream()
                    .filter(m -> m.getCategoria() == Categoria.STATUS)
                    .findFirst()
                    .or(() -> EstrategiaMovimento.escolherComMaiorDano(disponiveis, atual, adversario))
                    .orElseGet(() -> disponiveis.get(0));
        }

        @Override
        public boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca) {
            return false;
        }
    };

    // Chooses a move from those already filtered by the Arena as
    // "reachable" this round (it handles range and availability
    // before calling this method).
    public abstract Movimento escolherMovimento(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario);

    // Indicates whether the trainer can voluntarily switch Pokémon on this
    // turn. turnoUltimaTroca comes as -100 when the trainer has still
    // never switched voluntarily (a value far enough away
    // to never block the first switch).
    public abstract boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca);
}
