import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

/**
 * Factory for objects used in the tests. It is not a test class (no @Test),
 * it just centralizes the creation of military personnel and crew lists to avoid
 * duplication across the test classes.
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
     * Elite with the tank license up to date, but the truck one expired,
     * as in the example mentioned in the lesson statement.
     */
    static Elite eliteLicencaTanqueEmDiaCaminhaoVencida(double salario) {
        return new Elite(BigDecimal.valueOf(salario),
                LocalDate.now().plusDays(20),   // airplane
                LocalDate.now().minusDays(1),   // truck (expired)
                LocalDate.now().plusDays(20),   // helicopter
                LocalDate.now().plusDays(20));  // tank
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
