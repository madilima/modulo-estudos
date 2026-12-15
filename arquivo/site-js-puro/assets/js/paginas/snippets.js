/**
 * snippets.js — página "Snippets & Exemplos" (snippets.html)
 *
 * Catálogo de todos os trechos de código, com filtros combináveis. O estado
 * dos filtros mora na URL, então qualquer recorte pode ser compartilhado:
 *
 *     snippets.html?ling=java,go&t=java&tipo=arquivo&q=stream&ordem=curtos&p=2
 *     snippets.html?s=<id>        abre direto em um trecho
 */
(function () {
  "use strict";

  const { DADOS, $, $$, h, icone, plural, normalizar, url } = window.Site;
  const Pecas = window.Pecas;
  const Realce = window.Realce;

  const POR_PAGINA = 8;

  const TIPOS = [
    { id: "", titulo: "Todos" },
    { id: "trecho", titulo: "Recortes" },
    { id: "arquivo", titulo: "Arquivos completos" },
  ];

  // Linguagens na ordem do catálogo; as que só existem nos trechos vêm depois.
  const linguagens = DADOS.linguagens
    .map((linguagem) => linguagem.id)
    .concat(
      DADOS.trechos
        .map((trecho) => trecho.linguagem)
        .filter((id, indice, lista) => lista.indexOf(id) === indice && !window.Site.linguagem(id))
    );

  const topicosComTrechos = DADOS.topicos.filter((topico) => topico.totalTrechos > 0);
  const ordemDoTopico = {};
  DADOS.topicos.forEach((topico, indice) => (ordemDoTopico[topico.id] = indice));

  const palheiro = {};
  DADOS.trechos.forEach((trecho) => {
    palheiro[trecho.id] = normalizar([trecho.titulo, trecho.nota, trecho.arquivo].join(" "));
  });

  // -------------------------------------------------------------------------
  // Estado ↔ URL
  // -------------------------------------------------------------------------

  const estado = { ling: [], t: "", tipo: "", q: "", ordem: "trilha", p: 1, s: "" };

  function lerUrl() {
    const consulta = new URLSearchParams(window.location.search);

    estado.ling = (consulta.get("ling") || "").split(",").filter((id) => linguagens.indexOf(id) !== -1);
    estado.t = window.Site.topico(consulta.get("t")) ? consulta.get("t") : "";
    estado.tipo = TIPOS.some((tipo) => tipo.id === consulta.get("tipo")) ? consulta.get("tipo") : "";
    estado.q = consulta.get("q") || "";
    estado.ordem = consulta.get("ordem") || "trilha";
    estado.p = Math.max(1, parseInt(consulta.get("p"), 10) || 1);
    estado.s = window.Site.trecho(consulta.get("s")) ? consulta.get("s") : "";
  }

  function gravarUrl() {
    const consulta = new URLSearchParams();

    if (estado.s) consulta.set("s", estado.s);
    if (estado.ling.length) consulta.set("ling", estado.ling.join(","));
    if (estado.t) consulta.set("t", estado.t);
    if (estado.tipo) consulta.set("tipo", estado.tipo);
    if (estado.q.trim()) consulta.set("q", estado.q.trim());
    if (estado.ordem !== "trilha") consulta.set("ordem", estado.ordem);
    if (estado.p > 1) consulta.set("p", estado.p);

    const texto = consulta.toString();
    window.history.replaceState(null, "", window.location.pathname + (texto ? "?" + texto : ""));
  }

  // -------------------------------------------------------------------------
  // Filtro e ordenação
  // -------------------------------------------------------------------------

  /** Aplica os filtros, opcionalmente ignorando um deles (para as contagens). */
  function filtrar(ignorar) {
    const termos = normalizar(estado.q).split(/\s+/).filter(Boolean);

    return DADOS.trechos.filter(
      (trecho) =>
        (ignorar === "ling" || estado.ling.length === 0 || estado.ling.indexOf(trecho.linguagem) !== -1) &&
        (ignorar === "t" || !estado.t || trecho.topico === estado.t) &&
        (ignorar === "tipo" || !estado.tipo || trecho.tipo === estado.tipo) &&
        termos.every((termo) => palheiro[trecho.id].indexOf(termo) !== -1)
    );
  }

  const ORDENS = {
    trilha: (a, b) => ordemDoTopico[a.topico] - ordemDoTopico[b.topico],
    curtos: (a, b) => a.linhas - b.linhas,
    longos: (a, b) => b.linhas - a.linhas,
    az: (a, b) => a.titulo.localeCompare(b.titulo, "pt-BR", { numeric: true }),
  };

  // -------------------------------------------------------------------------
  // Desenho
  // -------------------------------------------------------------------------

  function cartao(trecho) {
    const topico = window.Site.topico(trecho.topico);

    return (
      '<article class="cartao snippet' + (trecho.id === estado.s ? " is-alvo" : "") + '" id="s-' + h(trecho.id) + '">' +
      '<div class="snippet__cabeca">' +
      '<span class="fileira" style="--vao:0.375rem">' +
      '<span class="etiqueta etiqueta--roxo">' + h(Realce.rotulo(trecho.linguagem)) + "</span>" +
      '<a class="etiqueta etiqueta--neutro" href="' + h(url.topico(topico.id)) + '" title="Abrir a trilha">#' + h(topico.titulo) + "</a>" +
      (trecho.tipo === "arquivo" ? '<span class="etiqueta etiqueta--lilas">Arquivo completo</span>' : "") +
      "</span>" +
      '<span class="rotulo">' + plural(trecho.linhas, "linha") + "</span></div>" +
      '<div class="cartao__corpo">' +
      '<div><h2 class="snippet__titulo">' + h(trecho.titulo) + "</h2>" +
      (trecho.nota ? '<p class="texto-pequeno" style="margin-top:0.25rem">' + h(trecho.nota) + "</p>" : "") +
      "</div>" +
      Pecas.janela(trecho) +
      '<div class="snippet__pe">' +
      (trecho.rodar
        ? '<span class="comando" title="Como rodar este arquivo">' + h(trecho.rodar) + "</span>"
        : '<span class="rotulo fileira" style="--vao:0.375rem">' + icone("verificado") + "Recortado do repositório</span>") +
      '<span class="fileira" style="--vao:0.5rem">' +
      Pecas.botaoSalvar("trecho", trecho.id) +
      '<a class="botao botao--pequeno botao--primario" href="' + h(url.topico(topico.id)) + '#trechos">Abrir trilha' +
      icone("seta-direita") + "</a></span></div>" +
      "</div></article>"
    );
  }

  function desenharFiltros() {
    // As contagens de cada grupo consideram os OUTROS filtros ativos: assim o
    // número ao lado de "Go" diz quantos trechos de Go existem no recorte atual.
    const paraLinguagens = filtrar("ling");
    const paraTipos = filtrar("tipo");
    const paraTopicos = filtrar("t");

    $("[data-linguagens]").innerHTML = linguagens
      .map((id) => {
        const total = paraLinguagens.filter((trecho) => trecho.linguagem === id).length;
        return (
          '<label class="marcar"><input type="checkbox" value="' + h(id) + '"' +
          (estado.ling.indexOf(id) !== -1 ? " checked" : "") + ">" +
          '<span class="marcar__texto">' + h(Realce.rotulo(id)) + '</span><span class="marcar__conta">' + total + "</span></label>"
        );
      })
      .join("");

    $("[data-tipos]").innerHTML = TIPOS.map((tipo) => {
      const total = tipo.id ? paraTipos.filter((trecho) => trecho.tipo === tipo.id).length : paraTipos.length;
      return (
        '<button type="button" class="chip chip--roxo" data-tipo="' + tipo.id + '" aria-pressed="' + (estado.tipo === tipo.id) + '">' +
        h(tipo.titulo) + " (" + total + ")</button>"
      );
    }).join("");

    $("[data-topicos]").innerHTML = topicosComTrechos
      .map((topico) => {
        const total = paraTopicos.filter((trecho) => trecho.topico === topico.id).length;
        return (
          '<button type="button" class="chip chip--roxo" data-topico="' + h(topico.id) + '" aria-pressed="' + (estado.t === topico.id) + '"' +
          (total === 0 && estado.t !== topico.id ? " disabled style=\"opacity:0.4\"" : "") + ">#" + h(topico.titulo) + "</button>"
        );
      })
      .join("");

    const ativos = estado.ling.length + (estado.t ? 1 : 0) + (estado.tipo ? 1 : 0) + (estado.q.trim() ? 1 : 0);
    const selo = $("[data-ativos]");
    selo.hidden = ativos === 0;
    selo.textContent = ativos + (ativos === 1 ? " ativo" : " ativos");
  }

  function desenharResumo(total) {
    const etiquetas = [];
    const remover = (chave, valor, rotulo) =>
      '<button type="button" class="filtro-ativo" data-remover="' + chave + '" data-valor="' + h(valor) +
      '" aria-label="Remover filtro ' + h(rotulo) + '">' + h(rotulo) + icone("fechar") + "</button>";

    if (estado.s) {
      $("[data-resumo]").innerHTML =
        '<span class="filtros-ativos__lista"><span class="rotulo">Mostrando 1 trecho:</span>' +
        remover("s", estado.s, window.Site.trecho(estado.s).titulo) + "</span>" +
        '<button type="button" class="link-seta" data-remover="s">Ver o catálogo inteiro</button>';
      return;
    }

    estado.ling.forEach((id) => etiquetas.push(remover("ling", id, Realce.rotulo(id))));
    if (estado.t) etiquetas.push(remover("t", estado.t, window.Site.topico(estado.t).titulo));
    if (estado.tipo) etiquetas.push(remover("tipo", estado.tipo, TIPOS.find((tipo) => tipo.id === estado.tipo).titulo));
    if (estado.q.trim()) etiquetas.push(remover("q", "", "“" + estado.q.trim() + "”"));

    $("[data-resumo]").innerHTML =
      '<span class="filtros-ativos__lista"><span class="rotulo">' +
      (etiquetas.length ? "Filtros ativos:" : "Sem filtros: catálogo inteiro") + "</span>" + etiquetas.join("") + "</span>" +
      '<span class="rotulo">' + plural(total, "trecho") + "</span>";
  }

  function desenharPaginacao(total) {
    const paginas = Math.ceil(total / POR_PAGINA);
    const nav = $("[data-paginacao]");

    nav.hidden = paginas <= 1;
    if (paginas <= 1) return;

    const de = (estado.p - 1) * POR_PAGINA + 1;
    const ate = Math.min(total, estado.p * POR_PAGINA);

    // Janela de páginas em volta da atual, sempre com a primeira e a última.
    const numeros = [];
    for (let n = 1; n <= paginas; n++) {
      if (n === 1 || n === paginas || Math.abs(n - estado.p) <= 1) numeros.push(n);
      else if (numeros[numeros.length - 1] !== "…") numeros.push("…");
    }

    nav.innerHTML =
      '<span class="rotulo">Exibindo ' + de + "–" + ate + " de " + total + "</span>" +
      '<div class="paginacao__numeros">' +
      '<button type="button" class="chip" data-pagina="' + (estado.p - 1) + '"' + (estado.p === 1 ? " disabled style=\"opacity:0.4\"" : "") + ">" +
      icone("seta-esquerda") + "Anterior</button>" +
      numeros
        .map((n) =>
          n === "…"
            ? '<span class="rotulo" style="align-self:center">…</span>'
            : '<button type="button" class="chip chip--roxo" data-pagina="' + n + '" aria-pressed="' + (n === estado.p) + '"' +
              (n === estado.p ? ' aria-current="page"' : "") + ">" + n + "</button>"
        )
        .join("") +
      '<button type="button" class="chip" data-pagina="' + (estado.p + 1) + '"' + (estado.p === paginas ? " disabled style=\"opacity:0.4\"" : "") + ">Próxima" +
      icone("seta-direita") + "</button></div>";
  }

  function desenhar(opcoes) {
    const config = opcoes || {};
    const encontrados = estado.s
      ? [window.Site.trecho(estado.s)]
      : filtrar()
          .slice()
          .sort(ORDENS[estado.ordem] || ORDENS.trilha);

    const paginas = Math.max(1, Math.ceil(encontrados.length / POR_PAGINA));
    estado.p = Math.min(estado.p, paginas);

    const daPagina = encontrados.slice((estado.p - 1) * POR_PAGINA, estado.p * POR_PAGINA);

    $("[data-lista]").innerHTML = daPagina.map(cartao).join("");
    $("[data-vazio]").hidden = encontrados.length > 0;

    desenharFiltros();
    desenharResumo(encontrados.length);
    desenharPaginacao(encontrados.length);
    gravarUrl();

    if (config.subir) {
      $(".lista-snippets").scrollIntoView({ block: "start" });
    }
  }

  // -------------------------------------------------------------------------
  // Eventos
  // -------------------------------------------------------------------------

  /** Qualquer mudança de filtro volta para a primeira página e sai do modo "um trecho". */
  function mudou() {
    estado.p = 1;
    estado.s = "";
    desenhar();
  }

  $("[data-linguagens]").addEventListener("change", () => {
    estado.ling = $$("[data-linguagens] input:checked").map((caixa) => caixa.value);
    mudou();
  });

  $("[data-tipos]").addEventListener("click", (evento) => {
    const chip = evento.target.closest(".chip");
    if (!chip) return;

    estado.tipo = chip.dataset.tipo;
    mudou();
  });

  $("[data-topicos]").addEventListener("click", (evento) => {
    const chip = evento.target.closest(".chip");
    if (!chip || chip.disabled) return;

    estado.t = estado.t === chip.dataset.topico ? "" : chip.dataset.topico;
    mudou();
  });

  const campo = $("[data-consulta]");
  let espera = 0;

  campo.addEventListener("input", () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      estado.q = campo.value;
      mudou();
    }, 140);
  });

  $("[data-ordem]").addEventListener("change", (evento) => {
    estado.ordem = evento.target.value;
    estado.p = 1;
    desenhar();
  });

  $("[data-limpar]").addEventListener("click", () => {
    estado.ling = [];
    estado.t = "";
    estado.tipo = "";
    estado.q = "";
    campo.value = "";
    mudou();
  });

  $("[data-resumo]").addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-remover]");
    if (!botao) return;

    const chave = botao.dataset.remover;

    if (chave === "ling") estado.ling = estado.ling.filter((id) => id !== botao.dataset.valor);
    else estado[chave] = "";

    if (chave === "q") campo.value = "";
    estado.p = 1;
    desenhar();
  });

  $("[data-paginacao]").addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-pagina]");
    if (!botao || botao.disabled) return;

    estado.p = Number(botao.dataset.pagina);
    desenhar({ subir: true });
  });

  // -------------------------------------------------------------------------

  lerUrl();

  campo.value = estado.q;
  $("[data-ordem]").value = ORDENS[estado.ordem] ? estado.ordem : "trilha";
  $("[data-total]").textContent = plural(DADOS.trechos.length, "trecho catalogado", "trechos catalogados");

  // No celular os filtros começam fechados para a lista aparecer primeiro.
  $("[data-filtros]").open = window.matchMedia("(min-width: 72rem)").matches;

  desenhar();
})();
