// Capítulo 2: o menor programa Java (Java 25).
// Num "arquivo compacto" não é preciso escrever a classe nem "public static":
// o Java cria a classe sozinho e já importa o módulo java.base (List, Map, LocalDate...).
//
// Rode com:  java Cap02OlaMundo.java   (o Java compila e executa na hora)

void main() {
    IO.println("Olá, mundo!");
    IO.println("Java " + Runtime.version().feature() + " rodando em " + System.getProperty("os.name"));

    var linguagens = List.of("Java", "Kotlin", "Scala");   // List veio do import automático
    IO.println("Linguagens da JVM: " + linguagens);
    IO.println("Hoje é " + LocalDate.now().getDayOfWeek());
}

// O mesmo programa no jeito "clássico" (que você vai ver em todo projeto Maven):
//
// public class OlaMundo {
//     public static void main(String[] args) {
//         System.out.println("Olá, mundo!");
//     }
// }
