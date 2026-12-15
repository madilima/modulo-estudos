import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

/**
 * Fábrica de objetos usados nos testes. Não é uma classe de teste (sem @Test),
 * apenas centraliza a criação de militares e listas de tripulação para evitar
 * duplicação entre as classes de teste.
 */
class TestFixtures {

    private TestFixtures() {
    }

    static List<Militar> tripulacao(Militar... militares) {
        return Arrays.asList(militares);
    }

    static Militar militar(double salario) {
        return new Militar(BigDecimal.valueOf(salario));
    }

    static Elite eliteTodasLicencasValidas(double salario) {
        return new Elite(BigDecimal.valueOf(salario),
                LocalDate.now().plusDays(20),
                LocalDate.now().plusDays(20),
                LocalDate.now().plusDays(20),
                LocalDate.now().plusDays(20));
    }

    static Elite eliteTodasLicencasVencidas(double salario) {
        return new Elite(BigDecimal.valueOf(salario),
                LocalDate.now().minusDays(1),
                LocalDate.now().minusDays(1),
                LocalDate.now().minusDays(1),
                LocalDate.now().minusDays(1));
    }

    /**
     * Elite com a licença de tanque em dia, mas a de caminhão vencida,
     * conforme o exemplo citado no enunciado da aula.
     */
    static Elite eliteLicencaTanqueEmDiaCaminhaoVencida(double salario) {
        return new Elite(BigDecimal.valueOf(salario),
                LocalDate.now().plusDays(20),   // aviao
                LocalDate.now().minusDays(1),   // caminhao (vencida)
                LocalDate.now().plusDays(20),   // helicoptero
                LocalDate.now().plusDays(20));  // tanque
    }

    static EspecialistaDoAr especialistaDoArValido(double salario) {
        return new EspecialistaDoAr(BigDecimal.valueOf(salario),
                LocalDate.now().plusDays(20), LocalDate.now().plusDays(20));
    }

    static EspecialistaDoAr especialistaDoArLicencaAviaoVencida(double salario) {
        return new EspecialistaDoAr(BigDecimal.valueOf(salario),
                LocalDate.now().minusDays(1), LocalDate.now().plusDays(20));
    }

    static EspecialistaTerrestre especialistaTerrestreValido(double salario) {
        return new EspecialistaTerrestre(BigDecimal.valueOf(salario),
                LocalDate.now().plusDays(20), LocalDate.now().plusDays(20));
    }

    static PilotoAviao pilotoAviaoValido(double salario) {
        return new PilotoAviao(BigDecimal.valueOf(salario), LocalDate.now().plusDays(20));
    }

    static PilotoAviao pilotoAviaoVencido(double salario) {
        return new PilotoAviao(BigDecimal.valueOf(salario), LocalDate.now().minusDays(1));
    }

    static PilotoCaminhao pilotoCaminhaoValido(double salario) {
        return new PilotoCaminhao(BigDecimal.valueOf(salario), LocalDate.now().plusDays(20));
    }

    static PilotoCaminhao pilotoCaminhaoVencido(double salario) {
        return new PilotoCaminhao(BigDecimal.valueOf(salario), LocalDate.now().minusDays(1));
    }

    static PilotoHelicoptero pilotoHelicopteroValido(double salario) {
        return new PilotoHelicoptero(BigDecimal.valueOf(salario), LocalDate.now().plusDays(20));
    }

    static PilotoHelicoptero pilotoHelicopteroVencido(double salario) {
        return new PilotoHelicoptero(BigDecimal.valueOf(salario), LocalDate.now().minusDays(1));
    }

    static PilotoTanque pilotoTanqueValido(double salario) {
        return new PilotoTanque(BigDecimal.valueOf(salario), LocalDate.now().plusDays(20));
    }

    static PilotoTanque pilotoTanqueVencido(double salario) {
        return new PilotoTanque(BigDecimal.valueOf(salario), LocalDate.now().minusDays(1));
    }
}
