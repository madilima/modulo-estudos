// Classe Batalha
// -------------------------------------------------------------
// Essa classe representa a "regra do jogo": ela não guarda
// nenhum dado sobre um Ninja específico, ela só sabe COMO uma
// luta deve acontecer entre dois Ninjas quaisquer que recebermos
// por parâmetro. Por isso ela tem só um método público, como
// pede o enunciado.
public class Batalha {

    // Método lutar()
    // Recebe os dois ninjas que vão lutar e devolve o Ninja
    // vencedor. É o único método público da classe porque é a
    // única coisa que "quem usa" a Batalha precisa saber fazer:
    // mandar dois ninjas lutarem e receber o resultado.
    public Ninja lutar(Ninja primeiroNinja, Ninja segundoNinja) {

        // Laço de repetição (for)
        // O enunciado pede que cada Ninja ataque o oponente
        // 3 vezes. Por isso repetimos o bloco abaixo 3 vezes
        // (i = 0, 1, 2 -> três execuções no total).
        for (int i = 0; i < 3; i++) {
            // Nessa "rodada", primeiro o primeiroNinja ataca o
            // segundoNinja...
            primeiroNinja.atacar(segundoNinja);
            // ...e depois o segundoNinja ataca de volta o
            // primeiroNinja. Assim, ao final do laço, os dois
            // ninjas terão atacado exatamente 3 vezes cada um.
            segundoNinja.atacar(primeiroNinja);
        }

        // Regra especial do Itachi
        // Depois que a luta (os ataques) já aconteceu, verificamos
        // se algum dos ninjas se chama "Itachi". Se for o caso,
        // ele vence sempre, não importa o que tenha acontecido
        // com o chakra durante a luta. Por isso essa verificação
        // vem ANTES de compararmos o chakra dos dois.
        if (primeiroNinja.getNome().equals("Itachi")) {
            return primeiroNinja;
        }

        if (segundoNinja.getNome().equals("Itachi")) {
            return segundoNinja;
        }

        // Comparação de chakra (Operador Relacional >)
        // Se nenhum dos dois for o Itachi, o vencedor é quem
        // sobrou com mais chakra ao final da luta. Aqui usamos o
        // operador relacional ">" para comparar os dois valores.
        if (segundoNinja.getChakra() > primeiroNinja.getChakra()) {
            return segundoNinja;
        }

        // Empate (ou vitória do primeiro Ninja)
        // Se a condição acima for falsa, significa que o
        // primeiroNinja tem chakra maior OU IGUAL ao do
        // segundoNinja. Em ambos os casos, quem vence é o
        // primeiroNinja — exatamente a regra de desempate pedida
        // no enunciado ("o Ninja do primeiro parâmetro deve ser
        // retornado como vencedor").
        return primeiroNinja;
    }
}