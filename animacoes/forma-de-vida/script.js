/*
  Forma de Vida

  Uma criatura de arame que nada no fundo do mar, feita com Three.js.

  - Criatura: um disco de anéis e raios (como uma teia redonda). Todo quadro
    cada ponto do disco ganha uma altura somando quatro movimentos:
      pulso  — ondas que saem do centro para a borda
      asa    — os lados sobem e descem juntos, como uma arraia
      torção — a frente sobe e a traseira desce, como uma fita torcida
      sino   — o centro sobe e a borda desce, como uma água-viva
    O peso de cada movimento muda devagar, então ela vai mudando de jeito.
  - Chão: uma grade de linhas com ondas, que some na névoa ao longe.
  - Cápsulas e partículas boiando, e um brilho (bloom) por cima de tudo.

  As linhas usam mistura aditiva (somam luz) e a névoa é preta: quanto mais
  longe, menos luz elas somam, e assim somem no azul do fundo.

  O mouse inclina um pouco a câmera.
*/
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const canvas = document.getElementById('canvas');
const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ANEIS = 26;
const RAIOS = 72;
const TAMANHO = 3.2;
const CHAO_LADO = 70;
const CHAO_DIVISOES = 100;
const CAPSULAS = 40;
const PARTICULAS = 700;

// -----------------------------------------------------------------------------
// Cena, câmera e brilho
// -----------------------------------------------------------------------------

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

const cena = new THREE.Scene();
cena.background = criarFundo();
cena.fog = new THREE.Fog(0x000000, 8, 34);

