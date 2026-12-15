package batalha;

// Sorteador "falso" usado só nos testes: em vez de usar Random de
// verdade, sempre devolve o mesmo resultado configurado no construtor.
// É isso que permite escrever testes como "deveDobrarDanoQuandoOcorrerAcertoCritico"
// (usando SorteadorFalso(true)) e "deveManterDanoNormalQuandoNaoOcorrerAcertoCritico"
// (usando SorteadorFalso(false)) sem depender de sorte.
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
