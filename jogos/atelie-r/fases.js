/*
  Ateliê R — as fases.

  Cada fase tem:
    id        nome fixo, usado no progresso (não mude depois de publicar)
    titulo, conceito, texto (HTML)
    inicial   o código que já vem no editor
    solucao   uma resposta possível; também desenha o quadro-modelo
    conferir  código R que examina o gráfico, com os ajudantes do motor.R:
              pedir("hist") devolve os argumentos da última chamada, e
              exigir(condição, "o que dizer se falhar") para na primeira falha
    dica      aparece depois da primeira tentativa que não deu certo

  Depois de mexer aqui, rode: node jogos/atelie-r/verificar.js
*/
const FASES = [
  {
    id: 'primeiro-histograma',
    titulo: 'O primeiro quadro',
    conceito: 'Histograma',
    texto:
      '<p>A tabela <code>trees</code> já vem com o R e guarda as medidas de 31 cerejeiras. O <strong>histograma</strong> mostra como uma coluna de números se distribui: ele divide os valores em faixas e conta quantos caem em cada uma.</p>' +
      '<p>Para pegar uma coluna, use <code>$</code>: <code>trees$Volume</code> é o volume de cada árvore.</p>' +
      '<p><strong>Sua vez:</strong> com <code>hist()</code>, desenhe o histograma da altura, a coluna <code>Height</code>.</p>',
    inicial: '# as três primeiras linhas da tabela\nhead(trees, 3)\n\n# desenhe o histograma aqui embaixo\n',
    solucao: 'hist(trees$Height)',
    conferir:
      'h <- pedir("hist")\n' +
      'exigir(iguais(h$x, trees$Height), "É um histograma, mas de outra coluna. A altura fica em `trees$Height`.")',
    dica: 'A forma é <code>hist(tabela$coluna)</code>.',
  },
  {
    id: 'titulo-e-rotulos',
    titulo: 'A plaquinha do quadro',
    conceito: 'Título, rótulos e cor',
    texto:
      '<p>Sem título, quem olha não sabe o que está vendo. Quatro argumentos resolvem:</p>' +
      '<ul><li><code>main</code>: o título</li><li><code>xlab</code> e <code>ylab</code>: os rótulos dos eixos</li><li><code>col</code>: a cor, como <code>"tomato"</code> ou <code>"#7e0090"</code></li></ul>' +
      '<p><strong>Sua vez:</strong> dê ao histograma um título, os dois rótulos e uma cor. Os textos e a cor são escolha sua.</p>',
    inicial: 'hist(trees$Height)',
    solucao: 'hist(trees$Height, main = "Altura das cerejeiras",\n     xlab = "Altura (pés)", ylab = "Quantidade de árvores", col = "tomato")',
    conferir:
      'h <- pedir("hist")\n' +
      'exigir(iguais(h$x, trees$Height), "O histograma precisa continuar sendo de `trees$Height`.")\n' +
      'exigir(escrito(h$main), "Falta o título: use `main = \\"...\\"`.")\n' +
      'exigir(escrito(h$xlab), "Falta o rótulo do eixo x: use `xlab = \\"...\\"`.")\n' +
      'exigir(escrito(h$ylab), "Falta o rótulo do eixo y: use `ylab = \\"...\\"`.")\n' +
      'exigir(!is.null(h$col), "Falta a cor: use `col = \\"...\\"`.")',
    dica: 'Os argumentos entram dentro do <code>hist()</code>, separados por vírgula, e os textos vão entre aspas.',
  },
  {
    id: 'mais-faixas',
    titulo: 'De perto, mais detalhes',
    conceito: 'Número de faixas',
    texto:
      '<p>O número de faixas muda a história: poucas escondem detalhes, muitas viram ruído. O argumento <code>breaks</code> <strong>sugere</strong> quantas usar, e o R arredonda para limites redondos.</p>' +
      '<p><strong>Sua vez:</strong> faça o histograma ter 10 faixas ou mais. Depois experimente 3 e 50 e veja o que acontece com a forma.</p>',
    inicial: 'hist(trees$Height, main = "Altura das cerejeiras", col = "tomato")',
    solucao: 'hist(trees$Height, main = "Altura das cerejeiras", col = "tomato", breaks = 15)',
    conferir:
      'h <- pedir("hist")\n' +
      'exigir(iguais(h$x, trees$Height), "O histograma precisa continuar sendo de `trees$Height`.")\n' +
      'exigir(faixas(h) >= 10, paste0("Por enquanto são ", faixas(h), " faixas. Aumente o valor de `breaks`."))',
    dica: 'Acrescente <code>breaks = </code> e um número maior que 10.',
  },
  {
    id: 'curva-de-densidade',
    titulo: 'Sem os degraus',
    conceito: 'Densidade',
    texto:
      '<p>A curva de <strong>densidade</strong> é uma versão suave do histograma: mostra onde os valores se concentram sem depender das faixas.</p>' +
      '<p>São dois passos: <code>density()</code> calcula a curva, e <code>plot()</code> desenha.</p>' +
      '<p><strong>Sua vez:</strong> desenhe a densidade da altura das árvores.</p>',
    inicial: '# 1. calcule a densidade e guarde em uma variável\n\n# 2. desenhe a variável com plot()\n',
    solucao: 'densidade <- density(trees$Height)\nplot(densidade)',
    conferir:
      'p <- pedir("plot")\n' +
      'exigir(inherits(p$x, "density"), "O `plot()` está aí, mas recebeu outra coisa. Entregue a ele o resultado de `density()`.")\n' +
      'exigir(iguais(p$x$y, density(trees$Height)$y), "A curva existe, mas é de outra coluna. A altura fica em `trees$Height`.")',
    dica: 'Para guardar um resultado: <code>curva &lt;- density(...)</code>.',
  },
  {
    id: 'a-curva-que-sumiu',
    titulo: 'A curva que sumiu',
    conceito: 'Densidade sobre o histograma',
    texto:
      '<p><code>lines()</code> desenha <strong>por cima</strong> do gráfico que já existe. Rode o código: a curva deveria aparecer sobre as barras, mas só há um risco no rodapé.</p>' +
      '<p>O motivo é a escala. As barras contam árvores (vão até 10), e a densidade vai até 0,06. O argumento <code>freq = FALSE</code> põe o histograma na escala de densidade.</p>' +
      '<p><strong>Sua vez:</strong> conserte o código para a curva acompanhar as barras.</p>',
    inicial: 'hist(trees$Height, col = "lightblue")\nlines(density(trees$Height), lwd = 3)',
    solucao: 'hist(trees$Height, col = "lightblue", freq = FALSE)\nlines(density(trees$Height), lwd = 3)',
    conferir:
      'h <- pedir("hist")\n' +
      'exigir(iguais(h$x, trees$Height), "O histograma precisa ser de `trees$Height`.")\n' +
      'exigir(em_densidade(h), "As barras ainda contam árvores. Falta `freq = FALSE` dentro do `hist()`.")\n' +
      'l <- pedir("lines", "A curva saiu do código. Ela é desenhada com `lines(density(...))`.")\n' +
      'exigir(inherits(l$x, "density"), "Entregue ao `lines()` o resultado de `density()`.")',
    dica: 'A mudança é só na primeira linha: acrescente <code>freq = FALSE</code>.',
  },
  {
    id: 'dispersao',
    titulo: 'Cada ponto, uma árvore',
    conceito: 'Dispersão',
    texto:
      '<p>Para ver a relação entre <strong>duas</strong> variáveis contínuas, use a dispersão: <code>plot(x, y)</code>. O primeiro argumento vai para o eixo horizontal, e o segundo, para o vertical.</p>' +
      '<p>A coluna <code>Girth</code> guarda o diâmetro do tronco, e <code>Volume</code>, o volume de madeira.</p>' +
      '<p><strong>Sua vez:</strong> ponha o diâmetro na horizontal e o volume na vertical. Árvore mais grossa dá mais madeira?</p>',
    inicial: '# plot(eixo_x, eixo_y)\n',
    solucao: 'plot(trees$Girth, trees$Volume)',
    conferir:
      'p <- pedir("plot")\n' +
      'exigir(!(iguais(p$x, trees$Volume) && iguais(p$y, trees$Girth)), "Quase: os eixos estão trocados. O diâmetro (`Girth`) vem primeiro.")\n' +
      'exigir(iguais(p$x, trees$Girth), "O eixo horizontal precisa ser `trees$Girth`.")\n' +
      'exigir(iguais(p$y, trees$Volume), "O eixo vertical precisa ser `trees$Volume`.")',
    dica: 'São duas colunas separadas por vírgula: <code>plot(tabela$uma, tabela$outra)</code>.',
  },
  {
    id: 'rotulos-trocados',
    titulo: 'A plaquinha errada',
    conceito: 'Conferir os rótulos',
    texto:
      '<p>Este código roda sem erro nenhum, e mesmo assim o gráfico <strong>mente</strong>. O R não confere os rótulos: para ele, são só textos.</p>' +
      '<p><strong>Sua vez:</strong> descubra o que está errado e conserte.</p>',
    inicial: 'plot(trees$Girth, trees$Volume, main = "Árvores",\n     xlab = "Volume", ylab = "Diâmetro", col = "blue")',
    solucao: 'plot(trees$Girth, trees$Volume, main = "Árvores",\n     xlab = "Diâmetro", ylab = "Volume", col = "blue")',
    conferir:
      'p <- pedir("plot")\n' +
      'diametro <- "di[aâ]m|girth|circunf"\n' +
      'normal <- iguais(p$x, trees$Girth) && iguais(p$y, trees$Volume)\n' +
      'virado <- iguais(p$x, trees$Volume) && iguais(p$y, trees$Girth)\n' +
      'exigir(normal || virado, "O gráfico precisa continuar com as colunas `Girth` e `Volume`.")\n' +
      'exigir(escrito(p$xlab) && escrito(p$ylab), "Os dois eixos precisam de rótulo: `xlab` e `ylab`.")\n' +
      'exigir(fala_de(if (normal) p$xlab else p$ylab, diametro) && fala_de(if (normal) p$ylab else p$xlab, "volume"), "Os rótulos ainda não combinam com os dados. Qual coluna está em cada eixo?")',
    dica: 'O primeiro argumento do <code>plot()</code> é o eixo x. Compare com o texto do <code>xlab</code>.',
  },
  {
    id: 'bolinhas-cheias',
    titulo: 'O pincel certo',
    conceito: 'Símbolo do ponto',
    texto:
      '<p>O argumento <code>pch</code> escolhe o símbolo de cada ponto, por número: <code>0</code> é um quadrado, <code>2</code> um triângulo, <code>4</code> um xis. Os cheios são <code>15</code> (quadrado), <code>17</code> (triângulo) e <code>16</code>, <code>19</code> ou <code>20</code> (círculos).</p>' +
      '<p><strong>Sua vez:</strong> desenhe a dispersão com círculos cheios e uma cor que não seja preta.</p>',
    inicial: 'plot(trees$Girth, trees$Volume, xlab = "Diâmetro", ylab = "Volume")',
    solucao: 'plot(trees$Girth, trees$Volume, xlab = "Diâmetro", ylab = "Volume",\n     pch = 19, col = "darkgreen")',
    conferir:
      'p <- pedir("plot")\n' +
      'exigir(iguais(p$x, trees$Girth) && iguais(p$y, trees$Volume), "O gráfico precisa continuar com `trees$Girth` e `trees$Volume`.")\n' +
      'exigir(!is.null(p$pch), "Falta escolher o símbolo com `pch`.")\n' +
      'exigir(all(p$pch %in% c(16, 19, 20, 21)), "Esse símbolo não é um círculo cheio. Tente 16, 19 ou 20.")\n' +
      'exigir(!is.null(p$col) && !any(cores(p$col) == "0,0,0"), "Falta uma cor que não seja preta: use `col`.")',
    dica: 'Acrescente dois argumentos: <code>pch = 19</code> e <code>col = "..."</code>.',
  },
  {
    id: 'ligue-os-pontos',
    titulo: 'Ligue os pontos',
    conceito: 'Linha e o argumento type',
    texto:
      '<p>Quando o eixo x é o <strong>tempo</strong>, uma linha mostra a evolução. O argumento <code>type</code> muda o desenho: <code>"p"</code> são pontos, <code>"l"</code> é linha e <code>"b"</code> são os dois.</p>' +
      '<p>A tabela <code>BOD</code> tem seis medições do oxigênio consumido na água (<code>demand</code>) ao longo dos dias (<code>Time</code>).</p>' +
      '<p><strong>Sua vez:</strong> mostre os pontos <strong>e</strong> a linha que liga um ao outro.</p>',
    inicial: 'plot(BOD$Time, BOD$demand, xlab = "Dia", ylab = "Oxigênio (mg/L)")',
    solucao: 'plot(BOD$Time, BOD$demand, xlab = "Dia", ylab = "Oxigênio (mg/L)",\n     type = "b", pch = 19)',
    conferir:
      'p <- pedir("plot")\n' +
      'exigir(iguais(p$x, BOD$Time) && iguais(p$y, BOD$demand), "Deixe `BOD$Time` na horizontal e `BOD$demand` na vertical.")\n' +
      'exigir(!identical(p$type, "l") || quantas("points") > 0, "A linha apareceu, mas os pontos sumiram. Há um `type` que mostra os dois.")\n' +
      'exigir(isTRUE(p$type %in% c("b", "o")) || quantas("lines") + quantas("points") > 0, "Ainda são só pontos. Falta o argumento `type`.")',
    dica: 'O <code>"b"</code> vem de <em>both</em>, “ambos” em inglês.',
  },
  {
    id: 'pontos-escondidos',
    titulo: 'Os carros escondidos',
    conceito: 'Sobreposição e jitter',
    texto:
      '<p><code>mtcars</code> tem 32 carros, mas rode o código e conte os pontos: aparecem só 8. Os carros com o mesmo número de cilindros (<code>cyl</code>) e de marchas (<code>gear</code>) caem uns sobre os outros.</p>' +
      '<p><code>jitter()</code> dá um tremidinho sorteado em cada valor, só para o desenho.</p>' +
      '<p><strong>Sua vez:</strong> aplique <code>jitter()</code> nas duas colunas e encontre os carros.</p>',
    inicial: 'plot(mtcars$cyl, mtcars$gear, pch = 19, col = "purple",\n     xlab = "Cilindros", ylab = "Marchas")',
    solucao: 'plot(jitter(mtcars$cyl), jitter(mtcars$gear), pch = 19, col = "purple",\n     xlab = "Cilindros", ylab = "Marchas")',
    conferir:
      'p <- pedir("plot")\n' +
      'exigir(length(p$x) == 32 && length(p$y) == 32, "O gráfico precisa ter os 32 carros de `mtcars`.")\n' +
      'exigir(tremido(p$x, mtcars$cyl) || tremido(p$y, mtcars$gear), "Os pontos continuam empilhados. Envolva a coluna com `jitter()`.")\n' +
      'exigir(tremido(p$x, mtcars$cyl), "Falta tremer o eixo x: `jitter(mtcars$cyl)`.")\n' +
      'exigir(tremido(p$y, mtcars$gear), "Falta tremer o eixo y: `jitter(mtcars$gear)`.")',
    dica: 'A função entra em volta da coluna: <code>jitter(mtcars$cyl)</code>.',
  },
  {
    id: 'cor-por-categoria',
    titulo: 'Duas tintas',
    conceito: 'Cor por categoria',
    texto:
      '<p>A tabela <code>CO2</code> mede quanto gás carbônico cada planta absorve (<code>uptake</code>) conforme a concentração no ar (<code>conc</code>). Metade das plantas passou frio: isso está na coluna <code>Treatment</code>.</p>' +
      '<p><code>col</code> também aceita uma coluna de categorias: cada uma ganha a sua cor.</p>' +
      '<p><strong>Sua vez:</strong> pinte os pontos conforme o tratamento.</p>',
    inicial: 'plot(CO2$conc, CO2$uptake, pch = 19)',
    solucao: 'plot(CO2$conc, CO2$uptake, pch = 19, col = CO2$Treatment)',
    conferir:
      'p <- pedir("plot")\n' +
      'exigir(iguais(p$x, CO2$conc) && iguais(p$y, CO2$uptake), "Deixe `CO2$conc` na horizontal e `CO2$uptake` na vertical.")\n' +
      'exigir(!is.null(p$col), "Os pontos estão todos iguais. Falta o argumento `col`.")\n' +
      'exigir(length(p$col) > 1, "Assim todos os pontos ficam da mesma cor. Em vez de um nome de cor, use a coluna.")\n' +
      'exigir(!is.null(cor_por_nivel(p$col, CO2$Treatment)), "As cores mudam, mas não seguem o tratamento. A coluna é `CO2$Treatment`.")',
    dica: 'A coluna entra sem aspas: <code>col = CO2$Treatment</code>.',
  },
  {
    id: 'legenda',
    titulo: 'O que é cada cor?',
    conceito: 'Legenda',
    texto:
      '<p>No R base a legenda não vem sozinha. Depois do <code>plot()</code>, use:</p>' +
      '<pre>legend("topleft",\n       legend = c("um grupo", "outro grupo"),\n       col = c(1, 2), pch = 19)</pre>' +
      '<p>As cores seguem a ordem das categorias, que você vê com <code>levels(CO2$Treatment)</code>: a primeira recebe a cor 1, e a segunda, a cor 2.</p>' +
      '<p><strong>Sua vez:</strong> acrescente uma legenda que diga a verdade.</p>',
    inicial: 'plot(CO2$conc, CO2$uptake, pch = 19, col = CO2$Treatment)\n\nlevels(CO2$Treatment)\n',
    solucao: 'plot(CO2$conc, CO2$uptake, pch = 19, col = CO2$Treatment)\n\nlegend("topleft", legend = levels(CO2$Treatment), col = c(1, 2), pch = 19)',
    conferir:
      'p <- pedir("plot")\n' +
      'pintados <- cor_por_nivel(p$col, CO2$Treatment)\n' +
      'exigir(!is.null(pintados), "Mantenha a cor por tratamento: `col = CO2$Treatment`.")\n' +
      'l <- pedir("legend", "Ainda falta a legenda. Acrescente `legend()` depois do `plot()`.")\n' +
      'textos <- as.character(l$legend)\n' +
      'exigir(length(textos) == 2, "São dois tratamentos, então a legenda precisa de dois textos.")\n' +
      'usadas <- if (is.null(l$col)) l$fill else l$col\n' +
      'exigir(!is.null(usadas), "A legenda tem os textos, mas não as cores. Use `col = c(1, 2)`.")\n' +
      'usadas <- cores(usadas)\n' +
      'exigir(!is.null(l$fill) || !is.null(l$pch) || !is.null(l$lty), "A legenda precisa mostrar o símbolo: acrescente `pch = 19`.")\n' +
      'exigir(length(usadas) == 2 && setequal(usadas, pintados), "As cores da legenda não são as mesmas do gráfico.")\n' +
      'if (all(textos %in% names(pintados))) exigir(all(pintados[textos] == usadas), "A legenda está trocada: confira a ordem em `levels(CO2$Treatment)`.")',
    dica: 'Os textos podem vir direto dos dados: <code>legend = levels(CO2$Treatment)</code>.',
  },
  {
    id: 'boxplot-por-grupo',
    titulo: 'Três caixas',
    conceito: 'Boxplot por grupo',
    texto:
      '<p>O <strong>boxplot</strong> resume uma distribuição: a caixa vai do 1º ao 3º quartil, a linha grossa é a mediana, e os pontos soltos são possíveis <em>outliers</em>. Ele é ótimo para comparar grupos.</p>' +
      '<p>A forma é <code>boxplot(número ~ grupo, data = tabela)</code>. Leia o <code>~</code> como “por”.</p>' +
      '<p><strong>Sua vez:</strong> compare o consumo (<code>mpg</code>, em milhas por galão) por número de cilindros (<code>cyl</code>) em <code>mtcars</code>.</p>',
    inicial: '# boxplot(número ~ grupo, data = tabela)\n',
    solucao: 'boxplot(mpg ~ cyl, data = mtcars, col = "gold",\n        xlab = "Cilindros", ylab = "Milhas por galão")',
    conferir:
      'b <- pedir("boxplot")\n' +
      'grupos <- if (is.list(b$x)) b$x else if (!is.null(b$y)) split(b$y, b$x) else list(b$x)\n' +
      'certos <- split(mtcars$mpg, mtcars$cyl)\n' +
      'exigir(length(grupos) > 1, "Há uma caixa só. Para separar por grupo, use o `~`: `mpg ~ cyl`.")\n' +
      'exigir(length(grupos) == 3 && all(mapply(iguais, grupos, certos)), "As caixas não são do consumo por cilindros. À esquerda do `~` vai o número (`mpg`), e à direita, o grupo (`cyl`).")',
    dica: 'Troque os nomes do comentário: <code>mpg ~ cyl</code> e <code>data = mtcars</code>.',
  },
  {
    id: 'adeus-pizza',
    titulo: 'Adeus, pizza',
    conceito: 'Barras ordenadas',
    texto:
      '<p>Qual fatia é maior, a de 4 ou a de 8 cilindros? E quanto maior? Na pizza comparamos <strong>ângulos</strong>, e somos ruins nisso. Nas barras comparamos comprimentos, o que é bem mais preciso.</p>' +
      '<p><code>table()</code> conta os carros de cada categoria, e <code>sort(..., decreasing = TRUE)</code> põe do maior para o menor.</p>' +
      '<p><strong>Sua vez:</strong> troque a pizza por um <code>barplot()</code> com as barras em ordem, da maior para a menor.</p>',
    inicial: 'contagem <- table(mtcars$cyl)\npie(contagem)',
    solucao: 'contagem <- table(mtcars$cyl)\nbarplot(sort(contagem, decreasing = TRUE), col = "steelblue",\n        xlab = "Cilindros", ylab = "Carros")',
    conferir:
      'exigir(quantas("barplot") > 0 || quantas("pie") == 0, "A pizza continua na parede. Troque `pie()` por `barplot()`.")\n' +
      'b <- pedir("barplot")\n' +
      'exigir(quantas("pie") == 0, "As barras estão prontas; agora é só apagar a pizza.")\n' +
      'altura <- as.numeric(b$height)\n' +
      'exigir(iguais(sort(altura), sort(as.numeric(table(mtcars$cyl)))), "As barras precisam mostrar a contagem: `table(mtcars$cyl)`.")\n' +
      'emOrdem <- !is.unsorted(-altura) || (isTRUE(b$horiz) && !is.unsorted(altura))\n' +
      'exigir(emOrdem, "Já são barras, mas fora de ordem. Use `sort(contagem, decreasing = TRUE)`.")',
    dica: 'Dá para ordenar dentro do próprio <code>barplot()</code>: <code>barplot(sort(...))</code>.',
  },
  {
    id: 'painel',
    titulo: 'A exposição',
    conceito: 'Desafio final: um painel',
    texto:
      '<p>Um dashboard junta gráficos que respondem a perguntas sobre <strong>um mesmo assunto</strong>. No R base, <code>par(mfrow = c(linhas, colunas))</code> divide a tela, e os próximos gráficos ocupam cada espaço.</p>' +
      '<p><strong>Sua vez:</strong> monte um painel sobre as cerejeiras com 1 linha e 2 colunas:</p>' +
      '<ol><li>à esquerda, o histograma da altura;</li><li>à direita, a dispersão do diâmetro pelo volume.</li></ol>' +
      '<p>Os dois precisam de título (<code>main</code>).</p>',
    inicial: '# divida a tela em 1 linha e 2 colunas\n\n# gráfico da esquerda\n\n# gráfico da direita\n',
    solucao:
      'par(mfrow = c(1, 2))\n\nhist(trees$Height, main = "Quanto elas medem?",\n     xlab = "Altura (pés)", ylab = "Árvores", col = "tomato")\n\nplot(trees$Girth, trees$Volume, main = "Mais grossa, mais madeira",\n     xlab = "Diâmetro (pol.)", ylab = "Volume (pés³)", pch = 19, col = "darkgreen")',
    conferir:
      'divisoes <- lapply(Filter(function(ch) ch$nome == "par", chamadas), function(ch) if (is.null(ch$args$mfrow)) ch$args$mfcol else ch$args$mfrow)\n' +
      'divisoes <- Filter(Negate(is.null), divisoes)\n' +
      'exigir(length(divisoes) > 0, "Falta dividir a tela com `par(mfrow = c(1, 2))`.")\n' +
      'exigir(iguais(divisoes[[1]], c(1, 2)), "O painel precisa de 1 linha e 2 colunas: `c(1, 2)`.")\n' +
      'h <- pedir("hist", "Falta o histograma da altura, à esquerda.")\n' +
      'p <- pedir("plot", "Falta a dispersão do diâmetro pelo volume, à direita.")\n' +
      'exigir(iguais(h$x, trees$Height), "O histograma precisa ser de `trees$Height`.")\n' +
      'exigir(iguais(p$x, trees$Girth) && iguais(p$y, trees$Volume), "Na dispersão, `trees$Girth` fica na horizontal e `trees$Volume`, na vertical.")\n' +
      'nomes <- vapply(chamadas, function(ch) ch$nome, "")\n' +
      'exigir(match("par", nomes) < match("hist", nomes), "O `par()` precisa vir antes dos gráficos.")\n' +
      'exigir(match("hist", nomes) < match("plot", nomes), "A ordem está invertida: o histograma vem primeiro, à esquerda.")\n' +
      'exigir(escrito(h$main) && escrito(p$main), "Os dois gráficos precisam de título: `main`.")',
    dica: 'São três comandos, nesta ordem: <code>par()</code>, <code>hist()</code> e <code>plot()</code>.',
  },
];

