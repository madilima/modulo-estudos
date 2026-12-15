/**
 * Simple calculator with basic mathematical operations.
 *
 * It follows only what has been covered in the lessons so far:
 * - Lesson 02: variables and primitive types (double).
 * - Lesson 03: arithmetic operators (+, -, *, /).
 * - Lesson 04: class/method structure used in the very example of
 *   Calculadora given in class (a public method that takes two values
 *   and returns the result, without validations or error handling).
 *
 * That's why the mandatory methods (soma, subtracao, multiplicacao,
 * divisao) do NOT use try/catch, throw, or validation ifs: these
 * topics have not yet been covered in class, as noted in the
 * assignment statement ("Except in the challenges, you should use only
 * what has been covered in class!").
 *
 * The optional challenge methods (raizQuadrada, exponenciacao,
 * bhaskara), on the other hand, use the Math class, as the statement
 * itself suggests researching: "For the challenges, research the Math class."
 */
public class Calculadora {

    // double is used (instead of int) because the mandatory test
    // "deveDividirCorretamenteQuandoNumerosPossuemPontosFlutuantes"
    // requires supporting numbers with decimal places (seen in Lesson 02:
    // Primitive Types -> double: Numbers with decimal places).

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
    // Challenge 1 (optional): square root and exponentiation
    // Uses the Math class, as suggested in the statement.
    // ---------------------------------------------------------------

    public double raizQuadrada(double valor) {
        return Math.sqrt(valor);
    }

    public double exponenciacao(double base, double expoente) {
        return Math.pow(base, expoente);
    }

    // ---------------------------------------------------------------
    // Challenge 2 (optional): Bhaskara
    // Takes a, b, and c and returns the sum of x' and x''.
    // ---------------------------------------------------------------

    public double bhaskara(double a, double b, double c) {
        double delta = (b * b) - (4 * a * c);
        double raizDelta = Math.sqrt(delta);
        double xLinha = (-b + raizDelta) / (2 * a);
        double xDuasLinhas = (-b - raizDelta) / (2 * a);
        return xLinha + xDuasLinhas;
    }
}
