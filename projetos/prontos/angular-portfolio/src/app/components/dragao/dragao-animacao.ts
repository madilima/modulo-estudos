/*
  Dragão Interativo (trazido de modulo-estudos/motion/dragao)

  Um dragão de ossos que voa atrás do mouse.

  - Coluna: uma corrente de nós. A cabeça corre atrás do mouse com
    suavização e cada nó segue o da frente a uma distância fixa, então o
    corpo desenha a curva por onde a cabeça passou.
  - Vértebras: em cada nó, dois espinhos virados para trás.
  - Asas: dois pares de leques de ossos em forma de lua crescente, presos
    em dois nós da coluna. Elas batem devagar e se fecham para trás quando
    o dragão acelera.

  Tudo é desenhado no sistema da vértebra: "t" aponta para a cabeça e "n"
  para o lado. Assim um mesmo desenho serve para qualquer posição do corpo.

  Sem mouse (ou parado por alguns segundos) o dragão voa sozinho.

  Aqui o canvas fica fixo atrás de toda a página, com fundo transparente:
  como os cards são opacos, o dragão só aparece nos vazados entre eles.
  O mouse é ouvido na janela inteira. A função devolve outra que para a
  animação e solta os eventos.
*/

interface Ponto {
  x: number;
  y: number;
}

interface Eixos {
  tx: number;
  ty: number;
  nx: number;
  ny: number;
}

interface Asa {
  no: number;
  ossos: number;
  tamanho: number;
  fase: number;
}

const NOS = 44;
const ASAS: Asa[] = [
  { no: 19, ossos: 6, tamanho: 0.82, fase: 1.4 }, // par de trás, desenhado primeiro
  { no: 7, ossos: 7, tamanho: 1, fase: 0 },
];
const ESPERA_OCIOSO = 3000;
const QUADRO = 1000 / 60;
const GRAU = Math.PI / 180;

const COR_OSSO = '#78d3c1';
const COR_COLUNA = '#66c6b3';
const COR_CABECA = '#e3fff7';

