/*
  Animação da Lua

  A lua fica parada e a sombra (um disco preto, invisível no céu preto) passa
  da esquerda para a direita por cima dela e depois volta. Cada posição da
  sombra desenha uma fase: cheia, minguante, nova, crescente e cheia de novo.

  O GSAP cuida do movimento. O ease "sine.inOut" faz a sombra desacelerar
  até parar bem em cima da lua, e é nesse instante de lua nova que o halo
  acende, como num eclipse.
*/
(function () {
  'use strict';

  const sombra = document.querySelector('.sombra');
  const halo = document.querySelector('.halo');
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // xPercent é a posição em % da largura da própria sombra:
  // 0 = em cima da lua, ±105 = longe o bastante para a lua ficar cheia.
  const LONGE = 105;
  const ALCANCE_DO_HALO = 25; // o halo começa a acender a 25% do centro

  const brilho = gsap.quickSetter(halo, 'opacity');

  const ciclo = gsap.timeline({
    repeat: -1,
    yoyo: true,
    defaults: { duration: 3, ease: 'sine.inOut' },
    onUpdate: function () {
      const distancia = Math.abs(gsap.getProperty(sombra, 'xPercent'));
      brilho(Math.max(0, 1 - distancia / ALCANCE_DO_HALO));
    },
  });

  ciclo
    .fromTo(sombra, { xPercent: -LONGE }, { xPercent: 0 }) // cheia → nova
    .to(sombra, { xPercent: LONGE });                      // nova → cheia

  if (reduzido) ciclo.timeScale(0.5);
})();
