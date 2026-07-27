package dicionario;

/**
 * Enum (enumerador) que representa os dois idiomas suportados pelo dicionário.
 *
 * Por que usar um enum aqui em vez de, por exemplo, uma String "ingles"/"portugues"?
 * - Um enum limita os valores possíveis a apenas INGLES e PORTUGUES, evitando erros
 *   de digitação (ex: "ingles", "Ingles", "INGLES " com espaço) que uma String permitiria.
 * - O compilador Java valida o valor em tempo de compilação, então é impossível
 *   passar um "idioma" que não exista.
 *
 * Este tipo é usado tanto em Dicionario.adicionarPalavra() quanto em
 * Dicionario.traduzir() para indicar em qual dos dois mapas internos
 * (dicionarioIngles ou dicionarioPortugues) a operação deve atuar.
 */
public enum TipoDicionario {
    INGLES,
    PORTUGUES
}