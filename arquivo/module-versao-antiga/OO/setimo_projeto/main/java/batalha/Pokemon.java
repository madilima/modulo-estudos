package batalha;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

// Base class for every Pokémon (Charmander, Squirtle, Bulbasaur,
// Pikachu, or any other created in the tests). It concentrates:
//   - the attributes (health, attack, defense, special attack, special
//     defense, speed);
//   - the damage calculation logic (effectiveness + rounding +
//     critical hit);
//   - the health rules (never below 0, never above the maximum).
//
// The battle coordination (positions, turns, switches) stays outside
// this class, in the Arena — this way the damage calculation can be tested
// in isolation, without needing to set up a whole battle.
public abstract class Pokemon {

    private final String nome;
    private final Tipo tipo;
    private final int pontosDeSaudeIniciais; // maximum health, never changes
    private int pontosDeSaudeAtuais;         // current health, varies during the battle
    private int ataque;
    private int defesa;
    private int ataqueEspecial;
    private int defesaEspecial;
    private final int velocidade;
    private final List<Movimento> movimentos;
    private Sorteador sorteador; // source of randomness for the critical hit

    // "Production" constructor: used by the concrete Pokémon (Charmander,
    // Squirtle, etc.) when no one needs to control the randomness —
    // in that case, it creates a real random sorteador under the hood.
    //
    // Note that the 6 numeric attributes (health, attack, defense, special
    // attack, special defense, speed) come grouped into a single
    // Atributos object, instead of 6 loose parameters — this is what
    // keeps this constructor with few parameters (code-quality
    // rule: constructors/methods should not have too many parameters).
    protected Pokemon(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos) {
        this(nome, tipo, atributos, movimentos, new SorteadorAleatorio());
    }

    // "Testable" constructor: allows injecting a controlled Sorteador
    // (for example, one that always returns true or always false), so that
    // the tests do not depend on luck.
    protected Pokemon(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos,
                       Sorteador sorteador) {
        // Statement rule: every Pokémon must have at least 2 moves.
        if (movimentos == null || movimentos.size() < 2) {
            throw new IllegalArgumentException("A Pokémon must have at least two moves");
        }
        this.nome = nome;
        this.tipo = tipo;
        // We "unpack" the Atributos object in here, copying each
        // value to the corresponding field — the rest of the Pokemon class
        // keeps working with individual fields normally.
        this.pontosDeSaudeIniciais = atributos.pontosDeSaude();
        this.pontosDeSaudeAtuais = atributos.pontosDeSaude();
        this.ataque = atributos.ataque();
        this.defesa = atributos.defesa();
        this.ataqueEspecial = atributos.ataqueEspecial();
        this.defesaEspecial = atributos.defesaEspecial();
        this.velocidade = atributos.velocidade();
        // We copy the list into our own ArrayList, so that
        // no one from the outside can change the Pokémon's original list
        // without going through its methods.
        this.movimentos = new ArrayList<>(movimentos);
        this.sorteador = sorteador;
    }

    // Method required by the statement: just returns its own name.
    public String falar() {
        return nome;
    }

    // Calculates the BASE damage (without critical hit) of a move against an
    // opponent. It is public and intentionally uses no randomness:
    // the trainers' personalities use this method to COMPARE
    // moves ("which deals the most damage?") without spending any critical-hit
    // roll just to decide what will be used.
    public int estimarDano(Pokemon adversario, Movimento movimento) {
        return calcularDanoBase(adversario, movimento);
    }

    // Calculates the FINAL damage of a move, including the critical-hit
    // roll. This is the method the Arena actually uses when the
    // move is really executed.
    public int calcularDano(Pokemon adversario, Movimento movimento) {
        // Status moves never deal damage nor roll for a critical.
        if (movimento.getCategoria() == Categoria.STATUS) {
            return 0;
        }
        int danoBase = calcularDanoBase(adversario, movimento);
        // Statement rule: 10% chance of a critical hit, which doubles the damage.
        boolean critico = sorteador.sortear(0.10);
        return critico ? danoBase * 2 : danoBase;
    }

