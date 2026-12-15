/**
 * inicio.js — página "Tópicos de Estudo" (index.html)
 *
 * Painel de entrada: onde continuar, números do acervo, as trilhas com o
 * progresso de leitura, o trecho do dia e as animações; na lateral, o perfil, o
 * jogo, os post-its, um desafio relâmpago, a atividade da semana e os últimos
 * textos abertos.
 */
(function () {
  "use strict";

  const { DADOS, $, $$, h, icone, plural, duracao, url, Estudo, Guarda } = window.Site;
  const Pecas = window.Pecas;

  const totalDeTextos = DADOS.topicos.reduce((soma, topico) => soma + topico.materiais.length, 0);
  const totalDeMinutos = DADOS.topicos.reduce((soma, topico) => soma + topico.minutos, 0);

  // Quantas trilhas aparecem antes do botão "mostrar todas".
  const TRILHAS_VISIVEIS = 6;

  let areaAtiva = "todas";
  let todasAbertas = false;

  // Muda à meia-noite e é igual para todo mundo: escolhe o conteúdo "do dia".
  const hoje = new Date();
  const diaDoAno = Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 86400000);

  // -------------------------------------------------------------------------
  // Abertura
  // -------------------------------------------------------------------------

  function desenharSelos() {
    const [ano, mes, dia] = DADOS.geradoEm.split("-");

    $("[data-selos]").innerHTML =
      '<span class="pilula pilula--neutra">' + icone("livro") + plural(totalDeTextos, "texto") + " · " +
      Math.round(totalDeMinutos / 60) + "h de leitura</span>" +
      '<span class="pilula pilula--neutra">Atualizado em ' + dia + "/" + mes + "/" + ano + "</span>";
  }

  /** A trilha em que faz mais sentido continuar agora. */
  function trilhaEmAndamento() {
    const recente = Estudo.recentes()
      .map((apelido) => window.Site.topico(window.Site.leitura(apelido).topico))
      .find((topico) => Estudo.proxima(topico));
    if (recente) return recente;

    const comecadas = DADOS.topicos
      .filter((topico) => Estudo.progresso(topico).feitas > 0 && Estudo.proxima(topico))
      .sort((a, b) => Estudo.progresso(b).pct - Estudo.progresso(a).pct);

    return comecadas[0] || DADOS.topicos[0];
  }

  /** O cartão de boas-vindas: o próximo texto e quanto falta da trilha. */
  function desenharDestaque() {
    const topico = trilhaEmAndamento();
    const andamento = Estudo.progresso(topico);
    const proxima = Estudo.proxima(topico);
    const comecou = Estudo.totalLidas() > 0 || Estudo.recentes().length > 0;
    const restante = topico.materiais
      .filter((material) => !Estudo.lida(material.apelido))
      .reduce((soma, material) => soma + material.minutos, 0);

    $("[data-destaque]").innerHTML =
      '<article class="destaque">' +
      '<div class="destaque__texto">' +
      '<span class="rotulo">' + (comecou ? "Continue de onde parou" : "Comece por aqui") + " · " +
      '<a href="' + h(url.topico(topico.id)) + '">' + h(topico.titulo) + "</a></span>" +
      '<h2 class="destaque__titulo">' + h(proxima ? proxima.titulo : "Trilha concluída") + "</h2>" +
      Pecas.progresso(andamento.feitas, andamento.total) +
      '<div class="fileira" style="--vao:0.875rem">' +
      '<a class="botao botao--primario" href="' + h(proxima ? url.leitura(proxima.apelido) : url.topico(topico.id)) + '">' +
      (andamento.feitas > 0 ? "Continuar estudo" : "Começar trilha") + icone("seta-direita") + "</a>" +
      '<span class="texto-pequeno">' + duracao(restante) + " restantes</span></div></div>" +
      '<div class="destaque__cena" aria-hidden="true"><i></i><i></i><i></i><i></i>' + Pecas.gato("#a37cfe", "#211921") + "</div>" +
      "</article>";
  }

  function desenharPerfil() {
    const perfil = DADOS.perfil;
    const iniciais = perfil.nome.split(" ").map((parte) => parte[0]).join("").slice(0, 2);
    const lidas = Estudo.totalLidas();

    $("[data-perfil]").innerHTML =
      '<div class="perfil"><span class="perfil__foto" aria-hidden="true">' + h(iniciais) + "</span>" +
      '<span class="perfil__texto"><strong>' + h(perfil.nome) + "</strong>" +
      '<span class="texto-pequeno">' + h(perfil.papel) + "</span></span>" +
      '<span class="pilula" title="' + lidas + " de " + totalDeTextos + ' textos lidos">' +
      Math.round((lidas / totalDeTextos) * 100) + "% lido</span></div>";
  }

  function desenharMetricas() {
    const lidas = Estudo.totalLidas();
    const projetos = DADOS.topicos.reduce((soma, topico) => soma + topico.projetos.length, 0);

    const cartoes = [
      { rotulo: "Acervo", numero: totalDeTextos, texto: "Resumos, aulas e notebooks para ler", icone: "livro", href: "#trilhas" },
      { rotulo: "Trilhas", numero: DADOS.topicos.length, texto: "Do HTML ao COBOL, passando por dados", icone: "trilha", cor: "lilas", href: "#trilhas" },
      { rotulo: "Código", numero: DADOS.trechos.length, texto: "Trechos recortados dos arquivos reais", icone: "chaves", cor: "suave", caixa: "roxo", href: "snippets.html" },
      { rotulo: "Na prática", numero: projetos + DADOS.demos.length, texto: projetos + " projetos e " + DADOS.demos.length + " demos que rodam aqui", icone: "play", cor: "rosa", href: "playground.html" },
    ];

    $("[data-metricas]").innerHTML = cartoes
      .map(
        (cartao) =>
          '<a class="metrica' + (cartao.cor ? " metrica--" + cartao.cor : "") + '" href="' + cartao.href + '">' +
          '<span class="metrica__topo"><span class="rotulo">' + cartao.rotulo + "</span>" +
          '<span class="caixa-icone' + (cartao.caixa ? " caixa-icone--" + cartao.caixa : cartao.cor ? " caixa-icone--neutro" : "") + '">' +
          icone(cartao.icone) + "</span></span>" +
          '<span><span class="metrica__numero">' + cartao.numero + "</span>" +
          '<span class="texto-pequeno" style="display:block">' + cartao.texto + "</span></span></a>"
      )
      .join("");

    // O progresso entra no primeiro cartão quando já existe alguma leitura.
    if (lidas > 0) {
      const acervo = $(".metrica .texto-pequeno");
      acervo.textContent = lidas + " de " + totalDeTextos + " já lidos";
    }
  }

  // -------------------------------------------------------------------------
  // Filtro por área
  // -------------------------------------------------------------------------

  function desenharAreas() {
    const opcoes = [{ id: "todas", titulo: "Todas" }].concat(DADOS.areas);

    $("[data-areas]").innerHTML =
      opcoes
        .map((area) => {
          const total =
            area.id === "todas"
              ? DADOS.topicos.length
              : DADOS.topicos.filter((topico) => topico.area === area.id).length;

          return (
            '<button type="button" class="chip" data-area="' + area.id + '" aria-pressed="' + (area.id === areaAtiva) + '">' +
            h(area.titulo) + " (" + total + ")</button>"
          );
        })
        .join("");
  }

  function aplicarArea() {
    const cartoes = $$("[data-trilhas] .trilha");
    const daArea = cartoes.filter((cartao) => areaAtiva === "todas" || cartao.dataset.area === areaAtiva);

    // Com uma área escolhida a lista já é curta: o corte só vale em "Todas".
    const limite = areaAtiva === "todas" && !todasAbertas ? TRILHAS_VISIVEIS : daArea.length;
    cartoes.forEach((cartao) => (cartao.hidden = daArea.indexOf(cartao) === -1 || daArea.indexOf(cartao) >= limite));

    $$("[data-areas] .chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.area === areaAtiva));
    });

    const botao = $("[data-todas-trilhas]");
    botao.hidden = areaAtiva !== "todas" || cartoes.length <= TRILHAS_VISIVEIS;
    botao.textContent = todasAbertas ? "Mostrar menos" : "Mostrar as " + cartoes.length + " trilhas";
    botao.setAttribute("aria-expanded", String(todasAbertas));

    $("[data-contagem-trilhas]").textContent =
      "Mostrando " + Math.min(limite, daArea.length) + " de " + cartoes.length + " trilhas";
  }

  // -------------------------------------------------------------------------
  // Trecho do dia
  // -------------------------------------------------------------------------

  function desenharTrechoDoDia() {
    const destaques = DADOS.trechos.filter((trecho) => trecho.destaque);
    if (destaques.length === 0) return;

    const trecho = destaques[diaDoAno % destaques.length];
    const arquivo = trecho.arquivo.split("/").pop();

    $("[data-do-dia]").innerHTML =
      '<figure class="janela janela--alta" data-trecho="' + h(trecho.id) + '">' +
      '<figcaption class="janela__barra">' +
      '<span class="janela__esquerda"><span class="janela__luzes" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="janela__titulo">Trecho do dia · ' + h(arquivo) + "</span></span>" +
      '<span class="janela__acoes"><span class="etiqueta etiqueta--neutro">' + h(window.Realce.rotulo(trecho.linguagem)) + "</span>" +
      '<button type="button" class="janela__botao" data-acao="copiar">' + icone("copiar") + "<span data-rotulo>Copiar</span></button></span>" +
      "</figcaption>" +
      '<div class="janela__corpo">' +
      window.Realce.bloco(window.Site.codigoDe(trecho.id), trecho.linguagem) + "</div>" +
      '<div class="janela__rodape">' +
      '<span class="do-dia__nota"><strong>' + h(trecho.titulo) + ".</strong> " + h(trecho.nota) + "</span>" +
      '<a class="botao botao--primario" href="' + h(url.trecho(trecho.id)) + '">' + icone("chaves") + "Ver nos snippets</a>" +
      "</div></figure>";
  }

  // -------------------------------------------------------------------------
  // Trilhas
  // -------------------------------------------------------------------------

  function desenharTrilhas() {
    $("[data-trilhas]").innerHTML = DADOS.topicos.map(Pecas.cartaoTopico).join("");
    aplicarArea();
  }

  /** Três animações por dia, dando a volta na lista. */
  function desenharMovimento() {
    const animacoes = DADOS.demos.filter((demo) => demo.categoria === "animacao");

    $("[data-movimento]").innerHTML = animacoes
      .map((demo, i) => animacoes[(diaDoAno * 3 + i) % animacoes.length])
      .slice(0, 3)
      .map(Pecas.cartaoDemo)
      .join("");
  }

  // -------------------------------------------------------------------------
  // Lateral: jogo
  // -------------------------------------------------------------------------

  function desenharJogo() {
    const jogo = DADOS.demos.find((demo) => demo.destaque);
    if (!jogo) return;

    // O jogo guarda o próprio progresso; aqui só lemos para mostrar.
    let resolvidos = 0;
    if (jogo.progresso) {
      const salvo = Guarda.ler(jogo.progresso.chave, null);
      if (salvo && Array.isArray(salvo.resolvidos)) resolvidos = salvo.resolvidos.length;
    }

    $("[data-jogo]").innerHTML =
      '<article class="cartao chamada-jogo">' +
      '<div class="cartao__cabeca cartao__cabeca--lilas"><h2 class="cartao__titulo">' + icone("jogo") + "Jogar agora</h2>" +
      '<span class="etiqueta etiqueta--neutro">' + (jogo.progresso ? jogo.progresso.total + " níveis" : "Jogo") + "</span></div>" +
      '<div class="cartao__corpo">' +
      '<div class="chamada-jogo__cena" aria-hidden="true">' + Pecas.gato("#a37cfe", "#211921") + Pecas.gato("#ffffff", "#211921") + Pecas.gato("#3a2340", "#a37cfe") + "</div>" +
      '<h3 class="titulo-cartao">' + h(jogo.titulo) + "</h3>" +
      '<p class="texto-pequeno">' + h(jogo.descricao) + "</p>" +
      (jogo.progresso ? Pecas.progresso(resolvidos, jogo.progresso.total, resolvidos + " de " + jogo.progresso.total + " níveis resolvidos") : "") +
      '<a class="botao botao--primario botao--bloco" href="' + h(url.jogar(jogo.id)) + '">' +
      (resolvidos > 0 ? "Continuar jogando" : "Jogar aqui no site") + icone("play") + "</a>" +
      "</div></article>";
  }

  // -------------------------------------------------------------------------
  // Lateral: desafio relâmpago
  // -------------------------------------------------------------------------

  const LETRAS = ["A", "B", "C", "D", "E", "F"];
  let fila = [];

  /** Sorteia sem repetir até a lista de perguntas acabar. */
  function proximaPergunta() {
    if (fila.length === 0) {
      fila = DADOS.quiz.map((pergunta, indice) => indice).sort(() => Math.random() - 0.5);
    }
    return DADOS.quiz[fila.pop()];
  }

  function desenharQuiz(pergunta) {
    const area = $("[data-quiz]");
    if (DADOS.quiz.length === 0) return;

    const topico = window.Site.topico(pergunta.topico);

    area.innerHTML =
      '<article class="cartao cartao--suave">' +
      '<div class="cartao__cabeca cartao__cabeca--lilas"><h2 class="cartao__titulo">' + icone("raio") + "Desafio relâmpago</h2>" +
      '<span class="etiqueta etiqueta--neutro">' + DADOS.quiz.length + " perguntas</span></div>" +
      '<div class="cartao__corpo">' +
      '<span class="rotulo" style="color:var(--secundaria)">' + h(topico.titulo) + "</span>" +
      '<p class="quiz__pergunta">' + h(pergunta.pergunta) + "</p>" +
      '<div class="quiz__opcoes">' +
      pergunta.opcoes
        .map(
          (opcao, indice) =>
            '<button type="button" class="quiz__opcao" data-opcao="' + indice + '"><span class="quiz__letra">' +
            LETRAS[indice] + "</span><span>" + h(opcao) + "</span></button>"
        )
        .join("") +
      "</div>" +
      '<div data-resposta aria-live="polite"></div>' +
      "</div></article>";

    area.onclick = (evento) => {
      if (evento.target.closest("[data-outra]")) {
        desenharQuiz(proximaPergunta());
        $(".quiz__opcao", area).focus();
        return;
      }

      const botao = evento.target.closest(".quiz__opcao");
      if (!botao || botao.disabled) return;

      const escolhida = Number(botao.dataset.opcao);
      const acertou = escolhida === pergunta.correta;

      $$(".quiz__opcao", area).forEach((opcao, indice) => {
        opcao.disabled = true;
        if (indice === pergunta.correta) opcao.classList.add("is-certa");
        else if (indice === escolhida) opcao.classList.add("is-errada");
      });

      $("[data-resposta]", area).innerHTML =
        '<div class="quiz__resposta"><strong>' + (acertou ? "✓ Certa resposta" : "✗ Não foi dessa vez") + "</strong>" +
        h(pergunta.explicacao || "A alternativa correta está marcada em verde.") + "</div>" +
        '<div class="fileira" style="--vao:0.5rem;margin-top:0.75rem">' +
        '<button type="button" class="botao botao--pequeno botao--lilas" data-outra>' + icone("recarregar") + "Outra pergunta</button>" +
        '<a class="botao botao--pequeno" href="' + h(url.leitura(pergunta.leitura)) + '">Ler o texto</a></div>';
    };
  }

  // -------------------------------------------------------------------------
  // Lateral: atividade da semana e leituras recentes
  // -------------------------------------------------------------------------

  function desenharSemana() {
    const dias = Estudo.semana();
    const total = dias.reduce((soma, dia) => soma + dia.total, 0);
    const maior = Math.max(1, ...dias.map((dia) => dia.total));

    $("[data-semana]").innerHTML =
      '<article class="cartao cartao--suave">' +
      '<div class="cartao__cabeca"><h2 class="cartao__titulo">' + icone("calendario") + "Atividade semanal</h2>" +
      '<span class="rotulo" style="color:var(--secundaria)">' + plural(total, "leitura") + "</span></div>" +
      '<div class="cartao__corpo">' +
      '<p class="texto-pequeno">Textos marcados como lidos nos últimos 7 dias.</p>' +
      '<div class="semana" role="img" aria-label="' + plural(total, "leitura concluída", "leituras concluídas") + ' nos últimos 7 dias">' +
      dias
        .map(
          (dia) =>
            '<div class="semana__dia"' + (dia.total ? " data-tem" : "") + (dia.hoje ? " data-hoje" : "") + ">" +
            '<span class="semana__valor">' + (dia.total || "") + "</span>" +
            '<span class="semana__barra" style="height:' + (dia.total ? Math.max(12, (dia.total / maior) * 100) : 0) + '%"></span>' +
            '<span class="semana__rotulo">' + (dia.hoje ? "hoje" : h(dia.rotulo)) + "</span></div>"
        )
        .join("") +
      "</div>" +
      (total === 0
        ? '<p class="texto-pequeno">Marque um texto como lido e ele aparece aqui.</p>'
        : '<div class="fileira fileira--entre rotulo" style="padding-top:0.25rem">' +
          "<span>Média: " + (total / 7).toFixed(1).replace(".", ",") + " por dia</span>" +
          "<span>" + Estudo.totalLidas() + " de " + totalDeTextos + " no total</span></div>") +
      "</div></article>";
  }

  function desenharRecentes() {
    const recentes = Estudo.recentes().slice(0, 4).map(window.Site.leitura);

    $("[data-recentes]").innerHTML =
      '<article class="cartao">' +
      '<div class="cartao__cabeca cartao__cabeca--suave"><h2 class="cartao__titulo">' + icone("relogio") + "Abertos por último</h2></div>" +
      (recentes.length === 0
        ? '<div class="cartao__corpo"><div class="vazio"><strong>Nenhum texto aberto ainda</strong>' +
          '<span class="texto-pequeno">Escolha uma trilha e o histórico começa a aparecer aqui.</span></div></div>'
        : '<div class="lista-leituras">' +
          recentes.map((leitura) => Pecas.linhaLeitura(leitura, { resumo: false })).join("") +
          "</div>") +
      "</article>";
  }

  // -------------------------------------------------------------------------

  /** Tudo o que depende do progresso salvo: redesenhado ao voltar para a página. */
  function desenharProgresso() {
    desenharPerfil();
    desenharMetricas();
    desenharDestaque();
    desenharTrilhas();
    desenharJogo();
    desenharSemana();
    desenharRecentes();
  }

  $("[data-areas]").addEventListener("click", (evento) => {
    const chip = evento.target.closest(".chip");
    if (!chip) return;

    areaAtiva = chip.dataset.area;
    aplicarArea();
  });

  $("[data-todas-trilhas]").addEventListener("click", () => {
    todasAbertas = !todasAbertas;
    aplicarArea();
    if (!todasAbertas) $("#trilhas").scrollIntoView({ block: "start" });
  });

  // Voltar do histórico pode devolver a página guardada, com números antigos.
  window.addEventListener("pageshow", (evento) => {
    if (evento.persisted) desenharProgresso();
  });

  desenharSelos();
  desenharAreas();
  desenharTrechoDoDia();
  desenharMovimento();
  window.PostIts.montar($("[data-postits]"));
  desenharProgresso();
  if (DADOS.quiz.length > 0) desenharQuiz(proximaPergunta());
})();
