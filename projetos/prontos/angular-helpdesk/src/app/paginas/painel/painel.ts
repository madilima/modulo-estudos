import { httpResource } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { Sessao } from '../../auth/sessao';
import { RotuloPipe } from '../../compartilhado/rotulo-pipe';
import { Selo } from '../../compartilhado/selo';
import { TempoRelativoPipe } from '../../compartilhado/tempo-relativo-pipe';
import { PaginaChamados, ResumoPainel, STATUS } from '../../modelos';

@Component({
  selector: 'app-painel',
  imports: [
    RouterLink,
    MatCard,
    MatCardContent,
    MatButton,
    MatIcon,
    MatProgressBar,
    RotuloPipe,
    TempoRelativoPipe,
    Selo,
  ],
  templateUrl: './painel.html',
  styleUrl: './painel.scss',
})
export default class Painel {
  protected readonly sessao = inject(Sessao);
  protected readonly status = STATUS;

  // Duas leituras em paralelo, cada uma com o seu próprio "carregando" e "erro"
  protected readonly resumo = httpResource<ResumoPainel>(() => '/api/resumo');
  protected readonly recentes = httpResource<PaginaChamados>(() => ({
    url: '/api/chamados',
    params: { tamanho: 5, ordenar: 'atualizadoEm', direcao: 'desc' },
  }));

  protected readonly saudacao = computed(() => {
    const primeiroNome = this.sessao.usuario()?.nome.split(' ')[0] ?? '';
    return `Olá, ${primeiroNome}!`;
  });

  protected recarregar() {
    this.resumo.reload();
    this.recentes.reload();
  }
}
