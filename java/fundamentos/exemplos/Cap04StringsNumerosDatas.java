// Capítulo 4: Strings, dinheiro com BigDecimal e datas com java.time.
// Rode com:  java Cap04StringsNumerosDatas.java

import java.text.NumberFormat;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;

final Locale BRASIL = Locale.of("pt", "BR");

void main() {
    strings();
    dinheiro();
    datas();
}

void strings() {
    IO.println("--- Strings ---");
    String nome = "  Maria da Silva  ";
    IO.println("[" + nome.strip() + "] maiúsculas: " + nome.strip().toUpperCase());
    IO.println("Começa com 'Maria'? " + nome.strip().startsWith("Maria") + " | contém 'Silva'? " + nome.contains("Silva"));
    IO.println("Partes: " + Arrays.toString(nome.strip().split(" ")));
    IO.println("Vazia ou só espaços? " + "   ".isBlank());
    IO.println("Repetir: " + "ab".repeat(3) + " | juntar: " + String.join(", ", "a", "b", "c"));

    // == compara REFERÊNCIA (se é o mesmo objeto); equals compara o CONTEÚDO
    String a = "java";
    String b = new String("java");
    IO.println("a == b? " + (a == b) + " | a.equals(b)? " + a.equals(b));

    // Strings são imutáveis: concatenar em laço cria muitos objetos. StringBuilder resolve:
    var sb = new StringBuilder();
    for (int i = 1; i <= 5; i++) sb.append(i).append(i < 5 ? "-" : "");
    IO.println("StringBuilder: " + sb);

    IO.println("Formatado: " + "%s tem %d anos e %.1f%% de desconto".formatted("Ana", 30, 12.5));
}

void dinheiro() {
    IO.println("--- Dinheiro: BigDecimal ---");
    IO.println("double: 0.1 + 0.2 = " + (0.1 + 0.2));
    var soma = new BigDecimal("0.1").add(new BigDecimal("0.2"));  // SEMPRE crie a partir de texto
    IO.println("BigDecimal: 0.1 + 0.2 = " + soma);
    IO.println("new BigDecimal(0.1) = " + new BigDecimal(0.1) + "   (o double já veio errado!)");

    var preco = new BigDecimal("199.90");
    var desconto = preco.multiply(new BigDecimal("0.15")).setScale(2, RoundingMode.HALF_EVEN);
    var total = preco.subtract(desconto);
    var moeda = NumberFormat.getCurrencyInstance(BRASIL);
    IO.println("Preço " + moeda.format(preco) + " - 15% (" + moeda.format(desconto) + ") = " + moeda.format(total));

    var parcela = total.divide(new BigDecimal("3"), 2, RoundingMode.HALF_EVEN);  // divide pede escala e arredondamento
    IO.println("3x de " + moeda.format(parcela));

    // equals do BigDecimal considera a escala; para comparar valores, use compareTo
    IO.println("2.0 equals 2.00? " + new BigDecimal("2.0").equals(new BigDecimal("2.00"))
            + " | compareTo == 0? " + (new BigDecimal("2.0").compareTo(new BigDecimal("2.00")) == 0));
}

void datas() {
    IO.println("--- Datas: java.time ---");
    var hoje = LocalDate.of(2026, 10, 17);         // data sem hora (fixa, para a saída ser sempre igual)
    var vencimento = hoje.plusDays(30);
    var aniversario = LocalDate.of(1998, 3, 25);
    var formato = DateTimeFormatter.ofPattern("dd/MM/yyyy");

    IO.println("Hoje: " + hoje.format(formato) + " | vencimento em 30 dias: " + vencimento.format(formato));
    IO.println("Dia da semana do vencimento: " + vencimento.getDayOfWeek().getDisplayName(TextStyle.FULL, BRASIL));
    IO.println("Idade: " + Period.between(aniversario, hoje).getYears() + " anos");
    IO.println("Dias até o fim do ano: " + ChronoUnit.DAYS.between(hoje, LocalDate.of(2026, 12, 31)));
    IO.println("Data por extenso: " + hoje.format(DateTimeFormatter.ofLocalizedDate(FormatStyle.FULL).withLocale(BRASIL)));

    var inicio = LocalDateTime.of(2026, 10, 17, 9, 0);
    var fim = inicio.plusHours(2).plusMinutes(45);
    IO.println("Reunião: " + Duration.between(inicio, fim).toMinutes() + " minutos");

    var emSaoPaulo = ZonedDateTime.of(inicio, ZoneId.of("America/Sao_Paulo"));
    IO.println("Mesmo instante em Lisboa: " + emSaoPaulo.withZoneSameInstant(ZoneId.of("Europe/Lisbon")).toLocalTime());
    IO.println("Lendo texto: " + LocalDate.parse("25/12/2026", formato).getDayOfWeek());
}
