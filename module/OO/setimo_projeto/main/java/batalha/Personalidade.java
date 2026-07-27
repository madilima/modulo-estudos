package batalha;

import java.util.List;

// Define COMO um treinador escolhe seus movimentos e decide trocas
// voluntárias durante a batalha. Cada personalidade é uma constante do
// enum com seu próprio comportamento (enum com corpo por constante) —
// isso evita qualquer if/else do tipo "if (personalidade == CAUTELOSO)"
// espalhado pela Arena, e também evita decidir qualquer coisa olhando
// para o nome de um Pokémon.
public enum Personalidade {

    // Nunca troca voluntariamente e escolhe o movimento físico ou
    // especial que causa mais dano. Se só houver movimento de status
    // disponível, usa o primeiro da lista.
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

    // Pode trocar voluntariamente no máximo uma vez a cada cinco turnos.
    // Quando possível, troca para um Pokémon com vantagem de tipo contra
    // o adversário e, ao atacar, escolhe o movimento que causa mais dano.
    CAUTELOSO {
        @Override
        public Movimento escolherMovimento(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario) {
            return EstrategiaMovimento.escolherComMaiorDano(disponiveis, atual, adversario)
                    .orElseGet(() -> disponiveis.get(0));
        }

        @Override
        public boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca) {
            // "a cada 5 turnos" = precisa ter passado ao menos 5 turnos
            // desde a última troca voluntária deste treinador.
            return turnoAtual - turnoUltimaTroca >= 5;
        }
    },

    // Quando o efeito ainda não foi usado, utiliza um movimento de
    // status antes de movimentos que causam dano; depois disso, passa a
    // escolher o movimento que causa mais dano, como as demais.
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

    // Escolhe um movimento dentre os já filtrados pela Arena como
    // "alcançáveis" nesta rodada (ela cuida de alcance e disponibilidade
    // antes de chamar este método).
    public abstract Movimento escolherMovimento(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario);

    // Indica se o treinador pode trocar voluntariamente de Pokémon neste
    // turno. turnoUltimaTroca vem como -100 quando o treinador ainda
    // nunca trocou voluntariamente (um valor bem distante o suficiente
    // para nunca bloquear a primeira troca).
    public abstract boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca);
}