export function iniciarDragao(canvas: HTMLCanvasElement): () => void {
  const contexto = canvas.getContext('2d');
  // Sem canvas 2D (ex.: nos testes) a página segue só com a cor de fundo.
  if (!contexto) return () => {};
  const ctx: CanvasRenderingContext2D = contexto;

  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let largura = 0;
  let altura = 0;
  let dpr = 1;
  let escala = 1;
  let tempo = 0;
  let coluna: Ponto[] = [];

  const ponteiro = { x: 0, y: 0, ativo: false, ultimoMovimento: 0 };
  const voo = { velocidade: 0 };

  // ---------------------------------------------------------------------------
  // Corpo
  // ---------------------------------------------------------------------------

  function espacamento(i: number): number {
    return (13 - 6 * (i / NOS)) * escala;
  }

  // Tamanho dos espinhos: grandes perto da cabeça, pequenos na cauda.
  function larguraVertebra(i: number): number {
    return (3.5 + 10 * Math.pow(1 - i / NOS, 1.2)) * escala;
  }

  // "t" aponta para a cabeça, "n" é a perpendicular (para um dos lados).
  function eixos(i: number): Eixos {
    const a = coluna[Math.max(0, i - 1)];
    const b = coluna[Math.max(1, i)];
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const d = Math.hypot(dx, dy) || 1;
    return { tx: dx / d, ty: dy / d, nx: -dy / d, ny: dx / d };
  }

  // Ponto escrito no sistema da vértebra: "frente" passos em t, "lado" em n.
  function local(p: Ponto, e: Eixos, frente: number, lado: number): Ponto {
    return {
      x: p.x + e.tx * frente + e.nx * lado,
      y: p.y + e.ty * frente + e.ny * lado,
    };
  }

  function criarCorpo() {
    coluna = [];
    let x = largura / 2;
    for (let i = 0; i < NOS; i++) {
      coluna.push({ x: x, y: altura / 2 });
      x -= espacamento(i);
    }
  }

  function moverCorpo() {
    const seguindo = ponteiro.ativo && performance.now() - ponteiro.ultimoMovimento < ESPERA_OCIOSO;
    let alvoX: number;
    let alvoY: number;
    if (seguindo) {
      alvoX = ponteiro.x;
      alvoY = ponteiro.y;
    } else {
      // Voo sozinho: um oito largo pela tela.
      const t = tempo * (reduzido ? 0.15 : 0.3);
      alvoX = largura / 2 + Math.sin(t) * largura * 0.32;
      alvoY = altura / 2 + Math.sin(t * 2) * altura * 0.22;
    }

    const cabeca = coluna[0];
    const antesX = cabeca.x;
    const antesY = cabeca.y;
    const suavidade = seguindo ? 0.09 : 0.05;
    cabeca.x += (alvoX - cabeca.x) * suavidade;
    cabeca.y += (alvoY - cabeca.y) * suavidade;

    const velocidade = Math.hypot(cabeca.x - antesX, cabeca.y - antesY);
    voo.velocidade += (velocidade - voo.velocidade) * 0.1;

    for (let i = 1; i < NOS; i++) {
      const frente = coluna[i - 1];
      const atual = coluna[i];
      const ax = atual.x - frente.x;
      const ay = atual.y - frente.y;
      const d = Math.hypot(ax, ay) || 1;
      atual.x = frente.x + (ax / d) * espacamento(i - 1);
      atual.y = frente.y + (ay / d) * espacamento(i - 1);
    }
  }

  // ---------------------------------------------------------------------------
  // Desenho
  // ---------------------------------------------------------------------------

  // Um osso em forma de lua crescente, da base até a ponta, curvado para "q".
  function osso(base: Ponto, dx: number, dy: number, qx: number, qy: number, comprimento: number) {
    const L = comprimento;
    ctx.beginPath();
    ctx.moveTo(base.x, base.y);
    ctx.quadraticCurveTo(
      base.x + dx * L * 0.6 + qx * L * 0.42, base.y + dy * L * 0.6 + qy * L * 0.42,
      base.x + dx * L + qx * L * 0.3, base.y + dy * L + qy * L * 0.3
    );
    ctx.quadraticCurveTo(
      base.x + dx * L * 0.55 + qx * L * 0.27, base.y + dy * L * 0.55 + qy * L * 0.27,
      base.x + qx * L * 0.05, base.y + qy * L * 0.05
    );
    ctx.fill();
  }

  function desenharAsa(asa: Asa) {
    const p = coluna[asa.no];
    const e = eixos(asa.no);
    const bater = reduzido ? 0 : Math.sin(tempo * 2.6 + asa.fase);
    // Quanto mais rápido, mais as asas se fecham para trás.
    const recolher = Math.min(voo.velocidade, 20) * 1.2;

    ctx.fillStyle = COR_OSSO;
    [-1, 1].forEach(function (lado) {
      for (let k = 0; k < asa.ossos; k++) {
        const u = k / (asa.ossos - 1);
        // Ângulo medido a partir da frente (t) em direção ao lado (n).
        const angulo = (58 + u * 92 - bater * 10 + recolher * (1 - u)) * GRAU;
        const c = Math.cos(angulo);
        const s = Math.sin(angulo);
        const dx = e.tx * c + e.nx * lado * s;
        const dy = e.ty * c + e.ny * lado * s;
        // Perpendicular que puxa a ponta do osso para trás (para a cauda).
        const qx = -e.tx * s + e.nx * lado * c;
        const qy = -e.ty * s + e.ny * lado * c;
        const comprimento = (165 - 70 * u) * (1 + bater * 0.04) * asa.tamanho * escala;
        const base = local(p, e, -u * 14 * escala, lado * 3 * escala);
        osso(base, dx, dy, qx, qy, comprimento);
      }

      // O "ombro": um arco grande em volta da base do leque.
      const e2 = escala * asa.tamanho;
      const inicio = local(p, e, 14 * e2, 0);
      const fora1 = local(p, e, -10 * e2, lado * 50 * e2);
      const fim = local(p, e, -44 * e2, lado * 8 * e2);
      const fora2 = local(p, e, -10 * e2, lado * 38 * e2);
      ctx.beginPath();
      ctx.moveTo(inicio.x, inicio.y);
      ctx.quadraticCurveTo(fora1.x, fora1.y, fim.x, fim.y);
      ctx.quadraticCurveTo(fora2.x, fora2.y, inicio.x, inicio.y);
      ctx.fill();
    });
  }

  function desenharColuna() {
    ctx.strokeStyle = COR_COLUNA;
    ctx.fillStyle = COR_COLUNA;

    for (let i = 1; i < NOS; i++) {
      ctx.lineWidth = larguraVertebra(i) * 0.7;
      ctx.beginPath();
      ctx.moveTo(coluna[i - 1].x, coluna[i - 1].y);
      ctx.lineTo(coluna[i].x, coluna[i].y);
      ctx.stroke();
    }

    // Espinhos: um de cada lado, virados para trás.
    ctx.beginPath();
    for (let i = 1; i < NOS; i++) {
      const p = coluna[i];
      const e = eixos(i);
      const w = larguraVertebra(i);
      [-1, 1].forEach(function (lado) {
        const a = local(p, e, w * 0.35, 0);
        const b = local(p, e, -w * 0.8, lado * w);
        const c = local(p, e, -w * 0.3, lado * w * 0.15);
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.closePath();
      });
    }
    ctx.fill();
  }

  function desenharCabeca() {
    const p = coluna[0];
    const e = eixos(1);
    const h = 16 * escala;

    const nariz = local(p, e, h * 1.5, 0);
    ctx.beginPath();
    ctx.moveTo(nariz.x, nariz.y);
    [1, -1].forEach(function (lado) {
      const bochecha = local(p, e, -h * 0.3, lado * h * 0.8);
      const curva = local(p, e, h * 0.7, lado * h * 0.95);
      const chifre = local(p, e, -h * 1.5, lado * h * 0.65);
      const nuca = local(p, e, -h * 0.55, lado * h * 0.2);
      if (lado === 1) {
        ctx.quadraticCurveTo(curva.x, curva.y, bochecha.x, bochecha.y);
        ctx.lineTo(chifre.x, chifre.y);
        ctx.lineTo(nuca.x, nuca.y);
      } else {
        ctx.lineTo(nuca.x, nuca.y);
        ctx.lineTo(chifre.x, chifre.y);
        ctx.lineTo(bochecha.x, bochecha.y);
        ctx.quadraticCurveTo(curva.x, curva.y, nariz.x, nariz.y);
      }
    });
    ctx.closePath();

    ctx.fillStyle = COR_CABECA;
    ctx.fill();

    // Olhos
    ctx.fillStyle = '#1f5a55';
    [-1, 1].forEach(function (lado) {
      const olho = local(p, e, h * 0.25, lado * h * 0.38);
      ctx.beginPath();
      ctx.arc(olho.x, olho.y, 1.8 * escala, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function desenhar() {
    // O painel pode começar com tamanho zero (ex.: aba aberta escondida);
    // nesse caso espera o próximo redimensionamento em vez de quebrar o laço.
    if (!largura || !altura) return;
    ctx.clearRect(0, 0, largura, altura);

    ASAS.forEach(desenharAsa);
    desenharColuna();
    desenharCabeca();
  }

  function passo() {
    tempo += 1 / 60;
    moverCorpo();
  }

  // ---------------------------------------------------------------------------
  // Laço e eventos
  // ---------------------------------------------------------------------------

  function redimensionar() {
    const caixa = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = caixa.width;
    altura = caixa.height;
    escala = Math.max(0.5, Math.min(1.1, Math.min(largura, altura) / 760));
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (!coluna.length && largura && altura) criarCorpo();
  }

  let ultimo = performance.now();
  let acumulado = 0;
  let pedido = 0;

  function quadro(agora: number) {
    acumulado = Math.min(acumulado + (agora - ultimo), 250);
    ultimo = agora;
    if (!coluna.length) {
      redimensionar();
    } else {
      while (acumulado >= QUADRO) {
        passo();
        acumulado -= QUADRO;
      }
      desenhar();
    }
    pedido = requestAnimationFrame(quadro);
  }

  function iniciar() {
    if (pedido) return;
    ultimo = performance.now();
    pedido = requestAnimationFrame(quadro);
  }

  function pausar() {
    cancelAnimationFrame(pedido);
    pedido = 0;
  }

  // Posição do mouse relativa ao canvas (que cobre a janela inteira)
  function moverPonteiro(evento: PointerEvent) {
    const caixa = canvas.getBoundingClientRect();
    ponteiro.x = evento.clientX - caixa.left;
    ponteiro.y = evento.clientY - caixa.top;
    ponteiro.ativo = true;
    ponteiro.ultimoMovimento = performance.now();
  }

  function soltarPonteiro() {
    ponteiro.ativo = false;
  }

  const raiz = document.documentElement;
  window.addEventListener('pointermove', moverPonteiro);
  window.addEventListener('pointerdown', moverPonteiro);
  raiz.addEventListener('pointerleave', soltarPonteiro);
  window.addEventListener('resize', redimensionar);

  redimensionar();
  iniciar();

  return () => {
    pausar();
    window.removeEventListener('pointermove', moverPonteiro);
    window.removeEventListener('pointerdown', moverPonteiro);
    raiz.removeEventListener('pointerleave', soltarPonteiro);
    window.removeEventListener('resize', redimensionar);
  };
}
