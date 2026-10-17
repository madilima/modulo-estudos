package banco;

/**
 * CPF como um tipo próprio (e não uma String solta): só existe CPF válido no sistema.
 * Record: imutável, com equals/hashCode/toString prontos.
 */
public record Cpf(String numero) {

    public Cpf {
        if (numero == null) throw new ValorInvalidoException("CPF obrigatório");
        numero = numero.replaceAll("\\D", "");   // no construtor compacto dá para ajustar o parâmetro
        if (!valido(numero)) throw new ValorInvalidoException("CPF inválido: " + numero);
    }

    /** 12345678909 -> 123.456.789-09 */
    public String formatado() {
        return numero.replaceAll("(\\d{3})(\\d{3})(\\d{3})(\\d{2})", "$1.$2.$3-$4");
    }

    static boolean valido(String digitos) {
        if (digitos.length() != 11 || digitos.chars().distinct().count() == 1) return false;
        return digitoVerificador(digitos, 9) == digitos.charAt(9) - '0'
                && digitoVerificador(digitos, 10) == digitos.charAt(10) - '0';
    }

    private static int digitoVerificador(String digitos, int quantidade) {
        int soma = 0;
        for (int i = 0; i < quantidade; i++) {
            soma += (digitos.charAt(i) - '0') * (quantidade + 1 - i);
        }
        int resto = (soma * 10) % 11;
        return resto == 10 ? 0 : resto;
    }

    @Override
    public String toString() {
        return formatado();
    }
}
