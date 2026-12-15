/*
  O Peregrino — uma história em quadrinhos para rolar

  Cada cena é uma seção alta com um palco grudado no topo. Este script só
  faz três coisas:

  1. Desenha o que é repetitivo demais para escrever à mão no HTML: borda
     das nuvens, riscos do chão, grama, degraus, hachuras do portal, o
     pontilhado da esfera, colunas, balaústres, a cortina e a mão.
  2. Mede quanto de cada seção já foi rolado (0 a 1) e grava em --p. O CSS
     usa --p para mover tudo.
  3. Cuida da parte interativa: o zoom no sol vermelho e a mão que você
     segura e arrasta pela cortina.

  O traço tremido vem do filtro #tinta (ruído deslocando o desenho) e as
  sombras são padrões de hachura, os dois definidos no começo do HTML.
*/
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const TINTA = '#15120f';
  const PAPEL = '#ebe3cf';
  const OCRE = '#a87a32';
  const PELE = '#e2c69b';
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

  // Sorteio com semente: o desenho sai igual toda vez que a página abre.
  function sorteio(semente) {
    let s = semente >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function criar(tag, atributos, pai) {
    const el = document.createElementNS(NS, tag);
    Object.keys(atributos).forEach(function (nome) {
      el.setAttribute(nome, atributos[nome]);
    });
    if (pai) pai.appendChild(el);
    return el;
  }

  function limitar(valor, min, max) {
    return Math.max(min, Math.min(max, valor));
  }

  function suavizar(t) {
    return t * t * (3 - 2 * t);
  }

  function n(valor) {
    return valor.toFixed(1);
  }

  // ---------------------------------------------------------------------------
  // Céu e chão
  // ---------------------------------------------------------------------------

  // Borda de nuvem: círculos grandes lado a lado e calombos menores por cima.
  function bordaDeNuvens(svg, semente) {
    const rnd = sorteio(semente);
    svg.setAttribute('viewBox', '0 0 1600 300');
    svg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
    const g = criar('g', { fill: 'currentColor' }, svg);
    criar('rect', { x: -50, y: 230, width: 1700, height: 80 }, g);
    let x = -60;
    while (x < 1680) {
      const r = 45 + rnd() * 70;
      const cy = 300 - r * 0.55 - rnd() * 70;
      criar('circle', { cx: n(x), cy: n(cy), r: n(r) }, g);
      for (let k = 0; k < 2; k++) {
        criar('circle', {
          cx: n(x + (rnd() - 0.5) * r),
          cy: n(cy - r * (0.5 + rnd() * 0.3)),
          r: n(r * (0.3 + rnd() * 0.25)),
        }, g);
      }
      x += r * (0.9 + rnd() * 0.6);
    }
  }

  function riscosDoChao(svg) {
    const rnd = sorteio(21);
    let d = '';
    for (let i = 0; i < 46; i++) {
      const y = 20 + rnd() * 360;
      const x = rnd() * 1600;
      const c = 80 + rnd() * 300;
      d += `M${n(x)} ${n(y)} C${n(x + c * 0.3)} ${n(y - 2 - rnd() * 4)} ${n(x + c * 0.7)} ${n(y + rnd() * 4)} ${n(x + c)} ${n(y)} `;
    }
    criar('path', { d: d, fill: 'none', stroke: TINTA, 'stroke-width': 1.6, opacity: 0.45, filter: 'url(#tinta)' }, svg);
  }

  function linhasDeVelocidade(svg) {
    const rnd = sorteio(5);
    const g = criar('g', { stroke: TINTA, 'stroke-linecap': 'round' }, svg);
    for (let i = 0; i < 110; i++) {
      const a = rnd() * Math.PI * 2;
      const r0 = 420 + rnd() * 120;
      const c = 200 + rnd() * 700;
      criar('line', {
        x1: n(1150 + Math.cos(a) * r0), y1: n(420 + Math.sin(a) * r0),
        x2: n(1150 + Math.cos(a) * (r0 + c)), y2: n(420 + Math.sin(a) * (r0 + c)),
        'stroke-width': n(0.8 + rnd() * 2.4),
      }, g);
    }
  }

  // ---------------------------------------------------------------------------
  // Estrutura: horizonte, grama, degraus, portal e esfera
  // ---------------------------------------------------------------------------

  function desenharEstrutura(svg) {
    const rnd = sorteio(33);

    criar('path', {
      d: 'M 0 548 C 200 530 400 545 600 538 S 1000 526 1200 540 S 1500 535 1600 545 M 0 560 L 1600 560',
      fill: 'none', stroke: TINTA, 'stroke-width': 1.6, opacity: 0.6, filter: 'url(#tinta)',
    }, svg.querySelector('.horizonte'));

    // Grama: risquinhos que crescem conforme chegam perto (perspectiva),
    // sem invadir a escadaria.
    let d = '';
    for (let i = 0; i < 46; i++) {
      const y = 572 + Math.pow(i / 45, 1.6) * 328;
      const perto = (y - 560) / 340;
      const h = 3 + perto * 16;
      const meioEscada = limitar((y - 600) / 300, 0, 1);
      const escadaEsq = 880 - meioEscada * 240 - 25;
      const escadaDir = 1000 + meioEscada * 240 + 25;
      for (let k = 0; k < 34; k++) {
        const x = rnd() * 1600;
        if (y > 596 && x > escadaEsq && x < escadaDir) continue;
        d += `M${n(x)} ${n(y)} l${n((rnd() - 0.5) * h * 0.6)} ${n(-h)} `;
      }
    }
    criar('path', { d: d, stroke: TINTA, 'stroke-width': 1.3, opacity: 0.55, fill: 'none' }, svg.querySelector('.grama'));

    // Degraus: mais juntinhos lá em cima, como numa perspectiva.
    const degraus = criar('g', { filter: 'url(#tinta)' }, svg.querySelector('.degraus'));
    criar('path', { d: 'M 640 900 L 880 600 L 1000 600 L 1240 900 Z', fill: PAPEL }, degraus);
    const total = 22;
    let anterior = 900;
    for (let i = 0; i <= total; i++) {
      const e = 1 - Math.pow(1 - i / total, 1.8);
      const y = 900 - e * 300;
      const xe = 640 + e * 240;
      const xd = 1240 - e * 240;
      if (i > 0) {
        criar('rect', { x: n(xe), y: n(y), width: n(xd - xe), height: n((anterior - y) * 0.4), fill: 'url(#hachura)', opacity: 0.6 }, degraus);
      }
      criar('line', { x1: n(xe), y1: n(y), x2: n(xd), y2: n(y), stroke: TINTA, 'stroke-width': 2 }, degraus);
      anterior = y;
    }
    criar('path', { d: 'M 640 900 L 880 600 M 1240 900 L 1000 600', stroke: TINTA, 'stroke-width': 3, fill: 'none' }, degraus);

    // Portal: linhas verticais mais escuras nas bordas, como um cilindro.
    const portal = svg.querySelector('.portal-linhas');
    for (let x = 864; x <= 1016; x += 4) {
      const borda = Math.abs(x - 940) / 76;
      criar('line', {
        x1: x, y1: 196, x2: x, y2: 596,
        stroke: TINTA, 'stroke-width': 1.2, opacity: n(0.2 + 0.7 * Math.pow(borda, 1.5)),
      }, portal);
    }

    // Pontilhado da esfera: mais pontos longe da luz (em cima à esquerda).
    const pontos = svg.querySelector('.pontilhado');
    let dPontos = '';
    for (let i = 0; i < 1400; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 160;
      const x = 600 + Math.cos(a) * r;
      const y = 250 + Math.sin(a) * r;
      const sombra = Math.hypot(x - 530, y - 180) / 300;
      if (rnd() > sombra * sombra * 1.3) continue;
      const raio = 0.7 + rnd() * 1.2;
      dPontos += `M${n(x - raio)} ${n(y)}a${n(raio)} ${n(raio)} 0 1 0 ${n(raio * 2)} 0a${n(raio)} ${n(raio)} 0 1 0 ${n(-raio * 2)} 0`;
    }
    criar('path', { d: dPontos, fill: TINTA }, pontos);
    // Umas crateras
    criar('path', {
      d: 'M 560 170 a 22 12 -20 1 0 40 -6 M 650 300 a 30 16 15 1 0 52 8 M 520 290 a 14 8 0 1 0 26 0',
      fill: 'none', stroke: TINTA, 'stroke-width': 2, opacity: 0.7,
    }, pontos);
  }

  // ---------------------------------------------------------------------------
  // Janela: colunas, manchas no vermelho e balaustrada
  // ---------------------------------------------------------------------------

  function desenharJanela(svg) {
    const rnd = sorteio(77);

    // Colunas de traços verticais pesados, com pontas desiguais (tinta escorrendo).
    const colunas = svg.querySelector('.colunas');
    [[230, 640], [960, 1370]].forEach(function (faixa) {
      criar('rect', { x: faixa[0], y: 126, width: faixa[1] - faixa[0], height: 520, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, colunas);
      let d = '';
      for (let x = faixa[0] + 6; x < faixa[1] - 4; x += 6 + rnd() * 5) {
        const fim = 126 + 300 + rnd() * 240;
        d += `M${n(x)} 128 C${n(x + (rnd() - 0.5) * 6)} ${n(fim * 0.6)} ${n(x + (rnd() - 0.5) * 6)} ${n(fim * 0.85)} ${n(x + (rnd() - 0.5) * 4)} ${n(Math.min(fim, 640))} `;
      }
      criar('path', { d: d, fill: 'none', stroke: TINTA, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, colunas);
    });

    // Manchas escuras dentro do vermelho
    const manchas = svg.querySelector('.manchas-vermelhas');
    let d = '';
    for (let i = 0; i < 40; i++) {
      const x = 560 + rnd() * 480;
      const y = 220 + rnd() * 460;
      const c = 30 + rnd() * 90;
      d += `M${n(x)} ${n(y)} q${n(c * 0.5)} ${n((rnd() - 0.5) * 30)} ${n(c)} ${n((rnd() - 0.5) * 20)} `;
    }
    criar('path', { d: d, fill: 'none', stroke: '#000', 'stroke-width': 2, opacity: 0.22 }, manchas);

    // Balaustrada: corrimão, balaústres em forma de vaso e a base.
    const balaustrada = svg.querySelector('.balaustrada');
    const vaso = 'M -11 0 L 11 0 L 9 12 C 19 30 19 56 7 72 C 15 92 17 122 11 140 L 13 150 L -13 150 L -11 140 C -17 122 -15 92 -7 72 C -19 56 -19 30 -9 12 Z';
    const sombraVaso = 'M 7 16 C 14 32 14 54 4 70 C 11 92 12 120 8 138';
    criar('rect', { x: 0, y: 846, width: 1600, height: 60, fill: 'url(#hachura)', opacity: 0.7 }, balaustrada);
    for (let x = 170; x <= 1432; x += 52) {
      const g = criar('g', { transform: `translate(${x} 668)` }, balaustrada);
      criar('path', { d: vaso, fill: PAPEL, stroke: TINTA, 'stroke-width': 2.5 }, g);
      criar('path', { d: sombraVaso, fill: 'none', stroke: TINTA, 'stroke-width': 3 }, g);
    }
    criar('rect', { x: 140, y: 640, width: 1320, height: 28, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, balaustrada);
    criar('rect', { x: 140, y: 818, width: 1320, height: 28, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, balaustrada);
  }

  // ---------------------------------------------------------------------------
  // Cortina
  // ---------------------------------------------------------------------------

  // Cada metade da cortina tem fundo vermelho, faixas de sombra (as dobras)
  // e traços pretos afinando nas pontas, como veios de madeira.
  function criarPano(svg, semente) {
    const rnd = sorteio(semente);
    criar('rect', { x: -20, y: -20, width: 840, height: 940, fill: '#8f1b14' }, svg);
    for (let x = rnd() * 80; x < 800; x += 110 + rnd() * 70) {
      criar('rect', { x: n(x), y: -20, width: n(50 + rnd() * 40), height: 940, fill: 'url(#dobra)' }, svg);
    }
    const g = criar('g', { fill: TINTA }, svg);
    const linhas = [];
    let x = rnd() * 20;
    while (x < 820) {
      linhas.push({
        x0: x,
        y0: -60 - rnd() * 80,
        comprimento: 650 + rnd() * 450,
        largura: 1.5 + rnd() * 5.5,
        amplitude: 4 + rnd() * 14,
        frequencia: 0.004 + rnd() * 0.006,
        fase: rnd() * Math.PI * 2,
        curva: (rnd() - 0.5) * 40,
        el: criar('path', {}, g),
      });
      x += 12 + rnd() * 26;
    }
    return { svg: svg, linhas: linhas };
  }

  // Redesenha os traços: um balanço leve sempre e, perto da mão, eles se
  // afastam para os lados.
  function desenharPano(pano, t, mao, forca) {
    const passos = 22;
    pano.linhas.forEach(function (l) {
      const ida = [];
      const volta = [];
      for (let i = 0; i <= passos; i++) {
        const u = i / passos;
        const y = l.y0 + u * l.comprimento;
        let x = l.x0 + Math.sin(y * l.frequencia + l.fase) * l.amplitude + u * u * l.curva;
        if (!reduzido) x += Math.sin(t * 0.9 + l.x0 * 0.02 + y * 0.003) * 3;
        if (mao && forca > 0.01) {
          const dx = x - mao.x;
          const dy = y - mao.y;
          const perto = Math.exp(-(dx * dx) / (2 * 110 * 110) - (dy * dy) / (2 * 170 * 170));
          x += (dx >= 0 ? 1 : -1) * forca * 70 * perto;
        }
        const w = l.largura * Math.pow(Math.sin(Math.PI * u), 0.5) + 0.3;
        ida.push(n(x - w / 2) + ' ' + n(y));
        volta.unshift(n(x + w / 2) + ' ' + n(y));
      }
      l.el.setAttribute('d', 'M' + ida.join('L') + 'L' + volta.join('L') + 'Z');
    });
  }

  function paraLocal(svg, x, y) {
    const ponto = svg.createSVGPoint();
    ponto.x = x;
    ponto.y = y;
    const matriz = svg.getScreenCTM();
    return matriz ? ponto.matrixTransform(matriz.inverse()) : null;
  }

  // ---------------------------------------------------------------------------
  // A mão
  // ---------------------------------------------------------------------------

  // Dedos apontando para a esquerda. "abertura" espalha os dedos; cada osso
  // dobra para baixo conforme a mão fecha.
  const DEDOS = [
    { base: [260, 306], abertura: 0.32, ossos: [32, 24, 19], largura: 16 }, // mínimo
    { base: [252, 283], abertura: 0.12, ossos: [41, 30, 23], largura: 18 }, // anelar
    { base: [252, 259], abertura: -0.08, ossos: [45, 32, 25], largura: 19 }, // médio
    { base: [262, 236], abertura: -0.32, ossos: [41, 30, 23], largura: 18 }, // indicador
  ];
  const POLEGAR = { base: [318, 238], angulo: Math.PI + 1.0, ossos: [36, 29], largura: 20 };
  const DOBRAS = [0.35, 0.65, 0.55];

  function pontosDoDedo(dedo, fechar) {
    let angulo = Math.PI + dedo.abertura;
    let x = dedo.base[0];
    let y = dedo.base[1];
    const pontos = [[x, y]];
    dedo.ossos.forEach(function (osso, i) {
      angulo -= fechar * DOBRAS[i];
      x += Math.cos(angulo) * osso;
      y += Math.sin(angulo) * osso;
      pontos.push([x, y]);
    });
    return pontos;
  }

  function pontosDoPolegar(fechar) {
    let angulo = POLEGAR.angulo;
    let x = POLEGAR.base[0];
    let y = POLEGAR.base[1];
    const pontos = [[x, y]];
    [0.35, 0.5].forEach(function (dobra, i) {
      angulo -= fechar * dobra;
      x += Math.cos(angulo) * POLEGAR.ossos[i];
      y += Math.sin(angulo) * POLEGAR.ossos[i];
      pontos.push([x, y]);
    });
    return pontos;
  }

  // Um dedo é a mesma linha desenhada duas vezes: grossa e preta (contorno)
  // e, por cima, um pouco mais fina na cor da pele.
  function criarDedo(svg, largura) {
    const comum = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    return {
      contorno: criar('polyline', Object.assign({ stroke: TINTA, 'stroke-width': largura + 6 }, comum), svg),
      pele: criar('polyline', Object.assign({ stroke: PELE, 'stroke-width': largura }, comum), svg),
      vincos: criar('path', { stroke: TINTA, 'stroke-width': 1.6, 'stroke-linecap': 'round', fill: 'none' }, svg),
      largura: largura,
    };
  }

  function moverDedo(dedo, pontos) {
    const texto = pontos.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ');
    dedo.contorno.setAttribute('points', texto);
    dedo.pele.setAttribute('points', texto);
    // Vincos nas juntas do meio: um risquinho atravessado no dedo.
    let d = '';
    for (let i = 1; i < pontos.length - 1; i++) {
      const dx = pontos[i + 1][0] - pontos[i - 1][0];
      const dy = pontos[i + 1][1] - pontos[i - 1][1];
      const c = Math.hypot(dx, dy) || 1;
      const px = (-dy / c) * dedo.largura * 0.3;
      const py = (dx / c) * dedo.largura * 0.3;
      d += `M${n(pontos[i][0] - px)} ${n(pontos[i][1] - py)} L${n(pontos[i][0] + px)} ${n(pontos[i][1] + py)} `;
    }
    dedo.vincos.setAttribute('d', d);
  }

  function construirMao(svg) {
    const g = criar('g', { filter: 'url(#tinta)' }, svg);
    criar('path', {
      d: 'M 520 200 C 450 202 405 214 366 228 C 358 262 358 300 368 332 C 410 346 460 354 520 356 Z',
      fill: OCRE, stroke: TINTA, 'stroke-width': 3,
    }, g);
    criar('path', { d: 'M 368 300 C 410 318 460 330 520 330 L 520 356 C 460 354 410 346 368 332 Z', fill: 'url(#hachura-densa)' }, g);
    criar('path', { d: 'M 372 228 C 362 262 362 300 372 332', fill: 'none', stroke: TINTA, 'stroke-width': 4 }, g);

    const dedos = DEDOS.map(function (d) { return criarDedo(g, d.largura); });
    criar('path', {
      d: 'M 372 238 C 340 222 300 220 268 228 C 250 240 244 268 246 292 C 248 308 252 318 262 322 C 295 336 335 334 372 320 Z',
      fill: PELE, stroke: TINTA, 'stroke-width': 3,
    }, g);
    criar('path', {
      d: 'M 360 248 L 276 238 M 362 268 L 266 260 M 362 290 L 266 284 M 360 308 L 270 305',
      stroke: TINTA, 'stroke-width': 1.2, opacity: 0.5, fill: 'none',
    }, g);
    criar('path', { d: 'M 300 316 C 320 326 345 326 368 318', fill: 'none', stroke: TINTA, 'stroke-width': 1.5, opacity: 0.6 }, g);
    const polegar = criarDedo(g, POLEGAR.largura);
    return { dedos: dedos, polegar: polegar };
  }

  function fecharMao(mao, fechar) {
    mao.dedos.forEach(function (dedo, i) { moverDedo(dedo, pontosDoDedo(DEDOS[i], fechar)); });
    moverDedo(mao.polegar, pontosDoPolegar(fechar));
  }

  // A ponta do indicador (com a mão meio fechada) é o ponto que segue o mouse.
  const PONTA = pontosDoDedo(DEDOS[3], 0.55)[3];

  // ---------------------------------------------------------------------------
  // Montagem
  // ---------------------------------------------------------------------------

  // Gradiente das dobras da cortina, guardado junto com as outras definições.
  const defs = document.querySelector('.definicoes defs');
  const dobra = criar('linearGradient', { id: 'dobra' }, defs);
  criar('stop', { offset: '0', 'stop-color': '#000', 'stop-opacity': '0' }, dobra);
  criar('stop', { offset: '0.5', 'stop-color': '#000', 'stop-opacity': '0.35' }, dobra);
  criar('stop', { offset: '1', 'stop-color': '#000', 'stop-opacity': '0' }, dobra);

  document.querySelectorAll('[data-nuvens]').forEach(function (svg) {
    bordaDeNuvens(svg, Number(svg.dataset.nuvens));
  });
  riscosDoChao(document.querySelector('.riscos-chao'));
  linhasDeVelocidade(document.querySelector('.velocidade'));
  desenharEstrutura(document.querySelector('.estrutura .arte'));
  desenharJanela(document.querySelector('.janela .arte'));

  const panos = [
    criarPano(document.querySelector('.pano-esquerdo svg'), 101),
    criarPano(document.querySelector('.pano-direito svg'), 202),
  ];
  const maoSvg = document.getElementById('mao');
  const maoDesenho = construirMao(maoSvg);
  fecharMao(maoDesenho, 0.55);
  panos.forEach(function (pano) { desenharPano(pano, 0, null, 0); });

  // ---------------------------------------------------------------------------
  // Rolagem
  // ---------------------------------------------------------------------------

  const cenas = Array.from(document.querySelectorAll('.cena')).map(function (el) {
    return { el: el, topo: 0, altura: 0, p: -1 };
  });
  const porNome = {};
  cenas.forEach(function (c) { porNome[c.el.classList[1]] = c; });

  const mundo = document.querySelector('.mundo');
  const palcoCortina = porNome.cortina.el.querySelector('.palco');

  function medir() {
    cenas.forEach(function (c) {
      c.topo = c.el.offsetTop;
      c.altura = c.el.offsetHeight;
    });
    // Onde o sol vermelho cai na tela: o SVG cobre a tela como um
    // background-size: cover, então dá para calcular sem medir o desenho.
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    const s = Math.max(largura / 1600, altura / 900);
    mundo.style.setProperty('--ox', n((largura - 1600 * s) / 2 + 940 * s) + 'px');
    mundo.style.setProperty('--oy', n((altura - 900 * s) / 2 + 420 * s) + 'px');
  }

  function atualizarProgresso() {
    const y = window.scrollY;
    const tela = window.innerHeight;
    cenas.forEach(function (c) {
      const util = c.altura - tela;
      const p = util > 0 ? limitar((y - c.topo) / util, 0, 1) : 0;
      c.visivel = y + tela > c.topo && y < c.topo + c.altura;
      if (Math.abs(p - c.p) < 0.0001) return;
      c.p = p;
      c.el.style.setProperty('--p', p.toFixed(4));

      if (c === porNome.ceu) {
        c.el.style.setProperty('--passo', Math.sin(p * 70).toFixed(3));
      }
      if (c === porNome.estrutura) {
        // Primeiro um passeio de câmera para o lado; depois, mergulho no sol.
        const pan = -suavizar(limitar(p / 0.45, 0, 1)) * window.innerWidth * 0.04;
        const zoom = p < 0.45 ? 1 : 1 + Math.pow((p - 0.45) / 0.55, 2.4) * 30;
        mundo.style.setProperty('--pan', n(pan) + 'px');
        mundo.style.setProperty('--zoom', zoom.toFixed(3));
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Segure e mova
  // ---------------------------------------------------------------------------

  const mao = { x: 0, y: 0, alvoX: 0, alvoY: 0, segurando: false, fechar: 0.55, forca: 0, pronta: false };

  function podeSegurar() {
    const p = porNome.cortina.p;
    return p > 0.1 && p < 0.6;
  }

  palcoCortina.addEventListener('pointerdown', function (evento) {
    if (!podeSegurar()) return;
    mao.segurando = true;
    mao.alvoX = evento.clientX;
    mao.alvoY = evento.clientY;
    palcoCortina.classList.add('segurando');
    if (evento.pointerType === 'mouse') palcoCortina.setPointerCapture(evento.pointerId);
  });
  palcoCortina.addEventListener('pointermove', function (evento) {
    if (!mao.segurando) return;
    mao.alvoX = evento.clientX;
    mao.alvoY = evento.clientY;
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (tipo) {
    palcoCortina.addEventListener(tipo, function () {
      mao.segurando = false;
      palcoCortina.classList.remove('segurando');
    });
  });

  function animarCortina(t) {
    const c = porNome.cortina;
    if (!c.visivel) return;
    const p = c.p;
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    const repousoX = largura * 0.64;
    const repousoY = altura * 0.62;

    if (!mao.pronta) {
      mao.x = repousoX;
      mao.y = repousoY;
      mao.pronta = true;
    }
    if (!mao.segurando || !podeSegurar()) {
      mao.segurando = mao.segurando && podeSegurar();
      mao.alvoX = repousoX;
      mao.alvoY = repousoY;
    }

    mao.x += (mao.alvoX - mao.x) * 0.12;
    mao.y += (mao.alvoY - mao.y) * 0.12;
    const respirar = reduzido ? 0 : 0.06 * Math.sin(t * 1.6);
    mao.fechar += ((mao.segurando ? 1.05 : 0.5 + respirar) - mao.fechar) * 0.15;
    mao.forca += ((mao.segurando ? 1 : 0) - mao.forca) * 0.08;

    // Entra pela direita no começo e sai pela direita quando o pano abre.
    const entrada = suavizar(limitar(p / 0.15, 0, 1));
    const saida = limitar((p - 0.55) / 0.15, 0, 1);
    const extra = (1 - entrada) * largura * 0.6 + saida * largura * 0.7;
    const escala = maoSvg.clientWidth / 500;
    const pontaX = mao.x + extra;
    maoSvg.style.transform = `translate(${n(pontaX - PONTA[0] * escala)}px, ${n(mao.y - PONTA[1] * escala)}px)`;
    maoSvg.style.opacity = (1 - saida).toFixed(3);
    fecharMao(maoDesenho, mao.fechar);

    if (p < 0.85) {
      panos.forEach(function (pano) {
        desenharPano(pano, t, paraLocal(pano.svg, pontaX, mao.y), mao.forca);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Laço
  // ---------------------------------------------------------------------------

  function quadro(agora) {
    atualizarProgresso();
    animarCortina(agora / 1000);
    requestAnimationFrame(quadro);
  }

  window.addEventListener('resize', function () {
    medir();
    cenas.forEach(function (c) { c.p = -1; });
  });
  window.addEventListener('load', medir);
  medir();
  requestAnimationFrame(quadro);
})();
