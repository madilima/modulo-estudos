// Token de sessão assinado: "validade.assinatura".
// A assinatura é um HMAC (SHA-256) feito com um segredo que só o servidor
// conhece. Quem alterar a validade no cookie invalida a assinatura.
// Funções puras: testadas em lib/encurtador.test.ts.
import { createHmac, timingSafeEqual } from "node:crypto";

export const DURACAO_SESSAO_MS = 1000 * 60 * 60 * 8; // 8 horas

function assinar(valor: string, segredo: string): string {
  return createHmac("sha256", segredo).update(valor).digest("base64url");
}

/** Compara textos em tempo constante (não "vaza" pelo tempo quantos caracteres batem) */
export function iguaisComSeguranca(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  return bufferA.length === bufferB.length && timingSafeEqual(bufferA, bufferB);
}

export function criarToken(segredo: string, agora = Date.now()): string {
  const validade = String(agora + DURACAO_SESSAO_MS);
  return `${validade}.${assinar(validade, segredo)}`;
}

export function tokenValido(token: string | undefined, segredo: string, agora = Date.now()): boolean {
  if (!token) return false;
  const [validade, assinatura] = token.split(".");
  if (!validade || !assinatura) return false;
  if (!iguaisComSeguranca(assinatura, assinar(validade, segredo))) return false;
  return Number(validade) > agora;
}
