package batalha;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

// A Arena é o "juiz" da batalha: ela mantém o mapa de 10 posições, sabe
// a ordem dos turnos e decide o fluxo de cada rodada. Mas ela NUNCA
// decide o valor do dano, a efetividade de tipos ou qual movimento
// escolher com base no nome de um Pokémon — essas regras já vêm
// prontas de Pokemon, MatrizEfetividade e Personalidade. A Arena só as
// ORQUESTRA, na ordem certa.
public class Arena {

    public static final int TAMANHO_MAPA = 10;

    // Representa o "chão" da arena: cada posição do array ou está vazia
    // (null) ou tem um Pokémon nela.
    private final Pokemon[] mapa = new Pokemon[TAMANHO_MAPA];
    private final Treinador treinador1;
    private final Treinador treinador2;
    private final Sorteador sorteador;
    private int turnoAtual = 0;

    // Pokémon que acabaram de entrar no mapa por causa de uma derrota, e
    // por isso NÃO PODEM agir na rodada em que entraram (regra do
    // enunciado). Um Pokémon fica neste conjunto só até a próxima vez
    // que a rodada for registrada — depois disso, ele volta a agir normalmente.
    private final Set<Pokemon> recemInseridos = new HashSet<>();

    // Guarda em qual turno cada treinador fez sua última troca
    // voluntária, para o CAUTELOSO respeitar o limite de "uma troca a
    // cada cinco turnos".
    private final Map<Treinador, Integer> ultimaTrocaVoluntaria = new HashMap<>();

    // Construtor "de produção": usa aleatoriedade de verdade.
    public Arena(Treinador treinador1, Treinador treinador2) {
        this(treinador1, treinador2, new SorteadorAleatorio());
    }

    // Construtor "testável": permite injetar um Sorteador controlado,
    // essencial para escrever cenários de teste determinísticos.
    public Arena(Treinador treinador1, Treinador treinador2, Sorteador sorteador) {
        this.treinador1 = treinador1;
        this.treinador2 = treinador2;
        this.sorteador = sorteador;
        posicionarInicial();
    }

    // Regra do enunciado: o Pokémon do primeiro treinador entra na
    // posição 0 (e avança para a direita); o do segundo entra na
    // posição 9 (e avança para a esquerda).
    private void posicionarInicial() {
        // Propaga o Sorteador da Arena para TODOS os Pokémon dos dois
        // times (inclusive os que ainda estão no banco). Isso garante
        // que, se alguém construir a Arena com um Sorteador controlado
        // (para testes determinísticos), esse controle realmente valha
        // para o cálculo de dano de qualquer Pokémon que entrar em
        // campo — mesmo Pokémon concretos como Charmander, que por
        // padrão vêm com seu próprio SorteadorAleatorio.
        aplicarSorteadorATodoOTime(treinador1);
        aplicarSorteadorATodoOTime(treinador2);
        Pokemon pokemon1 = treinador1.getPokemonAtual();
        Pokemon pokemon2 = treinador2.getPokemonAtual();
        if (pokemon1 != null) {
            mapa[0] = pokemon1;
        }
        if (pokemon2 != null) {
            mapa[9] = pokemon2;
        }
    }

    private void aplicarSorteadorATodoOTime(Treinador treinador) {
        for (Pokemon pokemon : treinador.getTime()) {
            pokemon.setSorteador(sorteador);
        }
    }

    // Devolve qual Pokémon está numa posição (ou null se estiver vazia).
    public Pokemon buscarPosicao(int posicao) {
        validarPosicao(posicao);
        return mapa[posicao];
    }

    // Sobrecarga: dado um Pokémon, devolve em qual posição ele está, ou
    // -1 se ele não estiver no mapa (por exemplo, já foi derrotado e removido).
    public int buscarPosicao(Pokemon pokemon) {
        for (int i = 0; i < TAMANHO_MAPA; i++) {
            if (mapa[i] == pokemon) {
                return i;
            }
        }
        return -1;
    }

    // Monta a representação textual do mapa pedida no enunciado, do
    // tipo "|C| | | | | | | | |S|", usando a primeira letra do nome de
    // cada Pokémon presente (ou espaço em branco para posições vazias).
    public String exibirMapa() {
        StringBuilder sb = new StringBuilder();
        for (Pokemon pokemon : mapa) {
            sb.append('|').append(pokemon == null ? " " : String.valueOf(pokemon.getNome().charAt(0)));
        }
        sb.append('|');
        return sb.toString();
    }

