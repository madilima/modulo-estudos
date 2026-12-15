/*
  Monstro Elétrico

  Um núcleo de luz segue o mouse e estica tentáculos até as estrelas que
  estão ao seu alcance. Cada tentáculo é uma curva de Bézier cúbica: as pontas
  ficam presas (no núcleo e na estrela) e os dois pontos de controle correm
  atrás da posição ideal presos a uma mola. Como a mola atrasa, as curvas se
  dobram para trás quando o monstro se move.

  Sem mouse (ou com ele parado por alguns segundos) o monstro passeia sozinho
  desenhando um infinito na tela. Segurar o clique aumenta o alcance.
*/
(function () {
  'use strict';

  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const calma = reduzido ? 0.3 : 1;

  const PASSOS = 18;            // pedaços de reta usados para desenhar cada curva
  const ESPERA_OCIOSO = 3000;   // ms sem mexer o mouse até o monstro passear sozinho
  const QUADRO = 1000 / 60;     // a física anda sempre em passos de 60 por segundo

  // Três traços sobrepostos com 'lighter' afinam o tentáculo até a ponta.
  const TRACOS = [
    { ate: 1, largura: 0.7, alfa: 0.9 },
    { ate: 0.65, largura: 1.5, alfa: 0.35 },
    { ate: 0.3, largura: 2.6, alfa: 0.3 },
  ];

  let largura = 0;
  let altura = 0;
  let dpr = 1;
  let estrelas = [];
  let tempo = 0;
  let alcanceExtra = 1;

  const ponteiro = { x: 0, y: 0, ativo: false, pressionado: false, ultimoMovimento: 0 };
  const nucleo = { x: 0, y: 0, velocidade: 0, raio: 7 };

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

  function aleatorio(min, max) {
    return min + Math.random() * (max - min);
  }

  // Ponto na curva de Bézier cúbica p0 → p3 (controles p1 e p2) em t de 0 a 1.
  function bezier(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    return {
      x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
      y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
    };
  }

  // Move um ponto de controle em direção ao alvo como se estivesse numa mola.
  function molejar(ponto, alvoX, alvoY, forca) {
    ponto.vx = (ponto.vx + (alvoX - ponto.x) * forca) * 0.86;
    ponto.vy = (ponto.vy + (alvoY - ponto.y) * forca) * 0.86;
    ponto.x += ponto.vx;
    ponto.y += ponto.vy;
  }

  // ---------------------------------------------------------------------------
  // Estrelas e tentáculos
  // ---------------------------------------------------------------------------

  class Estrela {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.raio = aleatorio(0.4, 1.5);
      this.brilho = aleatorio(0.25, 0.8);
      this.alcance = aleatorio(60, 240);
      this.fase = aleatorio(0, Math.PI * 2);
      this.fase2 = aleatorio(0, Math.PI * 2);
      this.forca = aleatorio(0.02, 0.05);
      this.ondulacao = aleatorio(0.12, 0.4) * calma;
      this.agarrada = 0; // 0 = solta, 1 = tentáculo esticado até aqui
      this.c1 = { x: x, y: y, vx: 0, vy: 0 };
      this.c2 = { x: x, y: y, vx: 0, vy: 0 };
    }

    atualizar() {
      const dx = this.x - nucleo.x;
      const dy = this.y - nucleo.y;
      const distancia = Math.hypot(dx, dy) || 1;
      const alvo = distancia < this.alcance * alcanceExtra ? 1 : 0;

      // Estica devagar, recolhe um pouco mais rápido.
      this.agarrada += (alvo - this.agarrada) * (alvo ? 0.06 : 0.1);

      // A curva ondula para os lados (perpendicular à linha núcleo → estrela).
      // Cada controle ondula no seu ritmo, então a forma alterna entre C e S.
      const nx = -dy / distancia;
      const ny = dx / distancia;
      const onda1 = Math.sin(tempo * 2.2 + this.fase) * this.ondulacao * distancia;
      const onda2 = Math.sin(tempo * 1.7 + this.fase2) * this.ondulacao * distancia * 1.2;
      const faisca = Math.sin(tempo * 17 + this.fase * 5) * 1.5 * calma;

      const ideal1X = nucleo.x + dx * 0.33 + nx * (onda1 + faisca);
      const ideal1Y = nucleo.y + dy * 0.33 + ny * (onda1 + faisca);
      const ideal2X = nucleo.x + dx * 0.66 + nx * onda2;
      const ideal2Y = nucleo.y + dy * 0.66 + ny * onda2;

      if (this.agarrada < 0.01) {
        // Solta: os controles já esperam na posição certa para o próximo bote.
        Object.assign(this.c1, { x: ideal1X, y: ideal1Y, vx: 0, vy: 0 });
        Object.assign(this.c2, { x: ideal2X, y: ideal2Y, vx: 0, vy: 0 });
      } else {
        molejar(this.c1, ideal1X, ideal1Y, this.forca);
        molejar(this.c2, ideal2X, ideal2Y, this.forca * 0.8);
      }
    }

    desenharEstrela() {
      const piscar = 0.65 + 0.35 * Math.sin(tempo * 2 + this.fase);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.raio, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210, 230, 255, ${this.brilho * piscar})`;
      ctx.fill();
    }

    desenharTentaculo() {
      if (this.agarrada < 0.01) return;

      // A curva só vai até onde o tentáculo já esticou.
      const pontos = [];
      for (let i = 0; i <= PASSOS; i++) {
        pontos.push(bezier(nucleo, this.c1, this.c2, this, (i / PASSOS) * this.agarrada));
      }

      // Brilho largo e fraco por baixo, com uma leve cintilação elétrica.
      const cintilar = 0.7 + 0.3 * Math.sin(tempo * 23 + this.fase * 9);
      tracar(pontos, PASSOS, 6, `hsla(212, 100%, 60%, ${0.07 * this.agarrada * cintilar})`);

      for (const traco of TRACOS) {
        const fim = Math.max(1, Math.round(PASSOS * traco.ate));
        tracar(pontos, fim, traco.largura, `hsla(215, 100%, 78%, ${traco.alfa * this.agarrada})`);
      }

      const ponta = pontos[PASSOS];
      ctx.beginPath();
      ctx.arc(ponta.x, ponta.y, 1.2 + this.raio, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(200, 100%, 92%, ${this.agarrada})`;
      ctx.fill();
    }
  }

  function tracar(pontos, fim, larguraLinha, cor) {
    ctx.beginPath();
    ctx.moveTo(pontos[0].x, pontos[0].y);
    for (let i = 1; i <= fim; i++) ctx.lineTo(pontos[i].x, pontos[i].y);
    ctx.lineWidth = larguraLinha;
    ctx.strokeStyle = cor;
    ctx.stroke();
  }

  // ---------------------------------------------------------------------------
  // Cena
  // ---------------------------------------------------------------------------

  function redimensionar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const quantidade = Math.min(1400, Math.max(150, Math.round((largura * altura) / 1500)));
    estrelas = [];
    for (let i = 0; i < quantidade; i++) {
      estrelas.push(new Estrela(Math.random() * largura, Math.random() * altura));
    }

    if (!nucleo.x && !nucleo.y) {
      nucleo.x = largura / 2;
      nucleo.y = altura / 2;
    }

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, largura, altura);
  }

  function passo() {
    tempo += 1 / 60;

    const seguindo = ponteiro.ativo &&
      (ponteiro.pressionado || performance.now() - ponteiro.ultimoMovimento < ESPERA_OCIOSO);

    let alvoX;
    let alvoY;
    if (seguindo) {
      alvoX = ponteiro.x;
      alvoY = ponteiro.y;
    } else {
      // Lemniscata de Bernoulli: o desenho do infinito.
      const t = tempo * 0.6 * calma;
      const s = Math.sin(t);
      const c = Math.cos(t);
      alvoX = largura / 2 + (largura * 0.36 * c) / (1 + s * s);
      alvoY = altura / 2 + (altura * 0.9 * s * c) / (1 + s * s);
    }

    const antesX = nucleo.x;
    const antesY = nucleo.y;
    const suavidade = seguindo ? 0.12 : 0.05;
    nucleo.x += (alvoX - nucleo.x) * suavidade;
    nucleo.y += (alvoY - nucleo.y) * suavidade;
    nucleo.velocidade = Math.hypot(nucleo.x - antesX, nucleo.y - antesY);

    const raioAlvo = 7 + Math.min(nucleo.velocidade, 25) * 0.35 + Math.sin(tempo * 4) * 0.8;
    nucleo.raio += (raioAlvo - nucleo.raio) * 0.2;

    alcanceExtra += ((ponteiro.pressionado ? 1.6 : 1) - alcanceExtra) * 0.08;

    for (const estrela of estrelas) estrela.atualizar();
  }

  function desenhar() {
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, largura, altura);

    for (const estrela of estrelas) estrela.desenharEstrela();

    // 'lighter' soma as cores: onde os tentáculos se cruzam, a luz fica mais forte.
    ctx.globalCompositeOperation = 'lighter';
    for (const estrela of estrelas) estrela.desenharTentaculo();
    desenharNucleo();
    ctx.globalCompositeOperation = 'source-over';
  }

  function desenharNucleo() {
    const { x, y, raio } = nucleo;

    const halo = ctx.createRadialGradient(x, y, 0, x, y, raio * 6);
    halo.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    halo.addColorStop(0.15, 'hsla(200, 100%, 80%, 0.55)');
    halo.addColorStop(0.45, 'hsla(210, 100%, 60%, 0.12)');
    halo.addColorStop(1, 'hsla(210, 100%, 50%, 0)');
    ctx.beginPath();
    ctx.arc(x, y, raio * 6, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, raio, 0, Math.PI * 2);
    ctx.fillStyle = '#eaf6ff';
    ctx.fill();
  }

  // ---------------------------------------------------------------------------
  // Laço e eventos
  // ---------------------------------------------------------------------------

  let ultimo = performance.now();
  let acumulado = 0;

  function quadro(agora) {
    // Física em passo fixo: anda igual em telas de 60 Hz e de 120 Hz.
    acumulado = Math.min(acumulado + (agora - ultimo), 250);
    ultimo = agora;
    while (acumulado >= QUADRO) {
      passo();
      acumulado -= QUADRO;
    }
    desenhar();
    requestAnimationFrame(quadro);
  }

  function moverPonteiro(evento) {
    ponteiro.x = evento.clientX;
    ponteiro.y = evento.clientY;
    ponteiro.ativo = true;
    ponteiro.ultimoMovimento = performance.now();
  }

  canvas.addEventListener('pointermove', moverPonteiro);
  canvas.addEventListener('pointerdown', function (evento) {
    moverPonteiro(evento);
    ponteiro.pressionado = true;
  });
  window.addEventListener('pointerup', function () {
    ponteiro.pressionado = false;
  });
  canvas.addEventListener('pointerleave', function () {
    ponteiro.ativo = false;
    ponteiro.pressionado = false;
  });
  window.addEventListener('resize', redimensionar);

  redimensionar();
  requestAnimationFrame(quadro);
})();
