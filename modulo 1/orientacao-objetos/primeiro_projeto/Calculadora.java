/**
 * Calculadora simples com operações matemáticas básicas.
 *
 * Segue apenas o que foi visto nas aulas até aqui:
 * - Aula 02: variáveis e tipos primitivos (double).
 * - Aula 03: operadores aritméticos (+, -, *, /).
 * - Aula 04: estrutura de classe/método usada no próprio exemplo de
 *   Calculadora dado em aula (método público que recebe dois valores
 *   e retorna o resultado, sem validações ou tratamento de erro).
 *
 * Por isso os métodos obrigatórios (soma, subtracao, multiplicacao,
 * divisao) NÃO usam try/catch, throw ou if de validação: esses
 * assuntos ainda não foram vistos em aula, conforme o aviso do
 * enunciado ("Exceto nos desafios, deve ser utilizado apenas o que
 * foi visto em aula!").
 *
 * Já os métodos dos desafios opcionais (raizQuadrada, exponenciacao,
 * bhaskara) usam a classe Math, como o próprio enunciado sugere
 * pesquisar: "Para os desafios, pesquisar sobre a classe Math."
 */
public class Calculadora {

    // double é usado (em vez de int) porque o teste obrigatório
    // "deveDividirCorretamenteQuandoNumerosPossuemPontosFlutuantes"
    // exige suportar números com casas decimais (visto na Aula 02:
    // Tipos Primitivos -> double: Números com casas decimais).

    public double soma(double valor1, double valor2) {
        return valor1 + valor2;
    }

    public double subtracao(double valor1, double valor2) {
        return valor1 - valor2;
    }

    public double multiplicacao(double valor1, double valor2) {
        return valor1 * valor2;
    }

    public double divisao(double valor1, double valor2) {
        return valor1 / valor2;
    }

    // ---------------------------------------------------------------
    // Desafio 1 (opcional): raiz quadrada e exponenciação
    // Usa a classe Math, conforme sugerido no enunciado.
    // ---------------------------------------------------------------

    public double raizQuadrada(double valor) {
        return Math.sqrt(valor);
    }

    public double exponenciacao(double base, double expoente) {
        return Math.pow(base, expoente);
    }

    // ---------------------------------------------------------------
    // Desafio 2 (opcional): Bhaskara
    // Recebe a, b e c e retorna a soma de x' e x''.
    // ---------------------------------------------------------------

    public double bhaskara(double a, double b, double c) {
        double delta = (b * b) - (4 * a * c);
        double raizDelta = Math.sqrt(delta);
        double xLinha = (-b + raizDelta) / (2 * a);
        double xDuasLinhas = (-b - raizDelta) / (2 * a);
        return xLinha + xDuasLinhas;
    }
}
