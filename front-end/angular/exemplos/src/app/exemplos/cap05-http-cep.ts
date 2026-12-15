// Capítulo 5: HTTP de dois jeitos, usando a API pública ViaCEP (precisa de internet).
//   A) httpResource: a requisição "segue" um signal. Mudou o CEP -> busca de novo sozinha.
//   B) HttpClient: você chama quando quiser (num clique, no envio de um formulário).
import { HttpClient, httpResource } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RegistroHttp } from './cap05-registro-interceptor';

export interface Endereco {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  /** O ViaCEP responde 200 com { erro: "true" } quando o CEP não existe */
  erro?: boolean | string;
}

@Component({
  selector: 'app-http-cep',
  template: `
    <section class="caixa">
      <h3>A) httpResource: busca enquanto você digita</h3>
      <label>
        CEP (8 dígitos)
        <input
          inputmode="numeric"
          maxlength="9"
          placeholder="01001-000"
          [value]="cepDigitado()"
          (input)="cepDigitado.set(lerValor($event))"
        />
      </label>

      @if (endereco.isLoading()) {
        <p class="suave">Buscando...</p>
      } @else if (endereco.error()) {
        <p class="erro">Falha na requisição. Você está sem internet?</p>
      } @else if (naoEncontrado()) {
        <p class="erro">CEP não encontrado.</p>
      } @else if (endereco.hasValue()) {
        <p class="ok">
          {{ endereco.value().logradouro }}, {{ endereco.value().bairro }} ·
          {{ endereco.value().localidade }}/{{ endereco.value().uf }}
        </p>
      } @else {
        <p class="suave">Digite um CEP. Faltam {{ 8 - cepLimpo().length }} dígito(s).</p>
      }
    </section>

    <section class="caixa">
      <h3>B) HttpClient: descobrir o CEP pelo endereço</h3>
      <form class="linha" (submit)="buscarPorEndereco($event, uf.value, cidade.value, rua.value)">
        <label>UF <input #uf value="SP" maxlength="2" size="3" /></label>
        <label>Cidade <input #cidade value="São Paulo" /></label>
        <label>Rua <input #rua value="Paulista" /></label>
        <button type="submit" class="primario" [disabled]="buscando()">
          {{ buscando() ? 'Buscando...' : 'Buscar' }}
        </button>
      </form>
      @if (erroBusca()) {
        <p class="erro">{{ erroBusca() }}</p>
      }
      <ul>
        @for (item of resultados(); track item.cep + item.logradouro) {
          <li>
            <strong>{{ item.cep }}</strong> · {{ item.logradouro }} ({{ item.bairro || 'sem bairro' }})
          </li>
        }
      </ul>
    </section>

    <section class="caixa">
      <h3>Registro do interceptor</h3>
      <table>
        <thead>
          <tr><th>Método</th><th>URL</th><th>Status</th><th>Tempo</th></tr>
        </thead>
        <tbody>
          @for (r of registro.registros(); track $index) {
            <tr>
              <td>{{ r.metodo }}</td>
              <td class="url">{{ r.url }}</td>
              <td>{{ r.status }}</td>
              <td>{{ r.ms }} ms</td>
            </tr>
          } @empty {
            <tr><td colspan="4" class="suave">Nenhuma requisição ainda.</td></tr>
          }
        </tbody>
      </table>
    </section>
  `,
  styles: `
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }
    th,
    td {
      text-align: left;
      border-bottom: 1px solid var(--borda);
      padding: 0.2rem 0.4rem;
    }
    .url {
      word-break: break-all;
    }
  `,
})
export default class HttpCep {
  private readonly http = inject(HttpClient);
  protected readonly registro = inject(RegistroHttp);

  // A) a URL é calculada a partir de um signal; undefined = não buscar
  protected readonly cepDigitado = signal('');
  protected readonly cepLimpo = computed(() => this.cepDigitado().replace(/\D/g, ''));
  protected readonly endereco = httpResource<Endereco>(() => {
    const cep = this.cepLimpo();
    return cep.length === 8 ? `https://viacep.com.br/ws/${cep}/json/` : undefined;
  });
  protected readonly naoEncontrado = computed(() => Boolean(this.endereco.value()?.erro));

  // B) estado da busca guardado em signals
  protected readonly resultados = signal<Endereco[]>([]);
  protected readonly buscando = signal(false);
  protected readonly erroBusca = signal('');

  protected lerValor(evento: Event) {
    return (evento.target as HTMLInputElement).value;
  }

  protected buscarPorEndereco(evento: Event, uf: string, cidade: string, rua: string) {
    evento.preventDefault();
    this.buscando.set(true);
    this.erroBusca.set('');
    const partes = [uf, cidade, rua].map((parte) => encodeURIComponent(parte.trim()));
    const url = `https://viacep.com.br/ws/${partes.join('/')}/json/`;

    // O get devolve um Observable: nada acontece até alguém chamar subscribe()
    this.http.get<Endereco[]>(url).subscribe({
      next: (lista) => {
        this.resultados.set(lista.slice(0, 10));
        if (lista.length === 0) this.erroBusca.set('Nenhum endereço encontrado.');
        this.buscando.set(false);
      },
      error: () => {
        this.erroBusca.set('Não foi possível buscar. A rua precisa ter 3 letras ou mais.');
        this.buscando.set(false);
      },
    });
  }
}
