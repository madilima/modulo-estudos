package batalha;

// Categoria de um Movimento. Define QUAL fórmula de dano será usada:
// - FISICO: usa ataque contra defesa;
// - ESPECIAL: usa ataque especial contra defesa especial;
// - STATUS: não causa dano, apenas altera atributos (buff/debuff).
public enum Categoria {
    FISICO,
    ESPECIAL,
    STATUS
}
