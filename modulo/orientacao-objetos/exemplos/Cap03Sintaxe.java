// Capítulo 3: a sintaxe essencial, do jeito atual.
// Rode com:  java Cap03Sintaxe.java

void main() {
    tiposEVar();
    operadores();
    condicionais();
    lacos();
    arrays();
    textBlock();
}

void tiposEVar() {
    IO.println("--- Tipos e var ---");
    int idade = 30;                 // inteiro (32 bits)
    long populacao = 213_000_000L;  // inteiro grande; o _ só ajuda a ler
    double preco = 19.90;           // número com casas decimais (aproximado!)
    boolean ativo = true;
    char letra = 'A';
    String nome = "Maria";          // String não é primitivo: é um objeto

    var cidade = "Porto Alegre";    // var: o compilador descobre o tipo (String)
    final int MAXIMO = 10;          // final: não pode mudar depois

    IO.println(nome + ", " + idade + " anos, " + cidade + " | ativo=" + ativo + " letra=" + letra);
    IO.println("População: " + populacao + " | preço: " + preco + " | máximo: " + MAXIMO);
}

void operadores() {
    IO.println("--- Operadores ---");
    IO.println("7 / 2 = " + (7 / 2) + "   (divisão de inteiros corta a parte decimal)");
    IO.println("7 / 2.0 = " + (7 / 2.0));
    IO.println("7 % 2 = " + (7 % 2) + "   (resto)");
    IO.println("0.1 + 0.2 = " + (0.1 + 0.2) + "   (double é aproximado: dinheiro usa BigDecimal)");
    int maior = Integer.MAX_VALUE;
    IO.println("Integer.MAX_VALUE + 1 = " + (maior + 1) + "   (estouro: volta para o negativo!)");
    int x = 5;
    x += 3;   // x = x + 3
    x++;      // x = x + 1
    IO.println("x = " + x + " | x > 5 && x < 10: " + (x > 5 && x < 10));
}

void condicionais() {
    IO.println("--- if e switch ---");
    int nota = 7;
    String situacao = nota >= 7 ? "aprovado" : nota >= 5 ? "recuperação" : "reprovado";
    IO.println("Nota " + nota + ": " + situacao);

    // switch como EXPRESSÃO (devolve um valor), com setas: sem "break" e sem cair no próximo caso
    var dia = DayOfWeek.SATURDAY;
    String tipo = switch (dia) {
        case SATURDAY, SUNDAY -> "fim de semana";
        case FRIDAY -> "quase fim de semana";
        default -> "dia útil";
    };
    IO.println(dia + " é " + tipo);

    // yield: quando o caso precisa de mais de uma linha
    int mes = 2;
    int dias = switch (mes) {
        case 2 -> {
            boolean bissexto = Year.isLeap(2028);
            yield bissexto ? 29 : 28;
        }
        case 4, 6, 9, 11 -> 30;
        default -> 31;
    };
    IO.println("Fevereiro de 2028 tem " + dias + " dias");
}

void lacos() {
    IO.println("--- Laços ---");
    for (int i = 1; i <= 3; i++) {
        IO.print("for " + i + "  ");
    }
    IO.println("");

    int contador = 3;
    while (contador > 0) {
        IO.print("while " + contador-- + "  ");
    }
    IO.println("");

    for (String fruta : List.of("maçã", "banana", "uva")) {   // for-each
        if (fruta.equals("banana")) continue;                   // pula esta volta
        IO.print(fruta + "  ");
    }
    IO.println("");
}

void arrays() {
    IO.println("--- Arrays ---");
    int[] notas = {8, 6, 10, 7};
    int soma = 0;
    for (int n : notas) soma += n;
    IO.println("Notas: " + Arrays.toString(notas) + " | média: " + (double) soma / notas.length);

    int[] copia = notas.clone();
    Arrays.sort(copia);
    IO.println("Ordenadas (cópia): " + Arrays.toString(copia) + " | original: " + Arrays.toString(notas));

    String[][] tabuleiro = new String[2][3];   // matriz 2 x 3, começa com null
    tabuleiro[0][1] = "X";
    IO.println("Matriz: " + Arrays.deepToString(tabuleiro));
}

void textBlock() {
    IO.println("--- Text block ---");
    String json = """
        {
          "nome": "Maria",
          "curso": "Java"
        }
        """;
    IO.print(json);
}
