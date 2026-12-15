package dicionario;

import java.util.HashMap;
import java.util.Map;

/**
 * Classe central do exercício: representa um dicionário bidirecional
 * Português <-> Inglês.
 *
 * Decisão de projeto: em vez de um único Map<String, String> misturando
 * palavras dos dois idiomas, usamos DOIS mapas separados (um "voltado" para
 * o Inglês e outro "voltado" para o Português). Isso reflete exatamente o
 * enunciado do exercício: "crie um mapa para as palavras em Português e um
 * mapa para as palavras do Inglês". Também evita ambiguidade: se uma mesma
 * grafia existir nos dois idiomas (ex.: "banco" em português e uma palavra
 * igual em outro contexto), cada mapa guarda sua própria tradução, sem
 * conflito.
 *
 * A classe só expõe dois métodos públicos (adicionarPalavra e traduzir),
 * como pedido no enunciado — tudo o mais (os mapas e o método auxiliar
 * getMapa) é privado, escondendo os detalhes de implementação de quem usa
 * a classe (isso é o pilar de Encapsulamento visto nas aulas).
 */
public class Dicionario {

    // Mapa usado quando a operação é feita com TipoDicionario.INGLES.
    // Chave = palavra cadastrada (sempre em minúsculas), Valor = tradução.
    // Guardamos a chave em minúsculas para permitir busca "case insensitive"
    // (ex.: "Carro", "CARRO" e "carro" devem ser tratados como a mesma chave).
    private final Map<String, String> dicionarioIngles;

    // Mesma ideia do mapa acima, mas para quando a operação usa
    // TipoDicionario.PORTUGUES.
    private final Map<String, String> dicionarioPortugues;

    /**
     * Construtor: cria os dois mapas vazios.
     * Usamos HashMap por ser a implementação de Map mais simples e eficiente
     * para busca por chave (O(1) em média), que é exatamente a operação mais
     * usada aqui: "dada uma palavra, encontre sua tradução".
     * A ordem de inserção não importa para este problema, então não há
     * necessidade de um LinkedHashMap ou TreeMap.
     */
    public Dicionario() {
        this.dicionarioIngles = new HashMap<>();
        this.dicionarioPortugues = new HashMap<>();
    }

    /**
     * Cadastra uma nova palavra e sua tradução no dicionário indicado.
     *
     * @param palavra   a palavra original a ser cadastrada.
     * @param traducao  a tradução correspondente a essa palavra.
     * @param dicionario indica em qual dos dois mapas internos a entrada
     *                    deve ser guardada (INGLES ou PORTUGUES).
     *
     * Por que converter a palavra para minúsculas antes de guardar?
     * Porque o método traduzir() também converte a palavra pesquisada para
     * minúsculas antes de procurar. Se não normalizássemos aqui no cadastro,
     * "Carro" e "carro" virariam chaves diferentes dentro do HashMap, e a
     * busca case-insensitive quebraria.
     *
     * Por que não usamos um switch ou um terceiro Map<TipoDicionario, Map<...>>?
     * Um if/else simples já resolve com apenas dois valores possíveis no enum,
     * mantendo o código legível. Se no futuro surgissem mais idiomas, valeria
     * a pena migrar para um Map<TipoDicionario, Map<String,String>>.
     */
    public void adicionarPalavra(String palavra, String traducao, TipoDicionario dicionario) {
        String chave = palavra.toLowerCase();

        if (dicionario == TipoDicionario.INGLES) {
            dicionarioIngles.put(chave, traducao);
        } else if (dicionario == TipoDicionario.PORTUGUES) {
            dicionarioPortugues.put(chave, traducao);
        }
    }

    /**
     * Busca a tradução de uma palavra em um dos dois dicionários internos.
     *
     * @param palavra           a palavra que se deseja traduzir.
     * @param dicionarioDeBusca em qual mapa interno a busca deve ocorrer
     *                          (INGLES ou PORTUGUES) — o mesmo mapa usado
     *                          no momento do cadastro dessa palavra.
     * @return a tradução encontrada.
     * @throws PalavraNaoEncontradaException caso a palavra não exista no
     *         mapa pesquisado.
     *
     * Passo a passo:
     * 1. Normaliza a palavra pesquisada para minúsculas, garantindo que a
     *    busca não diferencie maiúsculas de minúsculas (requisito do
     *    enunciado: "traduzir a palavra sem diferenciar letras maiúsculas
     *    e minúsculas").
     * 2. Seleciona o mapa correto através do método auxiliar getMapa().
     * 3. Verifica se a chave existe com containsKey() ANTES de chamar get().
     *    Isso é necessário porque, se simplesmente chamássemos get() e ele
     *    retornasse null (chave inexistente), não conseguiríamos diferenciar
     *    "palavra não encontrada" de "palavra cadastrada com tradução nula".
     *    Verificar containsKey() explicitamente deixa a intenção clara e
     *    permite lançar a exceção customizada exigida pelo exercício.
     * 4. Se não existir, lança PalavraNaoEncontradaException (unchecked),
     *    interrompendo a execução do método e informando ao chamador qual
     *    palavra causou o erro.
     * 5. Se existir, retorna a tradução associada à chave.
     */
    public String traduzir(String palavra, TipoDicionario dicionarioDeBusca) {
        String chave = palavra.toLowerCase();
        Map<String, String> mapaDeBusca = getMapa(dicionarioDeBusca);

        if (!mapaDeBusca.containsKey(chave)) {
            throw new PalavraNaoEncontradaException(palavra);
        }

        return mapaDeBusca.get(chave);
    }

    /**
     * Método auxiliar PRIVADO (detalhe interno, não faz parte do "contrato"
     * público da classe) que traduz um valor do enum TipoDicionario para o
     * Map correspondente guardado nos atributos da classe.
     *
     * Extraímos essa lógica em um método próprio para não duplicar o mesmo
     * if/else em adicionarPalavra() e em traduzir() — se um dia precisarmos
     * mudar a forma como os mapas são escolhidos, alteramos em um único
     * lugar (princípio DRY: "Don't Repeat Yourself").
     */
    private Map<String, String> getMapa(TipoDicionario dicionario) {
        if (dicionario == TipoDicionario.INGLES) {
            return dicionarioIngles;
        }
        return dicionarioPortugues;
    }
}