    // Coloca um Pokémon numa posição livre, removendo-o de onde ele
    // estava antes (se estava em algum lugar). Se a posição já estiver
    // ocupada por OUTRO Pokémon, não faz nada e devolve false — isso é o
    // que impede dois Pokémon de ocuparem a mesma posição.
    public boolean colocarNaPosicao(Pokemon pokemon, int posicao) {
        validarPosicao(posicao);
        if (mapa[posicao] != null && mapa[posicao] != pokemon) {
            return false;
        }
        int posicaoAntiga = buscarPosicao(pokemon);
        if (posicaoAntiga != -1) {
            mapa[posicaoAntiga] = null;
        }
        mapa[posicao] = pokemon;
        return true;
    }

    // Move um Pokémon já presente no mapa diretamente para uma posição
    // de destino (usado internamente e também pelos testes, para montar
    // cenários específicos).
    public boolean moverPokemon(Pokemon pokemon, int destino) {
        validarPosicao(destino);
        int origem = buscarPosicao(pokemon);
        if (origem == -1) {
            return false;
        }
        if (mapa[destino] != null && mapa[destino] != pokemon) {
            return false;
        }
        mapa[origem] = null;
        mapa[destino] = pokemon;
        return true;
    }

    // Implementa a regra de deslocamento do enunciado: o Pokémon anda em
    // direção ao adversário, 1 posição se sua velocidade for menor que
    // 80, ou até 2 posições se for maior ou igual a 80 — mas nunca pode
    // ultrapassar o adversário nem entrar numa posição já ocupada.
    public void moverEmDirecaoAoAdversario(Pokemon pokemon, Pokemon adversario) {
        int posicaoAtual = buscarPosicao(pokemon);
        int posicaoAdversario = buscarPosicao(adversario);
        if (posicaoAtual == -1 || posicaoAdversario == -1) {
            return;
        }
        // Integer.compare devolve -1, 0 ou 1: é o "sentido" do movimento
        // (para a direita ou para a esquerda).
        int direcao = Integer.compare(posicaoAdversario, posicaoAtual);
        if (direcao == 0) {
            return; // já está na mesma posição do adversário (não deveria acontecer)
        }
        int passosMaximos = pokemon.getVelocidade() >= 80 ? 2 : 1;
        int posicaoFinal = posicaoAtual;
        // Anda passo a passo, parando assim que encontrar um obstáculo:
        // fim do mapa, o próprio adversário, ou outro Pokémon no caminho.
        for (int passo = 0; passo < passosMaximos; passo++) {
            int proximaPosicao = posicaoFinal + direcao;
            if (proximaPosicao < 0 || proximaPosicao >= TAMANHO_MAPA) {
                break; // não pode sair dos limites da arena
            }
            if (proximaPosicao == posicaoAdversario) {
                break; // não pode ultrapassar (nem ocupar a posição d)o adversário
            }
            if (mapa[proximaPosicao] != null) {
                break; // posição já ocupada por outro Pokémon
            }
            posicaoFinal = proximaPosicao;
        }
        if (posicaoFinal != posicaoAtual) {
            mapa[posicaoAtual] = null;
            mapa[posicaoFinal] = pokemon;
        }
    }

    public int getTurnoAtual() {
        return turnoAtual;
    }

    // Executa a batalha inteira, rodada a rodada, até que um dos dois
    // treinadores tenha todos os Pokémon derrotados. É o método que o
    // enunciado pede como ponto de entrada da batalha.
    public Treinador batalhar() {
        while (!treinador1.perdeu() && !treinador2.perdeu()) {
            executarRodada();
        }
        return treinador1.perdeu() ? treinador2 : treinador1;
    }

