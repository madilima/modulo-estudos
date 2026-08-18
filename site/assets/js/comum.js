/**
 * comum.js — comportamentos compartilhados pelas duas páginas do site:
 * navegação, animação de entrada, lupa (lightbox) de código e cópia.
 */
(function () {
  "use strict";

  const dados = window.DADOS;

  // -------------------------------------------------------------------------
  // Utilidades
  // -------------------------------------------------------------------------

  /** Escapa texto que será interpolado em HTML. */
  function texto(valor) {
    return String(valor === undefined || valor === null ? "" : valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Encontra um tópico pelo id. */
  function acharTopico(id) {
    return dados.topicos.find(function (topico) {
      return topico.id === id;
    });
  }

  /** Junta todos os trechos de todos os tópicos, guardando de onde vieram. */
  function todosOsTrechos() {
    return dados.topicos.reduce(function (lista, topico) {
      topico.trechos.forEach(function (trecho, indice) {
        lista.push(
          Object.assign({}, trecho, {
            topicoId: topico.id,
            topicoTitulo: topico.titulo,
            chave: topico.id + "-" + indice,
          })
        );
      });
      return lista;
    }, []);
  }

  // -------------------------------------------------------------------------
  // Navegação
  // -------------------------------------------------------------------------

  function ligarNavegacao() {
    const topo = document.querySelector(".topo");
    const botao = document.querySelector(".botao-menu");
    const menu = document.querySelector(".menu-movel");

    if (topo) {
      const aoRolar = function () {
        topo.classList.toggle("fixado", window.scrollY > 24);
      };
      window.addEventListener("scroll", aoRolar, { passive: true });
      aoRolar();
    }

    if (botao && menu) {
      botao.addEventListener("click", function () {
        const aberto = menu.classList.toggle("aberto");
        botao.setAttribute("aria-expanded", String(aberto));
      });

      menu.addEventListener("click", function (evento) {
        if (evento.target.tagName === "A") {
          menu.classList.remove("aberto");
          botao.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  // -------------------------------------------------------------------------
  // Animação de entrada
  // -------------------------------------------------------------------------

  let pendentes = [];
  let ouvindo = false;

  /** Revela o que já entrou na tela; o resto continua na fila. */
  function conferir() {
    const limite = window.innerHeight * 0.92;
    const prontos = [];

    pendentes = pendentes.filter(function (alvo) {
      if (!alvo.isConnected) return false;
      if (alvo.getBoundingClientRect().top > limite) return true;
      prontos.push(alvo);
      return false;
    });

    // Escalona a entrada para os itens aparecerem em cascata, não em bloco.
    prontos.forEach(function (alvo, indice) {
      setTimeout(function () {
        alvo.classList.add("visivel");
      }, Math.min(indice, 6) * 70);
    });
  }

  /**
   * Coloca os elementos `.revela` de `raiz` na fila de entrada.
   * A conferência é feita na rolagem — mais simples e previsível do que um
   * IntersectionObserver, e funciona igual quando o conteúdo é redesenhado.
   */
  function revelar(raiz) {
    const novos = Array.prototype.slice.call(
      (raiz || document).querySelectorAll(".revela:not(.visivel)")
    );

    pendentes = pendentes.concat(novos);

    if (!ouvindo) {
      window.addEventListener("scroll", conferir, { passive: true });
      window.addEventListener("resize", conferir);
      ouvindo = true;
    }

    conferir();
  }

  // -------------------------------------------------------------------------
  // Lupa: o "abrir a foto em tela cheia", só que com código
  // -------------------------------------------------------------------------

  let lupa = null;
  let ultimoFoco = null;

  function montarLupa() {
    if (lupa) return lupa;

    lupa = document.createElement("div");
    lupa.className = "lupa";
    lupa.setAttribute("role", "dialog");
    lupa.setAttribute("aria-modal", "true");
    lupa.setAttribute("aria-label", "Trecho de código em detalhe");
    lupa.innerHTML =
      '<div class="lupa__caixa">' +
      '<div class="lupa__topo">' +
      '<div><h3 data-papel="titulo"></h3><p class="caminho" data-papel="caminho"></p></div>' +
      '<div class="lupa__acoes">' +
      '<button class="botao botao--pequeno" data-papel="copiar">Copiar</button>' +
      '<button class="botao botao--pequeno" data-papel="fechar" aria-label="Fechar">Fechar</button>' +
      "</div></div>" +
      '<div class="lupa__codigo" data-papel="codigo"></div>' +
      '<div class="lupa__rodape"><span class="caminho" data-papel="nota"></span>' +
      '<span class="marcador" data-papel="linguagem"></span></div>' +
      "</div>";

    document.body.appendChild(lupa);

    lupa.addEventListener("click", function (evento) {
      if (evento.target === lupa || evento.target.dataset.papel === "fechar") {
        fecharLupa();
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && lupa.classList.contains("aberta")) {
        fecharLupa();
      }
    });

    return lupa;
  }

  function abrirLupa(trecho) {
    const caixa = montarLupa();
    ultimoFoco = document.activeElement;

    caixa.querySelector('[data-papel="titulo"]').textContent = trecho.titulo;
    caixa.querySelector('[data-papel="caminho"]').textContent =
      trecho.arquivo + " · " + trecho.referencia;
    caixa.querySelector('[data-papel="nota"]').textContent = trecho.nota || "";
    caixa.querySelector('[data-papel="linguagem"]').textContent = trecho.linguagem;
    caixa.querySelector('[data-papel="codigo"]').innerHTML = window.Realce.bloco(
      trecho.codigo,
      trecho.linguagem
    );

    const copiar = caixa.querySelector('[data-papel="copiar"]');
    copiar.textContent = "Copiar";
    copiar.onclick = function () {
      copiarTexto(trecho.codigo, copiar);
    };

    caixa.classList.add("aberta");
    document.body.classList.add("travado");
    caixa.querySelector('[data-papel="fechar"]').focus();
  }

  function fecharLupa() {
    if (!lupa) return;
    lupa.classList.remove("aberta");
    document.body.classList.remove("travado");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  /** Copia usando a API moderna e, se ela não existir, um textarea escondido. */
  function copiarTexto(conteudo, botao) {
    const avisar = function (ok) {
      if (!botao) return;
      botao.textContent = ok ? "Copiado" : "Falhou";
      setTimeout(function () {
        botao.textContent = "Copiar";
      }, 1800);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(conteudo).then(
        function () {
          avisar(true);
        },
        function () {
          avisar(false);
        }
      );
      return;
    }

    const area = document.createElement("textarea");
    area.value = conteudo;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (erro) {
      ok = false;
    }

    document.body.removeChild(area);
    avisar(ok);
  }

  // -------------------------------------------------------------------------
  // Cabeçalho e rodapé, montados a partir dos dados
  // -------------------------------------------------------------------------

  function montarCasca(paginaAtual) {
    const marca = document.querySelector("[data-marca]");
    if (marca) {
      marca.innerHTML =
        '<span class="marca__nome">' +
        texto(dados.perfil.nome) +
        '</span><span class="marca__papel">' +
        texto(dados.perfil.papel) +
        "</span>";
    }

    const interno = function (ancora) {
      return paginaAtual === "home" ? "#" + ancora : "index.html#" + ancora;
    };

    // A ordem do menu segue a ordem da página: material, exemplos, códigos.
    const links = [
      { texto: "Sobre", href: interno("sobre") },
      { texto: "Material", href: interno("topicos") },
      { texto: "Exemplos", href: interno("projetos") },
      { texto: "Códigos", href: interno("trechos") },
      { texto: "No ar", href: interno("publicados") },
      { texto: "Contato", href: interno("contato") },
    ];

    const html = links
      .map(function (link) {
        return (
          '<a href="' +
          texto(link.href) +
          '"' +
          (link.externo ? ' target="_blank" rel="noopener"' : "") +
          ">" +
          texto(link.texto) +
          "</a>"
        );
      })
      .join("");

    document.querySelectorAll("[data-menu]").forEach(function (alvo) {
      alvo.innerHTML = html;
    });

    const rodape = document.querySelector("[data-rodape]");
    if (rodape) {
      const externo = function (rotulo, destino) {
        return '<a href="' + texto(destino) + '" target="_blank" rel="noopener">' + rotulo + " ↗</a>";
      };

      rodape.innerHTML =
        "<span>© " +
        new Date().getFullYear() +
        " " +
        texto(dados.perfil.nomeCompleto || dados.perfil.nome) +
        "</span>" +
        "<span>Gerado do repositório <b>" +
        texto(dados.perfil.repositorio) +
        "</b> · " +
        texto(dados.geradoEm) +
        "</span>" +
        '<span class="rodape__links">' +
        externo("madu.dev", dados.perfil.portfolio) +
        externo("GitHub", dados.perfil.github) +
        externo("LinkedIn", dados.perfil.linkedin) +
        '<a href="mailto:' +
        texto(dados.perfil.email) +
        '">E-mail</a></span>';
    }
  }

  window.Comum = {
    texto: texto,
    dados: dados,
    acharTopico: acharTopico,
    todosOsTrechos: todosOsTrechos,
    ligarNavegacao: ligarNavegacao,
    revelar: revelar,
    abrirLupa: abrirLupa,
    copiarTexto: copiarTexto,
    montarCasca: montarCasca,
  };
})();
