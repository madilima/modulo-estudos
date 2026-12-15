/*
  Boca Submarina

  O fundo é o mar profundo: quase preto, com um resto de luz lá em cima,
  neve marinha caindo, alguns peixes e, de vez em quando, um par de olhos
  piscando longe no escuro.

  Ao clicar:
    1. onda     — anéis se espalham do ponto e empurram as partículas
    2. espreita — o mar escurece, a luz da isca sobe do fundo
                  tremeluzindo e dois olhos pálidos se abrem e piscam
    3. bote     — a cabeça avança para a tela com a boca escancarada:
                  presas finas e tortas, baba e uma segunda fileira de
                  dentes lá dentro
    4. morder   — a boca fecha de uma vez: a tela treme, um clarão
                  vermelho e quem estava ali vira bolha
    5. segurar  — fica fechada um instante, tremendo
    6. recuar   — afunda no escuro; os olhos são os últimos a sumir

  Os dentes, a baba e o formato da cabeça são sorteados em cada ataque,
  então nenhuma criatura sai igual à outra.
*/
(function () {
  'use strict';

  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const dica = document.querySelector('.dica');
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const QUADRO = 1000 / 60;
  const PEIXES = 14;
  const NEVE = 110;
  const RESOLUCAO_CAUSTICA = 8;
  const MAXIMO_DE_ATAQUES = 4;

  // Quando cada fase começa, em segundos desde o clique.
  const ESPREITA = 0.35;
  const BOTE = 1.25;
  const MORDER = 1.53;
  const SEGURAR = 1.62;
  const RECUAR = 1.92;
  const FIM = 3.25;

  const fundo = document.createElement('canvas');
  const vinheta = document.createElement('canvas');
  const causticas = document.createElement('canvas');
  const cctx = causticas.getContext('2d');
  let causticaDados = null;

  let largura = 0;
  let altura = 0;
  let dpr = 1;
  let escala = 1;
  let tempo = 0;
  let passos = 0;
  let tremor = 0;
  let rubor = 0;
  let proximoPeixe = 0;
  let proximaVigia = 5;

  let peixes = [];
  let bolhas = [];
  let neve = [];
  let ondas = [];
  let ataques = [];
  let vigias = [];

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

  function aleatorio(min, max) {
    return min + Math.random() * (max - min);
  }

  function limitar(valor, min, max) {
    return Math.max(min, Math.min(max, valor));
  }

  function saidaSuave(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function entradaSuave(t) {
    return t * t * t;
  }

  // Passa do ponto e volta: o bote da cabeça vindo para a tela.
  function saidaComPulo(t) {
    const c1 = 2.2;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function circulo(x, y, raio) {
    ctx.beginPath();
    ctx.arc(x, y, raio, 0, Math.PI * 2);
  }

  function brilho(x, y, raio, cor, alfa) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, raio);
    g.addColorStop(0, `rgba(${cor}, ${alfa})`);
    g.addColorStop(1, `rgba(${cor}, 0)`);
    ctx.fillStyle = g;
    circulo(x, y, raio);
    ctx.fill();
  }

  // ---------------------------------------------------------------------------
  // Neve marinha, bolhas, ondas e os olhos ao longe
  // ---------------------------------------------------------------------------

  function criarNeve() {
    neve = [];
    for (let i = 0; i < NEVE; i++) {
      neve.push({
        x: aleatorio(0, largura),
        y: aleatorio(0, altura),
        raio: aleatorio(0.4, 1.3),
        alfa: aleatorio(0.1, 0.4),
        fase: aleatorio(0, Math.PI * 2),
        vx: 0,
        vy: 0,
      });
    }
  }

  function atualizarNeve() {
    neve.forEach(function (n) {
      n.vx = (n.vx + aleatorio(-0.01, 0.01)) * 0.97;
      n.vy = (n.vy + aleatorio(-0.01, 0.01)) * 0.97;
      n.x = (n.x + n.vx + largura) % largura;
      n.y = (n.y + n.vy + 0.12 * escala + altura) % altura; // cai devagar
      n.fase += 0.03;
    });
  }

  function desenharNeve() {
    neve.forEach(function (n) {
      ctx.fillStyle = `rgba(190, 225, 235, ${n.alfa * (0.7 + 0.3 * Math.sin(n.fase))})`;
      circulo(n.x, n.y, n.raio);
      ctx.fill();
    });
  }

  // Empurra a neve para longe do ponto, como se a água se mexesse ali.
  function empurrarNeve(x, y, raio, forca) {
    neve.forEach(function (n) {
      const dx = n.x - x;
      const dy = n.y - y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < raio) {
        n.vx += (dx / d) * forca * (1 - d / raio);
        n.vy += (dy / d) * forca * (1 - d / raio);
      }
    });
  }

  function soltarBolhas(x, y, quantidade, forca) {
    for (let i = 0; i < quantidade; i++) {
      bolhas.push({
        x: x + aleatorio(-8, 8) * escala,
        y: y + aleatorio(-8, 8) * escala,
        raio: aleatorio(1.5, 5) * escala,
        vx: aleatorio(-1, 1) * forca * escala,
        vy: aleatorio(-1.2, 0.2) * forca * escala,
        fase: aleatorio(0, Math.PI * 2),
      });
    }
  }

  function atualizarBolhas() {
    if (Math.random() < 0.02) {
      bolhas.push({
        x: aleatorio(0, largura),
        y: altura + 10,
        raio: aleatorio(1, 3) * escala,
        vx: 0,
        vy: aleatorio(-0.9, -0.4) * escala,
        fase: aleatorio(0, Math.PI * 2),
      });
    }
    bolhas.forEach(function (b) {
      b.vy = Math.max(b.vy - 0.03 * escala, -2.6 * escala);
      b.vx *= 0.95;
      b.fase += 0.1;
      b.x += b.vx + Math.sin(b.fase) * 0.3;
      b.y += b.vy;
    });
    bolhas = bolhas.filter(function (b) { return b.y > -20; });
  }

  function desenharBolhas() {
    ctx.lineWidth = 1;
    bolhas.forEach(function (b) {
      ctx.strokeStyle = 'rgba(170, 215, 230, 0.4)';
      circulo(b.x, b.y, b.raio);
      ctx.stroke();
      ctx.fillStyle = 'rgba(210, 240, 250, 0.5)';
      circulo(b.x - b.raio * 0.35, b.y - b.raio * 0.35, b.raio * 0.3);
      ctx.fill();
    });
  }

  // Cada onda é um anel que cresce e apaga. "idade" negativa = ainda vai sair.
  function soltarOnda(x, y, maximo, atraso) {
    ondas.push({ x: x, y: y, maximo: maximo, idade: -atraso, duracao: 1 });
  }

  function atualizarOndas() {
    ondas.forEach(function (o) { o.idade += 1 / 60; });
    ondas = ondas.filter(function (o) { return o.idade < o.duracao; });
  }

  function desenharOndas() {
    ondas.forEach(function (o) {
      if (o.idade <= 0) return;
      const p = o.idade / o.duracao;
      const r = o.maximo * saidaSuave(p);
      const vida = 1 - p;
      // Uma linha clara e uma escura logo dentro: parece a água refratando.
      ctx.lineWidth = (1 + 2 * vida) * escala;
      ctx.strokeStyle = `rgba(160, 225, 245, ${0.3 * vida})`;
      circulo(o.x, o.y, r);
      ctx.stroke();
      ctx.strokeStyle = `rgba(0, 0, 0, ${0.4 * vida})`;
      circulo(o.x, o.y, r * 0.92);
      ctx.stroke();
    });
  }

  function atualizarVigias() {
    if (tempo > proximaVigia) {
      vigias.push({
        x: aleatorio(0.08, 0.92) * largura,
        y: aleatorio(0.45, 0.92) * altura,
        raio: aleatorio(1.2, 2.2) * escala,
        distancia: aleatorio(7, 13) * escala,
        idade: 0,
        duracao: aleatorio(2.2, 3.5),
      });
      proximaVigia = tempo + aleatorio(7, 15);
    }
    vigias.forEach(function (v) { v.idade += 1 / 60; });
    vigias = vigias.filter(function (v) { return v.idade < v.duracao; });
  }

  function desenharVigias() {
    vigias.forEach(function (v) {
      const p = v.idade / v.duracao;
      const alfa = Math.sin(Math.PI * p) * 0.7;
      const aberto = p > 0.5 && p < 0.56 ? 0.1 : 1; // uma piscada no meio
      [-1, 1].forEach(function (lado) {
        const x = v.x + lado * v.distancia / 2;
        brilho(x, v.y, v.raio * 5, '170, 255, 220', alfa * 0.25);
        ctx.fillStyle = `rgba(215, 255, 235, ${alfa})`;
        ctx.beginPath();
        ctx.ellipse(x, v.y, v.raio, v.raio * aberto, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Peixes
  // ---------------------------------------------------------------------------

  class Peixe {
    constructor(daBorda) {
      this.tamanho = aleatorio(6, 12) * escala;
      this.tom = Math.random();
      this.fase = aleatorio(0, Math.PI * 2);
      this.velocidade = aleatorio(0.5, 1.1) * escala;

      if (daBorda) {
        const daEsquerda = Math.random() < 0.5;
        this.x = daEsquerda ? -30 : largura + 30;
        this.y = aleatorio(altura * 0.15, altura * 0.9);
        this.rumo = daEsquerda ? 0 : Math.PI;
      } else {
        this.x = aleatorio(0, largura);
        this.y = aleatorio(altura * 0.1, altura * 0.92);
        this.rumo = aleatorio(0, Math.PI * 2);
      }
      this.vx = Math.cos(this.rumo) * this.velocidade;
      this.vy = Math.sin(this.rumo) * this.velocidade;
    }

    atualizar() {
      this.rumo += aleatorio(-0.05, 0.05);
      let ax = (Math.cos(this.rumo) * this.velocidade - this.vx) * 0.05;
      let ay = (Math.sin(this.rumo) * this.velocidade * 0.5 - this.vy) * 0.05;

      const margem = 60 * escala;
      if (this.x < margem) ax += 0.05;
      if (this.x > largura - margem) ax -= 0.05;
      if (this.y < altura * 0.08) ay += 0.05;
      if (this.y > altura * 0.95) ay -= 0.05;

      // Foge de qualquer criatura que ainda não mordeu.
      let medo = 0;
      ataques.forEach(function (a) {
        if (a.mordeu || a.idade < ESPREITA) return;
        const dx = this.x - a.x;
        const dy = this.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const alcance = a.raio * 2.8;
        if (d < alcance) {
          const forca = (1 - d / alcance) * 0.6;
          ax += (dx / d) * forca;
          ay += (dy / d) * forca;
          medo = Math.max(medo, 1 - d / alcance);
        }
      }, this);

      this.vx += ax;
      this.vy += ay;
      const maxima = (1.3 + medo * 4.5) * escala;
      const v = Math.hypot(this.vx, this.vy);
      if (v > maxima) {
        this.vx *= maxima / v;
        this.vy *= maxima / v;
      }
      this.x += this.vx;
      this.y += this.vy;
      if (medo > 0) this.rumo = Math.atan2(this.vy, this.vx);
      this.fase += 0.15 + v * 0.12;
    }

    desenhar() {
      const angulo = Math.atan2(this.vy, this.vx);
      const t = this.tamanho;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(angulo);
      if (Math.cos(angulo) < 0) ctx.scale(1, -1);

      ctx.fillStyle = `hsla(${195 + this.tom * 25}, 35%, ${15 + this.tom * 9}%, 0.9)`;
      const abano = Math.sin(this.fase) * t * 0.35;
      ctx.beginPath();
      ctx.moveTo(-t * 0.85, 0);
      ctx.lineTo(-t * 1.7, -t * 0.55 + abano);
      ctx.lineTo(-t * 1.7, t * 0.55 + abano);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 0, t * 1.1, t * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(130, 200, 230, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, t * 1.1, t * 0.5, 0, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.fillStyle = 'rgba(200, 240, 255, 0.7)';
      circulo(t * 0.6, -t * 0.1, t * 0.1);
      ctx.fill();
      ctx.restore();
    }
  }

  // ---------------------------------------------------------------------------
  // A criatura
  // ---------------------------------------------------------------------------

  // Uma fileira de presas: poucas enormes, o resto médio, todas tortas.
  function sortearDentes(quantidade, compridos, curtos) {
    const lista = [];
    for (let k = 0; k < quantidade; k++) {
      lista.push({
        u: limitar((k + 0.5 + aleatorio(-0.3, 0.3)) / quantidade, 0.02, 0.98),
        comprimento: Math.random() < 0.28 ? aleatorio(compridos[0], compridos[1]) : aleatorio(curtos[0], curtos[1]),
        largura: aleatorio(0.028, 0.048),
        torto: aleatorio(-0.3, 0.3),
        curva: aleatorio(-0.07, 0.07),
      });
    }
    return lista;
  }

  class Ataque {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.raio = 100 * escala * aleatorio(0.9, 1.12);
      this.inclinacao = aleatorio(-0.1, 0.1);
      this.semente = aleatorio(0, 100);
      this.formas = [aleatorio(0, 6), aleatorio(0, 6)];
      this.idade = 0;
      this.mordeu = false;
      this.dentes = {
        cima: sortearDentes(15, [0.42, 0.62], [0.12, 0.3]),
        baixo: sortearDentes(12, [0.38, 0.56], [0.1, 0.26]),
        dentroCima: sortearDentes(10, [0.16, 0.22], [0.08, 0.14]),
        dentroBaixo: sortearDentes(9, [0.14, 0.2], [0.07, 0.12]),
      };
      this.baba = [aleatorio(0.15, 0.3), aleatorio(0.4, 0.55), aleatorio(0.65, 0.85)];
      // Manchas e cicatrizes na metade de cima da cabeça.
      this.manchas = [];
      for (let k = 0; k < 9; k++) {
        this.manchas.push({
          angulo: Math.PI * aleatorio(1.08, 1.92),
          distancia: aleatorio(0.35, 0.9),
          raio: aleatorio(0.05, 0.13),
        });
      }
      this.cicatrizes = [];
      for (let k = 0; k < 3; k++) {
        this.cicatrizes.push({ x: aleatorio(-1.1, 1.1), y: aleatorio(-1.1, -0.35), tamanho: aleatorio(0.15, 0.35), angulo: aleatorio(-0.6, 0.6) });
      }
    }

    // Tudo o que muda com o tempo, numa fase só: tamanho, abertura da boca,
    // transparência do corpo, abertura e brilho dos olhos, luz da isca...
    estado() {
      const t = this.idade;
      const e = {
        sombra: 0, tamanho: 0.5, abertura: 0, corpo: 0, olhos: 0, olhosAlfa: 0,
        luz: 0, desce: 0.6, escuro: 0, tremer: false,
      };

      if (t < ESPREITA) return e;

      if (t < BOTE) {
        const p = (t - ESPREITA) / (BOTE - ESPREITA);
        e.sombra = saidaSuave(p);
        e.escuro = saidaSuave(p);
        e.tamanho = 0.5 + 0.08 * p;
        e.corpo = 0.3 * saidaSuave(p);
        e.desce = 0.6 - 0.25 * p;
        e.luz = Math.min(1, p * 1.6);
        // Os olhos abrem no meio da espreita e piscam uma vez antes do bote.
        if (p > 0.45) {
          e.olhosAlfa = 1;
          if (p < 0.6) e.olhos = (p - 0.45) / 0.15;
          else if (p > 0.8 && p < 0.88) e.olhos = 1 - Math.sin(Math.PI * (p - 0.8) / 0.08);
          else e.olhos = 1;
        }
        return e;
      }

      e.sombra = 1;
      e.escuro = 1;
      e.olhos = 1;
      e.olhosAlfa = 1;
      e.luz = 1;

      if (t < MORDER) {
        const p = (t - BOTE) / (MORDER - BOTE);
        e.tamanho = 0.58 + 0.62 * saidaComPulo(p);
        e.corpo = 0.3 + 0.7 * saidaSuave(p);
        e.abertura = saidaSuave(Math.min(1, p * 1.3));
        e.desce = 0.35 * (1 - saidaSuave(p));
        return e;
      }

      e.desce = 0;
      e.corpo = 1;

      if (t < SEGURAR) {
        const p = (t - MORDER) / (SEGURAR - MORDER);
        e.tamanho = 1.2 + 0.05 * p;
        e.abertura = 1 - entradaSuave(p);
        return e;
      }

      if (t < RECUAR) {
        const p = (t - SEGURAR) / (RECUAR - SEGURAR);
        e.tamanho = 1.25 - 0.05 * p;
        e.tremer = !reduzido;
        return e;
      }

      // Recuando: o corpo some primeiro, os olhos ficam mais um pouco.
      const p = Math.min(1, (t - RECUAR) / (FIM - RECUAR));
      const q = saidaSuave(p);
      e.sombra = 1 - q;
      e.escuro = 1 - q;
      e.tamanho = 1.2 - 0.7 * q;
      e.corpo = Math.max(0, 1 - p * 1.6);
      e.desce = 0.7 * q;
      e.olhosAlfa = 1 - limitar((p - 0.4) / 0.6, 0, 1);
      e.luz = Math.max(0, 1 - p * 1.3);
      return e;
    }

    atualizar() {
      this.idade += 1 / 60;
      if (!this.mordeu && this.idade >= SEGURAR) this.morder();
    }

    morder() {
      this.mordeu = true;
      if (!reduzido) {
        tremor = 14 * escala;
        rubor = 1;
      }
      soltarOnda(this.x, this.y, this.raio * 3, 0);
      soltarBolhas(this.x, this.y, 22, 2.4);
      empurrarNeve(this.x, this.y, this.raio * 3, 4);

      peixes = peixes.filter(function (peixe) {
        const pego = Math.hypot(peixe.x - this.x, peixe.y - this.y) < this.raio * 1.1;
        if (pego) soltarBolhas(peixe.x, peixe.y, 6, 1.2);
        return !pego;
      }, this);
    }

    acabou() {
      return this.idade >= FIM;
    }

    // A luz da isca falha de vez em quando, como lâmpada morrendo.
    tremeluzir() {
      if (reduzido) return 0.85;
      const t = tempo + this.semente;
      const base = 0.75 + 0.25 * Math.sin(t * 17) * Math.sin(t * 5.3);
      const falha = Math.sin(t * 31.7) * Math.sin(t * 7.1) > 0.8 ? 0.2 : 1;
      return base * falha;
    }

    desenharSombra(e) {
      if (e.sombra <= 0) return;
      const r = this.raio * 2.4;
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r);
      g.addColorStop(0, `rgba(0, 0, 0, ${0.75 * e.sombra})`);
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      circulo(this.x, this.y, r);
      ctx.fill();
    }

    desenhar(e) {
      const R = this.raio;
      let x = this.x;
      let y = this.y + e.desce * R;
      if (e.tremer) {
        x += aleatorio(-2, 2) * escala;
        y += aleatorio(-2, 2) * escala;
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(this.inclinacao);
      ctx.scale(e.tamanho, e.tamanho);
      if (e.corpo > 0) {
        ctx.globalAlpha = e.corpo;
        this.desenharCorpo(R, e.abertura);
        ctx.globalAlpha = 1;
      }
      if (e.olhosAlfa > 0) this.desenharOlhos(R, e.abertura, e.olhos, e.olhosAlfa);
      if (e.luz > 0) this.desenharIsca(R, e.abertura, e.luz, e.corpo);
      ctx.restore();
    }

    // Tudo em volta de (0, 0), o centro da boca.
    desenharCorpo(R, abertura) {
      const meiaLargura = R * 1.1;
      const meiaAltura = R * (0.06 + 0.85 * abertura);
      const topo = R * (1.15 + 0.25 * abertura);

      // Pele iluminada só de cima, pela isca, sumindo no preto nas bordas.
      const pele = ctx.createRadialGradient(R * 0.2, -R * 1.2, 0, 0, -R * 0.3, R * 2.3);
      pele.addColorStop(0, '#34494c');
      pele.addColorStop(0.3, '#162327');
      pele.addColorStop(0.7, 'rgba(5, 10, 12, 0.95)');
      pele.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = pele;

      // Cabeça torta, nada de círculo perfeito.
      const formas = this.formas;
      ctx.beginPath();
      for (let k = 0; k <= 48; k++) {
        const a = (k / 48) * Math.PI * 2;
        const irregular = 1 + 0.07 * Math.sin(3 * a + formas[0]) + 0.04 * Math.sin(7 * a + formas[1]);
        const px = Math.cos(a) * R * 1.7 * irregular;
        const py = -R * 0.25 + Math.sin(a) * topo * irregular;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.fill();

      // Mandíbula de baixo, maior que a de cima.
      const queixoY = meiaAltura * 0.75 + R * 0.12;
      const queixoAltura = R * 0.55 + meiaAltura * 0.45;
      ctx.beginPath();
      ctx.ellipse(0, queixoY, R * 1.3, queixoAltura, 0, 0, Math.PI * 2);
      ctx.fill();

      // Manchas escuras e cicatrizes claras na pele
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      this.manchas.forEach(function (m) {
        ctx.beginPath();
        ctx.ellipse(
          Math.cos(m.angulo) * R * 1.5 * m.distancia,
          -R * 0.25 + Math.sin(m.angulo) * topo * m.distancia,
          R * m.raio * 1.4, R * m.raio, m.angulo, 0, Math.PI * 2
        );
        ctx.fill();
      });
      ctx.strokeStyle = 'rgba(160, 190, 185, 0.18)';
      ctx.lineWidth = R * 0.012;
      this.cicatrizes.forEach(function (c) {
        const dx = Math.cos(c.angulo) * c.tamanho * R;
        const dy = Math.sin(c.angulo) * c.tamanho * R;
        ctx.beginPath();
        ctx.moveTo(c.x * R - dx, c.y * R - dy);
        ctx.quadraticCurveTo(c.x * R, c.y * R + R * 0.04, c.x * R + dx, c.y * R + dy);
        ctx.stroke();
      });

      // Rugas em cima dos olhos
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.lineWidth = R * 0.018;
      [-1, 1].forEach(function (lado) {
        [0, 1].forEach(function (k) {
          ctx.beginPath();
          ctx.ellipse(lado * R * (0.95 - k * 0.08), -R * (0.75 + k * 0.14 + abertura * 0.15),
            R * (0.3 + k * 0.08), R * 0.12, lado * 0.15, Math.PI * 1.1, Math.PI * 1.9);
          ctx.stroke();
        });
      });

      // Pontinhos de luz fraca ao longo do queixo
      for (let k = 0; k < 7; k++) {
        const a = Math.PI * (0.15 + k * 0.117);
        const pulso = 0.25 + 0.2 * Math.sin(tempo * 3 + k);
        ctx.fillStyle = `rgba(120, 255, 220, ${pulso})`;
        circulo(Math.cos(a) * R * 1.12, queixoY + Math.sin(a) * queixoAltura * 0.82, R * 0.018);
        ctx.fill();
      }

      // Garganta: um poço preto com a beirada vermelho-escura.
      const garganta = ctx.createRadialGradient(0, 0, 0, 0, 0, meiaLargura);
      garganta.addColorStop(0, '#000000');
      garganta.addColorStop(0.6, '#050001');
      garganta.addColorStop(0.85, '#2a050c');
      garganta.addColorStop(1, '#4a0b16');
      ctx.fillStyle = garganta;
      ctx.beginPath();
      ctx.ellipse(0, 0, meiaLargura, meiaAltura, 0, 0, Math.PI * 2);
      ctx.fill();

      // Segunda fileira de dentes, lá no fundo (recortada pela boca).
      ctx.save();
      ctx.clip();
      desenharFileira(this.dentes.dentroBaixo, R, meiaLargura * 0.78, meiaAltura * 0.7, 1, 'rgba(120, 110, 95, 0.55)');
      desenharFileira(this.dentes.dentroCima, R, meiaLargura * 0.78, meiaAltura * 0.7, -1, 'rgba(120, 110, 95, 0.55)');
      ctx.restore();

      // Baba esticando entre as mandíbulas enquanto a boca abre.
      if (abertura > 0.08) {
        ctx.strokeStyle = `rgba(200, 215, 205, ${0.45 * (1 - abertura * abertura)})`;
        ctx.lineWidth = R * 0.012 * (1 - abertura * 0.6);
        this.baba.forEach(function (u, k) {
          const bx = (u * 2 - 1) * meiaLargura * 0.75;
          const borda = Math.sqrt(Math.max(0, 1 - Math.pow(bx / meiaLargura, 2))) * meiaAltura;
          ctx.beginPath();
          ctx.moveTo(bx, -borda);
          ctx.quadraticCurveTo(bx + (k - 1) * R * 0.06, meiaAltura * 0.25, bx + R * 0.02, borda);
          ctx.stroke();
        });
      }

      // Gengiva
      ctx.strokeStyle = '#1a0408';
      ctx.lineWidth = R * 0.06;
      ctx.beginPath();
      ctx.ellipse(0, 0, meiaLargura, meiaAltura, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Presas por cima de tudo: fechada, elas se cruzam como uma grade.
      desenharFileira(this.dentes.baixo, R, meiaLargura, meiaAltura, 1, 'rgba(226, 219, 192, 0.93)');
      desenharFileira(this.dentes.cima, R, meiaLargura, meiaAltura, -1, 'rgba(226, 219, 192, 0.93)');
    }

    desenharOlhos(R, abertura, aberto, alfa) {
      [-1, 1].forEach(function (lado) {
        const r = R * 0.075 * (lado < 0 ? 1 : 0.82); // um olho menor que o outro
        const ex = lado * R;
        const ey = -R * (0.62 + 0.15 * abertura);

        ctx.globalCompositeOperation = 'lighter';
        brilho(ex, ey, r * 7, '170, 255, 220', 0.35 * aberto * alfa);
        ctx.globalCompositeOperation = 'source-over';

        // Olho leitoso, sem pupila: não dá para saber para onde ele olha.
        ctx.globalAlpha = alfa;
        const olho = ctx.createRadialGradient(ex, ey, 0, ex, ey, r);
        olho.addColorStop(0, '#ffffff');
        olho.addColorStop(0.6, '#d2f7e6');
        olho.addColorStop(1, 'rgba(140, 220, 190, 0.85)');
        ctx.fillStyle = olho;
        ctx.beginPath();
        ctx.ellipse(ex, ey, r, r * Math.max(0.06, aberto), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    }

    desenharIsca(R, abertura, luz, corpo) {
      const bx = R * 0.3;
      const by = -R * (1.95 + 0.2 * abertura);

      if (corpo > 0) {
        ctx.globalAlpha = corpo;
        ctx.strokeStyle = '#1d2c30';
        ctx.lineWidth = R * 0.035;
        ctx.beginPath();
        ctx.moveTo(-R * 0.05, -R * (1.25 + 0.25 * abertura));
        ctx.quadraticCurveTo(-R * 0.1, -R * (2.1 + 0.2 * abertura), bx, by);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      const forca = luz * this.tremeluzir();
      ctx.globalCompositeOperation = 'lighter';
      brilho(bx, by, R * 0.8, '150, 255, 200', 0.4 * forca);
      brilho(bx, by, R * 0.12, '230, 255, 220', 0.95 * forca);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  // lado -1: fileira de cima, presas para baixo. lado 1: fileira de baixo.
  function desenharFileira(dentes, R, meiaLargura, meiaAltura, lado, cor) {
    ctx.fillStyle = cor;
    ctx.strokeStyle = 'rgba(40, 30, 20, 0.4)';
    ctx.lineWidth = R * 0.006;
    dentes.forEach(function (d) {
      const ang = lado < 0
        ? Math.PI + 0.15 + d.u * (Math.PI - 0.3)
        : Math.PI - 0.15 - d.u * (Math.PI - 0.3);
      const bx = Math.cos(ang) * meiaLargura;
      const by = Math.sin(ang) * meiaAltura;

      // Aponta para a outra mandíbula, um pouco para o centro e torta.
      let dx = -(bx / meiaLargura) * 0.3 + d.torto;
      let dy = -lado;
      const dl = Math.hypot(dx, dy);
      dx /= dl;
      dy /= dl;
      const px = -dy;
      const py = dx;
      const L = d.comprimento * R;
      const w = d.largura * R;
      const pontaX = bx + dx * L;
      const pontaY = by + dy * L;
      const meioX = bx + dx * L * 0.5 + px * d.curva * R;
      const meioY = by + dy * L * 0.5 + py * d.curva * R;

      ctx.beginPath();
      ctx.moveTo(bx - px * w, by - py * w);
      ctx.quadraticCurveTo(meioX - px * w * 0.4, meioY - py * w * 0.4, pontaX, pontaY);
      ctx.quadraticCurveTo(meioX + px * w * 0.4, meioY + py * w * 0.4, bx + px * w, by + py * w);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
  }

  // ---------------------------------------------------------------------------
  // Água
  // ---------------------------------------------------------------------------

  function pintarFundo() {
    fundo.width = Math.round(largura * dpr);
    fundo.height = Math.round(altura * dpr);
    const f = fundo.getContext('2d');
    f.setTransform(dpr, 0, 0, dpr, 0, 0);
    const agua = f.createLinearGradient(0, 0, 0, altura);
    agua.addColorStop(0, '#06161f');
    agua.addColorStop(0.4, '#020a11');
    agua.addColorStop(1, '#000000');
    f.fillStyle = agua;
    f.fillRect(0, 0, largura, altura);

    vinheta.width = fundo.width;
    vinheta.height = fundo.height;
    const v = vinheta.getContext('2d');
    v.setTransform(dpr, 0, 0, dpr, 0, 0);
    const borda = v.createRadialGradient(
      largura / 2, altura * 0.4, Math.min(largura, altura) * 0.25,
      largura / 2, altura * 0.4, Math.max(largura, altura) * 0.75
    );
    borda.addColorStop(0, 'rgba(0, 0, 0, 0)');
    borda.addColorStop(1, 'rgba(0, 0, 0, 0.85)');
    v.fillStyle = borda;
    v.fillRect(0, 0, largura, altura);

    causticas.width = Math.ceil(largura / RESOLUCAO_CAUSTICA);
    causticas.height = Math.ceil(altura / RESOLUCAO_CAUSTICA);
    causticaDados = cctx.createImageData(causticas.width, causticas.height);
  }

  // Três ondas de seno que se entortam umas nas outras; onde a soma passa
  // perto de zero nasce uma linha fina: a rede de luz da superfície.
  function atualizarCausticas() {
    const w = causticas.width;
    const h = causticas.height;
    const d = causticaDados.data;
    const t = tempo * (reduzido ? 0.3 : 0.7);
    const passo = RESOLUCAO_CAUSTICA / (24 * escala);
    let p = 0;
    for (let j = 0; j < h; j++) {
      const fy = j * passo;
      const forca = Math.max(0, 1 - (j / h) * 3); // só no primeiro terço
      for (let i = 0; i < w; i++) {
        const fx = i * passo;
        const a = Math.sin(fx + t * 0.9 + Math.sin(fy * 1.3 - t * 0.6) * 1.2);
        const b = Math.sin(fy * 1.1 - t * 0.7 + Math.sin(fx * 0.8 + t * 0.5) * 1.4);
        const c = Math.sin((fx + fy) * 0.7 + t * 0.4);
        const linha = Math.pow(1 - Math.abs((a + b + c) / 3), 14);
        d[p] = 170;
        d[p + 1] = 230;
        d[p + 2] = 245;
        d[p + 3] = linha * forca * 40;
        p += 4;
      }
    }
    cctx.putImageData(causticaDados, 0, 0);
  }

  // ---------------------------------------------------------------------------
  // Laço
  // ---------------------------------------------------------------------------

  function passo() {
    tempo += 1 / 60;
    passos++;

    atualizarNeve();
    atualizarBolhas();
    atualizarOndas();
    atualizarVigias();
    ataques.forEach(function (a) { a.atualizar(); });
    ataques = ataques.filter(function (a) { return !a.acabou(); });
    peixes.forEach(function (p) { p.atualizar(); });

    if (peixes.length < PEIXES && tempo > proximoPeixe) {
      peixes.push(new Peixe(true));
      proximoPeixe = tempo + aleatorio(1.5, 3);
    }

    tremor *= 0.86;
    rubor *= 0.9;
  }

  function desenhar() {
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(fundo, 0, 0, largura, altura);

    ctx.globalCompositeOperation = 'lighter';
    if (passos % 2 === 0) atualizarCausticas();
    ctx.drawImage(causticas, 0, 0, largura, altura);
    ctx.globalCompositeOperation = 'source-over';

    const estados = ataques.map(function (a) { return a.estado(); });
    const escuro = estados.reduce(function (m, e) { return Math.max(m, e.escuro); }, 0);

    ctx.save();
    if (tremor > 0.3) ctx.translate(aleatorio(-tremor, tremor), aleatorio(-tremor, tremor));

    desenharNeve();
    desenharVigias();
    peixes.forEach(function (p) { p.desenhar(); });

    // Quando a criatura chega, o resto do mar apaga.
    if (escuro > 0) {
      ctx.fillStyle = `rgba(0, 0, 0, ${0.6 * escuro})`;
      ctx.fillRect(-50, -50, largura + 100, altura + 100);
    }

    desenharOndas();
    ataques.forEach(function (a, i) { a.desenharSombra(estados[i]); });
    ataques.forEach(function (a, i) { a.desenhar(estados[i]); });
    desenharBolhas();
    ctx.restore();

    if (rubor > 0.02) {
      ctx.fillStyle = `rgba(90, 0, 8, ${0.28 * rubor})`;
      ctx.fillRect(0, 0, largura, altura);
    }
    ctx.drawImage(vinheta, 0, 0, largura, altura);
  }

  function redimensionar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    escala = Math.max(0.6, Math.min(1.3, Math.min(largura, altura) / 800));
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.imageSmoothingEnabled = true;
    pintarFundo();
    atualizarCausticas();
    criarNeve();
    if (!peixes.length) {
      for (let i = 0; i < PEIXES; i++) peixes.push(new Peixe(false));
    }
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

  canvas.addEventListener('pointerdown', function (evento) {
    if (ataques.length >= MAXIMO_DE_ATAQUES) return;
    const x = evento.clientX;
    const y = evento.clientY;
    // A onda pequena primeiro; a criatura vem logo atrás.
    soltarOnda(x, y, 110 * escala, 0);
    soltarOnda(x, y, 110 * escala, 0.13);
    soltarOnda(x, y, 110 * escala, 0.26);
    empurrarNeve(x, y, 150 * escala, 1.5);
    ataques.push(new Ataque(x, y));
    dica.classList.add('sumiu');
  });
  window.addEventListener('resize', redimensionar);

  redimensionar();
  requestAnimationFrame(quadro);
})();
