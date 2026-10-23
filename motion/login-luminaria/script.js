/*
  Login com luminária

  Clicar na luminária liga e desliga a classe "acesa" na sala; o CSS faz o
  resto (a luz, o clarão e o formulário aparecendo). O script também cuida
  de quem navega pelo teclado: com a luz apagada os campos saem da ordem do
  Tab, e quando ela acende o foco vai para o campo de usuário.

  O formulário é só demonstração: nada é enviado para lugar nenhum.
*/
(function () {
  'use strict';

  const sala = document.querySelector('.sala');
  const luminaria = document.querySelector('.luminaria');
  const formulario = document.getElementById('login');
  const campos = formulario.querySelectorAll('input, button');
  const aviso = formulario.querySelector('.aviso');

  luminaria.addEventListener('click', function (evento) {
    const acesa = sala.classList.toggle('acesa');
    luminaria.setAttribute('aria-pressed', String(acesa));
    formulario.setAttribute('aria-hidden', String(!acesa));
    campos.forEach(function (campo) {
      campo.tabIndex = acesa ? 0 : -1;
    });
    // detail 0 = clique feito pelo teclado (Enter/Espaço). Com mouse ou dedo
    // o foco fica onde está, para não abrir o teclado do celular sozinho.
    if (acesa && evento.detail === 0) {
      campos[0].focus({ preventScroll: true });
    } else {
      formulario.reset();
      aviso.textContent = '';
    }
  });

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    aviso.textContent = 'É só uma demonstração, nada foi enviado.';
  });
})();
