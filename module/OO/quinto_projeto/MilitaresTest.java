import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertFalse;

class MilitaresTest {

    @Test
    void militarComumDeveArmazenarOSalarioCorretamente() {
        Militar militar = TestFixtures.militar(1500);
        // BigDecimal.equals() é sensível à escala (1500 != 1500.0), por isso comparamos com compareTo.
        assertEquals(0, BigDecimal.valueOf(1500).compareTo(militar.getSalario()));
    }

    @Test
    void eliteDeveArmazenarSalarioETodasAsQuatroLicencas() {
        LocalDate licencaAviao = LocalDate.now().plusDays(1);
        LocalDate licencaCaminhao = LocalDate.now().plusDays(2);
        LocalDate licencaHelicoptero = LocalDate.now().plusDays(3);
        LocalDate licencaTanque = LocalDate.now().plusDays(4);

        Elite elite = new Elite(BigDecimal.valueOf(5000), licencaAviao, licencaCaminhao,
                licencaHelicoptero, licencaTanque);

        assertEquals(BigDecimal.valueOf(5000), elite.getSalario());
        assertEquals(licencaAviao, elite.getLicencaAviao());
        assertEquals(licencaCaminhao, elite.getLicencaCaminhao());
        assertEquals(licencaHelicoptero, elite.getLicencaHelicoptero());
        assertEquals(licencaTanque, elite.getLicencaTanque());
    }

    @Test
    void eliteDeveAceitarLicencasIndependentesEntreSi() {
        // Um piloto de Elite pode estar com uma licença em dia e outra vencida.
        Elite elite = TestFixtures.eliteLicencaTanqueEmDiaCaminhaoVencida(3000);

        assertTrue(elite.getLicencaTanque().isAfter(LocalDate.now()));
        assertFalse(elite.getLicencaCaminhao().isAfter(LocalDate.now()));
    }

    @Test
    void especialistaDoArDeveArmazenarLicencasDeAviaoEHelicoptero() {
        LocalDate licencaAviao = LocalDate.now().plusDays(10);
        LocalDate licencaHelicoptero = LocalDate.now().plusDays(15);

        EspecialistaDoAr especialista = new EspecialistaDoAr(BigDecimal.valueOf(7000),
                licencaAviao, licencaHelicoptero);

        assertEquals(BigDecimal.valueOf(7000), especialista.getSalario());
        assertEquals(licencaAviao, especialista.getLicencaAviao());
        assertEquals(licencaHelicoptero, especialista.getLicencaHelicoptero());
    }

    @Test
    void especialistaTerrestreDeveArmazenarLicencasDeCaminhaoETanque() {
        LocalDate licencaCaminhao = LocalDate.now().plusDays(10);
        LocalDate licencaTanque = LocalDate.now().plusDays(15);

        EspecialistaTerrestre especialista = new EspecialistaTerrestre(BigDecimal.valueOf(6500),
                licencaCaminhao, licencaTanque);

        assertEquals(BigDecimal.valueOf(6500), especialista.getSalario());
        assertEquals(licencaCaminhao, especialista.getLicencaCaminhao());
        assertEquals(licencaTanque, especialista.getLicencaTanque());
    }

    @Test
    void pilotoAviaoDeveArmazenarApenasALicencaDeAviao() {
        LocalDate licenca = LocalDate.now().plusDays(30);
        PilotoAviao piloto = new PilotoAviao(BigDecimal.valueOf(4000), licenca);

        assertEquals(BigDecimal.valueOf(4000), piloto.getSalario());
        assertEquals(licenca, piloto.getLicencaAviao());
    }

    @Test
    void pilotoCaminhaoDeveArmazenarApenasALicencaDeCaminhao() {
        LocalDate licenca = LocalDate.now().plusDays(30);
        PilotoCaminhao piloto = new PilotoCaminhao(BigDecimal.valueOf(3500), licenca);

        assertEquals(BigDecimal.valueOf(3500), piloto.getSalario());
        assertEquals(licenca, piloto.getLicencaCaminhao());
    }

    @Test
    void pilotoHelicopteroDeveArmazenarApenasALicencaDeHelicoptero() {
        LocalDate licenca = LocalDate.now().plusDays(30);
        PilotoHelicoptero piloto = new PilotoHelicoptero(BigDecimal.valueOf(4200), licenca);

        assertEquals(BigDecimal.valueOf(4200), piloto.getSalario());
        assertEquals(licenca, piloto.getLicencaHelicoptero());
    }

    @Test
    void pilotoTanqueDeveArmazenarApenasALicencaDeTanque() {
        LocalDate licenca = LocalDate.now().plusDays(30);
        PilotoTanque piloto = new PilotoTanque(BigDecimal.valueOf(2500), licenca);

        assertEquals(BigDecimal.valueOf(2500), piloto.getSalario());
        assertEquals(licenca, piloto.getLicencaTanque());
    }
}
