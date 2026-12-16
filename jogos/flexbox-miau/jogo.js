/*
  Flexbox Miau — lógica do jogo

  O tapete tem duas camadas do mesmo tamanho, uma em cima da outra:
  - #novelos recebe o CSS da solução do nível;
  - #tapete (os gatos) recebe o CSS que você digita.
  Depois de aplicar o seu CSS, o jogo mede cada gato com getBoundingClientRect()
  e confere se ele está exatamente em cima de um novelo da mesma cor.
*/
(function () {
  'use strict';

  document.documentElement.lang = 'pt-BR';

  // Só estas propriedades são aplicadas: o desafio é resolver com flexbox.
  const PERMITIDAS = new Set([
    'justify-content',
    'align-items',
    'align-content',
    'align-self',
    'flex-direction',
    'flex-wrap',
    'flex-flow',
    'order',
    'gap',
    'row-gap',
    'column-gap',
  ]);
  const CORES = ['laranja', 'cinza', 'preto'];
  const CHAVE = 'flexbox-miau:v1';
  const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ponteiroFino = window.matchMedia('(pointer: fine)');

  const $ = (id) => document.getElementById(id);
  const ui = {
    instrucoes: $('instrucoes'),
    antes: $('antes'),
    depois: $('depois'),
    resposta: $('resposta'),
    numeros: $('numeros'),
    proximo: $('proximo'),
    avisos: $('avisos'),
    anterior: $('anterior'),
    seguinte: $('seguinte'),
    botaoNivel: $('nivel-atual'),
    numero: $('numero'),
    total: $('total'),
    menu: $('menu-niveis'),
    grade: $('grade-niveis'),
    apagar: $('apagar'),
    cena: $('cena'),
    tapete: $('tapete'),
    novelos: $('novelos'),
    areaJogo: $('area-jogo'),
    vitoria: $('vitoria'),
    totalVitoria: $('total-vitoria'),
    jogarDeNovo: $('jogar-de-novo'),
    anuncio: $('anuncio'),
  };

  let estado = novoEstado();
  let resolvido = false;
  let dicaAberta = null;
  let timerAvisos = 0;
  let timerApagar = 0;

  // versao 2: níveis novos entraram antes do desafio final, que era o 25º.
  function novoEstado() {
    return { versao: 2, nivel: 0, resolvidos: [], respostas: {}, vitoria: false };
  }

  /** Converte um índice salvo no formato antigo (o desafio final era o índice 24). */
  function indiceAtual(n, salvo) {
    const antigo = salvo.versao !== 2;
    return antigo && Number(n) === 24 ? NIVEIS.length - 1 : Number(n);
  }

  // ---------- desenhos ----------

  const desenhoGato = (i) => `
    <svg class="arte entrar" viewBox="0 0 100 100" style="--i:${i}" aria-hidden="true" focusable="false">
      <g class="rabo">
        <path class="rabo-contorno" d="M64 86C90 88 96 66 86 54"/>
        <path class="rabo-pelo" d="M64 86C90 88 96 66 86 54"/>
      </g>
      <ellipse class="pelo" cx="50" cy="71" rx="25" ry="21"/>
      <ellipse class="barriga" cx="50" cy="75" rx="13" ry="14"/>
      <ellipse class="pata" cx="40" cy="91" rx="7.5" ry="5"/>
      <ellipse class="pata" cx="60" cy="91" rx="7.5" ry="5"/>
      <path class="pelo" d="M26 37 29 11l18 14z"/>
      <path class="pelo" d="M74 37 71 11 53 25z"/>
      <path class="orelha" d="M31 30 33 17l9 8z"/>
      <path class="orelha" d="M69 30 67 17l-9 8z"/>
      <ellipse class="pelo" cx="50" cy="40" rx="26" ry="21"/>
      <path class="listra" d="M50 21.5v6M43.5 22.5l1.4 5M56.5 22.5l-1.4 5"/>
      <g class="olhos-abertos">
        <ellipse class="olho" cx="40" cy="40" rx="4.2" ry="5.2"/>
        <ellipse class="olho" cx="60" cy="40" rx="4.2" ry="5.2"/>
        <ellipse class="pupila" cx="40" cy="40" rx="1.5" ry="4"/>
        <ellipse class="pupila" cx="60" cy="40" rx="1.5" ry="4"/>
        <circle class="brilho" cx="41.6" cy="37.8" r="1.3"/>
        <circle class="brilho" cx="61.6" cy="37.8" r="1.3"/>
      </g>
      <path class="olho-feliz" d="M35.5 41q4.5-5.5 9 0M55.5 41q4.5-5.5 9 0"/>
      <path class="nariz" d="M46.8 46.5h6.4L50 50.1z"/>
      <path class="boca" d="M50 50q-1.8 3.6-5 2M50 50q1.8 3.6 5 2"/>
      <path class="bigode" d="m37 48-15-3M37 51l-15 2M63 48l15-3M63 51l15 2"/>
    </svg>`;

  const desenhoNovelo = `
    <svg class="arte entrar" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path class="fio-solto" d="M74 80C86 92 80 99 97 98"/>
      <circle class="la" cx="50" cy="50" r="42"/>
      <path class="fios" d="M14 40Q50 12 86 40M10 56Q50 28 90 56M16 74Q50 46 84 74M30 14Q62 50 30 86M60 10Q34 50 64 89"/>
      <path class="brilho-la" d="M22 34A32 32 0 0 1 40 16"/>
    </svg>`;

  function montarTapete(cores) {
    ui.novelos.innerHTML = cores
      .map((cor) => `<div class="novelo ${cor}" data-cor="${cor}">${desenhoNovelo}</div>`)
      .join('');
    ui.tapete.innerHTML = cores
      .map((cor, i) => `<div class="gato ${cor}" data-cor="${cor}">${desenhoGato(i)}</div>`)
      .join('');
  }

  // ---------- progresso (localStorage pode falhar: aba anônima, bloqueio etc.) ----------

  function carregar() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      return salvo && typeof salvo === 'object' ? salvo : null;
    } catch (erro) {
      return null;
    }
  }

  function salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado));
    } catch (erro) {
      /* sem armazenamento: o jogo continua funcionando, só não lembra o progresso */
    }
  }

  function restaurar(salvo) {
    if (!salvo) return;
    const total = NIVEIS.length;
    if (Number.isInteger(salvo.nivel) && salvo.nivel >= 0 && salvo.nivel < total) {
      estado.nivel = indiceAtual(salvo.nivel, salvo);
    }
    if (Array.isArray(salvo.resolvidos)) {
      estado.resolvidos = salvo.resolvidos
        .filter((n) => Number.isInteger(n) && n >= 0 && n < total)
        .map((n) => indiceAtual(n, salvo));
    }
    if (salvo.respostas && typeof salvo.respostas === 'object') {
      for (const [nivel, texto] of Object.entries(salvo.respostas)) {
        if (typeof texto === 'string') estado.respostas[indiceAtual(nivel, salvo)] = texto;
      }
    }
    estado.vitoria = salvo.vitoria === true;
  }

  // ---------- leitura do CSS digitado ----------

  function curto(texto) {
    return texto.length > 32 ? texto.slice(0, 31) + '…' : texto;
  }

  function mensagemPropriedade(prop) {
    if (prop === 'display') return 'O tapete já está com display: flex. Use as outras propriedades do flexbox.';
    if (CSS.supports(prop, 'initial')) {
      return `“${curto(prop)}” existe no CSS, mas aqui o desafio é usar só as propriedades do flexbox.`;
    }
    return `“${curto(prop)}” não é uma propriedade do CSS. Confira se está escrita certinho.`;
  }

  // Transforma o texto digitado em pares [propriedade, valor] válidos e junta avisos para quem joga.
  function lerDeclaracoes(texto) {
    const validas = [];
    const avisos = [];
    let limpo = texto.replace(/\/\*[\s\S]*?(?:\*\/|$)/g, ' ');

    if (/[{}]/.test(limpo)) {
      avisos.push('Escreva só as propriedades: o seletor e as chaves { } já estão no código.');
      limpo = limpo.replace(/[^{};]*\{/g, '').replace(/\}/g, ';');
    }

    for (const pedaco of limpo.split(';')) {
      const trecho = pedaco.trim();
      if (!trecho) continue;

      const doisPontos = trecho.indexOf(':');
      if (doisPontos === -1) {
        avisos.push(`Faltou o “:” entre a propriedade e o valor em “${curto(trecho)}”.`);
        continue;
      }

      const prop = trecho.slice(0, doisPontos).trim().toLowerCase();
      const valor = trecho
        .slice(doisPontos + 1)
        .trim()
        .replace(/\s*!important$/i, '');

      if (!prop) {
        avisos.push('Faltou o nome da propriedade antes do “:”.');
        continue;
      }
      if (valor.includes('\n')) {
        const primeiraLinha = valor.split('\n')[0].trim();
        avisos.push(`Faltou o “;” no fim da linha “${curto(prop + ': ' + primeiraLinha)}”.`);
        continue;
      }
      if (!PERMITIDAS.has(prop)) {
        avisos.push(mensagemPropriedade(prop));
        continue;
      }
      if (!valor) continue; // ainda digitando
      if (!CSS.supports(prop, valor)) {
        avisos.push(`“${curto(valor)}” não é um valor válido para ${prop}.`);
        continue;
      }
      validas.push([prop, valor]);
    }

    return { validas, avisos };
  }

  function mostrarAvisos(avisos) {
    clearTimeout(timerAvisos);
    if (!avisos.length) {
      ui.avisos.textContent = '';
      return;
    }
    // espera a pessoa parar de digitar antes de reclamar
    timerAvisos = setTimeout(() => {
      ui.avisos.textContent = avisos.slice(0, 2).join(' ');
    }, 1100);
  }

  // ---------- aplicar o CSS nas camadas ----------

  function separar(declaracao) {
    const i = declaracao.indexOf(':');
    return [declaracao.slice(0, i).trim(), declaracao.slice(i + 1).trim()];
  }

  function aplicar(camada, blocos, digitadas) {
    camada.removeAttribute('style');
    for (const item of camada.children) item.removeAttribute('style');

    for (const bloco of blocos) {
      const alvos =
        bloco.seletor === '#tapete' ? [camada] : camada.querySelectorAll(':scope > ' + bloco.seletor);
      const declaracoes = (bloco.fixo || []).map(separar).concat(bloco.editavel ? digitadas : []);
      for (const alvo of alvos) {
        for (const [prop, valor] of declaracoes) alvo.style.setProperty(prop, valor);
      }
    }
  }

  function encaixa(a, b) {
    const perto = (x, y) => Math.abs(x - y) < 1.5;
    return perto(a.left, b.left) && perto(a.top, b.top) && perto(a.width, b.width) && perto(a.height, b.height);
  }

  // Técnica FLIP: mede onde o gato estava, aplica o CSS novo e anima a diferença.
  function deslizar(gato, de, para) {
    if (!gato.animate) return;
    const dx = de.left - para.left;
    const dy = de.top - para.top;
    const sx = para.width ? de.width / para.width : 1;
    const sy = para.height ? de.height / para.height : 1;
    const parado = Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01;
    if (parado) return;
    gato.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transform: 'none' }],
      { duration: 480, easing: 'cubic-bezier(0.22, 0.9, 0.3, 1)' }
    );
  }

  function atualizar(animar) {
    if (estado.vitoria) return;
    const nivel = NIVEIS[estado.nivel];
    const gatos = Array.from(ui.tapete.children);
    const antes = animar && !movimentoReduzido.matches ? gatos.map((g) => g.getBoundingClientRect()) : null;
    for (const gato of gatos) {
      if (gato.getAnimations) gato.getAnimations().forEach((a) => a.cancel());
    }

    const { validas, avisos } = lerDeclaracoes(ui.resposta.value);
    aplicar(ui.tapete, nivel.blocos, validas);

    const novelos = Array.from(ui.novelos.children).map((n) => ({
      cor: n.dataset.cor,
      caixa: n.getBoundingClientRect(),
      livre: true,
    }));

    let todos = true;
    gatos.forEach((gato, i) => {
      const caixa = gato.getBoundingClientRect();
      const alvo = novelos.find((n) => n.livre && n.cor === gato.dataset.cor && encaixa(n.caixa, caixa));
      if (alvo) alvo.livre = false;
      else todos = false;
      gato.classList.toggle('no-novelo', Boolean(alvo));
      if (antes) deslizar(gato, antes[i], caixa);
    });

    marcarResolvido(todos);
    mostrarAvisos(avisos);
  }

  function marcarResolvido(ok) {
    const mudou = ok !== resolvido;
    resolvido = ok;
    ui.cena.classList.toggle('resolvido', ok);
    ui.proximo.disabled = !ok;
    ui.proximo.classList.toggle('pronto', ok);
    if (!mudou) return;
    if (ok) {
      if (!estado.resolvidos.includes(estado.nivel)) {
        estado.resolvidos.push(estado.nivel);
        salvar();
        atualizarGrade();
      }
      ui.anuncio.textContent = `Nível ${estado.nivel + 1} resolvido! Todos os gatos chegaram aos novelos.`;
    } else {
      ui.anuncio.textContent = '';
    }
  }

  // ---------- editor ----------

  function escapar(texto) {
    return texto.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  }

  function formatar(html) {
    return html
      .replace(
        /\[\[([a-z-]+)\]\]/g,
        (_, prop) => `<button type="button" class="prop" data-prop="${prop}" aria-expanded="false">${prop}</button>`
      )
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .trim();
  }

  // Monta as linhas de código que aparecem antes e depois da área de digitação.
  function montarCodigo(blocos) {
    const partes = [[], []];
    let lado = 0;
    blocos.forEach((bloco, i) => {
      if (i > 0) partes[lado].push('');
      partes[lado].push(bloco.seletor + ' {');
      for (const declaracao of bloco.fixo || []) partes[lado].push('  ' + declaracao + ';');
      if (bloco.editavel) lado = 1;
      partes[lado].push('}');
    });
    return { antes: partes[0], depois: partes[1] };
  }

  function destacar(linhas) {
    return linhas
      .map((linha) => {
        let m = linha.match(/^(\s*)([a-z-]+):\s*(.+);$/);
        if (m) return `${m[1]}<span class="c-prop">${m[2]}</span>: <span class="c-valor">${escapar(m[3])}</span>;`;
        m = linha.match(/^(.+) \{$/);
        if (m) return `<span class="c-sel">${escapar(m[1])}</span> {`;
        return escapar(linha);
      })
      .join('\n');
  }

  // Ajusta a altura da área de digitação e os números de linha do editor.
  function ajustarEditor() {
    const ta = ui.resposta;
    const altura = parseFloat(getComputedStyle(ta).lineHeight) || 26;
    const minimo = Number(ta.dataset.linhas) || 1;
    ta.style.height = 'auto';
    const linhas = Math.max(minimo, Math.round(ta.scrollHeight / altura));
    ta.style.height = linhas * altura + 'px';

    const fixas = Math.round(ui.antes.offsetHeight / altura) + Math.round(ui.depois.offsetHeight / altura);
    const total = Math.max(10, fixas + linhas);
    const numeros = [];
    for (let i = 1; i <= total; i++) numeros.push(i);
    ui.numeros.textContent = numeros.join('\n');
  }

  // ---------- dicas das propriedades ----------

  function abrirDica(botao) {
    const nome = botao.dataset.prop;
    const info = PROPRIEDADES[nome];
    if (!info) return;
    const jaAberta = dicaAberta === botao;
    fecharDica();
    if (jaAberta) return;

    const caixa = document.createElement('div');
    caixa.className = 'dica';
    caixa.id = 'dica';
    caixa.innerHTML =
      `<p class="dica-nome">${escapar(nome)}</p>` +
      `<p class="dica-onde">${escapar(info.onde)}</p>` +
      `<dl>${info.valores.map(([v, d]) => `<dt>${escapar(v)}</dt><dd>${escapar(d)}</dd>`).join('')}</dl>`;
    ui.instrucoes.appendChild(caixa);

    const base = ui.instrucoes.getBoundingClientRect();
    const alvo = botao.getBoundingClientRect();
    const esquerda = Math.max(0, Math.min(alvo.left - base.left, base.width - caixa.offsetWidth));
    caixa.style.left = esquerda + 'px';
    caixa.style.top = alvo.bottom - base.top + 6 + 'px';

    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-controls', 'dica');
    dicaAberta = botao;
  }

  function fecharDica() {
    if (!dicaAberta) return;
    dicaAberta.setAttribute('aria-expanded', 'false');
    const caixa = $('dica');
    if (caixa) caixa.remove();
    dicaAberta = null;
  }

  // ---------- menu de níveis ----------

  function montarGrade() {
    ui.grade.innerHTML = NIVEIS.map(
      (nivel, i) => `<button type="button" data-nivel="${i}" title="${escapar(nivel.titulo)}">${i + 1}</button>`
    ).join('');
  }

  function atualizarGrade() {
    for (const botao of ui.grade.children) {
      const i = Number(botao.dataset.nivel);
      const feito = estado.resolvidos.includes(i);
      botao.classList.toggle('feito', feito);
      botao.setAttribute('aria-current', String(i === estado.nivel && !estado.vitoria));
      botao.setAttribute('aria-label', `Nível ${i + 1}: ${NIVEIS[i].titulo}${feito ? ', resolvido' : ''}`);
    }
  }

  function alternarMenu(abrir) {
    ui.menu.hidden = !abrir;
    ui.botaoNivel.setAttribute('aria-expanded', String(abrir));
    if (abrir) {
      const atual = ui.grade.querySelector('[aria-current="true"]') || ui.grade.firstElementChild;
      atual.focus();
    } else {
      restaurarApagar();
    }
  }

  function restaurarApagar() {
    clearTimeout(timerApagar);
    delete ui.apagar.dataset.confirmar;
    ui.apagar.textContent = 'Apagar progresso';
  }

  // ---------- troca de nível ----------

  function irPara(indice, focar) {
    estado.nivel = Math.min(Math.max(indice, 0), NIVEIS.length - 1);
    estado.vitoria = false;
    salvar();
    const nivel = NIVEIS[estado.nivel];

    fecharDica();
    ui.areaJogo.hidden = false;
    ui.vitoria.hidden = true;
    ui.cena.classList.remove('resolvido', 'festa');
    resolvido = false;
    ui.proximo.disabled = true;
    ui.proximo.classList.remove('pronto');
    ui.anuncio.textContent = '';

    ui.numero.textContent = estado.nivel + 1;
    ui.anterior.disabled = estado.nivel === 0;
    ui.seguinte.disabled = estado.nivel === NIVEIS.length - 1;

    ui.instrucoes.innerHTML = formatar(nivel.instrucoes);
    const { antes, depois } = montarCodigo(nivel.blocos);
    ui.antes.innerHTML = destacar(antes);
    ui.depois.innerHTML = destacar(depois);
    ui.resposta.value = estado.respostas[estado.nivel] || '';
    ui.resposta.dataset.linhas = nivel.linhas || 1;
    ajustarEditor();

    montarTapete(nivel.gatos);
    aplicar(ui.novelos, nivel.blocos, lerDeclaracoes(nivel.solucao).validas);
    atualizar(false);
    clearTimeout(timerAvisos);
    ui.avisos.textContent = '';
    atualizarGrade();

    if (focar) {
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: movimentoReduzido.matches ? 'auto' : 'smooth' });
      if (ponteiroFino.matches) ui.resposta.focus({ preventScroll: true });
    }
  }

  function avancar() {
    if (!resolvido) return;
    if (estado.nivel < NIVEIS.length - 1) irPara(estado.nivel + 1, true);
    else mostrarVitoria(true);
  }

  function mostrarVitoria(focar) {
    estado.vitoria = true;
    salvar();
    fecharDica();
    clearTimeout(timerAvisos);

    ui.areaJogo.hidden = true;
    ui.vitoria.hidden = false;
    ui.numero.textContent = NIVEIS.length;
    ui.anterior.disabled = false;
    ui.seguinte.disabled = true;
    resolvido = false;

    // festa: todos os gatos em cima dos novelos, pulando em onda
    const cores = Array.from({ length: 15 }, (_, i) => CORES[i % CORES.length]);
    montarTapete(cores);
    const festa = [
      {
        seletor: '#tapete',
        fixo: ['display: flex', 'flex-wrap: wrap', 'justify-content: center', 'align-content: center'],
      },
    ];
    aplicar(ui.novelos, festa, []);
    aplicar(ui.tapete, festa, []);
    for (const gato of ui.tapete.children) gato.classList.add('no-novelo');
    ui.cena.classList.remove('resolvido');
    ui.cena.classList.add('festa');
    ui.anuncio.textContent = 'Você resolveu todos os níveis!';
    atualizarGrade();

    if (focar) {
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: movimentoReduzido.matches ? 'auto' : 'smooth' });
      ui.jogarDeNovo.focus({ preventScroll: true });
    }
  }

  // ---------- eventos ----------

  ui.resposta.addEventListener('input', () => {
    estado.respostas[estado.nivel] = ui.resposta.value;
    salvar();
    ajustarEditor();
    atualizar(true);
  });

  ui.resposta.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter' && !evento.shiftKey && !evento.isComposing && resolvido) {
      evento.preventDefault();
      avancar();
    }
  });

  ui.proximo.addEventListener('click', avancar);

  ui.anterior.addEventListener('click', () => {
    irPara(estado.vitoria ? NIVEIS.length - 1 : estado.nivel - 1, true);
  });

  ui.seguinte.addEventListener('click', () => irPara(estado.nivel + 1, true));

  ui.botaoNivel.addEventListener('click', () => alternarMenu(ui.menu.hidden));

  ui.grade.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-nivel]');
    if (!botao) return;
    alternarMenu(false);
    irPara(Number(botao.dataset.nivel), true);
  });

  ui.apagar.addEventListener('click', () => {
    if (!ui.apagar.dataset.confirmar) {
      ui.apagar.dataset.confirmar = 'sim';
      ui.apagar.textContent = 'Clique de novo para apagar tudo';
      clearTimeout(timerApagar);
      timerApagar = setTimeout(restaurarApagar, 4000);
      return;
    }
    estado = novoEstado();
    salvar();
    alternarMenu(false);
    irPara(0, true);
  });

  ui.jogarDeNovo.addEventListener('click', () => irPara(0, true));

  ui.instrucoes.addEventListener('click', (evento) => {
    const botao = evento.target.closest('.prop');
    if (botao) abrirDica(botao);
  });

  document.addEventListener('click', (evento) => {
    const alvo = evento.target;
    if (!ui.menu.hidden && !ui.menu.contains(alvo) && !ui.botaoNivel.contains(alvo)) alternarMenu(false);
    if (dicaAberta && !alvo.closest('.dica') && !alvo.closest('.prop')) fecharDica();
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape') return;
    if (!ui.menu.hidden) {
      alternarMenu(false);
      ui.botaoNivel.focus();
    }
    if (dicaAberta) {
      const botao = dicaAberta;
      fecharDica();
      botao.focus();
    }
  });

  // a classe "entrar" só serve para a animação de chegada
  ui.cena.addEventListener('animationend', (evento) => {
    if (evento.animationName === 'entrar') evento.target.classList.remove('entrar');
  });

  let quadroRedimensionar = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(quadroRedimensionar);
    quadroRedimensionar = requestAnimationFrame(() => {
      fecharDica();
      ajustarEditor();
      atualizar(false);
    });
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarEditor);

  // ---------- início ----------

  function iniciar(dadosGuardados) {
    restaurar((dadosGuardados && dadosGuardados.estado) || carregar());
    const venceu = estado.vitoria;
    ui.total.textContent = NIVEIS.length;
    ui.totalVitoria.textContent = NIVEIS.length;
    montarGrade();
    irPara(estado.nivel, false);
    if (venceu) mostrarVitoria(false);
  }

  // Quando a página roda como Artifact do Claude, guarda o estado entre atualizações da página.
  const hot = window.claude && window.claude.hot;
  if (hot && typeof hot.snapshot === 'function') hot.snapshot(() => ({ estado }));
  if (hot && typeof hot.ready === 'function') hot.ready(iniciar);
  else iniciar((hot && hot.data) || {});
})();
