import { Directive, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

/** Traço arredondado: os cantos dos retângulos vêm do CSS. */
const ICONES: Record<string, string> = {
  terminal: '<rect x="3" y="4" width="18" height="16"/><path d="M7 9l3 3-3 3M12.5 15H17"/>',
  busca: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  marcador: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  'seta-direita': '<path d="M4 12h15M13 6l6 6-6 6"/>',
  'seta-esquerda': '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  externo: '<path d="M7 17L17 7M9 7h8v8"/>',
  'seta-baixo': '<path d="M6 9l6 6 6-6"/>',
  copiar: '<rect x="8" y="8" width="12" height="12"/><path d="M16 8V4H4v12h4"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  livro: '<path d="M12 6v14M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/>',
  chaves:
    '<path d="M9 4H7.5A1.5 1.5 0 0 0 6 5.5V10l-2 2 2 2v4.5A1.5 1.5 0 0 0 7.5 20H9M15 4h1.5A1.5 1.5 0 0 1 18 5.5V10l2 2-2 2v4.5a1.5 1.5 0 0 1-1.5 1.5H15"/>',
  codigo: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
  trilha:
    '<rect x="3" y="4" width="6" height="6"/><rect x="15" y="4" width="6" height="6"/><rect x="15" y="14" width="6" height="6"/><path d="M9 7h6M12 7v10h3"/>',
  filtro: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  foco: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><circle cx="12" cy="12" r="2.5"/>',
  'tela-cheia': '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  fechar: '<path d="M5 5l14 14M19 5L5 19"/>',
  jogo: '<path d="M6 8h12a4 4 0 0 1 4 4v2a4 4 0 0 1-7 2.6H9A4 4 0 0 1 2 14v-2a4 4 0 0 1 4-4z"/><path d="M7 11v4M5 13h4M16 12h.01M18.5 14.5h.01"/>',
  raio: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  lampada: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  alerta: '<path d="M12 3L2 21h20zM12 10v5M12 17.5v.5"/>',
  pasta: '<path d="M3 6h7l2 2h9v11H3z"/>',
  arquivo: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
  recarregar: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>',
  verificado: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  grafico: '<path d="M5 20V10M11 20V4M17 20v-8M22 20H2"/>',
  camadas: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',
  brilho: '<path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
  janela: '<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M6 6.5h.01M9 6.5h.01"/>',
  calculadora:
    '<rect x="5" y="3" width="14" height="18"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  pergunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.7M12 17v.5"/>',
  calendario: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  email: '<rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18"/><path d="M8 11v6M8 7v.5M12 17v-3.5a2.5 2.5 0 0 1 5 0V17M12 11v6"/>',
  painel:
    '<rect x="3" y="3" width="7.5" height="7.5"/><rect x="13.5" y="3" width="7.5" height="7.5"/><rect x="3" y="13.5" width="7.5" height="7.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5"/>',
  nota: '<path d="M5 4h14a1 1 0 0 1 1 1v9l-6 6H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM20 14h-5a1 1 0 0 0-1 1v5M8 9h8M8 13h3"/>',
  globo:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
  lua: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
  lixeira: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
};

// A marca do GitHub é a única preenchida: ela é um logotipo, não um traço.
const GITHUB =
  '<path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z"/>';

/**
 * Ícone do conjunto local, desenhado direto no <svg>:
 *
 *     <svg icone="busca"></svg>
 *
 * Os desenhos são constantes deste arquivo, por isso podem entrar como HTML.
 */
@Directive({
  selector: 'svg[icone]',
  host: {
    class: 'icone',
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    focusable: 'false',
    '[class.icone--cheio]': 'cheio()',
    '[innerHTML]': 'miolo()',
  },
})
export class Icone {
  private readonly sanitizer = inject(DomSanitizer);

  readonly icone = input.required<string>();

  protected readonly cheio = computed(() => this.icone() === 'github' || this.icone() === 'play');

  protected readonly miolo = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(this.icone() === 'github' ? GITHUB : ICONES[this.icone()] || ''),
  );
}

/** O gato do logotipo do Flexbox Miau (jogos/flexbox-miau/index.html). */
@Directive({
  selector: 'svg[gato]',
  host: {
    viewBox: '0 0 40 36',
    'aria-hidden': 'true',
    '[innerHTML]': 'desenho()',
  },
})
export class Gato {
  private readonly sanitizer = inject(DomSanitizer);

  readonly pelo = input('#a37cfe');
  readonly olho = input('#211921');

  protected readonly desenho = computed(() => {
    const cor = (valor: string) => valor.replace(/[^#a-zA-Z0-9]/g, '');
    const pelo = cor(this.pelo());
    const olho = cor(this.olho());

    return this.sanitizer.bypassSecurityTrustHtml(
      '<path fill="' + pelo + '" stroke="#211921" stroke-width="1.5" ' +
        'd="M4 15 6 1l9.5 7.2Q20 6.8 24.5 8.2L34 1l2 14q3 5.5 0 11-6 9-16 9T4 26q-3-5.5 0-11Z"/>' +
        '<ellipse fill="' + olho + '" cx="13.5" cy="20" rx="2.2" ry="2.8"/>' +
        '<ellipse fill="' + olho + '" cx="26.5" cy="20" rx="2.2" ry="2.8"/>',
    );
  });
}
