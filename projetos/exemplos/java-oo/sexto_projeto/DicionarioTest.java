package dicionario;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Classe de teste da classe Dicionario.
 *
 * Por que os métodos de teste não têm o modificador "public"?
 * A partir do JUnit 5 (Jupiter), os métodos de teste podem ter visibilidade
 * "package-private" (ou seja, sem nenhum modificador de acesso). O próprio
 * framework, através de reflexão, consegue enxergar e executar esses
 * métodos mesmo sem eles serem public. Isso é diferente do JUnit 4, que
 * exigia "public void" em cada método de teste. Como o "public" aqui não
 * traz nenhum benefício (a classe de teste não é usada por outros pacotes),
 * removê-lo deixa o código mais limpo, sem alterar o comportamento.
 *
 * Por que a classe DicionarioTest também não é "public"?
 * Pelo mesmo motivo: o Maven Surefire (plugin que roda os testes) descobre
 * e executa a classe de teste independentemente de ela ser public, desde
 * que esteja no mesmo pacote/diretório de testes esperado.
 */
class DicionarioTest {

    /**
     * Teste principal exigido pelo enunciado.
     * Cadastra 2 palavras no dicionário "INGLES" (ou seja, cujas traduções
     * estão em inglês) e 2 palavras no dicionário "PORTUGUES" (cujas
     * traduções estão em português), e confirma que:
     * - a busca funciona nos dois sentidos (Português->Inglês e vice-versa);
     * - a busca ignora maiúsculas/minúsculas (ex.: "carro", "lIVRO", "pApEr",
     *   "TIGER" são todos encontrados mesmo cadastrados com outra grafia).
     */
    @Test
    void deveTraduzirCarroELivroDoInglesParaPortuguesEDoPortuguesParaOIngles() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Carro", "Car", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Livro", "Book", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Tiger", "Tigre", TipoDicionario.PORTUGUES);
        dicionario.adicionarPalavra("Paper", "Papel", TipoDicionario.PORTUGUES);

