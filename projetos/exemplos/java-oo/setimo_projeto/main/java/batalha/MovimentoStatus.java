package batalha;

// Classe base para movimentos de status (Rosnar, Amnesia, e qualquer
// outro que venha a ser criado). Um movimento de status:
//   - não causa dano direto (por isso herda tipo NORMAL e poder 0
//     automaticamente, no construtor abaixo);
//   - só pode ser usado UMA vez por batalha (controlado pelo campo
//     "usado" aqui embaixo);
//   - pode ter como alvo o próprio usuário (ex: Amnesia) ou o adversário
//     (ex: Rosnar) — quem decide isso é o parâmetro alvoProprio.
public abstract class MovimentoStatus extends Movimento {

    // Guarda se este movimento específico já foi usado nesta batalha.
    // Cada Pokémon tem sua PRÓPRIA instância de movimento (veja
    // Charmander, por exemplo), então este controle não vaza entre
    // Pokémon diferentes.
    private boolean usado = false;
    private final boolean alvoProprio;

    protected MovimentoStatus(String nome, boolean alvoProprio) {
        super(nome, 0, Tipo.NORMAL, Categoria.STATUS);
        this.alvoProprio = alvoProprio;
    }

    @Override
    public boolean isDisponivel() {
        // Só pode ser escolhido pela Arena se ainda não tiver sido usado.
        return !usado;
    }

    @Override
    public void registrarUso() {
        this.usado = true;
    }

    @Override
    public boolean isAlvoProprio() {
        return alvoProprio;
    }
}
