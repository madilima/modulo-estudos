/**
 * tema.js — claro ou escuro, decidido antes da primeira pintura.
 *
 * É o único script no <head>: se ele rodasse no fim da página, quem usa o tema
 * escuro veria um clarão branco a cada navegação. Sem escolha salva, o site
 * acompanha a preferência do sistema.
 */
(function () {
  "use strict";

  const CHAVE = "estudos:tema";
  const COR_DA_BARRA = { claro: "#f2dcee", escuro: "#000e26" };
  const sistema = window.matchMedia("(prefers-color-scheme: dark)");

  function salvo() {
    try {
      const valor = window.localStorage.getItem(CHAVE);
      return valor === "claro" || valor === "escuro" ? valor : null;
    } catch (erro) {
      return null;
    }
  }

  const atual = () => document.documentElement.dataset.tema;

  function aplicar(tema) {
    document.documentElement.dataset.tema = tema;

    const barra = document.querySelector('meta[name="theme-color"]');
    if (barra) barra.content = COR_DA_BARRA[tema];

    document.dispatchEvent(new CustomEvent("tema:mudou"));
  }

  function alternar() {
    const novo = atual() === "escuro" ? "claro" : "escuro";

    try {
      window.localStorage.setItem(CHAVE, novo);
    } catch (erro) {
      /* sem armazenamento o tema vale só para esta página */
    }

    aplicar(novo);
  }

  aplicar(salvo() || (sistema.matches ? "escuro" : "claro"));

  sistema.addEventListener("change", () => {
    if (!salvo()) aplicar(sistema.matches ? "escuro" : "claro");
  });

  window.Tema = { atual, alternar };
})();
