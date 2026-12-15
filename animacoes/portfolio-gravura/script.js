/*
  Portfólio em gravura

  Um portfólio montado como uma página de quadrinhos em nanquim. Não tem
  personagem: só os cenários e as transições.

    1. capa       — o título sobe e um monte de nuvem cresce do pé da tela
                    até virar o céu (cena presa com ScrollTrigger)
    2. sobre      — painéis de borda fina passando em velocidades diferentes
                    (parallax), legendas entrando e uma esfera que fura o quadro
    3. projetos   — a paisagem fica presa e a câmera se aproxima do sol do
                    monólito até a imagem de perto tomar o lugar dela
    4. vermelho   — tábuas vermelhas presas na tela; os cards andam com a
                    rolagem e também dá para segurar e arrastar
    5. contato    — a janela redonda se afasta e o contato aparece no círculo

  Os desenhos são gerados aqui em SVG (nuvens, grama, degraus, hachuras,
  veios da madeira...) com sorteio de semente fixa, então saem sempre iguais.
  A rolagem macia é do Lenis e as cenas são do GSAP + ScrollTrigger.
*/
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const TINTA = '#171411';
  const PAPEL = '#e7e2d7';
  const CEU = '#141110';
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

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

  function n(valor) {
    return valor.toFixed(1);
  }

  // Traço de pincel: afina nas pontas. Recebe os pontos do meio do traço.
  function tracoAfinado(pontos, largura) {
    const ida = [];
    const volta = [];
    pontos.forEach(function (p, i) {
      const a = pontos[Math.max(0, i - 1)];
      const b = pontos[Math.min(pontos.length - 1, i + 1)];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const c = Math.hypot(dx, dy) || 1;
      const u = i / (pontos.length - 1);
      const w = (largura * Math.pow(Math.sin(Math.PI * u), 0.6) + 0.3) / 2;
      ida.push(n(p[0] - (dy / c) * w) + ' ' + n(p[1] + (dx / c) * w));
      volta.unshift(n(p[0] + (dy / c) * w) + ' ' + n(p[1] - (dx / c) * w));
    });
    return 'M' + ida.join('L') + 'L' + volta.join('L') + 'Z';
  }

  function bolinhas(lista) {
    return lista.map(function (b) {
      return `M${n(b[0] - b[2])} ${n(b[1])}a${n(b[2])} ${n(b[2])} 0 1 0 ${n(b[2] * 2)} 0a${n(b[2])} ${n(b[2])} 0 1 0 ${n(-b[2] * 2)} 0`;
    }).join('');
  }

  // Grama: risquinhos que crescem conforme chegam perto.
  function grama(rnd, topo, fundo, largura, evitar) {
    let d = '';
    for (let i = 0; i < 44; i++) {
      const y = topo + Math.pow(i / 43, 1.6) * (fundo - topo);
      const perto = (y - topo) / (fundo - topo);
      const h = 3 + perto * 16;
      for (let k = 0; k < 34; k++) {
        const x = rnd() * largura;
        if (evitar && evitar(x, y)) continue;
        d += `M${n(x)} ${n(y)} l${n((rnd() - 0.5) * h * 0.6)} ${n(-h)} `;
      }
    }
    return d;
  }

  // Esfera hachurada: sombra pelo padrão de hachura com máscara, pontilhado
  // mais denso longe da luz e umas crateras.
  function esfera(g, cx, cy, r, semente) {
    const rnd = sorteio(semente);
    criar('circle', { cx: cx, cy: cy, r: r, fill: PAPEL }, g);
    criar('circle', { cx: cx, cy: cy, r: r, fill: 'url(#hachura-densa)', mask: 'url(#mascara-esfera)' }, g);
    const pontos = [];
    for (let i = 0; i < r * 9; i++) {
      const a = rnd() * Math.PI * 2;
      const raio = Math.sqrt(rnd()) * r * 0.97;
      const x = cx + Math.cos(a) * raio;
      const y = cy + Math.sin(a) * raio;
      const sombra = Math.hypot(x - (cx - r * 0.42), y - (cy - r * 0.42)) / (r * 1.85);
      if (rnd() > sombra * sombra * 1.3) continue;
      pontos.push([x, y, 0.6 + rnd() * r * 0.007]);
    }
    criar('path', { d: bolinhas(pontos), fill: TINTA }, g);
    criar('path', {
      d: `M${cx - r * 0.25} ${cy - r * 0.48} a${r * 0.13} ${r * 0.07} -20 1 0 ${r * 0.24} -${r * 0.04} M${cx + r * 0.3} ${cy + r * 0.3} a${r * 0.18} ${r * 0.1} 15 1 0 ${r * 0.32} ${r * 0.05}`,
      fill: 'none', stroke: TINTA, 'stroke-width': 2, opacity: 0.65,
    }, g);
    criar('circle', { cx: cx, cy: cy, r: r, fill: 'none', stroke: TINTA, 'stroke-width': 3, filter: 'url(#tinta)' }, g);
  }

  // ---------------------------------------------------------------------------
  // Capa
  // ---------------------------------------------------------------------------

  // Fundo escuro com pinceladas largas e quase invisíveis, como madeira.
  function pinceladas(svg) {
    const rnd = sorteio(3);
    criar('rect', { x: -50, y: -50, width: 1700, height: 1000, fill: '#191410' }, svg);
    for (let i = 0; i < 70; i++) {
      const y0 = rnd() * 900;
      const x0 = -100 + rnd() * 600;
      const comprimento = 600 + rnd() * 1100;
      const pontos = [];
      for (let k = 0; k <= 16; k++) {
        const x = x0 + (k / 16) * comprimento;
        pontos.push([x, y0 + Math.sin(x * 0.004 + i) * 26 + (k / 16) * (rnd() - 0.5) * 30]);
      }
      const claro = rnd() < 0.6;
      criar('path', {
        d: tracoAfinado(pontos, 4 + rnd() * 22),
        fill: claro ? '#f5d9b5' : '#000',
        opacity: n(claro ? 0.025 + rnd() * 0.05 : 0.2 + rnd() * 0.2),
      }, svg);
    }
  }

  // Um domo de nuvem: calombos ao longo de uma curva que desce nas pontas,
  // respingos por cima e alguns riscos de chão dentro.
  function monte(svg) {
    const rnd = sorteio(11);
    const g = criar('g', { fill: 'currentColor' }, svg);
    const borda = function (x) { return 330 + 0.00057 * (x - 800) * (x - 800); };
    let d = 'M -220 905';
    for (let x = -220; x <= 1820; x += 20) d += ` L ${x} ${n(borda(x) + 30)}`;
    d += ' L 1820 905 Z';
    criar('path', { d: d }, g);
    let x = -220;
    while (x < 1820) {
      const r = 38 + rnd() * 60;
      const cy = borda(x) + r * 0.4;
      criar('circle', { cx: n(x), cy: n(cy), r: n(r) }, g);
      for (let k = 0; k < 2; k++) {
        criar('circle', { cx: n(x + (rnd() - 0.5) * r), cy: n(cy - r * (0.55 + rnd() * 0.3)), r: n(r * (0.25 + rnd() * 0.25)) }, g);
      }
      x += r * (0.85 + rnd() * 0.5);
    }
    const respingos = [];
    for (let i = 0; i < 46; i++) {
      const rx = rnd() * 1600;
      respingos.push([rx, borda(rx) - 30 - rnd() * 140, 2 + rnd() * 11]);
    }
    criar('path', { d: bolinhas(respingos) }, g);
    let riscos = '';
    for (let i = 0; i < 26; i++) {
      const ry = 560 + rnd() * 320;
      const rx = rnd() * 1600;
      const c = 80 + rnd() * 260;
      riscos += `M${n(rx)} ${n(ry)} c${n(c * 0.3)} -${n(2 + rnd() * 4)} ${n(c * 0.7)} ${n(rnd() * 4)} ${n(c)} 0 `;
    }
    criar('path', { d: riscos, fill: 'none', stroke: TINTA, 'stroke-width': 1.5, opacity: 0.45 }, svg);
  }

  // ---------------------------------------------------------------------------
  // Painéis da página
  // ---------------------------------------------------------------------------

  const ARTES = {
    // Céu preto, banco de nuvens claro e riscos de chão.
    ceu: function (svg) {
      const rnd = sorteio(21);
      criar('rect', { width: 1600, height: 900, fill: PAPEL }, svg);
      criar('rect', { width: 1600, height: 470, fill: CEU }, svg);
      const nuvem = criar('g', { fill: PAPEL }, svg);
      let x = -40;
      let contornos = '';
      while (x < 1660) {
        const r = 40 + rnd() * 75;
        const cy = 470 - r * 0.25 - rnd() * 90;
        criar('circle', { cx: n(x), cy: n(cy), r: n(r) }, nuvem);
        criar('circle', { cx: n(x + (rnd() - 0.5) * r), cy: n(cy - r * 0.6), r: n(r * (0.3 + rnd() * 0.25)) }, nuvem);
        contornos += `M${n(x - r * 0.7)} ${n(cy + r * 0.5)} q${n(r * 0.7)} -${n(r * 0.35)} ${n(r * 1.4)} 0 `;
        x += r * (0.9 + rnd() * 0.5);
      }
      criar('rect', { y: 470, width: 1600, height: 430, fill: PAPEL }, nuvem);
      const respingos = [];
      for (let i = 0; i < 30; i++) respingos.push([rnd() * 1600, 200 + rnd() * 160, 2 + rnd() * 8]);
      criar('path', { d: bolinhas(respingos), fill: PAPEL }, svg);
      criar('path', { d: contornos, fill: 'none', stroke: TINTA, 'stroke-width': 1.4, opacity: 0.25 }, svg);
      let riscos = '';
      for (let i = 0; i < 40; i++) {
        const ry = 600 + rnd() * 290;
        const rx = rnd() * 1600;
        const c = 80 + rnd() * 300;
        riscos += `M${n(rx)} ${n(ry)} c${n(c * 0.3)} -${n(2 + rnd() * 4)} ${n(c * 0.7)} ${n(rnd() * 4)} ${n(c)} 0 `;
      }
      criar('path', { d: riscos, fill: 'none', stroke: TINTA, 'stroke-width': 1.6, opacity: 0.5, filter: 'url(#tinta)' }, svg);
    },

    // Colinas em camadas, a de trás hachurada.
    colinas: function (svg) {
      const rnd = sorteio(41);
      criar('rect', { width: 1000, height: 700, fill: PAPEL }, svg);
      const camadas = [
        { y: 360, amp: 40, preenchimento: 'url(#hachura)', opacidade: 0.4 },
        { y: 440, amp: 55, preenchimento: PAPEL, opacidade: 1 },
        { y: 540, amp: 45, preenchimento: 'url(#hachura-densa)', opacidade: 0.55 },
      ];
      const g = criar('g', { filter: 'url(#tinta)' }, svg);
      camadas.forEach(function (c, i) {
        const fase = rnd() * 6;
        let d = `M -20 ${c.y}`;
        for (let x = -20; x <= 1020; x += 20) d += ` L ${x} ${n(c.y + Math.sin(x * 0.006 + fase) * c.amp + Math.sin(x * 0.017 + i) * 10)}`;
        d += ' L 1020 720 L -20 720 Z';
        criar('path', { d: d, fill: PAPEL }, g);
        criar('path', { d: d, fill: c.preenchimento, opacity: c.opacidade, stroke: TINTA, 'stroke-width': 2 }, g);
      });
      let nuvens = '';
      for (let i = 0; i < 7; i++) {
        const x = rnd() * 1000;
        const y = 70 + rnd() * 200;
        const c = 60 + rnd() * 140;
        nuvens += `M${n(x)} ${n(y)} q${n(c * 0.25)} -18 ${n(c * 0.5)} 0 q${n(c * 0.25)} -14 ${n(c * 0.5)} 0 `;
      }
      criar('path', { d: nuvens, fill: 'none', stroke: TINTA, 'stroke-width': 1.5, opacity: 0.5 }, svg);
    },

    esfera: function (svg) {
      esfera(criar('g', {}, svg), 200, 200, 180, 52);
    },

    // Mar de linhas: mais juntinhas perto do horizonte.
    ondas: function (svg) {
      const rnd = sorteio(63);
      criar('rect', { width: 1000, height: 700, fill: PAPEL }, svg);
      let d = '';
      for (let i = 0; i < 34; i++) {
        const t = i / 33;
        const y = 420 + Math.pow(t, 1.7) * 290;
        const amp = 2 + t * 9;
        for (let x = -20; x < 1020; x += 110 + rnd() * 160) {
          const c = 60 + rnd() * 120 * (0.4 + t);
          d += `M${n(x)} ${n(y)} q${n(c * 0.25)} -${n(amp)} ${n(c * 0.5)} 0 t${n(c * 0.5)} 0 `;
        }
      }
      criar('path', { d: d, fill: 'none', stroke: TINTA, 'stroke-width': 1.6, opacity: 0.6 }, svg);
      criar('line', { x1: 0, y1: 418, x2: 1000, y2: 418, stroke: TINTA, 'stroke-width': 2 }, svg);
    },

    // A paisagem do capítulo de projetos: escadaria até o monólito com o sol
    // vermelho, uma nuvem preta atrás e a esfera cortada no alto.
    paisagem: function (svg) {
      const rnd = sorteio(33);
      criar('rect', { width: 1600, height: 900, fill: PAPEL }, svg);

      // Sem o filtro de tinta nas partes grandes: com o zoom, ele pesaria demais.
      const nuvemPreta = criar('g', { fill: CEU }, svg);
      for (let i = 0; i < 26; i++) {
        criar('circle', { cx: n(860 + rnd() * 520), cy: n(150 + rnd() * 260), r: n(50 + rnd() * 90) }, nuvemPreta);
      }
      const furinhos = [];
      for (let i = 0; i < 26; i++) furinhos.push([880 + rnd() * 480, 130 + rnd() * 300, 1.5 + rnd() * 4]);
      criar('path', { d: bolinhas(furinhos), fill: PAPEL }, svg);

      criar('path', {
        d: 'M 0 548 C 200 530 400 545 600 538 S 1000 526 1200 540 S 1500 535 1600 545 M 0 560 L 1600 560',
        fill: 'none', stroke: TINTA, 'stroke-width': 1.6, opacity: 0.6, filter: 'url(#tinta)',
      }, svg);
      criar('rect', { y: 560, width: 1600, height: 340, fill: '#ded8ca' }, svg);
      const evitar = function (x, y) {
        const m = Math.max(0, Math.min(1, (y - 600) / 300));
        return y > 596 && x > 880 - m * 240 - 25 && x < 1000 + m * 240 + 25;
      };
      criar('path', { d: grama(rnd, 572, 900, 1600, evitar), stroke: TINTA, 'stroke-width': 1.3, opacity: 0.55, fill: 'none' }, svg);

      const degraus = criar('g', {}, svg);
      criar('path', { d: 'M 640 900 L 880 600 L 1000 600 L 1240 900 Z', fill: PAPEL }, degraus);
      let anterior = 900;
      for (let i = 0; i <= 22; i++) {
        const e = 1 - Math.pow(1 - i / 22, 1.8);
        const y = 900 - e * 300;
        const xe = 640 + e * 240;
        const xd = 1240 - e * 240;
        if (i > 0) criar('rect', { x: n(xe), y: n(y), width: n(xd - xe), height: n((anterior - y) * 0.4), fill: 'url(#hachura)', opacity: 0.6 }, degraus);
        criar('line', { x1: n(xe), y1: n(y), x2: n(xd), y2: n(y), stroke: TINTA, 'stroke-width': 2 }, degraus);
        anterior = y;
      }
      criar('path', { d: 'M 640 900 L 880 600 M 1240 900 L 1000 600', stroke: TINTA, 'stroke-width': 3, fill: 'none' }, degraus);

      const portal = criar('g', { filter: 'url(#tinta)' }, svg);
      criar('rect', { x: 845, y: 178, width: 190, height: 16, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, portal);
      criar('rect', { x: 860, y: 190, width: 160, height: 410, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, portal);
      for (let x = 864; x <= 1016; x += 4) {
        criar('line', { x1: x, y1: 196, x2: x, y2: 596, stroke: TINTA, 'stroke-width': 1.2, opacity: n(0.2 + 0.7 * Math.pow(Math.abs(x - 940) / 76, 1.5)) }, portal);
      }
      criar('circle', { cx: 940, cy: 420, r: 74, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, portal);
      criar('circle', { cx: 940, cy: 420, r: 58, fill: 'url(#sol)', stroke: TINTA, 'stroke-width': 5 }, portal);

      esfera(criar('g', {}, svg), 520, 120, 200, 77);
    },

    // O corte de perto: o bloco hachurado com o sol vermelho enorme.
    perto: function (svg) {
      const rnd = sorteio(88);
      criar('rect', { width: 1600, height: 1000, fill: PAPEL }, svg);
      const bloco = criar('g', { filter: 'url(#tinta)' }, svg);
      criar('rect', { x: 260, y: 40, width: 1080, height: 830, fill: PAPEL }, bloco);
      let d = '';
      for (let x = 266; x < 1336; x += 4 + rnd() * 3) {
        const borda = Math.min(x - 260, 1340 - x) / 540;
        if (rnd() < borda * 0.5) continue;
        const inicio = 40 + rnd() * 30;
        const fim = 870 - rnd() * 40;
        d += `M${n(x)} ${n(inicio)} L${n(x + (rnd() - 0.5) * 4)} ${n(fim)} `;
      }
      criar('path', { d: d, stroke: TINTA, 'stroke-width': 1.6, opacity: 0.75, fill: 'none' }, bloco);
      // Borda áspera do sol: risquinhos para fora, como pincel seco.
      let aspero = '';
      for (let i = 0; i < 420; i++) {
        const a = rnd() * Math.PI * 2;
        const r0 = 296 + rnd() * 6;
        const c = 6 + rnd() * 22;
        aspero += `M${n(800 + Math.cos(a) * r0)} ${n(440 + Math.sin(a) * r0)} l${n(Math.cos(a) * c)} ${n(Math.sin(a) * c)} `;
      }
      criar('circle', { cx: 800, cy: 440, r: 330, fill: PAPEL }, svg);
      criar('path', { d: aspero, stroke: TINTA, 'stroke-width': 2, opacity: 0.7, fill: 'none' }, svg);
      criar('circle', { cx: 800, cy: 440, r: 300, fill: 'url(#sol)', stroke: TINTA, 'stroke-width': 6, filter: 'url(#tinta)' }, svg);
      let aneis = '';
      for (let i = 0; i < 14; i++) {
        const r = 40 + i * 18 + rnd() * 6;
        aneis += `M${n(800 - r)} 440 a${n(r)} ${n(r * (0.95 + rnd() * 0.08))} 0 1 0 ${n(r * 2)} 0 `;
      }
      criar('path', { d: aneis, stroke: '#000', 'stroke-width': 1.5, opacity: 0.18, fill: 'none' }, svg);
      criar('rect', { y: 870, width: 1600, height: 130, fill: '#ded8ca' }, svg);
      criar('line', { x1: 0, y1: 870, x2: 1600, y2: 870, stroke: TINTA, 'stroke-width': 3 }, svg);
      criar('path', { d: grama(rnd, 880, 1000, 1600), stroke: TINTA, 'stroke-width': 1.4, opacity: 0.6, fill: 'none' }, svg);
    },

    // A janela do contato: colunas, manchas no vermelho e balaustrada.
    janela: function (svg) {
      const rnd = sorteio(77);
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

      let manchas = '';
      for (let i = 0; i < 40; i++) {
        const x = 560 + rnd() * 480;
        const y = 220 + rnd() * 460;
        const c = 30 + rnd() * 90;
        manchas += `M${n(x)} ${n(y)} q${n(c * 0.5)} ${n((rnd() - 0.5) * 30)} ${n(c)} ${n((rnd() - 0.5) * 20)} `;
      }
      criar('path', { d: manchas, fill: 'none', stroke: '#000', 'stroke-width': 2, opacity: 0.22 }, svg.querySelector('.manchas'));

      const balaustrada = svg.querySelector('.balaustrada');
      const vaso = 'M -11 0 L 11 0 L 9 12 C 19 30 19 56 7 72 C 15 92 17 122 11 140 L 13 150 L -13 150 L -11 140 C -17 122 -15 92 -7 72 C -19 56 -19 30 -9 12 Z';
      criar('rect', { x: 0, y: 846, width: 1600, height: 60, fill: 'url(#hachura)', opacity: 0.7 }, balaustrada);
      for (let x = 170; x <= 1432; x += 52) {
        const g = criar('g', { transform: `translate(${x} 668)` }, balaustrada);
        criar('path', { d: vaso, fill: PAPEL, stroke: TINTA, 'stroke-width': 2.5 }, g);
        criar('path', { d: 'M 7 16 C 14 32 14 54 4 70 C 11 92 12 120 8 138', fill: 'none', stroke: TINTA, 'stroke-width': 3 }, g);
      }
      criar('rect', { x: 140, y: 640, width: 1320, height: 28, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, balaustrada);
      criar('rect', { x: 140, y: 818, width: 1320, height: 28, fill: PAPEL, stroke: TINTA, 'stroke-width': 3 }, balaustrada);
    },

    // Vinhetas pequenas dos cards de projeto
    'card-sol': function (svg) {
      criar('rect', { width: 320, height: 180, fill: PAPEL }, svg);
      criar('circle', { cx: 160, cy: 110, r: 48, fill: 'url(#sol)', stroke: TINTA, 'stroke-width': 3 }, svg);
      criar('rect', { y: 110, width: 320, height: 70, fill: PAPEL }, svg);
      let d = '';
      for (let i = 0; i < 9; i++) d += `M${10 + i * 7} ${118 + i * 7} H${310 - i * 7} `;
      criar('path', { d: d, stroke: TINTA, 'stroke-width': 1.4 }, svg);
      criar('line', { x1: 0, y1: 110, x2: 320, y2: 110, stroke: TINTA, 'stroke-width': 2.5 }, svg);
    },
    'card-elos': function (svg) {
      criar('rect', { width: 320, height: 180, fill: PAPEL }, svg);
      criar('rect', { y: 120, width: 320, height: 60, fill: 'url(#hachura)', opacity: 0.6 }, svg);
      const g = criar('g', { fill: 'none', stroke: TINTA, 'stroke-width': 7, transform: 'rotate(-18 160 90)' }, svg);
      [70, 125, 180, 235].forEach(function (x) {
        criar('rect', { x: x - 34, y: 72, width: 68, height: 36, rx: 18 }, g);
      });
    },
    'card-colunas': function (svg) {
      criar('rect', { width: 320, height: 180, fill: PAPEL }, svg);
      [30, 125, 220].forEach(function (x, i) {
        criar('rect', { x: x, y: 22, width: 72, height: 140, fill: 'url(#hachura)', opacity: 0.35, stroke: TINTA, 'stroke-width': 2 }, svg);
        for (let k = 0; k < 3 - i; k++) {
          criar('rect', { x: x + 8, y: 34 + k * 38, width: 56, height: 28, fill: PAPEL, stroke: TINTA, 'stroke-width': 2 }, svg);
        }
      });
    },
    'card-livros': function (svg) {
      criar('rect', { width: 320, height: 180, fill: PAPEL }, svg);
      const larguras = [180, 150, 200, 165];
      larguras.forEach(function (l, i) {
        const y = 140 - i * 30;
        criar('rect', { x: 160 - l / 2 + (i % 2) * 10, y: y, width: l, height: 26, fill: i % 2 ? 'url(#hachura)' : PAPEL, stroke: TINTA, 'stroke-width': 2.2 }, svg);
      });
      criar('line', { x1: 20, y1: 166, x2: 300, y2: 166, stroke: TINTA, 'stroke-width': 2.5 }, svg);
    },
    'card-esfera': function (svg) {
      criar('rect', { width: 320, height: 180, fill: PAPEL }, svg);
      esfera(criar('g', {}, svg), 160, 92, 62, 9);
    },
  };

  // Veios das tábuas vermelhas: traços pretos inclinados, afinando nas pontas.
  function veios(g) {
    const rnd = sorteio(101);
    let x = -500;
    while (x < 2100) {
      const pontos = [];
      const inclinacao = 330 + rnd() * 80;
      const fase = rnd() * 6;
      const amplitude = 4 + rnd() * 14;
      const inicio = -80 - rnd() * 100;
      const fim = 700 + rnd() * 400;
      for (let k = 0; k <= 20; k++) {
        const u = k / 20;
        const y = inicio + u * (fim - inicio);
        pontos.push([x - u * inclinacao * (fim - inicio) / 1000 + Math.sin(y * 0.008 + fase) * amplitude, y]);
      }
      criar('path', { d: tracoAfinado(pontos, 1.5 + rnd() * 7), fill: '#000', opacity: n(0.55 + rnd() * 0.4) }, g);
      x += 12 + rnd() * 34;
    }
    // Emendas das tábuas
    criar('path', { d: 'M -100 250 L 1700 330 M -100 640 L 1700 700', stroke: '#000', 'stroke-width': 3, opacity: 0.5 }, g);
  }

  // ---------------------------------------------------------------------------
  // Montagem dos desenhos
  // ---------------------------------------------------------------------------

  pinceladas(document.querySelector('.pinceladas'));
  monte(document.querySelector('.monte'));
  veios(document.querySelector('.veios'));
  document.querySelectorAll('[data-arte]').forEach(function (svg) {
    const desenhar = ARTES[svg.dataset.arte];
    if (desenhar) desenhar(svg);
  });

  // Sem GSAP (sem internet, por exemplo) a página continua legível, só sem cenas.
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // ---------------------------------------------------------------------------
  // Rolagem macia (Lenis) ligada ao ScrollTrigger
  // ---------------------------------------------------------------------------

  let lenis = null;
  if (!reduzido && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (tempo) { lenis.raf(tempo * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function rolagemAtual() {
    return lenis ? lenis.scroll : window.scrollY;
  }

  function rolarPara(alvo, opcoes) {
    if (lenis) lenis.scrollTo(alvo, opcoes);
    else if (typeof alvo === 'number') window.scrollTo(0, alvo);
    else alvo.scrollIntoView();
  }

  const celular = function () { return window.innerWidth < 760; };

  // ---------------------------------------------------------------------------
  // 1. Capa
  // ---------------------------------------------------------------------------

  gsap.set('.monte', { transformOrigin: '50% 100%' });
  gsap.timeline({
    scrollTrigger: { trigger: '.capa', start: 'top top', end: '+=160%', scrub: true, pin: true },
  })
    .to('.capa-texto', { yPercent: -70, autoAlpha: 0, ease: 'none' }, 0)
    .to('.dica', { autoAlpha: 0, ease: 'none', duration: 0.15 }, 0)
    .to('.pinceladas', { yPercent: -6, ease: 'none' }, 0)
    .fromTo('.monte', { scale: 0.32 }, { scale: 1, ease: 'power1.in' }, 0);

  // ---------------------------------------------------------------------------
  // 2 e 3. Páginas: parallax, legendas e o corte de cena
  // ---------------------------------------------------------------------------

  // Cada elemento com data-velocidade anda um pouco mais rápido ou mais
  // devagar que a página. Negativo = mais devagar.
  document.querySelectorAll('[data-velocidade]').forEach(function (el) {
    const velocidade = parseFloat(el.dataset.velocidade);
    const distancia = function () { return velocidade * (celular() ? 80 : 180); };
    gsap.fromTo(el, { y: distancia }, {
      y: function () { return -distancia(); },
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  });

  // Legendas entram deslizando de leve (as de data-cena são da cena presa).
  document.querySelectorAll('.legenda:not([data-cena])').forEach(function (el, i) {
    gsap.from(el, {
      x: i % 2 ? 40 : -40,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
    });
  });

  // ---------------------------------------------------------------------------
  // 3. Projetos: aproximação até o sol
  // ---------------------------------------------------------------------------

  // Onde cada sol cai dentro da moldura. Os dois SVGs cobrem a moldura como
  // um background-size: cover, então dá para calcular sem medir o desenho.
  // Paisagem: sol em (940, 420), raio 58, num desenho de 1600 × 900.
  // Perto:    sol em (800, 440), raio 300, num desenho de 1600 × 1000.
  const quadroZoom = document.querySelector('.quadro-zoom');

  function alinhamento() {
    const w = quadroZoom.clientWidth;
    const h = quadroZoom.clientHeight;
    const s1 = Math.max(w / 1600, h / 900);
    const s2 = Math.max(w / 1600, h / 1000);
    const sol = { x: (w - 1600 * s1) / 2 + 940 * s1, y: (h - 900 * s1) / 2 + 420 * s1 };
    const solPerto = { x: (w - 1600 * s2) / 2 + 800 * s2, y: (h - 1000 * s2) / 2 + 440 * s2 };
    return {
      origem: sol.x + 'px ' + sol.y + 'px',
      origemPerto: solPerto.x + 'px ' + solPerto.y + 'px',
      // Ampliar até o sol da paisagem ficar do tamanho do sol de perto...
      escala: (300 * s2) / (58 * s1),
      // ...e levá-lo até onde o sol de perto está.
      x: solPerto.x - sol.x,
      y: solPerto.y - sol.y,
    };
  }

  gsap.timeline({
    scrollTrigger: {
      trigger: '.cena-projetos',
      start: 'top top',
      end: '+=260%',
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
    },
  })
    .to('.l-estrutura', { autoAlpha: 0, y: -20, ease: 'none', duration: 0.15 }, 0.08)
    // A aproximação acelera no fim, como quem é puxado para dentro.
    .fromTo('.camada-paisagem',
      { x: 0, y: 0, scale: 1, transformOrigin: function () { return alinhamento().origem; } },
      {
        x: function () { return alinhamento().x; },
        y: function () { return alinhamento().y; },
        scale: function () { return alinhamento().escala; },
        ease: 'power2.in',
        duration: 1,
      }, 0)
    // Com os dois sóis quase sobrepostos, a imagem de perto entra por cima...
    .fromTo('.camada-perto', { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none', duration: 0.14 }, 0.94)
    // ...e daí as duas camadas continuam se aproximando juntas, cada uma em
    // volta do seu sol, que agora estão no mesmo ponto da tela.
    .fromTo('.camada-perto',
      { scale: 1, transformOrigin: function () { return alinhamento().origemPerto; } },
      { scale: 1.08, ease: 'none', duration: 0.5 }, 1)
    .to('.camada-paisagem', { scale: function () { return alinhamento().escala * 1.08; }, ease: 'none', duration: 0.5 }, 1)
    .fromTo('.l-arraste', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, ease: 'none', duration: 0.2 }, 1.1);

  // ---------------------------------------------------------------------------
  // 4. Tábuas vermelhas: os cards andam com a rolagem, e arrastar também rola
  // ---------------------------------------------------------------------------

  const vermelho = document.querySelector('.vermelho');
  const trilho = vermelho.querySelector('.trilho');
  const segure = vermelho.querySelector('.segure');
  gsap.set(trilho, { yPercent: -50 });

  function percurso() {
    return Math.max(0, trilho.scrollWidth - window.innerWidth);
  }

  const cenaVermelha = ScrollTrigger.create({
    trigger: vermelho,
    start: 'top top',
    end: function () { return '+=' + Math.max(percurso(), window.innerHeight * 0.6); },
    pin: true,
    scrub: true,
    invalidateOnRefresh: true,
    animation: gsap.to(trilho, { x: function () { return -percurso(); }, ease: 'none' }),
  });

  // Os veios entortam um pouco com a velocidade e voltam quando para.
  const entortar = gsap.quickTo('.veios', 'skewX', { duration: 0.8, ease: 'power3.out' });
  let endireitar = null;
  ScrollTrigger.create({
    trigger: vermelho,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: function (self) {
      if (reduzido) return;
      entortar(gsap.utils.clamp(-8, 8, self.getVelocity() / -300));
      if (endireitar) endireitar.kill();
      endireitar = gsap.delayedCall(0.15, function () { entortar(0); });
    },
  });

  // O círculo "Segure e mova" segue o mouse dentro da seção.
  const seguirX = gsap.quickTo(segure, 'x', { duration: 0.4, ease: 'power3.out' });
  const seguirY = gsap.quickTo(segure, 'y', { duration: 0.4, ease: 'power3.out' });
  gsap.set(segure, { x: window.innerWidth * 0.5, y: window.innerHeight * 0.82 });

  // Arrastar para o lado vira rolagem da página: assim o arrasto e a roda do
  // mouse mexem na mesma coisa e nunca brigam.
  let arrasto = null;
  vermelho.addEventListener('pointerdown', function (evento) {
    if (evento.button !== 0 || !cenaVermelha.isActive) return;
    arrasto = { x: evento.clientX, rolagem: rolagemAtual(), andou: 0 };
    vermelho.classList.add('segurando');
    if (evento.pointerType === 'mouse') vermelho.setPointerCapture(evento.pointerId);
  });
  vermelho.addEventListener('pointermove', function (evento) {
    const caixa = vermelho.getBoundingClientRect();
    seguirX(evento.clientX - caixa.left);
    seguirY(evento.clientY - caixa.top);
    if (!arrasto) return;
    const dx = evento.clientX - arrasto.x;
    arrasto.andou = Math.max(arrasto.andou, Math.abs(dx));
    const fator = (cenaVermelha.end - cenaVermelha.start) / Math.max(1, percurso());
    const alvo = gsap.utils.clamp(cenaVermelha.start, cenaVermelha.end, arrasto.rolagem - dx * fator);
    rolarPara(alvo, { lerp: 0.15 });
  });
  ['pointerup', 'pointercancel'].forEach(function (tipo) {
    vermelho.addEventListener(tipo, function () {
      vermelho.classList.remove('segurando');
      setTimeout(function () { arrasto = null; }, 0);
    });
  });
  // Se arrastou, o clique no fim do arrasto não abre o link do card.
  vermelho.addEventListener('click', function (evento) {
    if (arrasto && arrasto.andou > 6) evento.preventDefault();
  }, true);

  // ---------------------------------------------------------------------------
  // 5. Janela: a cena se afasta e o contato aparece
  // ---------------------------------------------------------------------------

  gsap.timeline({
    scrollTrigger: { trigger: '.contato', start: 'top top', end: '+=120%', scrub: true, pin: true },
  })
    .fromTo('.contato .janela', { scale: 1.35 }, { scale: 1, ease: 'none' }, 0)
    .fromTo('.contato .conteudo', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, ease: 'none', duration: 0.4 }, 0.45);

  // ---------------------------------------------------------------------------
  // Menu: marca a seção atual e rola macio até ela
  // ---------------------------------------------------------------------------

  document.querySelectorAll('.menu a, .assinatura, .card a[href="#capa"]').forEach(function (link) {
    const alvo = document.querySelector(link.getAttribute('href'));
    if (!alvo) return;
    link.addEventListener('click', function (evento) {
      evento.preventDefault();
      rolarPara(alvo);
    });
    if (!link.closest('.menu')) return;
    // Projetos vale até o contato chegar; o contato vale até o fim da página
    // (medir pelo fundo de uma seção presa na tela engana o ScrollTrigger).
    const trechos = {
      sobre: { endTrigger: alvo, end: 'bottom 50%' },
      projetos: { endTrigger: '.contato', end: 'top 50%' },
      contato: { end: 'max' },
    };
    ScrollTrigger.create(Object.assign({
      trigger: alvo,
      start: 'top 50%',
      onToggle: function (self) { link.classList.toggle('ativo', self.isActive); },
    }, trechos[alvo.id]));
  });

  // As fontes mudam a altura do texto: remede tudo quando elas chegarem.
  document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();
