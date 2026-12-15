package batalha;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

// Funções auxiliares de escolha de movimento, reaproveitadas pelas
// diferentes Personalidades (várias delas precisam "escolher o
// movimento que causa mais dano").
//
// Importante: a comparação usa Pokemon.estimarDano() (SEM sortear
// crítico), e não Pokemon.calcularDano(). Isso é proposital — se
// usássemos calcularDano() aqui, cada vez que a Arena fosse decidir
// QUAL movimento usar, ela "gastaria" um sorteio de crítico só para
// comparar, e o crítico de verdade (na hora de aplicar o efeito) seria
// outro sorteio diferente. Ao usar estimarDano(), a escolha do
// movimento não consome nenhuma aleatoriedade.
final class EstrategiaMovimento {

    private EstrategiaMovimento() {
    }

    // Dentre os movimentos disponíveis (já filtrados pela Arena quanto a
    // alcance e disponibilidade), devolve o que causa mais dano,
    // ignorando os de status (que não causam dano).
    static Optional<Movimento> escolherComMaiorDano(List<Movimento> disponiveis, Pokemon atual, Pokemon adversario) {
        return disponiveis.stream()
                .filter(m -> m.getCategoria() != Categoria.STATUS)
                .max(Comparator.comparingInt(m -> atual.estimarDano(adversario, m)));
    }
}
