package batalha;

// "Fake" Sorteador used only in the tests: instead of using a real
// Random, it always returns the same result configured in the constructor.
// This is what allows writing tests like "deveDobrarDanoQuandoOcorrerAcertoCritico"
// (using SorteadorFalso(true)) and "deveManterDanoNormalQuandoNaoOcorrerAcertoCritico"
// (using SorteadorFalso(false)) without depending on luck.
class SorteadorFalso implements Sorteador {

    private final boolean resultado;

    SorteadorFalso(boolean resultado) {
        this.resultado = resultado;
    }

    @Override
    public boolean sortear(double probabilidade) {
        return resultado;
    }
}