    // Executa UMA rodada completa, seguindo exatamente o fluxo do enunciado:
    //   1) registrar os Pokémon ativos e aptos a agir;
    //   2) usar os itens cujo turno de acionamento chegou;
    //   3) decidir eventuais trocas voluntárias;
    //   4) definir a ordem de ação pela velocidade;
    //   5) executar uma ação de cada Pokémon registrado, se ainda estiver vivo;
    //   6) remover derrotados e inserir os substitutos;
    //   7) a verificação de vitória acontece em batalhar(), no laço externo.
    public void executarRodada() {
        turnoAtual++;

        List<Pokemon> ativos = registrarAtivosAptos();
        usarItens();
        decidirTrocasVoluntarias(ativos);

        // Ordena do mais rápido para o mais lento. Como a lista "ativos"
        // foi montada colocando o Pokémon do treinador1 antes do
        // treinador2 (veja registrarAtivosAptos), e List.sort é estável,
        // em caso de empate de velocidade quem foi informado primeiro no
        // construtor da Arena age primeiro — exatamente como pede o enunciado.
        ativos.sort(Comparator.comparingInt(Pokemon::getVelocidade).reversed());

        Set<Pokemon> jaAgiram = new HashSet<>();
        for (Pokemon pokemon : ativos) {
            // Um Pokémon pode ter sido derrotado ANTES de sua vez chegar
            // (por outro Pokémon que agiu antes dele na mesma rodada) —
            // nesse caso, ele simplesmente perde a ação.
            if (pokemon.isDerrotado() || jaAgiram.contains(pokemon)) {
                continue;
            }
            Treinador dono = obterTreinador(pokemon);
            Treinador treinadorAdversario = (dono == treinador1) ? treinador2 : treinador1;
            Pokemon adversario = treinadorAdversario.getPokemonAtual();
            // Marca como "já agiu" ANTES de executar a ação, garantindo
            // que ele nunca aja duas vezes na mesma rodada mesmo que
            // algo dispare este laço novamente para ele.
            jaAgiram.add(pokemon);
            if (adversario == null || adversario.isDerrotado()) {
                continue;
            }
            executarAcao(pokemon, adversario, dono);
        }

        removerDerrotadosEInserirSubstitutos();
    }

