"use server";
// Tudo o que este arquivo exporta vira um Server Action: uma função que roda
// no servidor, mas que o formulário do navegador consegue chamar.
import { updateTag } from "next/cache";
import { z } from "zod";
import { salvarRecado } from "@/lib/recados";

// O navegador pode mandar QUALQUER coisa: valide sempre no servidor
const esquema = z.object({
  nome: z.string().trim().min(2, "Escreva pelo menos 2 letras").max(40, "Máximo de 40 letras"),
  mensagem: z.string().trim().min(3, "Mensagem muito curta").max(280, "Máximo de 280 caracteres"),
});

export type EstadoRecado = {
  ok: boolean;
  erros?: { nome?: string[]; mensagem?: string[] };
  valores?: { nome: string; mensagem: string };
};

export async function enviarRecado(_anterior: EstadoRecado, formData: FormData): Promise<EstadoRecado> {
  const valores = {
    nome: String(formData.get("nome") ?? ""),
    mensagem: String(formData.get("mensagem") ?? ""),
  };

  const resultado = esquema.safeParse(valores);
  if (!resultado.success) {
    // Erro esperado: devolvemos como VALOR (não lançamos exceção)
    return { ok: false, erros: z.flattenError(resultado.error).fieldErrors, valores };
  }

  await salvarRecado(resultado.data);
  updateTag("recados"); // expira o cache: a lista aparece atualizada na hora
  return { ok: true };
}
