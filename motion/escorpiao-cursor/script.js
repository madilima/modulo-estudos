/*
  Escorpião Cursor

  Uma criatura de esqueleto que anda atrás do mouse.

  - Coluna: uma corrente de vértebras. A cabeça vira aos poucos na direção do
    mouse (com limite de giro, por isso ela faz curvas em vez de virar na
    hora) e cada vértebra segue a da frente a uma distância fixa.
  - Costelas: um arco em cada vértebra, largo no corpo e fino na cauda.
  - Patas: cada uma tem dois ossos resolvidos por cinemática inversa: dado
    o ombro e o pé, a lei dos cossenos diz onde fica o joelho. O pé fica
    plantado no chão e só dá um passo quando o corpo se afasta demais dele,
    sem deixar duas patas vizinhas no ar ao mesmo tempo.

  Sem mouse (ou parado por alguns segundos) ela passeia sozinha.
*/
(function () {
  'use strict';

  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VERTEBRAS = 64;
  const PARES_DE_PATAS = [4, 10, 16, 22, 28, 34]; // em quais vértebras nascem patas
  const ESPERA_OCIOSO = 3000;
  const QUADRO = 1000 / 60;
  const COR = 'rgba(232, 232, 236, 0.9)';

  let largura = 0;
  let altura = 0;
  let dpr = 1;
  let tempo = 0;
  let coluna = [];
  let patas = [];

  const ponteiro = { x: 0, y: 0, ativo: false, ultimoMovimento: 0 };
  const cabeca = { angulo: 0, velocidade: 0 };

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

  function limitar(valor, min, max) {
    return Math.max(min, Math.min(max, valor));
  }

  // Diferença entre dois ângulos, sempre entre -π e π.
  function diferencaAngulo(a, b) {
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function suavizar(t) {
    return t * t * (3 - 2 * t);
  }

  // ---------------------------------------------------------------------------
  // Corpo
  // ---------------------------------------------------------------------------

  // Distância até a próxima vértebra: menor na ponta da cauda.
  function comprimento(i) {
    return 8 - 3.5 * Math.pow(i / VERTEBRAS, 1.4);
  }

  // Meia largura da costela: cresce logo depois da cabeça e afina até a cauda.
  function larguraCostela(i) {
    const t = i / (VERTEBRAS - 1);
    if (t < 0.1) return 6 + 16 * (t / 0.1);
    return 3 + 19 * Math.pow(1 - (t - 0.1) / 0.9, 1.2);
  }

  // Direção da vértebra i apontando para a cabeça, e a perpendicular a ela.
  function eixos(i) {
    const a = coluna[Math.max(0, i - 1)];
    const b = coluna[Math.max(1, i)];
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const d = Math.hypot(dx, dy) || 1;
    return { tx: dx / d, ty: dy / d, nx: -dy / d, ny: dx / d };
  }

  function criarCorpo() {
    coluna = [];
    let x = largura / 2;
    for (let i = 0; i < VERTEBRAS; i++) {
      coluna.push({ x: x, y: altura / 2 });
      x -= comprimento(i);
    }
    cabeca.angulo = 0;

    patas = [];
    PARES_DE_PATAS.forEach(function (vertebra, par) {
      const escala = 1 - par * 0.07;
      [-1, 1].forEach(function (lado) {
        patas.push(new Pata(vertebra, lado, escala, par));
      });
    });
    // Vizinhas: a do outro lado no mesmo par e as do mesmo lado nos pares ao lado.
    patas.forEach(function (pata) {
      pata.vizinhas = patas.filter(function (outra) {
        if (outra === pata) return false;
        const mesmoPar = outra.par === pata.par;
        const parAoLado = Math.abs(outra.par - pata.par) === 1 && outra.lado === pata.lado;
        return mesmoPar || parAoLado;
      });
      pata.plantar();
    });
  }

  function moverCorpo() {
    const seguindo = ponteiro.ativo && performance.now() - ponteiro.ultimoMovimento < ESPERA_OCIOSO;
    let alvoX;
    let alvoY;
    if (seguindo) {
      alvoX = ponteiro.x;
      alvoY = ponteiro.y;
    } else {
      // Passeio: um oito largo pela tela.
      const t = tempo * 0.25;
      alvoX = largura / 2 + Math.sin(t) * largura * 0.32;
      alvoY = altura / 2 + Math.sin(t * 2) * altura * 0.25;
    }

    const lider = coluna[0];
    const dx = alvoX - lider.x;
    const dy = alvoY - lider.y;
    const distancia = Math.hypot(dx, dy);

    // Vira no máximo um pouco por quadro: é isso que faz as curvas.
    const giro = reduzido ? 0.04 : 0.07;
    cabeca.angulo += limitar(diferencaAngulo(Math.atan2(dy, dx), cabeca.angulo), -giro, giro);

    const velocidadeAlvo = distancia < 25 ? 0 : limitar(distancia * 0.03, 0, reduzido ? 2.5 : 4.5);
    cabeca.velocidade += (velocidadeAlvo - cabeca.velocidade) * 0.08;

    lider.x += Math.cos(cabeca.angulo) * cabeca.velocidade;
    lider.y += Math.sin(cabeca.angulo) * cabeca.velocidade;

    // Cada vértebra é puxada pela da frente, sempre à mesma distância.
    for (let i = 1; i < VERTEBRAS; i++) {
      const frente = coluna[i - 1];
      const atual = coluna[i];
      const ax = atual.x - frente.x;
      const ay = atual.y - frente.y;
      const d = Math.hypot(ax, ay) || 1;
      atual.x = frente.x + (ax / d) * comprimento(i - 1);
      atual.y = frente.y + (ay / d) * comprimento(i - 1);
    }
  }

  // ---------------------------------------------------------------------------
  // Patas
  // ---------------------------------------------------------------------------

  class Pata {
    constructor(vertebra, lado, escala, par) {
      this.vertebra = vertebra;
      this.lado = lado;
      this.par = par;
      this.coxa = 46 * escala;
      this.canela = 46 * escala;
      this.garra = 9 * escala;
      this.pe = { x: 0, y: 0 };
      this.passo = null; // { de, para, progresso } enquanto o pé está no ar
      this.vizinhas = [];
    }

    ombro() {
      const e = eixos(this.vertebra);
      const p = coluna[this.vertebra];
      const w = larguraCostela(this.vertebra) * 0.5;
      return { x: p.x + e.nx * w * this.lado, y: p.y + e.ny * w * this.lado };
    }

    // Onde o pé gostaria de estar: para fora do corpo e um pouco à frente.
    descanso(adiantar) {
      const e = eixos(this.vertebra);
      const o = this.ombro();
      const alcance = (this.coxa + this.canela) * 0.72;
      const frente = (this.coxa + this.canela) * (0.2 + adiantar);
      return {
        x: o.x + e.nx * alcance * this.lado + e.tx * frente,
        y: o.y + e.ny * alcance * this.lado + e.ty * frente,
      };
    }

    plantar() {
      const alvo = this.descanso(0);
      this.pe.x = alvo.x;
      this.pe.y = alvo.y;
    }

    noAr() {
      return this.passo !== null;
    }

    atualizar() {
      if (this.passo) {
        this.passo.progresso = Math.min(1, this.passo.progresso + 0.12);
        const t = suavizar(this.passo.progresso);
        this.pe.x = this.passo.de.x + (this.passo.para.x - this.passo.de.x) * t;
        this.pe.y = this.passo.de.y + (this.passo.para.y - this.passo.de.y) * t;
        if (this.passo.progresso >= 1) this.passo = null;
        return;
      }

      const alvo = this.descanso(0);
      const longe = Math.hypot(alvo.x - this.pe.x, alvo.y - this.pe.y);
      const limite = (this.coxa + this.canela) * 0.45;
      const vizinhaNoAr = this.vizinhas.some(function (v) { return v.noAr(); });

      if (longe > limite && !vizinhaNoAr) {
        // O passo cai um pouco à frente, para o pé durar mais tempo plantado.
        this.passo = { de: { x: this.pe.x, y: this.pe.y }, para: this.descanso(0.25), progresso: 0 };
      }
    }

    desenhar() {
      const o = this.ombro();
      let dx = this.pe.x - o.x;
      let dy = this.pe.y - o.y;
      const total = this.coxa + this.canela;
      let d = Math.hypot(dx, dy) || 1;

      // Se o corpo correu mais que a perna, o pé é arrastado junto.
      if (d > total * 0.999) {
        this.pe.x = o.x + (dx / d) * total * 0.999;
        this.pe.y = o.y + (dy / d) * total * 0.999;
        dx = this.pe.x - o.x;
        dy = this.pe.y - o.y;
        d = total * 0.999;
      }

      // Lei dos cossenos: ângulo entre a coxa e a linha ombro → pé.
      const cosA = (this.coxa * this.coxa + d * d - this.canela * this.canela) / (2 * this.coxa * d);
      const a = Math.acos(limitar(cosA, -1, 1));
      const base = Math.atan2(dy, dx);
      const joelhoAng = base - a * this.lado;
      const joelho = {
        x: o.x + Math.cos(joelhoAng) * this.coxa,
        y: o.y + Math.sin(joelhoAng) * this.coxa,
      };

      ctx.beginPath();
      ctx.moveTo(o.x, o.y);
      ctx.lineTo(joelho.x, joelho.y);
      ctx.lineTo(this.pe.x, this.pe.y);
      ctx.stroke();

      ponto(joelho.x, joelho.y, 1.8);

      // Garras em leque na ponta, seguindo a direção da canela.
      const canelaAng = Math.atan2(this.pe.y - joelho.y, this.pe.x - joelho.x);
      const garra = this.noAr() ? this.garra * 0.7 : this.garra;
      ctx.beginPath();
      [-0.75, -0.25, 0.25, 0.75].forEach(function (abertura) {
        ctx.moveTo(this.pe.x, this.pe.y);
        ctx.lineTo(
          this.pe.x + Math.cos(canelaAng + abertura) * garra,
          this.pe.y + Math.sin(canelaAng + abertura) * garra
        );
      }, this);
      ctx.stroke();
      ponto(this.pe.x, this.pe.y, 2);
    }
  }

  // ---------------------------------------------------------------------------
  // Desenho
  // ---------------------------------------------------------------------------

  function ponto(x, y, raio) {
    ctx.beginPath();
    ctx.arc(x, y, raio, 0, Math.PI * 2);
    ctx.fill();
  }

  function desenharEsqueleto() {
    // Coluna
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(coluna[0].x, coluna[0].y);
    for (let i = 1; i < VERTEBRAS; i++) ctx.lineTo(coluna[i].x, coluna[i].y);
    ctx.stroke();

    // Costelas: arcos com a barriga virada para a cabeça.
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 2; i < VERTEBRAS; i++) {
      const p = coluna[i];
      const e = eixos(i);
      const w = larguraCostela(i);
      ctx.moveTo(p.x + e.nx * w, p.y + e.ny * w);
      ctx.quadraticCurveTo(
        p.x + e.tx * w * 0.6, p.y + e.ty * w * 0.6,
        p.x - e.nx * w, p.y - e.ny * w
      );
    }
    ctx.stroke();

    // Patas por cima do corpo
    ctx.lineWidth = 1.5;
    patas.forEach(function (pata) { pata.desenhar(); });
    PARES_DE_PATAS.forEach(function (i) { ponto(coluna[i].x, coluna[i].y, 2.2); });

    // Cabeça: um anel e duas pinças curtas
    const c = coluna[0];
    const e = eixos(1);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 4.5, 0, Math.PI * 2);
    [-1, 1].forEach(function (lado) {
      const bx = c.x + e.nx * 3 * lado;
      const by = c.y + e.ny * 3 * lado;
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(
        bx + e.tx * 9 + e.nx * 5 * lado, by + e.ty * 9 + e.ny * 5 * lado,
        bx + e.tx * 12 - e.nx * 1 * lado, by + e.ty * 12 - e.ny * 1 * lado
      );
    });
    ctx.stroke();
  }

  function desenhar() {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, largura, altura);

    ctx.strokeStyle = COR;
    ctx.fillStyle = COR;
    ctx.shadowColor = 'rgba(255, 255, 255, 0.35)';
    ctx.shadowBlur = 4;
    desenharEsqueleto();
    ctx.shadowBlur = 0;
  }

  function passo() {
    tempo += 1 / 60;
    moverCorpo();
    patas.forEach(function (pata) { pata.atualizar(); });
  }

  // ---------------------------------------------------------------------------
  // Laço e eventos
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
    if (!coluna.length) criarCorpo();
  }

  let ultimo = performance.now();
  let acumulado = 0;

  function quadro(agora) {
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
  canvas.addEventListener('pointerdown', moverPonteiro);
  canvas.addEventListener('pointerleave', function () {
    ponteiro.ativo = false;
  });
  window.addEventListener('resize', redimensionar);

  redimensionar();
  requestAnimationFrame(quadro);
})();
