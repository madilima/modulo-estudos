import { TestBed } from '@angular/core/testing';
import { AGORA, provedoresDeTeste } from '../testes/utilitarios';
import { RotuloPipe } from './rotulo-pipe';
import { prazoSla, slaEstourado } from './sla';
import { TempoRelativoPipe } from './tempo-relativo-pipe';

const horasAtras = (horas: number) => new Date(AGORA.getTime() - horas * 3_600_000).toISOString();

describe('RotuloPipe', () => {
  const pipe = new RotuloPipe();

  it('traduz valores técnicos para a tela', () => {
    expect(pipe.transform('em-andamento', 'status')).toBe('Em andamento');
    expect(pipe.transform('media', 'prioridade')).toBe('Média');
    expect(pipe.transform('rede', 'categoria')).toBe('Rede e internet');
  });

  it('devolve o próprio valor quando não conhece', () => {
    expect(pipe.transform('xyz', 'status')).toBe('xyz');
    expect(pipe.transform(null, 'status')).toBe('');
  });
});

describe('TempoRelativoPipe', () => {
  // O pipe usa inject(): precisa ser criado dentro de um contexto de injeção
  const criar = () => TestBed.runInInjectionContext(() => new TempoRelativoPipe());

  beforeEach(() => TestBed.configureTestingModule({ providers: provedoresDeTeste() }));

  it('descreve o tempo em português', () => {
    const pipe = criar();
    expect(pipe.transform(AGORA)).toBe('agora mesmo');
    expect(pipe.transform(horasAtras(0.5))).toBe('há 30 minutos');
    expect(pipe.transform(horasAtras(3))).toBe('há 3 horas');
    expect(pipe.transform(horasAtras(26))).toBe('ontem');
    expect(pipe.transform(horasAtras(-2))).toBe('em 2 horas');
  });
});

describe('SLA', () => {
  it('calcula o prazo pela prioridade', () => {
    const chamado = { criadoEm: horasAtras(5), prioridade: 'urgente' as const, status: 'aberto' as const };
    expect(prazoSla(chamado).getTime()).toBe(AGORA.getTime() - 1 * 3_600_000); // 5h atrás + 4h
    expect(slaEstourado(chamado, AGORA)).toBe(true);
  });

  it('chamado resolvido nunca está fora do prazo', () => {
    expect(slaEstourado({ criadoEm: horasAtras(100), prioridade: 'alta', status: 'resolvido' }, AGORA)).toBe(false);
  });
});