        assertEquals("Car", dicionario.traduzir("carro", TipoDicionario.INGLES));
        assertEquals("Book", dicionario.traduzir("lIVRO", TipoDicionario.INGLES));
        assertEquals("Papel", dicionario.traduzir("pApEr", TipoDicionario.PORTUGUES));
        assertEquals("Tigre", dicionario.traduzir("TIGER", TipoDicionario.PORTUGUES));
    }

    /**
     * Teste principal exigido pelo enunciado.
     * Garante que, ao tentar traduzir uma palavra nunca cadastrada
     * ("Caneta"), o método traduzir() lança PalavraNaoEncontradaException,
     * exatamente como especificado.
     * assertThrows() executa a lambda passada e falha o teste se a exceção
     * esperada NÃO for lançada; se for lançada, o teste passa.
     */
    @Test
    void deveLancarExceptionQuandoUmaPalavraNaoForEncontrada() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Carro", "Car", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Livro", "Book", TipoDicionario.INGLES);

        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("Caneta", TipoDicionario.INGLES));
    }

    /**
     * Caso extra de borda: um Dicionario recém-criado (sem nenhuma palavra
     * cadastrada) deve lançar a exceção em QUALQUER busca, tanto no mapa
     * INGLES quanto no PORTUGUES. Isso cobre o "caminho feliz inverso":
     * garantir que containsKey() retorna false corretamente quando o mapa
     * está vazio, e não apenas quando tem itens mas falta a chave buscada.
     */
    @Test
    void deveLancarExceptionQuandoODicionarioEstiverVazio() {
        Dicionario dicionario = new Dicionario();

        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("qualquerPalavra", TipoDicionario.INGLES));
        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("qualquerPalavra", TipoDicionario.PORTUGUES));
    }

    /**
     * Verifica o CONTEÚDO da mensagem de erro, não apenas o tipo da exceção.
     * Isso cobre a lógica interna de PalavraNaoEncontradaException (o
     * construtor que monta a mensagem com base na palavra recebida),
     * garantindo que a palavra pesquisada realmente aparece na mensagem —
     * útil para quem for debugar um erro real em produção/logs.
     */
    @Test
    void mensagemDaExcecaoDeveConterAPalavraNaoEncontrada() {
        Dicionario dicionario = new Dicionario();

        PalavraNaoEncontradaException excecao = assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("Caneta", TipoDicionario.INGLES));

        assertTrue(excecao.getMessage().contains("Caneta"));
    }

    /**
     * Confirma que o "case insensitive" também vale no momento do CADASTRO,
     * não só na busca. Cadastramos "CACHORRO" (tudo maiúsculo) e conseguimos
     * encontrá-lo buscando com grafias completamente diferentes
     * ("cachorro", "CaChOrRo"). Isso valida a normalização feita com
     * toLowerCase() tanto em adicionarPalavra() quanto em traduzir().
     */
    @Test
    void deveSerCaseInsensitiveAoCadastrarPalavraComLetrasMaiusculas() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("CACHORRO", "DOG", TipoDicionario.INGLES);

        assertEquals("DOG", dicionario.traduzir("cachorro", TipoDicionario.INGLES));
        assertEquals("DOG", dicionario.traduzir("CaChOrRo", TipoDicionario.INGLES));
    }

    /**
     * Testa o comportamento do HashMap ao usar put() com uma chave já
     * existente: o valor antigo é substituído pelo novo. Aqui garantimos que
     * cadastrar "Casa" duas vezes com traduções diferentes ("House" depois
     * "Home") faz o dicionário "esquecer" a tradução antiga e manter só a
     * mais recente — comportamento correto para um cadastro que permite
     * atualização.
     */
    @Test
    void deveSobrescreverTraducaoQuandoAMesmaPalavraForAdicionadaNovamente() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Casa", "House", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Casa", "Home", TipoDicionario.INGLES);

        assertEquals("Home", dicionario.traduzir("casa", TipoDicionario.INGLES));
    }

    /**
     * Garante que os dois mapas internos (Inglês e Português) são
     * realmente independentes: uma palavra cadastrada no dicionário INGLES
     * não pode "vazar" e ser encontrada quando a busca é feita no
     * dicionário PORTUGUES. Isso evita, por exemplo, que um bug futuro una
     * os dois mapas em um só sem querer.
     */
    @Test
    void naoDeveEncontrarPalavraCadastradaEmOutroDicionario() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Mesa", "Table", TipoDicionario.INGLES);

        assertThrows(PalavraNaoEncontradaException.class, () ->
                dicionario.traduzir("Mesa", TipoDicionario.PORTUGUES));
    }

    /**
     * Caso extra que reforça o teste anterior de outro ângulo: cadastramos
     * a MESMA grafia ("banco") nos dois dicionários, cada um com uma
     * tradução diferente ("bank" no INGLES e "bench" no PORTUGUES), e
     * confirmamos que cada busca retorna a tradução certa, sem misturar os
     * dois mapas.
     */
    @Test
    void deveManterDicionariosIndependentesParaInglesEPortugues() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("banco", "bank", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("banco", "bench", TipoDicionario.PORTUGUES);

        assertEquals("bank", dicionario.traduzir("banco", TipoDicionario.INGLES));
        assertEquals("bench", dicionario.traduzir("banco", TipoDicionario.PORTUGUES));
    }

    /**
     * Verifica que palavras com acentuação (característica comum do
     * português) funcionam normalmente, inclusive com a normalização de
     * maiúsculas/minúsculas (toLowerCase() do Java já trata corretamente
     * caracteres acentuados como "É" -> "é").
     */
    @Test
    void devePermitirPalavrasComAcentuacao() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Café", "Coffee", TipoDicionario.INGLES);

        assertEquals("Coffee", dicionario.traduzir("café", TipoDicionario.INGLES));
        assertEquals("Coffee", dicionario.traduzir("CAFÉ", TipoDicionario.INGLES));
    }

    /**
     * Cadastra várias palavras em sequência e confirma que TODAS continuam
     * acessíveis depois. Esse teste cobre cenários onde o HashMap poderia,
     * em tese, sofrer colisões de hash ou redimensionamento interno (rehash)
     * ao crescer — garantindo que nenhuma entrada é perdida ou corrompida
     * conforme o mapa aumenta de tamanho.
     */
    @Test
    void deveContinuarEncontrandoPalavrasAntigasAposVariasInsercoes() {
        Dicionario dicionario = new Dicionario();
        dicionario.adicionarPalavra("Um", "One", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Dois", "Two", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Três", "Three", TipoDicionario.INGLES);
        dicionario.adicionarPalavra("Quatro", "Four", TipoDicionario.INGLES);

        assertEquals("One", dicionario.traduzir("um", TipoDicionario.INGLES));
        assertEquals("Two", dicionario.traduzir("dois", TipoDicionario.INGLES));
        assertEquals("Three", dicionario.traduzir("três", TipoDicionario.INGLES));
        assertEquals("Four", dicionario.traduzir("quatro", TipoDicionario.INGLES));
    }
}