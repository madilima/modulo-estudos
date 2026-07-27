package batalha;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

// Representa um treinador Pokémon: tem um nome, um time ordenado de
// Pokémon, no máximo um item, uma personalidade e sabe qual é o seu
// Pokémon ativo no momento.
public class Treinador {

    private final String nome;
    private final List<Pokemon> time = new ArrayList<>();
    private final Item item; // pode ser null (nem todo treinador precisa ter item)
    private final Personalidade personalidade;
    private int indicePokemonAtivo = 0; // aponta para a posição do Pokémon ativo dentro de "time"

    // Três construtores exigidos pelo enunciado, do mais simples ao mais completo.

    // Só o nome: sem item, personalidade padrão IMPRUDENTE.
    public Treinador(String nome) {
        this(nome, null, Personalidade.IMPRUDENTE);
    }

    // Nome e item: personalidade continua sendo IMPRUDENTE.
    public Treinador(String nome, Item item) {
        this(nome, item, Personalidade.IMPRUDENTE);
    }

    // Nome, item e personalidade: os três construtores acima sempre
    // "caem" neste, evitando repetir código (encadeamento de construtores).
    public Treinador(String nome, Item item, Personalidade personalidade) {
        this.nome = nome;
        this.item = item;
        this.personalidade = personalidade;
    }

    // Adiciona um Pokémon ao final do time. O primeiro Pokémon
    // adicionado se torna automaticamente o ativo, pois indicePokemonAtivo
    // começa em 0.
    public void adicionarAoTime(Pokemon pokemon) {
        time.add(pokemon);
    }

    // Devolve o Pokémon atualmente em campo por este treinador, ou null
    // se o índice estiver fora dos limites do time (por exemplo, time vazio).
    public Pokemon getPokemonAtual() {
        if (indicePokemonAtivo < 0 || indicePokemonAtivo >= time.size()) {
            return null;
        }
        return time.get(indicePokemonAtivo);
    }

    // Verdadeiro quando TODOS os Pokémon do time foram derrotados —
    // condição de derrota do treinador (e, na Arena, de fim de batalha).
    public boolean perdeu() {
        return !time.isEmpty() && time.stream().allMatch(Pokemon::isDerrotado);
    }

    public String getNome() {
        return nome;
    }

    public Item getItem() {
        return item;
    }

    public Personalidade getPersonalidade() {
        return personalidade;
    }

    // List.copyOf devolve uma cópia imutável: quem chama pode ver o time,
    // mas não pode alterá-lo por fora dos métodos do Treinador.
    public List<Pokemon> getTime() {
        return List.copyOf(time);
    }

    // Chamado pela Arena quando o Pokémon ativo é derrotado: avança para
    // o próximo Pokémon VIVO do time (pulando os que já foram
    // derrotados) e devolve o novo ativo, ou null se não sobrar nenhum.
    // Pacote-privado: só a Arena deveria chamar isso, não é parte da
    // "API pública" do Treinador pedida no enunciado.
    Pokemon avancarParaProximoPokemon() {
        indicePokemonAtivo++;
        while (indicePokemonAtivo < time.size() && time.get(indicePokemonAtivo).isDerrotado()) {
            indicePokemonAtivo++;
        }
        return getPokemonAtual();
    }

    // Troca o Pokémon ativo para o informado (usado nas trocas
    // voluntárias que a Arena decide, de acordo com a personalidade).
    // Se o Pokémon não estava no time por algum motivo, ele é adicionado.
    void trocarPokemonAtivo(Pokemon novo) {
        int indice = time.indexOf(novo);
        if (indice == -1) {
            time.add(novo);
            indice = time.size() - 1;
        }
        this.indicePokemonAtivo = indice;
    }

    // Usado pela personalidade CAUTELOSO: procura, entre os Pokémon do
    // time que NÃO são o ativo e ainda não foram derrotados, um cujo
    // tipo tenha vantagem (multiplicador > 1.0) contra o tipo do
    // adversário informado. Repare que aqui usamos a MESMA
    // MatrizEfetividade do cálculo de dano — não inventamos uma regra
    // nova só para trocas.
    Optional<Pokemon> buscarPokemonComVantagem(Pokemon adversario) {
        Pokemon atual = getPokemonAtual();
        return time.stream()
                .filter(p -> !p.isDerrotado())
                .filter(p -> p != atual)
                .filter(p -> MatrizEfetividade.getMultiplicador(p.getTipo(), adversario.getTipo()) > 1.0)
                .findFirst();
    }

    // equals/hashCode/toString exigidos pelo enunciado. Dois Treinadores
    // são considerados "iguais" se tiverem o mesmo nome — o time e a
    // personalidade não entram na comparação.
    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Treinador)) {
            return false;
        }
        Treinador treinador = (Treinador) o;
        return Objects.equals(nome, treinador.nome);
    }

    @Override
    public int hashCode() {
        return Objects.hash(nome);
    }

    @Override
    public String toString() {
        return "Treinador{nome='" + nome + "', personalidade=" + personalidade + '}';
    }
}
