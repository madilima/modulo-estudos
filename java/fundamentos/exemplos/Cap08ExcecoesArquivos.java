// Capítulo 8: exceções e arquivos.
// Rode com:  java Cap08ExcecoesArquivos.java   (cria e apaga arquivos numa pasta temporária)

import java.io.BufferedWriter;
import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;

// Exceção de NEGÓCIO própria. Unchecked (RuntimeException): quem chama não é obrigado a tratar.
class EstoqueInsuficienteException extends RuntimeException {
    private final int disponivel;

    EstoqueInsuficienteException(String produto, int pedido, int disponivel) {
        super("Estoque insuficiente de " + produto + ": pedido " + pedido + ", disponível " + disponivel);
        this.disponivel = disponivel;
    }

    int disponivel() { return disponivel; }
}

record Item(String produto, int quantidade, BigDecimal preco) {}

// Um "recurso" que precisa ser fechado: quem implementa AutoCloseable pode ir no try-with-resources
class Conexao implements AutoCloseable {
    Conexao() { IO.println("  conexão aberta"); }
    void consultar() { IO.println("  consultando..."); }
    @Override public void close() { IO.println("  conexão FECHADA (mesmo se der erro)"); }
}

void main() throws IOException {
    excecoes();
    arquivos();
}

void retirar(Map<String, Integer> estoque, String produto, int quantidade) {
    int disponivel = estoque.getOrDefault(produto, 0);
    if (quantidade > disponivel) throw new EstoqueInsuficienteException(produto, quantidade, disponivel);
    estoque.put(produto, disponivel - quantidade);
}

void excecoes() {
    IO.println("--- Exceções ---");
    var estoque = new HashMap<>(Map.of("caneta", 10));
    try {
        retirar(estoque, "caneta", 3);
        retirar(estoque, "caneta", 50);
        IO.println("esta linha não roda");
    } catch (EstoqueInsuficienteException e) {
        IO.println("Erro: " + e.getMessage() + " (dá para oferecer " + e.disponivel() + ")");
    } finally {
        IO.println("finally: roda sempre. Estoque agora: " + estoque);
    }

    // Vários tipos de erro no mesmo catch (multi-catch)
    for (String entrada : List.of("42", "abc", "")) {
        try {
            int numero = Integer.parseInt(entrada);
            IO.println("100 / " + numero + " = " + 100 / (numero - 42));
        } catch (NumberFormatException | ArithmeticException e) {
            IO.println("'" + entrada + "' deu " + e.getClass().getSimpleName() + ": " + e.getMessage());
        }
    }

    IO.println("try-with-resources:");
    try (var conexao = new Conexao()) {
        conexao.consultar();
        throw new IllegalStateException("falhou no meio");
    } catch (IllegalStateException e) {
        IO.println("  tratado: " + e.getMessage());
    }

    // Encadeando a causa: a exceção nova guarda a original (aparece como "Caused by" no stack trace)
    try {
        try {
            Files.readString(Path.of("nao-existe.txt"));
        } catch (IOException e) {
            throw new UncheckedIOException("Não foi possível ler a configuração", e);
        }
    } catch (UncheckedIOException e) {
        IO.println("Erro: " + e.getMessage() + " | causa: " + e.getCause().getClass().getSimpleName());
    }
}

void arquivos() throws IOException {
    IO.println("--- Arquivos (java.nio.file) ---");
    Path pasta = Files.createTempDirectory("exemplo-java");
    Path csv = pasta.resolve("pedido.csv");

    var itens = List.of(new Item("Caneta", 10, new BigDecimal("2.50")),
            new Item("Caderno", 3, new BigDecimal("18.90")),
            new Item("Mochila", 1, new BigDecimal("149.90")));

    // Escrevendo linha a linha com um BufferedWriter (fechado pelo try-with-resources)
    try (BufferedWriter escritor = Files.newBufferedWriter(csv, StandardCharsets.UTF_8)) {
        escritor.write("produto;quantidade;preco");
        escritor.newLine();
        for (var item : itens) {
            escritor.write(item.produto() + ";" + item.quantidade() + ";" + item.preco());
            escritor.newLine();
        }
    }
    IO.println("Arquivo criado com " + Files.size(csv) + " bytes:");
    IO.print(Files.readString(csv));

    // Lendo e calculando: Files.lines devolve um Stream (e também precisa ser fechado)
    BigDecimal total;
    try (var linhas = Files.lines(csv)) {
        total = linhas.skip(1)                                   // pula o cabeçalho
                .map(linha -> linha.split(";"))
                .map(c -> new BigDecimal(c[2]).multiply(new BigDecimal(c[1])))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
    IO.println("Total do pedido: R$ " + total);

    Files.writeString(pasta.resolve("log.txt"), "linha 1\n");
    Files.writeString(pasta.resolve("log.txt"), "linha 2\n", StandardOpenOption.APPEND);
    IO.println("log.txt: " + Files.readAllLines(pasta.resolve("log.txt")));

    try (var arquivos = Files.list(pasta)) {
        IO.println("Arquivos na pasta: " + arquivos.map(p -> p.getFileName().toString()).sorted().toList());
    }

    // Limpeza
    try (var arquivos = Files.list(pasta)) {
        for (Path p : arquivos.toList()) Files.delete(p);
    }
    Files.delete(pasta);
    IO.println("Pasta temporária apagada: " + !Files.exists(pasta));
}
