import { Directive, Pipe, PipeTransform, computed, inject, input } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router } from '@angular/router';

/** true quando o clique deve ficar com o navegador (nova aba, botão do meio…). */
export function cliqueEspecial(evento: MouseEvent): boolean {
  return evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey;
}

/**
 * Link interno escrito como texto, com consulta e âncora:
 *
 *     <a link="/snippets?ling=go#topo">…</a>
 *
 * O `routerLink` do Angular separa caminho, consulta e âncora em três entradas;
 * os endereços do índice (e os dos textos de estudo) já vêm prontos, então este
 * atalho monta o href certo (com o <base href>) e navega pelo router.
 */
@Directive({
  selector: 'a[link]',
  host: {
    '[attr.href]': 'href()',
    '(click)': 'clicar($event)',
  },
})
export class Link {
  private readonly router = inject(Router);
  private readonly local = inject(LocationStrategy);

  readonly link = input.required<string>();

  protected readonly href = computed(() => this.local.prepareExternalUrl(this.link()));

  protected clicar(evento: MouseEvent): void {
    if (cliqueEspecial(evento)) return;
    evento.preventDefault();
    this.router.navigateByUrl(this.link());
  }
}

/**
 * HTML montado pelo próprio site (realce de sintaxe, markdown convertido).
 * Esses conversores escapam todo texto que vem dos arquivos, então o resultado
 * pode entrar sem a limpeza do Angular — que apagaria ids e atributos usados
 * pelo sumário e pelo CSS.
 */
@Pipe({ name: 'html' })
export class HtmlConfiavel implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
