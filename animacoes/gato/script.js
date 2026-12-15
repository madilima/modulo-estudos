/*
  Gato Interativo

  Um gato de ossos, no mesmo estilo do dragão, que anda atrás do mouse.

  - Coluna: uma corrente de nós da cabeça à ponta da cauda. A cabeça vira
    aos poucos (gato não anda de lado) e cada nó segue o da frente.
  - Cauda: além de seguir o corpo, ela balança numa onda que vai da base
    até a ponta. Parado, o gato abana a cauda devagar e mais aberto.
  - Patas: quatro, cada uma com dois ossos resolvidos por cinemática
    inversa. Andam em trote: a dianteira de um lado pisa junto com a
    traseira do outro.
  - Cabeça: olha para o mouse mesmo com o corpo parado.

  Tudo é desenhado no sistema da vértebra: "t" aponta para a cabeça e "n"
  para o lado, igual no dragão.

  Sem mouse (ou parado por alguns segundos) o gato passeia sozinho.
*/
(function () {
  'use strict';

  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const fundo = document.createElement('canvas');
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CORPO = 12;   // nós da cabeça até o quadril
  const CAUDA = 22;
  const NOS = CORPO + CAUDA;
  const OMBRO = 2;
  const QUADRIL = 10;
  const ESPERA_OCIOSO = 3000;
  const QUADRO = 1000 / 60;

  const COR_OSSO = '#78d3c1';
  const COR_COLUNA = '#66c6b3';
  const COR_CABECA = '#e3fff7';
  const COR_ESCURA = '#1f5a55';

  let largura = 0;
  let altura = 0;
  let dpr = 1;
  let escala = 1;
  let tempo = 0;
  let coluna = []; // onde os nós estão de verdade
  let pontos = []; // onde são desenhados (a cauda com o balanço)
  let patas = [];

  const ponteiro = { x: 0, y: 0, ativo: false, ultimoMovimento: 0 };
  const gato = { angulo: 0, velocidade: 0, olhar: 0, parado: true, cauda: 0, fase: 0 };

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

  function limitar(valor, min, max) {
    return Math.max(min, Math.min(max, valor));
  }

  function diferencaAngulo(a, b) {
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function suavizar(t) {
    return t * t * (3 - 2 * t);
  }

  // "t" aponta para a cabeça, "n" é a perpendicular (para um dos lados).
  function eixos(lista, i) {
    const a = lista[Math.max(0, i - 1)];
    const b = lista[Math.max(1, i)];
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const d = Math.hypot(dx, dy) || 1;
    return { tx: dx / d, ty: dy / d, nx: -dy / d, ny: dx / d };
  }

  function eixosDoAngulo(angulo) {
    const c = Math.cos(angulo);
    const s = Math.sin(angulo);
    return { tx: c, ty: s, nx: -s, ny: c };
  }

  // Ponto escrito no sistema da vértebra: "frente" passos em t, "lado" em n.
  function local(p, e, frente, lado) {
    return {
      x: p.x + e.tx * frente + e.nx * lado,
      y: p.y + e.ty * frente + e.ny * lado,
    };
  }

  function bolinha(p, raio) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, raio, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------------------------------------------------------------------------
  // Corpo
  // ---------------------------------------------------------------------------

  function espacamento(i) {
    if (i < CORPO) return 9 * escala;
    return (7 - 3 * (i - CORPO) / CAUDA) * escala;
  }

  // Meia largura do corpo em cada nó: pescoço fino, costelas largas no meio,
  // quadril e uma cauda que afina até a ponta.
  function larguraTronco(i) {
    if (i <= 1) return 6 * escala;
    if (i < QUADRIL) {
      const t = (i - 2) / (QUADRIL - 2);
      return (11 + 9 * Math.sin(Math.PI * Math.min(1, t * 1.15))) * escala;
    }
    if (i < CORPO) return 12 * escala;
    return (3 - 2 * (i - CORPO) / CAUDA) * escala;
  }

  function criarCorpo() {
    coluna = [];
    let x = largura / 2;
    for (let i = 0; i < NOS; i++) {
      coluna.push({ x: x, y: altura / 2 });
      x -= espacamento(i);
    }
    pontos = coluna.map(function (p) { return { x: p.x, y: p.y }; });
    gato.angulo = 0;

    patas = [
      new Pata(OMBRO, -1, true),
      new Pata(OMBRO, 1, true),
      new Pata(QUADRIL, -1, false),
      new Pata(QUADRIL, 1, false),
    ];
    // Trote: só pode pisar quem não tem pata do outro grupo no ar.
    patas.forEach(function (pata) {
      pata.vizinhas = patas.filter(function (outra) { return outra.grupo !== pata.grupo; });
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
      // Passeio: um oito largo pela tela, devagar.
      const t = tempo * (reduzido ? 0.1 : 0.18);
      alvoX = largura / 2 + Math.sin(t) * largura * 0.3;
      alvoY = altura / 2 + Math.sin(t * 2) * altura * 0.22;
    }

    const cabeca = coluna[0];
    const dx = alvoX - cabeca.x;
    const dy = alvoY - cabeca.y;
    const distancia = Math.hypot(dx, dy);
    const direcao = Math.atan2(dy, dx);
    const perto = 45 * escala;

    // Só vira de verdade andando; parado ele gira bem devagar.
    const giro = (reduzido ? 0.05 : 0.09) * Math.max(0.35, Math.min(1, gato.velocidade / 2));
    gato.angulo += limitar(diferencaAngulo(direcao, gato.angulo), -giro, giro);

    const maxima = (reduzido ? 2 : 3.4) * escala;
    const velocidadeAlvo = distancia < perto ? 0 : limitar((distancia - perto) * 0.03, 0, maxima);
    gato.velocidade += (velocidadeAlvo - gato.velocidade) * 0.06;
    gato.parado = gato.velocidade < 0.2;

    cabeca.x += Math.cos(gato.angulo) * gato.velocidade;
    cabeca.y += Math.sin(gato.angulo) * gato.velocidade;

    for (let i = 1; i < NOS; i++) {
      const frente = coluna[i - 1];
      const atual = coluna[i];
      const ax = atual.x - frente.x;
      const ay = atual.y - frente.y;
      const d = Math.hypot(ax, ay) || 1;
      atual.x = frente.x + (ax / d) * espacamento(i - 1);
      atual.y = frente.y + (ay / d) * espacamento(i - 1);
    }

    // A cabeça vira para o mouse, até um limite, mesmo com o corpo parado.
    const olharAlvo = distancia < 8 ? 0 : limitar(diferencaAngulo(direcao, gato.angulo), -0.7, 0.7);
    gato.olhar += (olharAlvo - gato.olhar) * 0.08;
  }

  // A cauda segue o corpo e ainda balança numa onda da base até a ponta.
  function balancarCauda() {
    const ritmo = gato.parado ? 1.6 : 3.2;
    const amplitude = (gato.parado ? 26 : 10) * escala * (reduzido ? 0.4 : 1);
    gato.fase += ritmo / 60;
    gato.cauda += (amplitude - gato.cauda) * 0.03;

    for (let i = 0; i < NOS; i++) {
      if (i < CORPO) {
        pontos[i].x = coluna[i].x;
        pontos[i].y = coluna[i].y;
        continue;
      }
      const u = (i - CORPO + 1) / CAUDA;
      const desvio = Math.sin(gato.fase - u * 3.4) * gato.cauda * Math.pow(u, 1.5);
      const p = local(coluna[i], eixos(coluna, i), 0, desvio);
      pontos[i].x = p.x;
      pontos[i].y = p.y;
    }
  }

  // ---------------------------------------------------------------------------
  // Patas
  // ---------------------------------------------------------------------------

  class Pata {
    constructor(no, lado, dianteira) {
      this.no = no;
      this.lado = lado;
      this.dianteira = dianteira;
      this.grupo = (dianteira ? lado : -lado) > 0 ? 'a' : 'b';
      this.coxa = (dianteira ? 24 : 28) * escala;
      this.canela = (dianteira ? 22 : 24) * escala;
      this.pe = { x: 0, y: 0 };
      this.passo = null;
      this.vizinhas = [];
    }

    ombro() {
      const e = eixos(coluna, this.no);
      return local(coluna[this.no], e, 0, this.lado * larguraTronco(this.no) * 0.75);
    }

    // Onde a pata gostaria de pisar: um pouco para fora e para a frente.
    descanso(adiantar) {
      const e = eixos(coluna, this.no);
      const total = this.coxa + this.canela;
      const frente = total * ((this.dianteira ? 0.18 : 0.05) + adiantar);
      return local(this.ombro(), e, frente, this.lado * total * 0.42);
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
        this.passo.progresso = Math.min(1, this.passo.progresso + 0.14);
        const t = suavizar(this.passo.progresso);
        this.pe.x = this.passo.de.x + (this.passo.para.x - this.passo.de.x) * t;
        this.pe.y = this.passo.de.y + (this.passo.para.y - this.passo.de.y) * t;
        if (this.passo.progresso >= 1) this.passo = null;
        return;
      }

      const total = this.coxa + this.canela;
      const alvo = this.descanso(0);
      const longe = Math.hypot(alvo.x - this.pe.x, alvo.y - this.pe.y);
      // Parado, ele ajeita as patas até ficarem certinhas embaixo do corpo.
      const limite = total * (gato.parado ? 0.1 : 0.38);
      const outraNoAr = this.vizinhas.some(function (v) { return v.noAr(); });

      if (longe > limite && !outraNoAr) {
        const adiantar = gato.parado ? 0 : 0.22;
        this.passo = { de: { x: this.pe.x, y: this.pe.y }, para: this.descanso(adiantar), progresso: 0 };
      }
    }

    desenhar() {
      const o = this.ombro();
      const e = eixos(coluna, this.no);
      const total = this.coxa + this.canela;
      let dx = this.pe.x - o.x;
      let dy = this.pe.y - o.y;
      let d = Math.hypot(dx, dy) || 1;

      if (d > total * 0.999) {
        this.pe.x = o.x + (dx / d) * total * 0.999;
        this.pe.y = o.y + (dy / d) * total * 0.999;
        dx = this.pe.x - o.x;
        dy = this.pe.y - o.y;
        d = total * 0.999;
      }

      // Lei dos cossenos dá dois joelhos possíveis; o cotovelo da frente
      // aponta para trás e o joelho de trás aponta para a frente.
      const cosA = (this.coxa * this.coxa + d * d - this.canela * this.canela) / (2 * this.coxa * d);
      const a = Math.acos(limitar(cosA, -1, 1));
      const base = Math.atan2(dy, dx);
      const sentido = this.dianteira ? -1 : 1;
      const opcoes = [base + a, base - a].map(function (ang) {
        return { x: o.x + Math.cos(ang) * this.coxa, y: o.y + Math.sin(ang) * this.coxa };
      }, this);
      const joelho = opcoes.reduce(function (melhor, j) {
        const nota = ((j.x - o.x) * e.tx + (j.y - o.y) * e.ty) * sentido;
        const notaMelhor = ((melhor.x - o.x) * e.tx + (melhor.y - o.y) * e.ty) * sentido;
        return nota > notaMelhor ? j : melhor;
      });

      ctx.strokeStyle = COR_OSSO;
      ctx.lineWidth = 3.2 * escala;
      ctx.beginPath();
      ctx.moveTo(o.x, o.y);
      ctx.lineTo(joelho.x, joelho.y);
      ctx.lineTo(this.pe.x, this.pe.y);
      ctx.stroke();

      ctx.fillStyle = COR_OSSO;
      bolinha(joelho, 3 * escala);

      // Patinha: uma almofada e quatro dedinhos virados para a frente.
      const tamanho = this.noAr() ? 0.85 : 1;
      ctx.fillStyle = '#bff3e7';
      bolinha(this.pe, 4 * escala * tamanho);
      [-1.5, -0.5, 0.5, 1.5].forEach(function (k) {
        const dedo = local(this.pe, e, (5.5 - Math.abs(k)) * escala * tamanho, k * 2.8 * escala * tamanho);
        bolinha(dedo, 1.7 * escala * tamanho);
      }, this);
    }
  }

  // ---------------------------------------------------------------------------
  // Desenho
  // ---------------------------------------------------------------------------

  // Folha: forma de osso chato entre dois pontos, inchada para o lado de "bojo".
  function folha(de, para, bojo1, bojo2) {
    ctx.beginPath();
    ctx.moveTo(de.x, de.y);
    ctx.quadraticCurveTo(bojo1.x, bojo1.y, para.x, para.y);
    ctx.quadraticCurveTo(bojo2.x, bojo2.y, de.x, de.y);
    ctx.fill();
  }

  function desenharCauda() {
    ctx.strokeStyle = COR_COLUNA;
    for (let i = CORPO; i < NOS; i++) {
      ctx.lineWidth = Math.max(1.2, larguraTronco(i) * 0.9);
      ctx.beginPath();
      ctx.moveTo(pontos[i - 1].x, pontos[i - 1].y);
      ctx.lineTo(pontos[i].x, pontos[i].y);
      ctx.stroke();
    }

    // Vertebrinhas: dois espinhos curtos para trás, como no dragão.
    ctx.fillStyle = COR_COLUNA;
    ctx.beginPath();
    for (let i = CORPO; i < NOS; i += 1) {
      const p = pontos[i];
      const e = eixos(pontos, i);
      const w = larguraTronco(i) * 1.6;
      [-1, 1].forEach(function (lado) {
        const a = local(p, e, w * 0.35, 0);
        const b = local(p, e, -w * 0.7, lado * w);
        const c = local(p, e, -w * 0.3, lado * w * 0.15);
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.closePath();
      });
    }
    ctx.fill();
  }

  function desenharTronco() {
    // Coluna do pescoço até o quadril
    ctx.strokeStyle = COR_COLUNA;
    ctx.lineWidth = 4 * escala;
    ctx.beginPath();
    ctx.moveTo(pontos[0].x, pontos[0].y);
    for (let i = 1; i < CORPO; i++) ctx.lineTo(pontos[i].x, pontos[i].y);
    ctx.stroke();

    // Costelas: arcos com a barriga virada para a cabeça.
    ctx.strokeStyle = COR_OSSO;
    ctx.lineWidth = 2.6 * escala;
    ctx.beginPath();
    for (let i = OMBRO + 1; i < QUADRIL; i++) {
      const p = pontos[i];
      const e = eixos(pontos, i);
      const w = larguraTronco(i);
      const lado1 = local(p, e, -w * 0.25, w);
      const meio = local(p, e, w * 0.55, 0);
      const lado2 = local(p, e, -w * 0.25, -w);
      ctx.moveTo(lado1.x, lado1.y);
      ctx.quadraticCurveTo(meio.x, meio.y, lado2.x, lado2.y);
    }
    ctx.stroke();

    ctx.fillStyle = COR_OSSO;
    [-1, 1].forEach(function (lado) {
      // Escápulas, nos ombros
      const o = pontos[OMBRO];
      const eo = eixos(pontos, OMBRO);
      const s = escala;
      folha(
        local(o, eo, 7 * s, lado * 2 * s),
        local(o, eo, -9 * s, lado * 13 * s),
        local(o, eo, 2 * s, lado * 14 * s),
        local(o, eo, -4 * s, lado * 4 * s)
      );

      // Bacia, no quadril
      const q = pontos[QUADRIL];
      const eq = eixos(pontos, QUADRIL);
      folha(
        local(q, eq, 6 * s, lado * 2 * s),
        local(q, eq, -14 * s, lado * 5 * s),
        local(q, eq, 0, lado * 18 * s),
        local(q, eq, -8 * s, lado * 2 * s)
      );
    });
  }

  function desenharCabeca() {
    const p = pontos[0];
    const e = eixosDoAngulo(gato.angulo + gato.olhar);
    const h = 15 * escala;

    ctx.fillStyle = COR_CABECA;
    ctx.shadowColor = 'rgba(160, 255, 230, 0.9)';
    ctx.shadowBlur = 18;

    // Orelhas, para trás e para fora
    [-1, 1].forEach(function (lado) {
      const a = local(p, e, -h * 0.3, lado * h * 0.95);
      const b = local(p, e, -h * 0.85, lado * h * 0.3);
      const ponta = local(p, e, -h * 1.4, lado * h * 1.15);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(ponta.x, ponta.y);
      ctx.lineTo(b.x, b.y);
      ctx.closePath();
      ctx.fill();
    });

    // Rosto: largo nas bochechas, focinho estreito na frente
    const focinho = local(p, e, h * 1.15, 0);
    ctx.beginPath();
    ctx.moveTo(focinho.x, focinho.y);
    [1, -1].forEach(function (lado) {
      const c1 = local(p, e, h * 1.05, lado * h * 0.75);
      const bochecha = local(p, e, h * 0.1, lado * h);
      const c2 = local(p, e, -h * 0.9, lado * h * 0.95);
      const nuca = local(p, e, -h * 0.95, 0);
      if (lado === 1) {
        ctx.quadraticCurveTo(c1.x, c1.y, bochecha.x, bochecha.y);
        ctx.quadraticCurveTo(c2.x, c2.y, nuca.x, nuca.y);
      } else {
        ctx.quadraticCurveTo(c2.x, c2.y, bochecha.x, bochecha.y);
        ctx.quadraticCurveTo(c1.x, c1.y, focinho.x, focinho.y);
      }
    });
    ctx.fill();
    ctx.shadowBlur = 0;

    // Olhos acesos com a pupila em fenda
    const angulo = Math.atan2(e.ty, e.tx);
    [-1, 1].forEach(function (lado) {
      const olho = local(p, e, h * 0.3, lado * h * 0.42);
      ctx.fillStyle = COR_ESCURA;
      ctx.beginPath();
      ctx.ellipse(olho.x, olho.y, h * 0.26, h * 0.17, angulo + lado * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9ff7e3';
      ctx.beginPath();
      ctx.ellipse(olho.x, olho.y, h * 0.2, h * 0.11, angulo + lado * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = COR_ESCURA;
      ctx.beginPath();
      ctx.ellipse(olho.x, olho.y, h * 0.16, h * 0.035, angulo, 0, Math.PI * 2);
      ctx.fill();
    });

    // Nariz
    const n1 = local(p, e, h * 1.02, 0);
    const n2 = local(p, e, h * 0.82, h * 0.12);
    const n3 = local(p, e, h * 0.82, -h * 0.12);
    ctx.fillStyle = COR_ESCURA;
    ctx.beginPath();
    ctx.moveTo(n1.x, n1.y);
    ctx.lineTo(n2.x, n2.y);
    ctx.lineTo(n3.x, n3.y);
    ctx.closePath();
    ctx.fill();

    // Bigodes, tremendo de leve
    ctx.strokeStyle = 'rgba(220, 255, 245, 0.75)';
    ctx.lineWidth = 1 * escala;
    ctx.beginPath();
    const tremor = reduzido ? 0 : Math.sin(tempo * 3) * 0.04;
    [-1, 1].forEach(function (lado) {
      const raiz = local(p, e, h * 0.78, lado * h * 0.32);
      [0.35, 0.1, -0.15].forEach(function (inclinacao) {
        const b = inclinacao + tremor;
        const ponta = local(raiz, e, Math.sin(b) * h * 1.5, lado * Math.cos(b) * h * 1.5);
        ctx.moveTo(raiz.x, raiz.y);
        ctx.lineTo(ponta.x, ponta.y);
      });
    });
    ctx.stroke();
  }

  function desenhar() {
    ctx.drawImage(fundo, 0, 0, largura, altura);

    // Um brilho rosado bem fraco acompanha a cabeça, como no dragão.
    const c = pontos[0];
    const brilho = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 220 * escala);
    brilho.addColorStop(0, 'rgba(255, 170, 220, 0.09)');
    brilho.addColorStop(1, 'rgba(255, 170, 220, 0)');
    ctx.fillStyle = brilho;
    ctx.fillRect(0, 0, largura, altura);

    desenharCauda();
    patas.forEach(function (pata) { pata.desenhar(); });
    desenharTronco();
    desenharCabeca();
  }

  // O céu (degradê + estrelas) é pintado uma vez por redimensionamento.
  function pintarFundo() {
    fundo.width = Math.round(largura * dpr);
    fundo.height = Math.round(altura * dpr);
    const f = fundo.getContext('2d');
    f.setTransform(dpr, 0, 0, dpr, 0, 0);

    const ceu = f.createRadialGradient(
      largura * 0.6, altura * 0.3, 0,
      largura * 0.6, altura * 0.3, Math.max(largura, altura) * 0.9
    );
    ceu.addColorStop(0, '#1e3a52');
    ceu.addColorStop(0.55, '#0f2033');
    ceu.addColorStop(1, '#08111c');
    f.fillStyle = ceu;
    f.fillRect(0, 0, largura, altura);

    const estrelas = Math.round((largura * altura) / 9000);
    for (let i = 0; i < estrelas; i++) {
      f.beginPath();
      f.arc(Math.random() * largura, Math.random() * altura, Math.random() * 1.1 + 0.3, 0, Math.PI * 2);
      f.fillStyle = `rgba(200, 230, 255, ${Math.random() * 0.5 + 0.15})`;
      f.fill();
    }
  }

  function passo() {
    tempo += 1 / 60;
    moverCorpo();
    balancarCauda();
    patas.forEach(function (pata) { pata.atualizar(); });
  }

  // ---------------------------------------------------------------------------
  // Laço e eventos
  // ---------------------------------------------------------------------------

  function redimensionar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    escala = Math.max(0.75, Math.min(1.7, Math.min(largura, altura) / 480));
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    pintarFundo();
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
