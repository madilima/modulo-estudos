/*
  Portfólio RPG — abertura, menu principal e painéis

  A tela tem dois estados (data-estado no <main>):
  - abertura: só o título e "pressione qualquer tecla";
  - menu: o menu principal aparece no lugar do aviso.
  Os painéis e o prólogo são <dialog>: o navegador cuida do foco e do Esc.
*/
(function () {
  'use strict';

  const DADOS = window.DADOS;
  const CHAVE = 'portfolio-rpg:v1';
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tela = document.getElementById('tela');
  const menu = document.getElementById('menu');
  const botoes = Array.from(menu.querySelectorAll('button'));
  const narracao = document.getElementById('narracao');

  // O clique ou a tecla que abre o menu não pode escolher uma opção junto.
  let bloqueadoAte = 0;

  function esc(texto) {
    return String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }

  // ---------------------------------------------------------------------------
  // Abertura e menu
  // ---------------------------------------------------------------------------

  function abrirMenu() {
    if (tela.dataset.estado === 'menu') return;
    tela.dataset.estado = 'menu';
    menu.inert = false;
    bloqueadoAte = performance.now() + 600;
    focar(botoes.find((b) => b.classList.contains('ativo')) || habilitados()[0]);
  }

  function voltarAbertura() {
    tela.dataset.estado = 'abertura';
    menu.inert = true;
    document.activeElement?.blur();
  }

  function habilitados() {
    return botoes.filter((b) => !b.disabled);
  }

  function focar(botao) {
    if (botao) botao.focus({ preventScroll: true });
  }

  function mover(passo) {
    const lista = habilitados();
    const atual = lista.indexOf(document.activeElement);
    const proximo = atual === -1 ? 0 : (atual + passo + lista.length) % lista.length;
    focar(lista[proximo]);
  }

  botoes.forEach((botao) => {
    // A opção escolhida segue o foco, venha ele do teclado ou do mouse.
    botao.addEventListener('focus', () => {
      botoes.forEach((b) => b.classList.toggle('ativo', b === botao));
    });
    botao.addEventListener('pointerenter', () => {
      if (!botao.disabled) focar(botao);
    });
    botao.addEventListener('click', () => {
      if (performance.now() < bloqueadoAte) return;
      const acao = ACOES[botao.dataset.acao];
      if (acao) acao();
    });
  });

  document.addEventListener('keydown', (evento) => {
    if (document.querySelector('dialog[open]')) return;
    if (evento.metaKey || evento.ctrlKey || evento.altKey) return;

    if (tela.dataset.estado === 'abertura') {
      if (evento.key === 'Shift' || evento.key === 'Tab') return;
      evento.preventDefault();
      abrirMenu();
      return;
    }

    switch (evento.key) {
      case 'ArrowDown':
      case 's':
      case 'S':
        evento.preventDefault();
        mover(1);
        break;
      case 'ArrowUp':
      case 'w':
      case 'W':
        evento.preventDefault();
        mover(-1);
        break;
      case 'Home':
        evento.preventDefault();
        focar(habilitados()[0]);
        break;
      case 'End':
        evento.preventDefault();
        focar(habilitados().at(-1));
        break;
      case 'Escape':
        voltarAbertura();
        break;
      case 'Enter':
      case ' ':
        // Se o foco saiu do menu (clique no vazio), Enter volta para a opção marcada.
        if (!botoes.includes(document.activeElement)) {
          evento.preventDefault();
          focar(botoes.find((b) => b.classList.contains('ativo')));
        }
        break;
    }
  });

  // No clique (e não no pointerdown): é o último evento do toque, então nada
  // depois dele tira o foco da opção que o menu acabou de focar.
  tela.addEventListener('click', () => {
    if (tela.dataset.estado === 'abertura') abrirMenu();
  });

  // ---------------------------------------------------------------------------
  // Painéis
  // ---------------------------------------------------------------------------

  const ACOES = {
    nova: abrirNarracao,
    sobre: () => document.getElementById('painel-sobre').showModal(),
    invocar: () => document.getElementById('painel-invocar').showModal(),
    sistema: () => document.getElementById('painel-sistema').showModal(),
  };

  document.querySelectorAll('dialog').forEach((dialogo) => {
    dialogo.addEventListener('close', () => focar(botoes.find((b) => b.classList.contains('ativo'))));
  });

  // Clicar fora do painel fecha, como apertar Esc.
  document.querySelectorAll('.painel').forEach((painel) => {
    painel.addEventListener('click', (evento) => {
      if (evento.target !== painel) return;
      const r = painel.getBoundingClientRect();
      const dentro = evento.clientX >= r.left && evento.clientX <= r.right && evento.clientY >= r.top && evento.clientY <= r.bottom;
      if (!dentro) painel.close();
    });
  });

  function montarSobre() {
    const { perfil, atributos } = DADOS;
    document.getElementById('ficha').innerHTML = perfil.ficha
      .map(([rotulo, valor]) => `<div><dt>${esc(rotulo)}</dt><dd>${esc(valor)}</dd></div>`)
      .join('');
    document.getElementById('atributos').innerHTML = atributos
      .map(
        (a) =>
          `<div><dt><span class="atributo">${esc(a.atributo)}</span>${esc(a.tecnologia)}</dt><dd>${esc(a.valor)}</dd></div>`
      )
      .join('');
    document.getElementById('lore').textContent = perfil.lore;
    document.getElementById('bio').textContent = perfil.bio;
  }

  // O sinal de invocação: um círculo dourado com uma runa no meio.
  const SINAL = `
    <svg class="sinal" viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="17" fill="none" stroke="#e9c77f" stroke-width="1.2"/>
      <circle cx="22" cy="22" r="12.5" fill="none" stroke="#e9c77f" stroke-width=".6" opacity=".6"/>
      <path d="M22 11v22M15 16l14 12M29 16 15 28" stroke="#f6e3b0" stroke-width="1.1" stroke-linecap="round"/>
      <circle cx="22" cy="22" r="2.2" fill="#fff3d0"/>
    </svg>`;

  function montarSinais() {
    document.getElementById('sinais').innerHTML = DADOS.contatos
      .map((c) => {
        const externo = c.endereco.startsWith('http') ? ' target="_blank" rel="noreferrer"' : '';
        return `<li><a href="${esc(c.endereco)}"${externo}>${SINAL}
          <span class="sinal-texto"><span class="sinal-rotulo">${esc(c.rotulo)}</span><span class="sinal-valor">${esc(c.valor)}</span></span>
          <span class="seta" aria-hidden="true">›</span></a></li>`;
      })
      .join('');
  }

  // ---------------------------------------------------------------------------
  // Sistema
  // ---------------------------------------------------------------------------

  const ROTULOS = {
    particulas: ['Reduzidas', 'Normais'],
    parallax: ['Desligado', 'Ligado'],
  };

  const preferencias = carregar();

  function carregar() {
    const padrao = { particulas: !reduzido, parallax: !reduzido };
    try {
      return Object.assign(padrao, JSON.parse(localStorage.getItem(CHAVE)) || {});
    } catch {
      return padrao;
    }
  }

  function salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(preferencias));
    } catch {
      // Sem armazenamento (aba anônima, por exemplo): vale só nesta visita.
    }
  }

  function aplicar() {
    if (window.Cena) window.Cena.configurar(preferencias);
    document.querySelectorAll('.chave').forEach((chave) => {
      const ligado = Boolean(preferencias[chave.dataset.opcao]);
      chave.setAttribute('aria-checked', String(ligado));
      chave.textContent = ROTULOS[chave.dataset.opcao][ligado ? 1 : 0];
    });
  }

  document.querySelectorAll('.chave').forEach((chave) => {
    const alternar = () => {
      preferencias[chave.dataset.opcao] = !preferencias[chave.dataset.opcao];
      salvar();
      aplicar();
    };
    chave.addEventListener('click', alternar);
    // Como nos jogos: as setas para os lados também trocam a opção.
    chave.addEventListener('keydown', (evento) => {
      if (evento.key === 'ArrowLeft' || evento.key === 'ArrowRight') {
        evento.preventDefault();
        alternar();
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Prólogo (Nova jornada)
  // ---------------------------------------------------------------------------

  let fimDaNarracao = 0;

  function montarNarracao() {
    document.getElementById('narracao-texto').innerHTML = DADOS.narracao
      .map((linha, i) => `<p style="--i: ${i}"${linha.destaque ? ' class="destaque"' : ''}>${esc(linha.texto)}</p>`)
      .join('');
    narracao.style.setProperty('--n', DADOS.narracao.length);
  }

  // As animações recomeçam sozinhas a cada abertura: o <dialog> fechado não é
  // renderizado, então os parágrafos voltam do zero.
  function abrirNarracao() {
    narracao.classList.remove('completa');
    narracao.showModal();
    const duracao = (DADOS.narracao.length * 2.2 + 2.8) * 1000;
    clearTimeout(fimDaNarracao);
    fimDaNarracao = setTimeout(completarNarracao, duracao);
  }

  function completarNarracao() {
    clearTimeout(fimDaNarracao);
    narracao.classList.add('completa');
    // Espera a última linha aparecer (ela fica invisível até lá).
    setTimeout(() => narracao.querySelector('.voltar').focus(), 60);
  }

  // Qualquer tecla ou toque pula direto para o fim; depois, Enter volta ao menu.
  narracao.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' || narracao.classList.contains('completa')) return;
    evento.preventDefault();
    completarNarracao();
  });

  narracao.addEventListener('pointerdown', () => {
    if (!narracao.classList.contains('completa')) completarNarracao();
  });

  narracao.addEventListener('close', () => clearTimeout(fimDaNarracao));

  // ---------------------------------------------------------------------------

  montarSobre();
  montarSinais();
  montarNarracao();
  aplicar();
})();
