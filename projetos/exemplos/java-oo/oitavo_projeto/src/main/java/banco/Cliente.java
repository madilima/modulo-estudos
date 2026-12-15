package banco;

public record Cliente(String nome, Cpf cpf) {

    public Cliente {
        if (nome == null || nome.isBlank()) throw new ValorInvalidoException("Nome obrigatório");
        nome = nome.strip();
    }
}