    // Here lives the statement's formula:
    //   FISICO:   damage = ceil(0.5 * power * effectiveness * attack / defense)
    //   ESPECIAL: damage = ceil(0.5 * power * effectiveness * specialAttack / specialDefense)
    private int calcularDanoBase(Pokemon adversario, Movimento movimento) {
        if (movimento.getCategoria() == Categoria.STATUS) {
            return 0;
        }
        // Chooses which pair of attributes to use, depending on the move's category.
        double ataqueUsado = movimento.getCategoria() == Categoria.FISICO ? this.ataque : this.ataqueEspecial;
        double defesaUsada = movimento.getCategoria() == Categoria.FISICO ? adversario.defesa : adversario.defesaEspecial;
        // The effectiveness compares the MOVE'S TYPE with the DEFENDER'S TYPE
        // (not the attacker's type!), according to the statement's matrix.
        double efetividade = MatrizEfetividade.getMultiplicador(movimento.getTipo(), adversario.tipo);
        // Math.ceil always rounds up, as required by the statement.
        return (int) Math.ceil(0.5 * movimento.getPoder() * efetividade * ataqueUsado / defesaUsada);
    }

    // Applies damage to the current health, never letting it go negative.
    public void receberDano(int dano) {
        int danoAplicado = Math.max(0, dano);
        this.pontosDeSaudeAtuais = Math.max(0, this.pontosDeSaudeAtuais - danoAplicado);
    }

    // Heals the current health, never letting it exceed the initial health
    // (used by the Potion, for example).
    public void curar(int quantidade) {
        if (quantidade <= 0) {
            return;
        }
        this.pontosDeSaudeAtuais = Math.min(this.pontosDeSaudeIniciais, this.pontosDeSaudeAtuais + quantidade);
    }

    // A Pokémon is considered defeated when its health reaches zero.
    public boolean isDerrotado() {
        return pontosDeSaudeAtuais <= 0;
    }

    public String getNome() {
        return nome;
    }

    public Tipo getTipo() {
        return tipo;
    }

    public int getPontosDeSaudeIniciais() {
        return pontosDeSaudeIniciais;
    }

    public int getPontosDeSaudeAtuais() {
        return pontosDeSaudeAtuais;
    }

    public int getAtaque() {
        return ataque;
    }

    // Attribute setters exist because status moves (Rosnar,
    // Amnesia) and items (X Attack, X Special Attack) need to change them
    // during the battle.
    public void setAtaque(int ataque) {
        this.ataque = ataque;
    }

    public int getDefesa() {
        return defesa;
    }

    public void setDefesa(int defesa) {
        this.defesa = defesa;
    }

    public int getAtaqueEspecial() {
        return ataqueEspecial;
    }

    public void setAtaqueEspecial(int ataqueEspecial) {
        this.ataqueEspecial = ataqueEspecial;
    }

    public int getDefesaEspecial() {
        return defesaEspecial;
    }

    public void setDefesaEspecial(int defesaEspecial) {
        this.defesaEspecial = defesaEspecial;
    }

    public int getVelocidade() {
        return velocidade;
    }

    // unmodifiableList: whoever calls this method can READ the move
    // list, but cannot add/remove items from it from the outside.
    public List<Movimento> getMovimentos() {
        return Collections.unmodifiableList(movimentos);
    }

    // Allows swapping the Sorteador at runtime (useful in tests that
    // want to switch between "always critical" and "never critical" mid-test).
    public void setSorteador(Sorteador sorteador) {
        this.sorteador = sorteador;
    }

    @Override
    public String toString() {
        return nome + " (" + tipo + ") HP:" + pontosDeSaudeAtuais + "/" + pontosDeSaudeIniciais;
    }
}
