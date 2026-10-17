import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import HttpCep, { Endereco } from './cap05-http-cep';

describe('HttpCep (httpResource com requisição falsa)', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // provideHttpClientTesting troca o "backend": nenhuma requisição sai para a internet
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify()); // falha se sobrou requisição sem resposta

  async function digitarCep(cep: string) {
    const fixture = TestBed.createComponent(HttpCep);
    await fixture.whenStable();
    const campo = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    campo.value = cep;
    campo.dispatchEvent(new Event('input'));
    TestBed.tick(); // roda a detecção de mudanças: o httpResource dispara a requisição
    return fixture;
  }

  it('busca o endereço quando o CEP tem 8 dígitos', async () => {
    const fixture = await digitarCep('01001-000');

    const requisicao = http.expectOne('https://viacep.com.br/ws/01001000/json/');
    expect(requisicao.request.method).toBe('GET');
    requisicao.flush({
      cep: '01001-000',
      logradouro: 'Praça da Sé',
      bairro: 'Sé',
      localidade: 'São Paulo',
      uf: 'SP',
    } satisfies Endereco);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Praça da Sé, Sé · São Paulo/SP');
  });

  it('avisa quando o CEP não existe', async () => {
    const fixture = await digitarCep('99999999');
    http.expectOne('https://viacep.com.br/ws/99999999/json/').flush({ erro: 'true' });
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('CEP não encontrado');
  });

  it('não faz requisição com menos de 8 dígitos', async () => {
    const fixture = await digitarCep('0100');
    http.expectNone(() => true);
    expect(fixture.nativeElement.textContent).toContain('Faltam 4 dígito(s)');
  });
});
