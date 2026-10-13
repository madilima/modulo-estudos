/**
 * app.js — monta a página inicial a partir de window.DADOS.
 */
(function () {
  "use strict";

  const { dados, texto, todosOsTrechos } = window.Comum;

  // -------------------------------------------------------------------------
  // Hero
  // -------------------------------------------------------------------------

  /** Escolhe o trecho que aparece como "foto de capa" do site. */
  function trechoDeCapa() {
    const lista = todosOsTrechos();
    const preferido = lista.find(function (trecho) {
      return trecho.titulo.indexOf("Poke") === 0;
    });
    return preferido || lista[0];
  }

  function montarHero() {
    const alvo = document.querySelector("[data-hero-cartao]");
    if (!alvo) return;

    const trecho = trechoDeCapa();

    alvo.innerHTML =
      '<div class="trecho__topo"><span>' +
      texto(trecho.arquivo) +
      '</span><span class="marcador">' +
      texto(trecho.linguagem) +
      "</span></div>" +
      window.Realce.bloco(trecho.codigo, trecho.linguagem, { limite: 22 });

    // A chamada é opcional: sem ela, o parágrafo sai do hero em vez de virar
    // um espaço vazio entre o título e os botões.
    const chamada = document.querySelector("[data-hero-texto]");

    if (dados.perfil.chamada) {
      chamada.textContent = dados.perfil.chamada;
    } else {
      chamada.remove();
    }
  }

  function montarLetreiro() {
    const alvo = document.querySelector("[data-letreiro]");
    if (!alvo) return;

    const itens = dados.topicos
      .map(function (topico) {
        return "<span>" + texto(topico.titulo) + "</span>";
      })
      .join("");

    // O conteúdo é duplicado porque a animação desloca metade da trilha:
    // quando a primeira cópia sai, a segunda já está no lugar dela.
    alvo.innerHTML = itens + itens;
  }

  // -------------------------------------------------------------------------
  // Sobre
  // -------------------------------------------------------------------------

  const METODO = [
    {
      passo: "01",
      titulo: "Escrever o resumo",
      descricao: "Cada aula vira um arquivo em markdown com as minhas palavras, não com as do slide.",
    },
    {
      passo: "02",
      titulo: "Construir o projeto",
      descricao: "O assunto só conta como aprendido quando vira código que roda de ponta a ponta.",
    },
    {
      passo: "03",
      titulo: "Cobrir com testes",
      descricao: "Nos projetos de Java e JavaScript, o teste vem junto — é ele que prova a regra.",
    },
    {
      passo: "04",
      titulo: "Revisitar",
      descricao: "Os resumos voltam a ser lidos e corrigidos sempre que o assunto reaparece mais à frente.",
    },
  ];

  function montarSobre() {
    const textoAlvo = document.querySelector("[data-sobre-texto]");
    if (textoAlvo) {
      textoAlvo.innerHTML =
        "<p>" +
        texto(dados.perfil.bio) +
        "</p><p>Aqui você encontra os dois lados: os resumos escritos durante os estudos e os " +
        "projetos que saíram deles — de uma calculadora com testes a uma arena de batalha em Java, " +
        "de uma investigação resolvida em SQL a um modelo de churn em Python.</p>";
    }

    const metodo = document.querySelector("[data-metodo]");
    if (metodo) {
      metodo.innerHTML = METODO.map(function (item) {
        return (
          '<div class="metodo__item"><b>' +
          texto(item.passo) +
          "</b><div><h3>" +
          texto(item.titulo) +
          "</h3><p>" +
          texto(item.descricao) +
          "</p></div></div>"
        );
      }).join("");
    }
  }

  // -------------------------------------------------------------------------
  // Tópicos
  // -------------------------------------------------------------------------

  function montarTopicos() {
    const alvo = document.querySelector("[data-topicos]");
    if (!alvo) return;

    alvo.innerHTML = dados.topicos
      .map(function (topico) {
        const previa = topico.trechos[0];
        const janela = previa
          ? window.Realce.bloco(previa.codigo, previa.linguagem, { limite: 14 })
          : '<pre class="codigo"><code>sem trecho</code></pre>';

        const contagem =
          topico.projetos.length > 0
            ? topico.projetos.length + " projetos · " + topico.materiais.length + " textos"
            : topico.materiais.length + " textos";

        return (
          '<a class="cartao revela" href="topico.html?t=' +
          texto(topico.id) +
          '">' +
          '<div class="cartao__janela"><span class="cartao__numero">' +
          texto(topico.numero) +
          "</span>" +
          janela +
          "</div>" +
          '<div class="cartao__corpo">' +
          '<span class="cartao__sub">' +
          texto(topico.subtitulo) +
          "</span>" +
          '<h3 class="cartao__titulo">' +
          texto(topico.titulo) +
          "</h3>" +
          '<p class="cartao__texto">' +
          texto(topico.descricao) +
          "</p>" +
          '<div class="cartao__rodape"><span>' +
          texto(contagem) +
          '</span><span class="seta">→</span></div>' +
          "</div></a>"
        );
      })
      .join("");
  }

  // -------------------------------------------------------------------------
  // Galeria de trechos
  // -------------------------------------------------------------------------

  function montarGaleria() {
    const grade = document.querySelector("[data-galeria]");
    const filtros = document.querySelector("[data-filtros]");
    if (!grade) return;

    const trechos = todosOsTrechos();
    const linguagens = ["todas"].concat(
      trechos
        .map(function (trecho) {
          return trecho.linguagem;
        })
        .filter(function (linguagem, indice, lista) {
          return lista.indexOf(linguagem) === indice;
        })
    );

    if (filtros) {
      filtros.innerHTML = linguagens
        .map(function (linguagem, indice) {
          return (
            '<button class="filtro' +
            (indice === 0 ? " ativo" : "") +
            '" data-linguagem="' +
            texto(linguagem) +
            '">' +
            texto(linguagem) +
            "</button>"
          );
        })
        .join("");

      filtros.addEventListener("click", function (evento) {
        const botao = evento.target.closest(".filtro");
        if (!botao) return;

        filtros.querySelectorAll(".filtro").forEach(function (outro) {
          outro.classList.toggle("ativo", outro === botao);
        });

        desenharGaleria(grade, trechos, botao.dataset.linguagem);
      });
    }

    desenharGaleria(grade, trechos, "todas");

    grade.addEventListener("click", function (evento) {
      const cartao = evento.target.closest(".trecho");
      if (!cartao) return;

      const escolhido = trechos.find(function (trecho) {
        return trecho.chave === cartao.dataset.chave;
      });
      if (escolhido) window.Comum.abrirLupa(escolhido);
    });
  }

  function desenharGaleria(grade, trechos, linguagem) {
    const visiveis =
      linguagem === "todas"
        ? trechos
        : trechos.filter(function (trecho) {
            return trecho.linguagem === linguagem;
          });

    grade.innerHTML = visiveis
      .map(function (trecho) {
        return (
          '<button class="trecho revela" data-chave="' +
          texto(trecho.chave) +
          '" type="button">' +
          '<div class="trecho__topo"><span>' +
          texto(trecho.topicoTitulo) +
          '</span><span class="marcador">' +
          texto(trecho.linguagem) +
          "</span></div>" +
          '<div class="trecho__janela">' +
          window.Realce.bloco(trecho.codigo, trecho.linguagem, { limite: 16 }) +
          "</div>" +
          '<div class="trecho__corpo">' +
          '<h3 class="trecho__titulo">' +
          texto(trecho.titulo) +
          "</h3>" +
          '<p class="trecho__nota">' +
          texto(trecho.nota) +
          "</p>" +
          '<span class="caminho">' +
          texto(trecho.arquivo) +
          "</span></div></button>"
        );
      })
      .join("");

    window.Comum.revelar(grade);
  }

  // -------------------------------------------------------------------------
  // Projetos e repositórios
  // -------------------------------------------------------------------------

  function montarProjetos() {
    const alvo = document.querySelector("[data-projetos]");
    if (!alvo) return;

    const lista = dados.topicos.reduce(function (acumulado, topico) {
      topico.projetos.forEach(function (projeto) {
        acumulado.push(Object.assign({ topico: topico }, projeto));
      });
      return acumulado;
    }, []);

    alvo.innerHTML = lista
      .map(function (projeto, indice) {
        return (
          '<a class="projeto revela" href="topico.html?t=' +
          texto(projeto.topico.id) +
          '">' +
          '<span class="projeto__indice">' +
          String(indice + 1).padStart(2, "0") +
          "</span>" +
          '<h3 class="projeto__nome">' +
          texto(projeto.nome) +
          "</h3>" +
          '<div><p class="projeto__texto">' +
          texto(projeto.descricao) +
          '</p><span class="projeto__caminho">' +
          texto(projeto.caminho) +
          "</span></div>" +
          '<span class="projeto__tags">' +
          texto(projeto.tecnologias.join(" · ")) +
          "</span></a>"
        );
      })
      .join("");
  }

  /**
   * Projetos que estão publicados na internet.
   * Se existir um print em assets/prints/<apelido>.png, ele aparece como capa;
   * senão a capa é tipográfica, com o nome do projeto.
   */
  function montarPublicados() {
    const alvo = document.querySelector("[data-publicados]");
    if (!alvo) return;

    alvo.innerHTML = dados.publicados
      .map(function (projeto) {
        const capa = projeto.print
          ? '<img src="' +
            texto(projeto.print) +
            '" alt="Print do projeto ' +
            texto(projeto.nome) +
            '" loading="lazy">'
          : '<span class="publicado__vazio">' + texto(projeto.nome) + "</span>";

        const acoes = [
          projeto.site
            ? '<a class="botao botao--pequeno botao--cheio" href="' +
              texto(projeto.site) +
              '" target="_blank" rel="noopener">Ver ao vivo ↗</a>'
            : "",
          '<a class="botao botao--pequeno" href="' +
            texto(projeto.repositorio) +
            '" target="_blank" rel="noopener">Código ↗</a>',
        ].join("");

        return (
          '<article class="publicado revela">' +
          '<div class="publicado__janela' +
          (projeto.print ? "" : " publicado__janela--sem-print") +
          '">' +
          capa +
          (projeto.site ? '<span class="publicado__selo">no ar</span>' : "") +
          "</div>" +
          '<div class="publicado__corpo">' +
          '<h3 class="cartao__titulo">' +
          texto(projeto.nome) +
          "</h3>" +
          '<p class="cartao__texto">' +
          texto(projeto.descricao) +
          "</p>" +
          '<span class="projeto__tags">' +
          texto(projeto.tecnologias.join(" · ")) +
          "</span>" +
          '<div class="acoes" style="margin-top:1rem">' +
          acoes +
          "</div></div></article>"
        );
      })
      .join("");
  }

  function montarRepos() {
    const alvo = document.querySelector("[data-repos]");
    if (!alvo) return;

    alvo.innerHTML = dados.repositorios
      .map(function (repo) {
        return (
          '<a class="repo" href="' +
          texto(dados.perfil.github + "/" + repo.nome) +
          '" target="_blank" rel="noopener">' +
          '<span class="repo__nome">' +
          texto(repo.nome) +
          "</span>" +
          '<span class="repo__nota">' +
          texto(repo.nota) +
          "</span>" +
          '<span class="repo__ling">' +
          texto(repo.linguagem) +
          "</span></a>"
        );
      })
      .join("");
  }

  /** Os links de contato da chamada final, tirados do perfil. */
  function montarContato() {
    const alvo = document.querySelector("[data-contato]");
    if (!alvo) return;

    const links = [
      { rotulo: "Portfólio", destino: dados.perfil.portfolio, cheio: true },
      { rotulo: "LinkedIn", destino: dados.perfil.linkedin },
      { rotulo: "GitHub", destino: dados.perfil.github },
      { rotulo: "E-mail", destino: "mailto:" + dados.perfil.email, interno: true },
    ];

    alvo.innerHTML = links
      .map(function (link) {
        return (
          '<a class="botao' +
          (link.cheio ? " botao--cheio" : "") +
          '" href="' +
          texto(link.destino) +
          '"' +
          (link.interno ? "" : ' target="_blank" rel="noopener"') +
          ">" +
          texto(link.rotulo) +
          (link.interno ? "" : " ↗") +
          "</a>"
        );
      })
      .join("");
  }

  // -------------------------------------------------------------------------
  // Início
  // -------------------------------------------------------------------------

  window.Comum.montarCasca("home");
  montarHero();
  montarLetreiro();
  montarSobre();
  montarTopicos();
  montarGaleria();
  montarProjetos();
  montarPublicados();
  montarRepos();
  montarContato();
  window.Comum.ligarNavegacao();
  window.Comum.revelar();
})();
