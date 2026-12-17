import { Injectable, computed, inject, signal } from '@angular/core';
import { EstudoService } from './estudo.service';

export type ModoDeFoco = 'foco' | 'pausa';

/** Durações em minutos de cada combinação que a página oferece. */
export const RITMOS = [
  { id: '25-5', nome: '25 + 5', foco: 25, pausa: 5 },
  { id: '50-10', nome: '50 + 10', foco: 50, pausa: 10 },
  { id: '15-3', nome: '15 + 3', foco: 15, pausa: 3 },
] as const;

/**
 * Cronômetro de foco (técnica pomodoro): um bloco de estudo, uma pausa curta,
 * outro bloco… Fica no serviço, e não na página, para continuar contando
 * enquanto a pessoa abre um texto. A conta usa o horário de término, então
 * não atrasa se a aba ficar em segundo plano.
 */
@Injectable({ providedIn: 'root' })
export class FocoService {
  private readonly estudo = inject(EstudoService);

  readonly ritmo = signal<(typeof RITMOS)[number]>(RITMOS[0]);
  readonly modo = signal<ModoDeFoco>('foco');
  readonly rodando = signal(false);
  /** Segundos que faltam. */
  readonly restante = signal(RITMOS[0].foco * 60);

  private termino = 0;
  private relogio: ReturnType<typeof setInterval> | null = null;

  readonly duracao = computed(() => (this.modo() === 'foco' ? this.ritmo().foco : this.ritmo().pausa) * 60);
  readonly mostrador = computed(() => {
    const total = Math.max(0, this.restante());
    return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
  });
  readonly andamento = computed(() => 1 - this.restante() / this.duracao());

  escolherRitmo(id: string): void {
    const ritmo = RITMOS.find((item) => item.id === id);
    if (!ritmo) return;
    this.ritmo.set(ritmo);
    this.zerar();
  }

  alternar(): void {
    if (this.rodando()) this.pausar();
    else this.iniciar();
  }

  iniciar(): void {
    if (this.rodando()) return;
    this.termino = Date.now() + this.restante() * 1000;
    this.rodando.set(true);
    this.relogio = setInterval(() => this.passo(), 250);
  }

  pausar(): void {
    this.parar();
    this.restante.set(Math.max(0, Math.ceil((this.termino - Date.now()) / 1000)));
  }

  /** Volta o bloco atual para o começo, sem trocar de modo. */
  zerar(): void {
    this.parar();
    this.restante.set(this.duracao());
  }

  /** Pula para o próximo modo (foco → pausa → foco). */
  pular(): void {
    this.parar();
    this.modo.update((modo) => (modo === 'foco' ? 'pausa' : 'foco'));
    this.restante.set(this.duracao());
  }

  private passo(): void {
    const faltam = Math.max(0, Math.ceil((this.termino - Date.now()) / 1000));
    this.restante.set(faltam);
    if (faltam > 0) return;

    if (this.modo() === 'foco') this.estudo.registrarFoco();
    this.tocar();
    this.pular();
  }

  private parar(): void {
    if (this.relogio) clearInterval(this.relogio);
    this.relogio = null;
    this.rodando.set(false);
  }

  /** Dois bipes curtos para avisar que o bloco acabou. */
  private tocar(): void {
    try {
      const audio = new AudioContext();
      [0, 0.25].forEach((atraso) => {
        const nota = audio.createOscillator();
        const volume = audio.createGain();
        nota.frequency.value = 880;
        volume.gain.setValueAtTime(0.15, audio.currentTime + atraso);
        volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + atraso + 0.2);
        nota.connect(volume).connect(audio.destination);
        nota.start(audio.currentTime + atraso);
        nota.stop(audio.currentTime + atraso + 0.2);
      });
      setTimeout(() => audio.close(), 800);
    } catch {
      /* sem áudio, só a troca de modo avisa */
    }
  }
}
