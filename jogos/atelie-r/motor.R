# Ateliê R — o motor, em R.
#
# Roda o código de quem joga e confere o gráfico. A conferência não compara
# imagens: as funções de gráfico são embrulhadas para anotar com que argumentos
# foram chamadas, e cada fase examina essas anotações. Assim títulos e cores
# podem ser de quem joga, e a mensagem de erro diz o que falta.
#
# avaliar(codigo, conferir) devolve c(tipo, mensagem, linha):
#   "sintaxe" | "erro"   o código não rodou (com a linha)
#   "quase"              rodou, mas ainda não é o gráfico pedido
#   "certo"              fase resolvida
#   "livre"              rodou, sem nada para conferir

atelie <- new.env()

local({
  chamadas <- list()

  # ---- funções embrulhadas ------------------------------------

  embrulhar <- function(nome) {
    original <- get(nome, mode = "function")
    function(...) {
      # avaliar os argumentos aqui não pode mudar o sorteio do jitter()
      semente <- globalenv()$.Random.seed
      argumentos <- list(...)
      if (!is.null(semente)) assign(".Random.seed", semente, envir = globalenv())
      chamadas[[length(chamadas) + 1]] <<- list(nome = nome, args = argumentos)

      # refaz a chamada como foi escrita, para os rótulos automáticos saírem iguais
      ambiente <- new.env(parent = parent.frame())
      assign(nome, original, envir = ambiente)
      eval(sys.call(), ambiente)
    }
  }

  palco <- new.env(parent = globalenv())
  for (nome in c("hist", "plot", "lines", "points", "legend", "barplot", "boxplot", "pie", "par")) {
    assign(nome, embrulhar(nome), envir = palco)
  }

  # ---- ajudantes das conferências -----------------------------

  # A ordem dos argumentos de cada função, para aceitar hist(x, 15) e hist(x, breaks = 15).
  FORMAS <- list(
    hist = function(x, breaks, freq, probability, ...) NULL,
    plot = function(x, y, type, ...) NULL,
    lines = function(x, y, type, ...) NULL,
    boxplot = function(x, ...) NULL,
    barplot = function(height, ...) NULL,
    pie = function(x, labels, ...) NULL,
    legend = function(x, y, legend, fill, col, ...) NULL
  )

  organizar <- function(chamada) {
    args <- chamada$args
    forma <- FORMAS[[chamada$nome]]
    if (!is.null(forma)) args <- as.list(match.call(forma, as.call(c(as.name("f"), args))))[-1]

    # legend("topleft", c("a", "b")): os textos podem vir no segundo lugar
    if (chamada$nome == "legend" && is.null(args$legend)) args$legend <- args$y

    # plot(volume ~ diametro, data = trees) vale tanto quanto plot(diametro, volume)
    if (inherits(args$x, "formula")) {
      dados <- if (is.null(args$data)) args$y else args$data
      quadro <- if (is.null(dados)) model.frame(args$x) else model.frame(args$x, dados)
      args$x <- quadro[[2]]
      args$y <- quadro[[1]]
    }
    args
  }

  quantas <- function(nome) sum(vapply(chamadas, function(ch) ch$nome == nome, logical(1)))

  exigir <- function(condicao, mensagem) {
    if (!isTRUE(condicao)) {
      stop(structure(class = c("quase", "error", "condition"), list(message = mensagem, call = NULL)))
    }
  }

  # A última chamada de uma função, já organizada; reclama se não houve nenhuma.
  pedir <- function(nome, mensagem = paste0("Ainda não encontrei a função `", nome, "()` no seu código.")) {
    exigir(quantas(nome) > 0, mensagem)
    organizar(Filter(function(ch) ch$nome == nome, chamadas)[[quantas(nome)]])
  }

  iguais <- function(a, b) {
    is.numeric(a) && length(a) == length(b) && isTRUE(all.equal(as.numeric(a), as.numeric(b)))
  }

  # Tremido: perto do valor original, mas não igual.
  tremido <- function(a, b) {
    is.numeric(a) && length(a) == length(b) && any(a != b) && max(abs(a - b)) < 0.5
  }

  escrito <- function(texto) length(texto) > 0 && !all(is.na(texto)) && any(nzchar(trimws(as.character(texto))))

  fala_de <- function(texto, padrao) escrito(texto) && any(grepl(padrao, texto, ignore.case = TRUE))

  faixas <- function(h) {
    if (is.null(h$breaks)) return(length(graphics::hist(h$x, plot = FALSE)$counts))
    length(graphics::hist(h$x, breaks = h$breaks, plot = FALSE)$counts)
  }

  em_densidade <- function(h) isFALSE(h$freq) || isTRUE(h$probability)

  # Cores comparáveis, venham de fator, número ou nome.
  cores <- function(cor) {
    if (is.factor(cor)) cor <- as.integer(cor)
    apply(grDevices::col2rgb(cor), 2, paste, collapse = ",")
  }

  # A cor que cada nível de um fator recebeu; NULL se as cores não separam os níveis.
  cor_por_nivel <- function(cor, fator) {
    if (length(cor) != length(fator)) return(NULL)
    porNivel <- tapply(cores(cor), fator, unique, simplify = FALSE)
    if (any(lengths(porNivel) != 1) || anyDuplicated(unlist(porNivel))) return(NULL)
    unlist(porNivel)
  }

  # ---- erros em português -------------------------------------

  TRADUCOES <- list(
    c("object '(.+)' not found", "O R não conhece `\\1`. Confira o nome: maiúsculas e minúsculas fazem diferença, e textos precisam de aspas."),
    c("could not find function \"(.+)\"", "Não existe uma função chamada `\\1()`. Confira se o nome está escrito certo."),
    c("there is no package called .(\\w+).", "O pacote `\\1` não está neste ateliê: aqui só tem o R base."),
    c("^'x' must be numeric$", "Esta função precisa de uma coluna de números. Escolha uma com `$`, como em `trees$Height`."),
    c("'x' and 'y' lengths differ", "As duas colunas têm tamanhos diferentes: confira se elas vêm da mesma tabela."),
    c("plot.new has not been called yet", "Ainda não há gráfico aberto. Funções como `lines()` e `legend()` desenham por cima de um gráfico que já existe."),
    c("argument \"(.+)\" is missing, with no default", "Faltou informar o argumento `\\1`."),
    c("invalid color name '(.+)'", "O R não conhece a cor `\\1`. Os nomes são em inglês, como `\"blue\"`, `\"tomato\"` ou `\"darkgreen\"`."),
    c("need finite '(.+)' values", "Não sobrou nenhum valor para desenhar. Confira o nome da coluna depois do `$`."),
    c("invalid number of 'breaks'", "O valor de `breaks` precisa ser um número maior que zero.")
  )

  SINTAXE <- list(
    c("unexpected end of input", "O código acabou antes da hora: falta fechar um parêntese ou uma chave."),
    c("unexpected INCOMPLETE_STRING", "Um texto foi aberto com aspas e não foi fechado."),
    c("unexpected '\\)'", "Há um parêntese fechando a mais, ou uma vírgula sobrando antes dele."),
    c("unexpected (symbol|string constant|numeric constant)", "O R encontrou algo que não esperava. Quase sempre é uma vírgula faltando entre dois argumentos."),
    c("unexpected '='", "Há um `=` fora do lugar. Confira a vírgula e o nome do argumento antes dele."),
    c("unexpected ','", "Há uma vírgula fora do lugar."),
    c("unexpected (input|invalid token)", "Há um caractere que o R não entende. Confira se as aspas são retas (\") e não curvas."),
    c("unexpected '?(.+?)'?(?=\\s|$)", "O R não esperava encontrar `\\1` neste ponto.")
  )

  traduzir <- function(mensagem, tabela) {
    for (par in tabela) {
      if (grepl(par[1], mensagem, perl = TRUE)) {
        return(sub(paste0("^.*?", sub("^\\^", "", par[1]), ".*$"), par[2], gsub("\n", " ", mensagem), perl = TRUE))
      }
    }
    paste0("O R respondeu: ", mensagem)
  }

  # ---- rodar --------------------------------------------------

  avaliar <- function(codigo, conferir = "") {
    chamadas <<- list()

    expressoes <- tryCatch(parse(text = codigo, keep.source = TRUE), error = identity)
    if (inherits(expressoes, "error")) {
      mensagem <- conditionMessage(expressoes)
      linha <- sub("^<text>:(\\d+):.*", "\\1", strsplit(mensagem, "\n")[[1]][1])
      ultima <- length(strsplit(codigo, "\n")[[1]])
      linha <- if (grepl("^\\d+$", linha)) min(as.integer(linha), ultima) else ""
      return(c("sintaxe", traduzir(mensagem, SINTAXE), linha))
    }

    ambiente <- new.env(parent = palco)
    linhas <- vapply(attr(expressoes, "srcref"), function(ref) as.integer(ref)[1], integer(1))

    for (i in seq_along(expressoes)) {
      falha <- withCallingHandlers(
        tryCatch({
          resposta <- withVisible(eval(expressoes[[i]], ambiente))
          if (resposta$visible) print(resposta$value)
          NULL
        }, error = identity),
        warning = function(aviso) {
          cat("Aviso:", conditionMessage(aviso), "\n")
          invokeRestart("muffleWarning")
        }
      )
      if (!is.null(falha)) return(c("erro", traduzir(conditionMessage(falha), TRADUCOES), linhas[i]))
    }

    if (!nzchar(conferir)) return(c("livre", "", ""))

    motivo <- tryCatch({
      eval(parse(text = conferir), new.env(parent = ferramentas))
      ""
    }, quase = conditionMessage)
    if (nzchar(motivo)) c("quase", motivo, "") else c("certo", "", "")
  }

  ferramentas <- environment()
  atelie$avaliar <- avaliar
})
