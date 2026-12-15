package batalha;

// Esta interface existe para ISOLAR a aleatoriedade do resto do sistema.
// Em vez de o Pokémon chamar "new Random()" diretamente dentro do cálculo
// de dano (o que tornaria os testes imprevisíveis), ele recebe um
// Sorteador já pronto e apenas pergunta "esse evento aconteceu ou não?".
//
// Em produção usamos SorteadorAleatorio (que por baixo dos panos usa
// Random de verdade). Nos testes, usamos um Sorteador falso que sempre
// devolve true ou sempre false, permitindo testar separadamente:
//   - o que acontece QUANDO ocorre acerto crítico;
//   - o que acontece QUANDO NÃO ocorre acerto crítico.
public interface Sorteador {

    // Recebe uma probabilidade entre 0.0 (nunca) e 1.0 (sempre) e diz
    // se, "nesta jogada", o evento deve ou não ocorrer.
    boolean sortear(double probabilidade);
}
