/**
 * laboratorio.js — laboratório de JavaScript (laboratorio.html)
 *
 * Um editor e um console. O código digitado roda em um Web Worker: fora da
 * página (não trava a tela), sem acesso ao DOM e com um limite de tempo, para
 * um laço infinito não derrubar a aba.
 *
 * De onde vem o código que abre no editor:
 *     ?e=lab-3          um exemplo da lista (blocos dos resumos que rodam sozinhos)
 *     ?de=<texto>#c=…   um bloco enviado pelo botão "Rodar" de uma leitura
 */
(function () {
  "use strict";

  const { $, $$, h, icone, plural, url, param } = window.Site;
  const Pecas = window.Pecas;

  const LIMITE_DE_TEMPO = 3000;
  const LIMITE_DE_LINHAS = 400;

  const exemplos = window.LABORATORIO || [];

  const entrada = $("[data-entrada]");
  const realce = $("[data-realce]");
  const numeros = $("[data-numeros]");
  const editor = $("[data-editor]");
  const saida = $("[data-saida]");
  const estado = $("[data-estado]");

  // O que está aberto: um exemplo da lista ou um bloco vindo de uma leitura.
  let atual = { id: "", titulo: "", origem: null, original: "" };

  // -------------------------------------------------------------------------
  // Editor: <textarea> transparente por cima do código realçado
  // -------------------------------------------------------------------------

  function atualizarEditor() {
    const codigo = entrada.value;
    const linhas = codigo.split("\n").length;

    // A quebra final garante altura para uma última linha vazia.
    realce.innerHTML = window.Realce.realcar(codigo, "javascript") + "\n";

    let lista = "";
    for (let n = 1; n <= linhas; n++) lista += n + "\n";
    numeros.textContent = lista;

    // Altura conforme o conteúdo, dentro dos limites definidos no CSS.
    const alturaDaLinha = parseFloat(getComputedStyle(entrada).lineHeight) || 21;
    editor.style.height = linhas * alturaDaLinha + 30 + "px";

    $("[data-medidas]").textContent =
      "JavaScript · " + plural(linhas, "linha") + (codigo !== atual.original ? " · editado" : "");

    sincronizarRolagem();
  }

  function sincronizarRolagem() {
    realce.scrollTop = entrada.scrollTop;
    realce.scrollLeft = entrada.scrollLeft;
    numeros.scrollTop = entrada.scrollTop;
  }

  entrada.addEventListener("input", atualizarEditor);
  entrada.addEventListener("scroll", sincronizarRolagem);

  entrada.addEventListener("keydown", (evento) => {
    if ((evento.ctrlKey || evento.metaKey) && evento.key === "Enter") {
      evento.preventDefault();
      rodar();
      return;
    }

    // Tab indenta em vez de sair do campo (Esc + Tab continua saindo).
    if (evento.key === "Tab" && !evento.shiftKey && !evento.ctrlKey && !evento.metaKey && !evento.altKey) {
      evento.preventDefault();
      entrada.setRangeText("  ", entrada.selectionStart, entrada.selectionEnd, "end");
      atualizarEditor();
    }

    if (evento.key === "Escape") entrada.blur();
  });

  // -------------------------------------------------------------------------
  // Console
  // -------------------------------------------------------------------------

  let linhasEscritas = 0;

  function limparSaida() {
    linhasEscritas = 0;
    saida.innerHTML = '<span class="console__vazio">// A saída de cada console.log aparece aqui.</span>';
  }

  function escrever(tipo, texto) {
    if (linhasEscritas === 0) saida.innerHTML = "";
    if (linhasEscritas === LIMITE_DE_LINHAS) {
      texto = "… saída cortada em " + LIMITE_DE_LINHAS + " linhas";
      tipo = "aviso";
    }
    if (linhasEscritas > LIMITE_DE_LINHAS) return;

    linhasEscritas += 1;

    const linha = document.createElement("div");
    linha.className = "console__linha" + (tipo === "log" ? "" : " console__linha--" + tipo);
    linha.textContent = texto;
    saida.appendChild(linha);
    saida.scrollTop = saida.scrollHeight;
  }

  function mostrarEstado(texto, cor) {
    estado.textContent = texto;
    estado.className = "etiqueta etiqueta--" + (cor || "neutro");
  }

  // -------------------------------------------------------------------------
  // Execução
  // -------------------------------------------------------------------------

  /**
   * Este é o programa que roda DENTRO do worker (a função é transformada em
   * texto e vira o arquivo dele). Não pode usar nada de fora do próprio corpo.
   */
  function trabalhador(emQuadro) {
    var postar = function (mensagem) {
      if (emQuadro) parent.postMessage(mensagem, "*");
      else self.postMessage(mensagem);
    };

    // Mostra valores do jeito que o console do Node mostraria.
    function inspecionar(valor, nivel, vistos) {
      if (valor === null) return "null";
      if (valor === undefined) return "undefined";

      var tipo = typeof valor;
      if (tipo === "string") return nivel > 0 ? "'" + valor + "'" : valor;
      if (tipo === "bigint") return String(valor) + "n";
      if (tipo === "number" || tipo === "boolean") return String(valor);
      if (tipo === "symbol") return valor.toString();
      if (tipo === "function") {
        return /^class\s/.test(Function.prototype.toString.call(valor))
          ? "[class " + (valor.name || "anônima") + "]"
          : "[Function: " + (valor.name || "anônima") + "]";
      }

      if (valor instanceof Error) return valor.name + ": " + valor.message;
      if (valor instanceof Date) return isNaN(valor) ? "Invalid Date" : valor.toISOString();
      if (valor instanceof RegExp) return String(valor);
      if (vistos.indexOf(valor) !== -1) return "[Circular]";
      if (nivel > 3) return Array.isArray(valor) ? "[Array]" : "[Object]";

      var proximos = vistos.concat([valor]);
      var dentro = function (item) {
        return inspecionar(item, nivel + 1, proximos);
      };

      if (Array.isArray(valor)) {
        return valor.length ? "[ " + Array.prototype.map.call(valor, dentro).join(", ") + " ]" : "[]";
      }
      if (valor instanceof Map) {
        var pares = [];
        valor.forEach(function (v, k) {
          pares.push(dentro(k) + " => " + dentro(v));
        });
        return "Map(" + valor.size + ") {" + (pares.length ? " " + pares.join(", ") + " " : "") + "}";
      }
      if (valor instanceof Set) {
        var itens = [];
        valor.forEach(function (v) {
          itens.push(dentro(v));
        });
        return "Set(" + valor.size + ") {" + (itens.length ? " " + itens.join(", ") + " " : "") + "}";
      }

      var nome = valor.constructor && valor.constructor.name;
      var prefixo = nome && nome !== "Object" ? nome + " " : "";
      var chaves = Object.keys(valor);

      return chaves.length
        ? prefixo +
            "{ " +
            chaves
              .map(function (chave) {
                return (/^[A-Za-z_$][\w$]*$/.test(chave) ? chave : "'" + chave + "'") + ": " + dentro(valor[chave]);
              })
              .join(", ") +
            " }"
        : prefixo + "{}";
    }

    function enviar(tipo, argumentos) {
      postar({
        tipo: tipo,
        texto: Array.prototype.map
          .call(argumentos, function (item) {
            return inspecionar(item, 0, []);
          })
          .join(" "),
      });
    }

    var metodos = { log: "log", info: "log", debug: "log", dir: "log", table: "log", warn: "aviso", error: "erro" };
    Object.keys(metodos).forEach(function (metodo) {
      console[metodo] = function () {
        enviar(metodos[metodo], arguments);
      };
    });

    console.assert = function (condicao) {
      if (!condicao) enviar("erro", ["Assertion failed:"].concat(Array.prototype.slice.call(arguments, 1)));
    };

    // Não há janela para caixas de diálogo: o que seria um alert vira uma linha.
    self.alert = function () {
      enviar("log", arguments);
    };
    self.prompt = function () {
      return null;
    };
    self.confirm = function () {
      return false;
    };

    self.addEventListener("unhandledrejection", function (evento) {
      var motivo = evento.reason;
      postar({ tipo: "erro", texto: "Promise rejeitada: " + (motivo && motivo.message ? motivo.message : String(motivo)) });
    });

    self.addEventListener("message", function (evento) {
      if (typeof evento.data !== "string") return;

      try {
        // eval indireto: o código roda no escopo global do worker, como um script.
        (0, eval)(evento.data);
      } catch (erro) {
        postar({ tipo: "erro", texto: erro && erro.name ? erro.name + ": " + erro.message : String(erro) });
      }

      postar({ tipo: "fim" });
    });
  }

  let execucao = null;

  function parar() {
    if (!execucao) return;

    clearTimeout(execucao.relogio);
    if (execucao.worker) execucao.worker.terminate();
    if (execucao.quadro) {
      window.removeEventListener("message", execucao.ouvinte);
      execucao.quadro.remove();
    }
    execucao = null;
  }

  function rodar() {
    parar();
    limparSaida();
    mostrarEstado("Rodando…", "lilas");

    const codigo = entrada.value;
    const inicio = performance.now();
    let terminou = false;

    function receber(mensagem) {
      if (!mensagem || typeof mensagem.tipo !== "string") return;

      if (mensagem.tipo !== "fim") {
        escrever(mensagem.tipo, mensagem.texto);

        // Blocos de um texto às vezes continuam o bloco anterior (usam uma
        // função ou variável declarada antes). O erro sozinho não explica isso.
        if (mensagem.tipo === "erro" && /^ReferenceError/.test(mensagem.texto) && atual.origem && !atual.id) {
          escrever("aviso", "Dica: este bloco pode depender de algo declarado em um trecho anterior do texto. Cole a declaração aqui em cima e rode de novo.");
        }
        return;
      }

      // "fim" chega quando o código síncrono acaba. O worker continua vivo até
      // o limite de tempo, para saídas atrasadas (setTimeout, promessas).
      terminou = true;
      const ms = Math.max(1, Math.round(performance.now() - inicio));
      const houveErro = Boolean($(".console__linha--erro", saida));

      if (linhasEscritas === 0) escrever("aviso", "O código rodou, mas não imprimiu nada. Use console.log para ver um valor.");
      escrever("fim", houveErro ? "Terminou com erro em " + ms + " ms" : "Concluído em " + ms + " ms");
      mostrarEstado(houveErro ? "Erro" : "OK · " + ms + " ms", houveErro ? "erro" : "menta");
    }

    function estourou() {
      const atrasado = !terminou;
      parar();

      if (atrasado) {
        escrever("erro", "Interrompido: o código passou de " + LIMITE_DE_TEMPO / 1000 + " segundos (laço infinito?).");
        mostrarEstado("Interrompido", "erro");
      }
    }

    const fonte = "(" + trabalhador.toString() + ")";

    try {
      const worker = new Worker(URL.createObjectURL(new Blob([fonte + "(false);"], { type: "text/javascript" })));

      execucao = { worker, relogio: setTimeout(estourou, LIMITE_DE_TEMPO) };
      worker.onmessage = (evento) => receber(evento.data);
      worker.onerror = (evento) => {
        evento.preventDefault();
        receber({ tipo: "erro", texto: evento.message || "Erro ao executar" });
        receber({ tipo: "fim" });
      };
      worker.postMessage(codigo);
    } catch (erro) {
      // Sem Worker (alguns navegadores bloqueiam ao abrir do disco): roda em um
      // iframe isolado. Funciona igual, só não consegue interromper laço infinito.
      const quadro = document.createElement("iframe");
      quadro.setAttribute("sandbox", "allow-scripts");
      quadro.style.display = "none";
      quadro.srcdoc = "<script>" + fonte + "(true);<\/script>";

      const ouvinte = (evento) => {
        if (evento.source === quadro.contentWindow) receber(evento.data);
      };

      execucao = { quadro, ouvinte, relogio: setTimeout(estourou, LIMITE_DE_TEMPO) };
      window.addEventListener("message", ouvinte);
      quadro.addEventListener("load", () => quadro.contentWindow.postMessage(codigo, "*"));
      document.body.appendChild(quadro);
    }
  }

  // -------------------------------------------------------------------------
  // Exemplos
  // -------------------------------------------------------------------------

  function desenharSobre() {
    const leitura = atual.origem ? window.Site.leitura(atual.origem) : null;
    const topico = leitura ? window.Site.topico(leitura.topico) : null;

    $("[data-sobre]").innerHTML =
      '<div class="cartao__cabeca cartao__cabeca--lilas"><h2 class="cartao__titulo">' + icone("chaves") + "No editor agora</h2>" +
      (atual.id ? '<span class="etiqueta etiqueta--neutro">' + h(atual.id.replace("lab-", "#")) + "</span>" : "") + "</div>" +
      '<div class="cartao__corpo">' +
      '<div><h3 class="titulo-cartao">' + h(atual.titulo) + "</h3>" +
      (atual.secao ? '<span class="rotulo">' + h(atual.secao) + "</span>" : "") + "</div>" +
      (leitura
        ? '<p class="texto-pequeno">Bloco de código do texto <strong>' + h(leitura.titulo) + "</strong>, da trilha " +
          h(topico.titulo) + ". Edite à vontade: “Restaurar” volta ao original.</p>" +
          '<a class="botao botao--pequeno" style="align-self:flex-start" href="' + h(url.leitura(leitura.apelido)) + '">' +
          icone("livro") + "Ler o texto de origem</a>"
        : '<p class="texto-pequeno">Escreva qualquer JavaScript e aperte <kbd>Ctrl</kbd> + <kbd>Enter</kbd>.</p>') +
      "</div>";

    $("[data-nome]").textContent = atual.id ? atual.id + ".js" : "rascunho.js";
  }

  function desenharLista() {
    $("[data-total]").textContent = exemplos.length;

    if (exemplos.length === 0) {
      $("[data-exemplos]").innerHTML = '<p class="texto-pequeno" style="padding:1rem">Nenhum exemplo gerado ainda.</p>';
      return;
    }

    // Os exemplos vêm na ordem dos textos; cada texto vira um grupo.
    let grupo = null;
    $("[data-exemplos]").innerHTML = exemplos
      .map((exemplo) => {
        const cabeca =
          exemplo.origem !== grupo ? '<div class="rotulo lista-exemplos__grupo">' + h(exemplo.origem) + "</div>" : "";
        grupo = exemplo.origem;

        return (
          cabeca +
          '<button type="button" class="exemplo" data-exemplo="' + h(exemplo.id) + '"' +
          (exemplo.id === atual.id ? ' aria-current="true"' : "") + ">" +
          icone("play") +
          '<span class="exemplo__texto">' + h(exemplo.titulo) +
          (exemplo.secao ? '<span class="exemplo__secao">' + h(exemplo.secao) + "</span>" : "") +
          "</span></button>"
        );
      })
      .join("");
  }

  function abrir(novo, opcoes) {
    const config = opcoes || {};

    parar();
    atual = novo;
    entrada.value = novo.original;
    entrada.scrollTop = 0;

    atualizarEditor();
    desenharSobre();
    limparSaida();
    mostrarEstado("Pronto");

    $$("[data-exemplos] .exemplo").forEach((botao) => {
      if (botao.dataset.exemplo === atual.id) botao.setAttribute("aria-current", "true");
      else botao.removeAttribute("aria-current");
    });

    if (config.gravarUrl) {
      window.history.replaceState(null, "", url.laboratorio(atual.id));
    }
  }

  function abrirExemplo(id, opcoes) {
    const exemplo = exemplos.find((item) => item.id === id);
    if (!exemplo) return false;

    abrir(
      { id: exemplo.id, titulo: exemplo.titulo, secao: exemplo.secao, origem: exemplo.leitura, original: exemplo.codigo },
      opcoes
    );
    return true;
  }

  // -------------------------------------------------------------------------
  // Eventos
  // -------------------------------------------------------------------------

  $("[data-exemplos]").addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-exemplo]");
    if (!botao) return;

    abrirExemplo(botao.dataset.exemplo, { gravarUrl: true });
    if (window.matchMedia("(max-width: 63.99rem)").matches) $(".laboratorio__mesa").scrollIntoView();
  });

  $("[data-rodar]").addEventListener("click", rodar);

  $("[data-limpar]").addEventListener("click", () => {
    parar();
    limparSaida();
    mostrarEstado("Pronto");
  });

  $("[data-restaurar]").addEventListener("click", () => {
    entrada.value = atual.original;
    atualizarEditor();
    entrada.focus();
  });

  $("[data-copiar]").addEventListener("click", (evento) => {
    const botao = evento.currentTarget;
    window.Site.copiar(entrada.value).then((deuCerto) => Pecas.confirmarNoBotao(botao, deuCerto ? "Copiado" : "Não deu"));
  });

  window.addEventListener("resize", atualizarEditor);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(atualizarEditor);

  // -------------------------------------------------------------------------
  // Início
  // -------------------------------------------------------------------------

  function codigoDoEndereco() {
    const achado = window.location.hash.match(/^#c=(.*)$/);
    if (!achado) return null;

    try {
      return decodeURIComponent(achado[1]);
    } catch (erro) {
      return null;
    }
  }

  desenharLista();

  const enviado = codigoDoEndereco();
  const origem = window.Site.leitura(param("de")) ? param("de") : null;

  if (enviado !== null) {
    abrir({
      id: "",
      titulo: origem ? "Bloco de “" + window.Site.leitura(origem).titulo + "”" : "Rascunho",
      secao: "",
      origem,
      original: enviado,
    });
    // Código vindo de uma leitura: a pessoa clicou em "Rodar", então já roda.
    rodar();
  } else if (!abrirExemplo(param("e"))) {
    if (exemplos.length > 0) abrirExemplo(exemplos[0].id);
    else abrir({ id: "", titulo: "Rascunho", secao: "", origem: null, original: 'console.log("Olá, laboratório!");' });
  }
})();
