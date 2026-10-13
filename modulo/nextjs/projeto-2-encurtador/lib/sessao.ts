// Login bem simples, com UMA senha de administrador (variável de ambiente).
// Para um sistema com vários usuários, use uma biblioteca de autenticação
// (Auth.js, Better Auth, Clerk...): não invente a sua.
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { criarToken, DURACAO_SESSAO_MS, iguaisComSeguranca, tokenValido } from "./token";

export const NOME_COOKIE = "sessao";

function segredo(): string {
  const valor = process.env.SEGREDO_SESSAO;
  if (!valor || valor.length < 32) {
    throw new Error("Defina SEGREDO_SESSAO (com 32 caracteres ou mais) no .env.local");
  }
  return valor;
}

export function senhaCorreta(senha: string): boolean {
  const esperada = process.env.ADMIN_SENHA;
  if (!esperada) throw new Error("Defina ADMIN_SENHA no .env.local");
  return iguaisComSeguranca(senha, esperada);
}

export async function iniciarSessao() {
  const loja = await cookies();
  loja.set(NOME_COOKIE, criarToken(segredo()), {
    httpOnly: true, // o JavaScript do navegador não consegue ler
    secure: process.env.NODE_ENV === "production", // só por HTTPS em produção
    sameSite: "lax", // não vai junto em requisições de outros sites (CSRF)
    path: "/",
    maxAge: DURACAO_SESSAO_MS / 1000,
  });
}

export async function encerrarSessao() {
  (await cookies()).delete(NOME_COOKIE);
}

export async function estaLogada(): Promise<boolean> {
  const token = (await cookies()).get(NOME_COOKIE)?.value;
  // A validade do token depende da HORA ATUAL (Date.now). connection() garante
  // que essa conta é feita em cada requisição, e não numa pré-renderização.
  await connection();
  return tokenValido(token, segredo());
}

/**
 * A verificação DE VERDADE. Chame no começo de toda página e de todo Server
 * Action protegido. (O proxy.ts só faz uma checagem rápida e otimista.)
 */
export async function exigirLogin() {
  if (!(await estaLogada())) redirect("/entrar");
}
