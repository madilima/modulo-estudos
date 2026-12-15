"use server";
// Server Actions: funções do servidor chamadas pelos formulários.
// ⚠️ Qualquer pessoa pode chamar um Server Action com um POST feito à mão:
// valide os dados e confira a permissão DENTRO de cada um.
import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { CodigoEmUsoError, criarLink, removerLink } from "@/lib/links";
import { encerrarSessao, exigirLogin, iniciarSessao, senhaCorreta } from "@/lib/sessao";
import { esquemaNovoLink } from "@/lib/validacao";

// ---------- Encurtar (público) ----------

export type EstadoEncurtar = {
  erros?: { url?: string[]; codigo?: string[] };
  valores?: { url: string; codigo: string };
  criado?: { codigo: string; urlCurta: string; destino: string };
};

export async function encurtar(_anterior: EstadoEncurtar, formData: FormData): Promise<EstadoEncurtar> {
  const valores = { url: String(formData.get("url") ?? ""), codigo: String(formData.get("codigo") ?? "") };
  const resultado = esquemaNovoLink.safeParse(valores);
  if (!resultado.success) {
    return { erros: z.flattenError(resultado.error).fieldErrors, valores };
  }

  try {
    const link = criarLink(resultado.data.url, resultado.data.codigo);
    // Os números da página inicial não estão em cache (são lidos a cada
    // requisição), mas a tela já aberta só se atualiza se pedirmos:
    // refresh() manda o navegador buscar a página de novo, junto da resposta.
    refresh();
    // Monta o endereço curto com o domínio que a pessoa está usando
    const cabecalhos = await headers();
    const host = cabecalhos.get("host") ?? "localhost:3000";
    const protocolo = cabecalhos.get("x-forwarded-proto") ?? "http";
    return { criado: { codigo: link.codigo, urlCurta: `${protocolo}://${host}/${link.codigo}`, destino: link.url } };
  } catch (erro) {
    if (erro instanceof CodigoEmUsoError) return { erros: { codigo: [erro.message] }, valores };
    throw erro; // erro inesperado: vai para o error.tsx
  }
}

// ---------- Painel (só administradora) ----------

export async function excluirLink(formData: FormData) {
  await exigirLogin(); // NUNCA confie que só a tela do painel chama isto
  const id = Number(formData.get("id"));
  if (Number.isInteger(id)) removerLink(id);
  // O painel não usa cache (lê o banco a cada acesso). Basta atualizar a tela.
  // Se a lista estivesse em "use cache" com cacheTag("links"), usaríamos
  // updateTag("links") no lugar.
  refresh();
}

// ---------- Login ----------

export type EstadoLogin = { erro?: string };

export async function entrar(_anterior: EstadoLogin, formData: FormData): Promise<EstadoLogin> {
  const senha = String(formData.get("senha") ?? "");
  if (!senhaCorreta(senha)) {
    await new Promise((r) => setTimeout(r, 500)); // atrasa tentativas de adivinhar a senha
    return { erro: "Senha incorreta" };
  }
  await iniciarSessao();
  redirect("/painel"); // lança um "erro" especial: nada depois desta linha roda
}

export async function sair() {
  await encerrarSessao();
  redirect("/");
}
