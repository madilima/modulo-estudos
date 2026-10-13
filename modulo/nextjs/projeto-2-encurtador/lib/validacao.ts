// Regras de validação com Zod. Usadas pelo Server Action E pela API:
// as mesmas regras nos dois caminhos de entrada.
import { z } from "zod";

// Caminhos que já são páginas do site: um link curto não pode ter esses nomes
export const CODIGOS_RESERVADOS = ["api", "painel", "entrar", "nao-encontrado", "favicon.ico", "robots.txt"];

export const esquemaUrl = z
  .string({ error: 'Envie o campo "url" com o endereço' })
  .trim()
  .min(1, "Cole o endereço que você quer encurtar")
  .max(2000, "Endereço longo demais")
  .pipe(z.url({ protocol: /^https?$/, error: "Use um endereço completo, começando com http:// ou https://" }));

export const esquemaCodigo = z
  .string()
  .trim()
  .min(3, "O apelido precisa de pelo menos 3 caracteres")
  .max(30, "O apelido pode ter até 30 caracteres")
  .regex(/^[a-zA-Z0-9-]+$/, "Use só letras sem acento, números e hífen")
  .refine((codigo) => !CODIGOS_RESERVADOS.includes(codigo.toLowerCase()), "Esse apelido é reservado");

export const esquemaNovoLink = z.object({
  url: esquemaUrl,
  // Campo vazio no formulário vira "sem apelido" (o código é sorteado)
  codigo: z.preprocess((valor) => (valor === "" || valor === null ? undefined : valor), esquemaCodigo.optional()),
});

export type NovoLink = z.infer<typeof esquemaNovoLink>;

const ALFABETO = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sem 0/O, 1/l/I

/** Código aleatório e difícil de adivinhar, ex.: "k3TfQ9" */
export function gerarCodigo(tamanho = 6): string {
  const bytes = crypto.getRandomValues(new Uint8Array(tamanho));
  return Array.from(bytes, (b) => ALFABETO[b % ALFABETO.length]).join("");
}