    // Passo 1 do fluxo: monta a lista de Pokémon que podem agir nesta
    // rodada. Um Pokémon fica de fora se: não existe, já foi derrotado,
    // ou acabou de entrar no mapa por substituição (recemInseridos).
    // Note que, ao encontrar um recém-inserido, nós o REMOVEMOS do
    // conjunto aqui — assim ele só fica de fora desta rodada, podendo
    // agir normalmente a partir da próxima.
    private List<Pokemon> registrarAtivosAptos() {
        List<Pokemon> ativos = new ArrayList<>();
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Pokemon atual = treinador.getPokemonAtual();
            if (atual == null || atual.isDerrotado()) {
                continue;
            }
            if (recemInseridos.remove(atual)) {
                continue;
            }
            ativos.add(atual);
        }
        return ativos;
    }

    // Passo 2 do fluxo: para cada treinador, se ele tiver um item ainda
    // não usado e o turno de acionamento dele for exatamente o turno
    // atual, o item é aplicado no Pokémon ativo AGORA — antes de
    // qualquer troca, movimento ou ataque desta rodada.
    private void usarItens() {
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Item item = treinador.getItem();
            Pokemon pokemonAtual = treinador.getPokemonAtual();
            if (item != null && !item.isUsado() && pokemonAtual != null && !pokemonAtual.isDerrotado()
                    && item.getTurnoDeAcionamento() == turnoAtual) {
                item.usarItem(pokemonAtual);
            }
        }
    }

    // Passo 3 do fluxo: para cada treinador cujo Pokémon ativo ainda
    // está apto a agir nesta rodada, pergunta à sua Personalidade se ele
    // PODE trocar voluntariamente agora e, se sim, procura (via
    // Treinador.buscarPokemonComVantagem) um substituto com vantagem de
    // tipo contra o adversário atual.
    private void decidirTrocasVoluntarias(List<Pokemon> ativos) {
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Pokemon atual = treinador.getPokemonAtual();
            if (atual == null || !ativos.contains(atual)) {
                continue;
            }
            Treinador treinadorAdversario = (treinador == treinador1) ? treinador2 : treinador1;
            Pokemon pokemonAdversario = treinadorAdversario.getPokemonAtual();
            if (pokemonAdversario == null) {
                continue;
            }
            int ultimaTroca = ultimaTrocaVoluntaria.getOrDefault(treinador, -100);
            if (!treinador.getPersonalidade().podeTrocarVoluntariamente(turnoAtual, ultimaTroca)) {
                continue;
            }
            Optional<Pokemon> substituto = treinador.buscarPokemonComVantagem(pokemonAdversario);
            if (substituto.isEmpty()) {
                continue;
            }
            // Efetiva a troca: o substituto assume a MESMA posição do
            // Pokémon anterior (regra do enunciado).
            int posicaoAtual = buscarPosicao(atual);
            treinador.trocarPokemonAtivo(substituto.get());
            if (posicaoAtual != -1) {
                mapa[posicaoAtual] = null;
                colocarNaPosicao(treinador.getPokemonAtual(), posicaoAtual);
            }
            // A troca CONSOME a ação da rodada: removemos o Pokémon
            // antigo da lista de "ativos" (então ele não vai atacar), e
            // o substituto nunca esteve nessa lista (foi montada antes
            // da troca), então ele também não age nesta mesma rodada —
            // exatamente como pede o enunciado.
            ativos.remove(atual);
            ultimaTrocaVoluntaria.put(treinador, turnoAtual);
        }
    }

    // Executa a ação de UM Pokémon: primeiro tenta atacar; se nenhum
    // movimento alcançar o adversário, ele se desloca em direção a ele.
    private void executarAcao(Pokemon pokemon, Pokemon adversario, Treinador dono) {
        int posicaoPokemon = buscarPosicao(pokemon);
        int posicaoAdversario = buscarPosicao(adversario);
        if (posicaoPokemon == -1 || posicaoAdversario == -1) {
            return;
        }
        int distancia = Math.abs(posicaoPokemon - posicaoAdversario);

        // Filtra os movimentos que: ainda estão disponíveis (para
        // status de uso único) E têm alcance suficiente para esta
        // distância (movimentos com alvo próprio sempre "alcançam",
        // já que o alvo é o próprio usuário).
        List<Movimento> alcancaveis = pokemon.getMovimentos().stream()
                .filter(Movimento::isDisponivel)
                .filter(m -> m.isAlvoProprio() || m.getAlcance() >= distancia)
                .toList();

        if (!alcancaveis.isEmpty()) {
            // Se houver mais de um movimento alcançável, quem decide
            // qual usar é a Personalidade do treinador — a Arena não
            // sabe (nem precisa saber) qual é a "melhor" escolha.
            Movimento escolhido = dono.getPersonalidade().escolherMovimento(alcancaveis, pokemon, adversario);
            Pokemon alvo = escolhido.isAlvoProprio() ? pokemon : adversario;
            escolhido.aplicarEfeito(pokemon, alvo);
        } else {
            // Nenhum movimento alcança: em vez de atacar, o Pokémon se desloca.
            moverEmDirecaoAoAdversario(pokemon, adversario);
        }
    }

    // Passo 6 do fluxo: para cada treinador cujo Pokémon ativo foi
    // derrotado durante esta rodada, remove-o do mapa e chama o próximo
    // Pokémon vivo do time, colocando-o na posição inicial do seu lado
    // (0 para o treinador1, 9 para o treinador2) ou, se ela já estiver
    // ocupada, na primeira posição livre em direção ao centro.
    private void removerDerrotadosEInserirSubstitutos() {
        for (Treinador treinador : List.of(treinador1, treinador2)) {
            Pokemon atual = treinador.getPokemonAtual();
            if (atual == null || !atual.isDerrotado()) {
                continue;
            }
            int posicao = buscarPosicao(atual);
            if (posicao != -1) {
                mapa[posicao] = null; // remove o derrotado do mapa imediatamente
            }
            Pokemon proximo = treinador.avancarParaProximoPokemon();
            if (proximo == null) {
                continue; // treinador não tem mais Pokémon vivos (perdeu a batalha)
            }
            int posicaoInicial = (treinador == treinador1) ? 0 : 9;
            int direcao = (treinador == treinador1) ? 1 : -1;
            int posicaoLivre = encontrarPrimeiraLivre(posicaoInicial, direcao);
            if (posicaoLivre != -1) {
                mapa[posicaoLivre] = proximo;
                // Marca o substituto para que ele NÃO possa agir na
                // próxima vez que a rodada for registrada (a rodada em
                // que ele acabou de entrar).
                recemInseridos.add(proximo);
            }
        }
    }

    // Caminha a partir de "inicio" na direção informada até achar uma
    // posição vazia no mapa (usado para inserir um Pokémon substituto
    // quando a posição inicial do time já está ocupada).
    private int encontrarPrimeiraLivre(int inicio, int direcao) {
        int posicao = inicio;
        while (posicao >= 0 && posicao < TAMANHO_MAPA) {
            if (mapa[posicao] == null) {
                return posicao;
            }
            posicao += direcao;
        }
        return -1;
    }

    // Descobre a qual treinador um determinado Pokémon pertence,
    // comparando com quem está ativo no momento em cada um.
    private Treinador obterTreinador(Pokemon pokemon) {
        return treinador1.getPokemonAtual() == pokemon ? treinador1 : treinador2;
    }

    private void validarPosicao(int posicao) {
        if (posicao < 0 || posicao >= TAMANHO_MAPA) {
            throw new IllegalArgumentException("Posição inválida: " + posicao);
        }
    }
}