const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(cena, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.55, 0.35, 0.25);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// O fundo é uma textura de degradê: azul-escuro, um clarão no horizonte e
// quase preto embaixo.
function criarFundo() {
  const tela = document.createElement('canvas');
  tela.width = 2;
  tela.height = 512;
  const g = tela.getContext('2d');
  const degrade = g.createLinearGradient(0, 0, 0, 512);
  degrade.addColorStop(0, '#02152b');
  degrade.addColorStop(0.4, '#05305a');
  degrade.addColorStop(0.6, '#0a5279');
  degrade.addColorStop(0.72, '#05304f');
  degrade.addColorStop(1, '#010c18');
  g.fillStyle = degrade;
  g.fillRect(0, 0, 2, 512);
  const textura = new THREE.CanvasTexture(tela);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

function materialDeLinha(cor, opacidade) {
  return new THREE.LineBasicMaterial({
    color: cor,
    transparent: true,
    opacity: opacidade,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}

// -----------------------------------------------------------------------------
// A criatura
// -----------------------------------------------------------------------------

function indice(anel, raio) {
  return anel * RAIOS + (raio % RAIOS);
}

const vidaPosicoes = new Float32Array((ANEIS + 1) * RAIOS * 3);
const vidaGeometria = new THREE.BufferGeometry();
vidaGeometria.setAttribute('position', new THREE.BufferAttribute(vidaPosicoes, 3));

// Liga cada ponto ao vizinho do mesmo anel e ao do anel seguinte. Perto do
// centro só um a cada quatro raios, senão vira um borrão de linhas.
const vidaLigacoes = [];
for (let a = 0; a <= ANEIS; a++) {
  for (let s = 0; s < RAIOS; s++) {
    vidaLigacoes.push(indice(a, s), indice(a, s + 1));
    if (a < ANEIS && (a >= 4 || s % 4 === 0)) vidaLigacoes.push(indice(a, s), indice(a + 1, s));
  }
}
vidaGeometria.setIndex(vidaLigacoes);

const vida = new THREE.Group();
vida.add(new THREE.LineSegments(vidaGeometria, materialDeLinha(0x5fe9ff, 0.45)));
vida.add(new THREE.Points(vidaGeometria, new THREE.PointsMaterial({
  color: 0xaff8ff,
  size: 0.035,
  transparent: true,
  opacity: 0.45,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
})));
cena.add(vida);

function onda(t, velocidade, fase) {
  return 0.5 + 0.5 * Math.sin(t * velocidade + fase);
}

function moldarVida(t) {
  const asa = onda(t, 0.21, 0);
  const torcao = onda(t, 0.17, 2);
  const sino = onda(t, 0.13, 4);
  const batida = Math.sin(t * 1.6);
  const giro = Math.sin(t * 0.9);
  let p = 0;

  for (let a = 0; a <= ANEIS; a++) {
    // O primeiro anel já começa um pouco fora do centro: assim os raios não
    // se encontram num ponto só (que viraria uma bola de luz).
    const u = 0.07 + 0.93 * (a / ANEIS);
    for (let s = 0; s < RAIOS; s++) {
      const angulo = (s / RAIOS) * Math.PI * 2;
      // Contorno que respira: nunca um círculo perfeito.
      const contorno = 1 + 0.13 * Math.sin(3 * angulo + t * 0.6)
        + 0.07 * Math.sin(5 * angulo - t * 0.45)
        + 0.04 * Math.sin(2 * angulo + t * 0.3);
      const r = u * TAMANHO * contorno;
      const x = Math.cos(angulo) * r;
      const z = Math.sin(angulo) * r;

      let y = 0.18 * Math.pow(u, 1.2) * Math.sin(u * 7 - t * 2.4);                       // pulso
      y += asa * 0.9 * Math.pow(x / TAMANHO, 2) * batida;                                 // asa
      y += torcao * 1.3 * (x * z) / (TAMANHO * TAMANHO) * giro;                           // torção
      y += sino * (1.2 * (1 - u * u) - 0.5 * u * u * u * (1 + 0.4 * Math.sin(4 * angulo + t * 1.3))); // sino

      vidaPosicoes[p++] = x;
      vidaPosicoes[p++] = y;
      vidaPosicoes[p++] = z;
    }
  }
  vidaGeometria.attributes.position.needsUpdate = true;
  vidaGeometria.computeBoundingSphere();
}

// Por onde ela nada: uma curva fechada que nunca se repete igual.
function caminho(t) {
  return new THREE.Vector3(
    Math.sin(t * 0.23) * 4.5,
    0.8 + Math.sin(t * 0.37) * 1.3,
    Math.sin(t * 0.17 + 1) * 3.5
  );
}

const eixoDoDisco = new THREE.Vector3(0, 1, 0);
const angulosNadando = new THREE.Euler(0, 0, 0, 'YXZ');
const giroNadando = new THREE.Quaternion();
const giroDeFrente = new THREE.Quaternion();
const paraCamera = new THREE.Vector3();

// Nadando, ela aponta para onde vai e se inclina nas curvas. De tempos em
// tempos vira o disco para a câmera e mostra o desenho dos anéis: as duas
// orientações são misturadas com slerp (interpolação entre rotações).
function nadar(t) {
  const aqui = caminho(t);
  const frente = caminho(t + 0.5).sub(aqui).normalize();
  vida.position.copy(aqui);

  angulosNadando.set(-frente.y * 0.8 + 0.4 * Math.sin(t * 0.11), Math.atan2(frente.x, frente.z), 0.35 * Math.sin(t * 0.3));
  giroNadando.setFromEuler(angulosNadando);
  paraCamera.copy(camera.position).sub(aqui).normalize();
  giroDeFrente.setFromUnitVectors(eixoDoDisco, paraCamera);

  const mostrar = Math.pow(onda(t, 0.25, -0.43), 2);
  vida.quaternion.slerpQuaternions(giroNadando, giroDeFrente, mostrar * 0.85);
}

// -----------------------------------------------------------------------------
// Chão
// -----------------------------------------------------------------------------

const lado = CHAO_DIVISOES + 1;
const chaoPosicoes = new Float32Array(lado * lado * 3);
for (let j = 0; j < lado; j++) {
  for (let i = 0; i < lado; i++) {
    const k = (j * lado + i) * 3;
    chaoPosicoes[k] = (i / CHAO_DIVISOES - 0.5) * CHAO_LADO;
    chaoPosicoes[k + 2] = (j / CHAO_DIVISOES - 0.5) * CHAO_LADO;
  }
}
const chaoLigacoes = [];
for (let j = 0; j < lado; j++) {
  for (let i = 0; i < lado; i++) {
    const k = j * lado + i;
    if (i < CHAO_DIVISOES) chaoLigacoes.push(k, k + 1);
    if (j < CHAO_DIVISOES) chaoLigacoes.push(k, k + lado);
  }
}
const chaoGeometria = new THREE.BufferGeometry();
chaoGeometria.setAttribute('position', new THREE.BufferAttribute(chaoPosicoes, 3));
chaoGeometria.setIndex(chaoLigacoes);
const chao = new THREE.LineSegments(chaoGeometria, materialDeLinha(0x2aa6c8, 0.45));
chao.position.y = -4.5;
chao.frustumCulled = false;
cena.add(chao);

function ondularChao(t) {
  for (let k = 0; k < chaoPosicoes.length; k += 3) {
    const x = chaoPosicoes[k];
    const z = chaoPosicoes[k + 2];
    chaoPosicoes[k + 1] = 0.35 * Math.sin(x * 0.35 + t * 0.6)
      + 0.25 * Math.sin(z * 0.45 - t * 0.45)
      + 0.12 * Math.sin((x - z) * 0.9 + t * 1.1);
  }
  chaoGeometria.attributes.position.needsUpdate = true;
}

// -----------------------------------------------------------------------------
// Cápsulas e partículas boiando
// -----------------------------------------------------------------------------

function sortear(min, max) {
  return min + Math.random() * (max - min);
}

const capsulaGeometria = new THREE.CapsuleGeometry(0.09, 1.1, 4, 8);
const capsulaMaterial = new THREE.MeshBasicMaterial({
  color: 0x2f8fbf,
  transparent: true,
  opacity: 0.07,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const capsulas = [];
for (let i = 0; i < CAPSULAS; i++) {
  const capsula = new THREE.Mesh(capsulaGeometria, capsulaMaterial);
  capsula.position.set(sortear(-16, 16), sortear(-2, 7), sortear(-18, 2));
  capsula.rotation.set(sortear(0, Math.PI), sortear(0, Math.PI), sortear(0, Math.PI));
  capsula.userData.deriva = new THREE.Vector3(sortear(-0.15, 0.15), sortear(0.02, 0.12), sortear(-0.1, 0.1));
  capsula.userData.giro = sortear(-0.3, 0.3);
  capsulas.push(capsula);
  cena.add(capsula);
}

const particulaPosicoes = new Float32Array(PARTICULAS * 3);
for (let i = 0; i < PARTICULAS; i++) {
  particulaPosicoes[i * 3] = sortear(-20, 20);
  particulaPosicoes[i * 3 + 1] = sortear(-3, 9);
  particulaPosicoes[i * 3 + 2] = sortear(-20, 10);
}
const particulaGeometria = new THREE.BufferGeometry();
particulaGeometria.setAttribute('position', new THREE.BufferAttribute(particulaPosicoes, 3));
const particulas = new THREE.Points(particulaGeometria, new THREE.PointsMaterial({
  color: 0x9fe9ff,
  size: 0.05,
  transparent: true,
  opacity: 0.6,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
}));
cena.add(particulas);

function boiar(dt) {
  capsulas.forEach(function (capsula) {
    capsula.position.addScaledVector(capsula.userData.deriva, dt);
    capsula.rotation.z += capsula.userData.giro * dt;
    if (capsula.position.y > 8) capsula.position.y = -2; // volta lá de baixo
  });
  for (let i = 1; i < particulaPosicoes.length; i += 3) {
    particulaPosicoes[i] += 0.08 * dt;
    if (particulaPosicoes[i] > 9) particulaPosicoes[i] = -3;
  }
  particulaGeometria.attributes.position.needsUpdate = true;
}

// -----------------------------------------------------------------------------
// Câmera e mouse
// -----------------------------------------------------------------------------

const mouse = { x: 0, y: 0, alvoX: 0, alvoY: 0 };
const olhar = new THREE.Vector3();
let distancia = 12;

window.addEventListener('pointermove', function (evento) {
  mouse.alvoX = (evento.clientX / window.innerWidth) * 2 - 1;
  mouse.alvoY = (evento.clientY / window.innerHeight) * 2 - 1;
});

// A câmera dá a volta bem devagar e segue a criatura com atraso.
function mexerCamera(t) {
  mouse.x += (mouse.alvoX - mouse.x) * 0.04;
  mouse.y += (mouse.alvoY - mouse.y) * 0.04;
  const angulo = t * 0.06 + mouse.x * 0.4;
  camera.position.set(
    Math.sin(angulo) * distancia,
    0.6 + Math.sin(t * 0.1) * 0.8 - mouse.y * 1.2,
    Math.cos(angulo) * distancia
  );
  olhar.lerp(vida.position, 0.03);
  camera.lookAt(olhar.x, olhar.y * 0.8 + 0.3, olhar.z);
}

// -----------------------------------------------------------------------------
// Laço
// -----------------------------------------------------------------------------

function redimensionar() {
  const largura = window.innerWidth;
  const altura = window.innerHeight;
  renderer.setSize(largura, altura, false);
  composer.setSize(largura, altura);
  bloom.resolution.set(largura, altura);
  camera.aspect = largura / altura;
  // Em tela de pé (celular), abre o ângulo e afasta para a criatura caber.
  const emPe = largura < altura;
  camera.fov = emPe ? 70 : 55;
  distancia = emPe ? 16 : 12;
  camera.updateProjectionMatrix();
}

let tempo = 0;
let ultimo = performance.now();

function quadro(agora) {
  const dt = Math.min(0.05, (agora - ultimo) / 1000);
  ultimo = agora;
  tempo += dt * (reduzido ? 0.4 : 1);

  moldarVida(tempo);
  nadar(tempo);
  ondularChao(tempo);
  boiar(dt);
  mexerCamera(tempo);

  composer.render();
  requestAnimationFrame(quadro);
}

window.addEventListener('resize', redimensionar);
redimensionar();
olhar.copy(caminho(0));
requestAnimationFrame(quadro);
