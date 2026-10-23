/*
  Portfólio RPG — a cena atrás do título

  Tudo é desenhado no canvas, sem nenhuma imagem: céu, nuvens, a Árvore Térrea
  ao longe, três camadas de montanhas, névoa, a Maculada no penhasco e as
  partículas douradas. As partes caras (árvore, montanhas, nuvens, névoa) são
  desenhadas uma vez em canvas fora da tela a cada redimensionamento; o quadro
  só reposiciona essas camadas e anima o que se mexe.

  O menu.js liga e desliga partículas e parallax por Cena.configurar().
*/
(function () {
  'use strict';

  const canvas = document.getElementById('cena');
  const ctx = canvas.getContext('2d');
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const calma = reduzido ? 0.35 : 1;

  const config = { particulas: !reduzido, parallax: !reduzido };

  let largura = 0;
  let altura = 0;
  let dpr = 1;
  let m = null; // medidas da cena para o tamanho atual da janela
  let camadas = null;
  let particulas = [];
  let tempo = 0;
  let ultimo = performance.now();
  const ponteiro = { x: 0, y: 0, alvoX: 0, alvoY: 0 };
  const brilho = criarBrilho();

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

  // Sorteio com semente: a paisagem sai igual a cada redimensionamento.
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

  function novoCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * dpr);
    c.height = Math.ceil(h * dpr);
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    return { c, g, w, h };
  }

  // O sprite de luz de todas as partículas: desenhar uma imagem pronta é bem
  // mais barato que criar um gradiente por partícula a cada quadro.
  function criarBrilho() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 242, 205, 1)');
    grad.addColorStop(0.16, 'rgba(255, 214, 140, 0.8)');
    grad.addColorStop(0.45, 'rgba(240, 170, 80, 0.16)');
    grad.addColorStop(1, 'rgba(240, 170, 80, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return c;
  }

  // Linha de cumeeira: soma de senos com fases sorteadas, mais um pouco de
  // ruído para a borda não ficar lisa demais. Devolve pontos [x, y].
  function cume(rnd, w, base, amplitude, aspereza) {
    const ondas = [];
    let soma = 0;
    for (let i = 0; i < 6; i++) {
      const peso = 1 / (1 + i * 1.4);
      ondas.push({
        frequencia: ((i + 1) * (0.7 + rnd() * 0.6) * Math.PI * 2 * 1.4) / w,
        fase: rnd() * Math.PI * 2,
        peso,
      });
      soma += peso;
    }

    const pontos = [];
    for (let x = 0; x <= w + 4; x += 4) {
      let y = base;
      for (const onda of ondas) y -= (Math.sin(x * onda.frequencia + onda.fase) * amplitude * onda.peso) / soma;
      y += (rnd() - 0.5) * aspereza;
      pontos.push([x, y]);
    }
    return pontos;
  }

  function alturaNoCume(pontos, x) {
    const i = Math.max(0, Math.min(pontos.length - 1, Math.round(x / 4)));
    return pontos[i][1];
  }

  function preencherCume(g, pontos, fundo, cor) {
    g.beginPath();
    g.moveTo(pontos[0][0], fundo);
    for (const [x, y] of pontos) g.lineTo(x, y);
    g.lineTo(pontos[pontos.length - 1][0], fundo);
    g.closePath();
    g.fillStyle = cor;
    g.fill();
  }

  // Fio de luz dourada na borda das montanhas, mais forte perto da árvore.
  function contornoDeLuz(g, pontos, centro, alcance, intensidade) {
    const grad = g.createLinearGradient(centro - alcance, 0, centro + alcance, 0);
    grad.addColorStop(0, 'rgba(255, 190, 110, 0)');
    grad.addColorStop(0.5, `rgba(255, 205, 130, ${intensidade})`);
    grad.addColorStop(1, 'rgba(255, 190, 110, 0)');
    g.strokeStyle = grad;
    g.lineWidth = 1;
    g.beginPath();
    pontos.forEach(([x, y], i) => (i === 0 ? g.moveTo(x, y) : g.lineTo(x, y)));
    g.stroke();
  }

  // ---------------------------------------------------------------------------
  // Medidas
  // ---------------------------------------------------------------------------

  function medir() {
    const retrato = altura > largura * 1.1;
    const u = Math.min(altura, largura * (retrato ? 1 : 0.8));
    const horizonte = altura * (retrato ? 0.68 : 0.7);
    return {
      u,
      retrato,
      horizonte,
      arvoreX: largura * (retrato ? 0.56 : 0.72),
      copaY: horizonte - u * 0.37,
      penhascoX: largura * (retrato ? 0.15 : 0.2),
      penhascoY: altura * (retrato ? 0.8 : 0.8),
      margem: 60, // folga lateral para o parallax não mostrar a borda
    };
  }

  // ---------------------------------------------------------------------------
  // Camadas desenhadas uma vez
  // ---------------------------------------------------------------------------

  function criarCeu() {
    const camada = novoCanvas(largura, altura);
    const g = camada.g;

    const ceu = g.createLinearGradient(0, 0, 0, m.horizonte);
    ceu.addColorStop(0, '#050609');
    ceu.addColorStop(0.5, '#0e1118');
    ceu.addColorStop(0.85, '#1d1a17');
    ceu.addColorStop(1, '#2e2419');
    g.fillStyle = ceu;
    g.fillRect(0, 0, largura, altura);

    // O horizonte esquenta perto da árvore.
    const calor = g.createRadialGradient(m.arvoreX, m.horizonte, 0, m.arvoreX, m.horizonte, m.u * 0.95);
    calor.addColorStop(0, 'rgba(160, 112, 55, 0.5)');
    calor.addColorStop(1, 'rgba(160, 112, 55, 0)');
    g.fillStyle = calor;
    g.fillRect(0, 0, largura, altura);

    return camada;
  }

  // Nuvens e névoa usam a mesma receita: manchas ovais translúcidas, repetidas
  // nas duas bordas para a faixa emendar quando desliza.
  function criarManchas({ semente, w, h, cor, quantidade, opacidade, topo, fundo, largura: larguraMancha }) {
    const rnd = sorteio(semente);
    const camada = novoCanvas(w, h);
    const g = camada.g;

    for (let i = 0; i < quantidade; i++) {
      const x = rnd() * w;
      const y = h * (topo + rnd() * (fundo - topo));
      const ry = h * (0.12 + rnd() * 0.22);
      const rx = w * larguraMancha * (0.6 + rnd() * 0.8);
      const a = opacidade * (0.4 + rnd() * 0.6);

      for (const deslocamento of [-w, 0, w]) {
        g.save();
        g.translate(x + deslocamento, y);
        g.scale(rx / ry, 1);
        const grad = g.createRadialGradient(0, 0, 0, 0, 0, ry);
        grad.addColorStop(0, `rgba(${cor}, ${a})`);
        grad.addColorStop(1, `rgba(${cor}, 0)`);
        g.fillStyle = grad;
        g.fillRect(-ry, -ry, ry * 2, ry * 2);
        g.restore();
      }
    }
    return camada;
  }

  function criarArvore() {
    const u = m.u;
    const rnd = sorteio(7);
    const w = u * 1.05;
    const h = u * 0.72;
    const camada = novoCanvas(w, h);
    const g = camada.g;

    const bx = w / 2; // base do tronco
    const by = h;
    const cy = h - u * 0.4; // centro da copa
    const rx = u * 0.36;
    const ry = u * 0.19;

    // Tudo soma luz: as manchas se acumulam numa copa luminosa.
    g.globalCompositeOperation = 'lighter';

    function mancha(x, y, r, cor, a) {
      const grad = g.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, `rgba(${cor}, ${a})`);
      grad.addColorStop(0.55, `rgba(${cor}, ${a * 0.35})`);
      grad.addColorStop(1, `rgba(${cor}, 0)`);
      g.fillStyle = grad;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // Copa: um núcleo forte e lóbulos grandes num arco, formando a cúpula...
    mancha(bx, cy, rx * 0.95, '255, 205, 125', 0.16);
    const lobulos = 11;
    for (let i = 0; i < lobulos; i++) {
      const angulo = Math.PI * (1.04 + (0.92 * i) / (lobulos - 1));
      const x = bx + Math.cos(angulo) * rx * 0.74;
      const y = cy + Math.sin(angulo) * ry * 0.7 + ry * 0.2;
      mancha(x, y, u * (0.09 + rnd() * 0.05), '255, 210, 135', 0.12 + rnd() * 0.06);
    }

    // ...e centenas de manchas pequenas para a borda ficar com textura de folhagem.
    for (let i = 0; i < 520; i++) {
      const angulo = rnd() * Math.PI * 2;
      const distancia = Math.sqrt(rnd());
      const x = bx + Math.cos(angulo) * rx * 1.05 * distancia;
      let y = cy + Math.sin(angulo) * ry * 1.05 * distancia;
      if (y > cy) y = cy + (y - cy) * 0.45; // achatada embaixo
      const r = u * (0.01 + rnd() * 0.035);
      mancha(x, y, r, '255, 214, 145', (0.04 + rnd() * 0.07) * (0.6 + distancia * 0.6));
    }

    // Brilho ao redor do tronco.
    g.save();
    g.translate(bx, by - (by - cy) * 0.45);
    g.scale(0.28, 1);
    mancha(0, 0, (by - cy) * 0.75, '255, 195, 110', 0.16);
    g.restore();

    // Fios do tronco: largos nas raízes, apertados na cintura, torcidos entre
    // si e abrindo em galhos quando chegam na copa.
    const fios = 34;
    for (let i = 0; i < fios; i++) {
      const t = i / (fios - 1) - 0.5;
      const fase = rnd() * Math.PI * 2;
      const torcao = 1.5 + rnd() * 2;
      const destinoX = t * rx * 2 * (0.55 + rnd() * 0.5);
      const destinoY = -ry * (0.15 + rnd() * 0.6);
      // Forte no tronco, sumindo na ponta dos galhos, dentro da folhagem.
      const forca = 0.16 + rnd() * 0.18;
      const fio = g.createLinearGradient(bx, by, bx + destinoX, cy + destinoY);
      fio.addColorStop(0, `rgba(255, 210, 135, ${forca})`);
      fio.addColorStop(0.6, `rgba(255, 210, 135, ${forca * 0.8})`);
      fio.addColorStop(1, 'rgba(255, 210, 135, 0)');
      g.strokeStyle = fio;
      g.lineWidth = Math.max(0.6, u * (0.0012 + rnd() * 0.0028));
      g.beginPath();
      for (let p = 0; p <= 48; p++) {
        const s = p / 48; // 0 na base, 1 na ponta
        const raiz = Math.pow(1 - s, 7) * u * 0.07;
        const galhos = Math.pow(Math.max(0, (s - 0.5) / 0.5), 1.7);
        const ondulacao = Math.sin(s * torcao * Math.PI * 2 + fase) * u * 0.007 * (1 - galhos);
        const x = bx + t * (raiz + u * 0.024) * 2 + destinoX * galhos + ondulacao;
        const y = by - s * (by - cy) + destinoY * galhos;
        if (p === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }

    // Folhagem por cima dos galhos, sem somar luz: quebra as linhas retas.
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 260; i++) {
      const angulo = Math.PI + rnd() * Math.PI;
      const distancia = 0.35 + Math.sqrt(rnd()) * 0.7;
      const x = bx + Math.cos(angulo) * rx * distancia;
      const y = cy + Math.sin(angulo) * ry * distancia * 0.9;
      mancha(x, y, u * (0.012 + rnd() * 0.03), '235, 180, 105', 0.1 + rnd() * 0.12);
    }
    g.globalCompositeOperation = 'lighter';

    // Faíscas: as folhas que pegam mais luz.
    for (let i = 0; i < 260; i++) {
      const angulo = rnd() * Math.PI * 2;
      const distancia = Math.sqrt(rnd());
      const x = bx + Math.cos(angulo) * rx * 1.08 * distancia;
      let y = cy + Math.sin(angulo) * ry * 1.08 * distancia;
      if (y > cy) y = cy + (y - cy) * 0.45;
      const s = 0.6 + rnd() * 1.1;
      g.fillStyle = `rgba(255, 238, 195, ${0.2 + rnd() * 0.5})`;
      g.fillRect(x, y, s, s);
    }

    return camada;
  }

  function galho(g, x, y, angulo, comprimento, espessura, nivel, rnd) {
    const x2 = x + Math.cos(angulo) * comprimento;
    const y2 = y + Math.sin(angulo) * comprimento;
    g.lineWidth = espessura;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x2, y2);
    g.stroke();
    if (nivel === 0) return;
    const filhos = rnd() < 0.3 ? 3 : 2;
    for (let i = 0; i < filhos; i++) {
      galho(g, x2, y2, angulo + (rnd() - 0.5) * 1.2, comprimento * (0.62 + rnd() * 0.15), espessura * 0.65, nivel - 1, rnd);
    }
  }

  function desenharCastelo(g, x, y, cor) {
    const e = m.u * 0.0012; // escala do castelo
    g.fillStyle = cor;
    g.fillRect(x - 64 * e, y - 20 * e, 136 * e, 40 * e);

    // [deslocamento, largura, altura, telhado]
    const torres = [
      [-62, 10, 40, 14],
      [-40, 8, 56, 16],
      [-18, 16, 88, 28],
      [3, 9, 64, 18],
      [18, 12, 48, 14],
      [38, 8, 72, 22],
      [56, 11, 38, 12],
    ];
    for (const [dx, lw, alt, telhado] of torres) {
      g.fillRect(x + dx * e, y - alt * e, lw * e, alt * e);
      g.beginPath();
      g.moveTo(x + (dx - 1.5) * e, y - alt * e);
      g.lineTo(x + (dx + lw / 2) * e, y - (alt + telhado) * e);
      g.lineTo(x + (dx + lw + 1.5) * e, y - alt * e);
      g.fill();
    }

    // Algumas janelas acesas.
    g.fillStyle = 'rgba(255, 190, 110, 0.75)';
    for (const [jx, jy] of [[-12, 70], [-7, 52], [6, 48], [41, 56], [22, 34], [-36, 42]]) {
      g.fillRect(x + jx * e, y - jy * e, Math.max(1, 1.6 * e), Math.max(1.5, 2.6 * e));
    }
  }

  // Um portal de pedra em ruínas: dois pilares, o arco partido no alto e
  // blocos caídos no chão.
  function desenharRuina(g, x, y, cor) {
    const e = m.u * 0.001;
    g.fillStyle = cor;
    g.strokeStyle = cor;

    // [deslocamento, altura]
    for (const [dx, alt] of [[0, 120], [78, 74]]) {
      g.fillRect(x + dx * e, y - alt * e, 15 * e, alt * e + 4);
      g.fillRect(x + (dx - 3) * e, y - alt * e - 6 * e, 21 * e, 7 * e); // capitel
    }

    g.lineWidth = 12 * e;
    g.beginPath();
    g.arc(x + 46 * e, y - 122 * e, 39 * e, Math.PI, Math.PI * 1.7);
    g.stroke();

    for (const [bx, by, bw, bh] of [[28, 10, 14, 10], [44, 7, 9, 7], [100, 9, 18, 9], [-16, 8, 11, 8]]) {
      g.fillRect(x + bx * e, y - by * e, bw * e, bh * e + 4);
    }
  }

  function criarMontanhaLonge() {
    const w = largura + m.margem * 2;
    const camada = novoCanvas(w, altura + 40);
    const g = camada.g;
    const rnd = sorteio(11);
    const pontos = cume(rnd, w, m.horizonte + altura * 0.012, altura * 0.07, 1.2);

    const cor = g.createLinearGradient(0, m.horizonte - altura * 0.06, 0, m.horizonte + altura * 0.1);
    cor.addColorStop(0, '#2a2b33');
    cor.addColorStop(1, '#16171c');
    preencherCume(g, pontos, altura + 40, cor);
    contornoDeLuz(g, pontos, m.arvoreX + m.margem, m.u * 0.7, 0.45);
    return camada;
  }

  function criarMontanhaMeio() {
    const w = largura + m.margem * 2;
    const camada = novoCanvas(w, altura + 40);
    const g = camada.g;
    const rnd = sorteio(23);
    const pontos = cume(rnd, w, m.horizonte + altura * 0.075, altura * 0.06, 1.6);
    const cor = '#111216';
    preencherCume(g, pontos, altura + 40, cor);
    contornoDeLuz(g, pontos, m.arvoreX + m.margem, m.u * 0.5, 0.2);

    const castelX = m.margem + largura * (m.retrato ? 0.12 : 0.15);
    desenharCastelo(g, castelX, alturaNoCume(pontos, castelX) + m.u * 0.008, cor);

    // Árvores secas espalhadas, longe do castelo e da Árvore Térrea.
    g.strokeStyle = cor;
    g.lineCap = 'round';
    for (const fracao of [0.36, 0.44, 0.88, 0.95]) {
      const x = m.margem + largura * fracao + (rnd() - 0.5) * 30;
      const tamanho = m.u * (0.022 + rnd() * 0.014);
      galho(g, x, alturaNoCume(pontos, x) + 2, -Math.PI / 2 + (rnd() - 0.5) * 0.2, tamanho, Math.max(1, tamanho * 0.14), 4, rnd);
    }
    return camada;
  }

  function criarMontanhaPerto() {
    const w = largura + m.margem * 2;
    const camada = novoCanvas(w, altura + 40);
    const g = camada.g;
    const rnd = sorteio(41);
    const u = m.u;
    const base = altura * 0.9;
    const cor = '#08080a';

    // O penhasco onde a Maculada está: um platô à esquerda que despenca até
    // o chão. Fica com a parte mais alta entre o penhasco e o terreno.
    const topo = m.penhascoY;
    const borda = m.penhascoX + m.margem + u * 0.05;
    const queda = u * 0.16;
    const pontos = cume(rnd, w, base, altura * 0.035, 1).map(([x, y]) => {
      let yPenhasco = Infinity;
      if (x <= borda) {
        yPenhasco = topo - (borda - x) * 0.05 + Math.sin(x * 0.08) * 1.2;
      } else if (x <= borda + queda) {
        const k = (x - borda) / queda;
        yPenhasco = topo + (base - topo) * (1 - Math.cos(k * Math.PI)) * 0.5;
      }
      return [x, Math.min(y, yPenhasco)];
    });

    preencherCume(g, pontos, altura + 40, cor);
    contornoDeLuz(g, pontos.filter(([x]) => x < borda + queda), borda, u * 0.5, 0.16);

    if (!m.retrato) desenharRuina(g, m.margem + largura * 0.84, alturaNoCume(pontos, m.margem + largura * 0.84) + 4, cor);

    // Capim na borda do terreno.
    const escala = Math.max(0.5, u / 900);
    g.strokeStyle = cor;
    g.lineWidth = 1;
    g.beginPath();
    for (const [x, y] of pontos) {
      for (let k = 0; k < 2; k++) {
        const xx = x + rnd() * 4;
        const h = (2 + rnd() * 8) * escala;
        g.moveTo(xx, y + 2);
        g.lineTo(xx + (rnd() - 0.6) * 4 * escala, y - h);
      }
    }
    g.stroke();

    return camada;
  }

  function montarCamadas() {
    const larguraNuvem = Math.max(largura, 640) * 1.4;
    return {
      ceu: criarCeu(),
      nuvens: criarManchas({
        semente: 3,
        w: larguraNuvem,
        h: m.horizonte * 0.9,
        cor: '74, 76, 88',
        quantidade: 60,
        opacidade: 0.12,
        topo: 0.08,
        fundo: 0.8,
        largura: 0.12,
      }),
      arvore: criarArvore(),
      longe: criarMontanhaLonge(),
      nevoaAlta: criarManchas({
        semente: 5,
        w: larguraNuvem,
        h: altura * 0.18,
        cor: '190, 175, 150',
        quantidade: 34,
        opacidade: 0.11,
        topo: 0.35,
        fundo: 0.65,
        largura: 0.1,
      }),
      meio: criarMontanhaMeio(),
      nevoaBaixa: criarManchas({
        semente: 9,
        w: larguraNuvem,
        h: altura * 0.2,
        cor: '120, 122, 132',
        quantidade: 30,
        opacidade: 0.12,
        topo: 0.35,
        fundo: 0.65,
        largura: 0.12,
      }),
      perto: criarMontanhaPerto(),
    };
  }

  // ---------------------------------------------------------------------------
  // Partículas
  // ---------------------------------------------------------------------------

  // Dois tipos: brasas que sobem pela tela toda e folhas douradas que caem da
  // copa da árvore.
  function criarParticula(inicial) {
    const folha = Math.random() < 0.35;
    const p = {
      folha,
      fase: Math.random() * Math.PI * 2,
      tamanho: 0.5 + Math.random() * (folha ? 1.5 : 1.9),
      profundidade: 0.3 + Math.random() * 0.7,
      vida: 0,
    };

    if (folha) {
      p.x = m.arvoreX + (Math.random() - 0.5) * m.u * 0.75;
      p.y = m.copaY + (Math.random() - 0.5) * m.u * 0.28;
      p.vx = (-4 - Math.random() * 8) * calma;
      p.vy = (6 + Math.random() * 12) * calma;
      p.duracao = 8 + Math.random() * 10;
    } else {
      p.x = Math.random() * largura;
      p.y = inicial ? Math.random() * altura : altura + 10;
      p.vx = (Math.random() - 0.5) * 6 * calma;
      p.vy = -(8 + Math.random() * 22) * calma;
      p.duracao = (altura + 40) / -p.vy;
    }

    if (inicial) p.vida = Math.random() * p.duracao * (folha ? 1 : 0.2);
    return p;
  }

  function ajustarParticulas(reiniciar) {
    if (!m) return;
    const base = Math.min(160, Math.max(45, (largura * altura) / 10000));
    const total = Math.round(base * (config.particulas ? 1 : 0.3));
    if (reiniciar) particulas = [];
    while (particulas.length < total) particulas.push(criarParticula(true));
    particulas.length = total;
  }

  function atualizarParticulas(dt) {
    for (let i = 0; i < particulas.length; i++) {
      const p = particulas[i];
      p.vida += dt;
      p.x += (p.vx + Math.sin(tempo * 0.6 + p.fase) * 5 * calma) * dt;
      p.y += p.vy * dt;
      if (p.vida > p.duracao || p.y < -20 || p.y > altura + 20) particulas[i] = criarParticula(false);
    }
  }

  function desenharParticulas(px, py) {
    ctx.globalCompositeOperation = 'lighter';
    for (const p of particulas) {
      const entrada = Math.min(1, p.vida / 1.5);
      const saida = Math.min(1, (p.duracao - p.vida) / 2);
      const cintilar = 0.6 + 0.4 * Math.sin(tempo * 3 * calma + p.fase * 3);
      const a = Math.max(0, entrada * saida * cintilar * (p.folha ? 0.85 : 0.6));
      if (a <= 0.01) continue;

      const fator = 10 + p.profundidade * 30;
      const r = p.tamanho * (0.8 + p.profundidade * 0.6) * 5;
      ctx.globalAlpha = a;
      ctx.drawImage(brilho, p.x - px * fator - r, p.y - py * fator * 0.5 - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  // ---------------------------------------------------------------------------
  // A Maculada
  // ---------------------------------------------------------------------------

  // De costas, olhando a árvore. Medidas em unidades: os pés ficam em y = 0 e
  // o topo do capuz perto de y = -96.
  function silhueta(cor, vento) {
    ctx.fillStyle = cor;

    // Pernas
    ctx.beginPath();
    ctx.moveTo(-7, -26);
    ctx.lineTo(-2.5, -26);
    ctx.lineTo(-3.5, 0);
    ctx.lineTo(-8.5, 0);
    ctx.closePath();
    ctx.moveTo(2, -26);
    ctx.lineTo(6.5, -26);
    ctx.lineTo(8.5, 0);
    ctx.lineTo(3.8, 0);
    ctx.closePath();
    ctx.fill();

    // Capa, com a barra rasgada balançando ao vento.
    ctx.beginPath();
    ctx.moveTo(-9, -70);
    ctx.quadraticCurveTo(-15, -46, -19 + vento(0) * 1.2, -13 + vento(1) * 0.4);
    const pontas = 7;
    for (let i = 1; i <= pontas; i++) {
      const k = i / pontas;
      const x = -19 + k * 33 + vento(i) * (1.4 - k);
      const y = -13 + (i % 2 ? 5 : 0) + vento(i + 3) * 0.6 - k * 3;
      ctx.lineTo(x, y);
    }
    ctx.quadraticCurveTo(13, -44, 9, -70);
    ctx.closePath();
    ctx.fill();

    // Ombros
    ctx.beginPath();
    ctx.ellipse(-8.5, -68, 5.5, 3.8, -0.2, 0, Math.PI * 2);
    ctx.ellipse(8.5, -68, 5.5, 3.8, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Capuz
    ctx.beginPath();
    ctx.moveTo(-7, -69);
    ctx.quadraticCurveTo(-9.5, -84, -2, -95);
    ctx.quadraticCurveTo(1, -97, 3, -94);
    ctx.quadraticCurveTo(9.5, -84, 7, -69);
    ctx.closePath();
    ctx.fill();
  }

  function desenharMaculada(dx, dy) {
    const s = m.u * (m.retrato ? 0.0012 : 0.00105);
    const vento = (i) => (Math.sin(tempo * 1.8 * calma + i * 0.8) * 2.2 + Math.sin(tempo * 3.1 * calma + i * 1.9) * 0.9) * calma;

    ctx.save();
    ctx.translate(m.penhascoX + dx, m.penhascoY + dy + 1);
    ctx.scale(s, s);

    // A luz da árvore vem da direita: a mesma silhueta em dourado, um pouco
    // deslocada, vira um contorno de luz só do lado de lá.
    ctx.save();
    ctx.translate(1.4 / s, -0.5 / s);
    silhueta('rgba(255, 200, 125, 0.6)', vento);
    ctx.restore();
    silhueta('#09090b', vento);

    // A espada, apontada para o chão, pega um pouco da luz.
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(10, -46);
    ctx.lineTo(12.5, -38);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(7.5, -38);
    ctx.lineTo(17, -40.5);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(225, 205, 165, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(12.8, -38.5);
    ctx.lineTo(19, -1);
    ctx.stroke();

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // Quadro
  // ---------------------------------------------------------------------------

  function ladrilhar(camada, deslocX, y) {
    const w = camada.w;
    let x = (((deslocX % w) + w) % w) - w;
    for (; x < largura; x += w) ctx.drawImage(camada.c, x, y, w, camada.h);
  }

  function desenhar() {
    const px = config.parallax ? ponteiro.x : 0;
    const py = config.parallax ? ponteiro.y : 0;
    const camada = (c, fator) => ctx.drawImage(c.c, -m.margem - px * fator, -py * fator * 0.5, c.w, c.h);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(camadas.ceu.c, 0, 0, largura, altura);

    ladrilhar(camadas.nuvens, -px * 4 - tempo * 5 * calma, -py * 2);

    // A árvore e o halo somam luz por cima do céu e das nuvens.
    const ax = -px * 6;
    const ay = -py * 3;
    const pulso = 0.88 + Math.sin(tempo * 0.7 * calma) * 0.08 + Math.sin(tempo * 1.9 * calma) * 0.03;
    ctx.globalCompositeOperation = 'lighter';
    const halo = ctx.createRadialGradient(m.arvoreX + ax, m.copaY + ay, 0, m.arvoreX + ax, m.copaY + ay, m.u * 0.8);
    halo.addColorStop(0, `rgba(255, 196, 110, ${0.3 * pulso})`);
    halo.addColorStop(0.4, `rgba(220, 150, 70, ${0.11 * pulso})`);
    halo.addColorStop(1, 'rgba(200, 130, 60, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, largura, altura);
    const arvore = camadas.arvore;
    ctx.globalAlpha = 0.85 + 0.15 * pulso;
    ctx.drawImage(arvore.c, m.arvoreX - arvore.w / 2 + ax, m.horizonte - arvore.h + m.u * 0.03 + ay, arvore.w, arvore.h);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    camada(camadas.longe, 10);
    ladrilhar(camadas.nevoaAlta, -px * 14 - tempo * 9 * calma, m.horizonte - camadas.nevoaAlta.h * 0.55 - py * 7);
    camada(camadas.meio, 18);
    ladrilhar(camadas.nevoaBaixa, -px * 24 - tempo * 14 * calma, m.horizonte + altura * 0.06 - py * 12);
    camada(camadas.perto, 30);
    desenharMaculada(-px * 30, -py * 15);
    desenharParticulas(px, py);
  }

  function quadro(agora) {
    requestAnimationFrame(quadro);
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    tempo += dt;

    // Janela sem tamanho (aba escondida ao carregar): espera o próximo resize.
    if (!camadas) return;

    const suavizar = Math.min(1, dt * 2.5);
    ponteiro.x += (ponteiro.alvoX - ponteiro.x) * suavizar;
    ponteiro.y += (ponteiro.alvoY - ponteiro.y) * suavizar;

    atualizarParticulas(dt);
    desenhar();
  }

  // ---------------------------------------------------------------------------
  // Início
  // ---------------------------------------------------------------------------

  function redimensionar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    if (largura === 0 || altura === 0) {
      camadas = null;
      return;
    }
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    m = medir();
    camadas = montarCamadas();
    ajustarParticulas(true);
  }

  let espera = 0;
  window.addEventListener('resize', () => {
    clearTimeout(espera);
    espera = setTimeout(redimensionar, 120);
  });

  window.addEventListener('pointermove', (evento) => {
    ponteiro.alvoX = (evento.clientX / largura - 0.5) * 2;
    ponteiro.alvoY = (evento.clientY / altura - 0.5) * 2;
  });

  window.Cena = {
    configurar(opcoes) {
      Object.assign(config, opcoes);
      ajustarParticulas(false);
    },
  };

  redimensionar();
  requestAnimationFrame(quadro);
})();