/** O ateliê sem tarefa: qualquer código, qualquer gráfico. */
const LIVRE = {
  id: 'livre',
  titulo: 'Tela em branco',
  conceito: 'Modo livre',
  texto:
    '<p>Sem tarefa e sem conferência: escreva o que quiser e veja o gráfico. Algumas tabelas que já vêm com o R:</p>' +
    '<ul><li><code>trees</code>: cerejeiras</li><li><code>iris</code>: flores de três espécies</li><li><code>mtcars</code>: carros de 1974</li><li><code>CO2</code>: absorção de gás carbônico em plantas</li><li><code>airquality</code>: qualidade do ar em Nova York</li><li><code>ToothGrowth</code>: vitamina C e dentes de porquinhos-da-índia</li></ul>' +
    '<p>Use <code>head(iris)</code> para espiar as primeiras linhas e <code>str(iris)</code> para ver as colunas.</p>',
  inicial:
    'head(iris, 3)\n\nplot(iris$Petal.Length, iris$Petal.Width, pch = 19, col = iris$Species,\n     main = "As três espécies de íris",\n     xlab = "Comprimento da pétala (cm)", ylab = "Largura da pétala (cm)")\n\nlegend("topleft", legend = levels(iris$Species), col = 1:3, pch = 19)',
};

if (typeof module !== 'undefined') module.exports = { FASES, LIVRE };
