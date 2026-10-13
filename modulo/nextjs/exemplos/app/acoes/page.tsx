import type { Metadata } from "next";
import { listarRecados } from "@/lib/recados";
import { FormularioRecado } from "./formulario-recado";

export const metadata: Metadata = { title: "Server Actions" };

const formatador = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

export default async function PaginaAcoes() {
  // Leitura direta da "camada de dados", sem API no meio
  const recados = await listarRecados();

  return (
    <>
      <h1 className="text-2xl font-bold">Livro de visitas (Server Actions)</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        O formulário chama uma função do servidor. Ela valida com Zod, salva e invalida o cache da lista.
      </p>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <FormularioRecado />

        <ul className="space-y-3">
          {recados.map((recado) => (
            <li key={recado.id} className="rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
              <p>{recado.mensagem}</p>
              <p className="mt-1 text-xs text-zinc-500">
                {recado.nome} · {formatador.format(new Date(recado.criadoEm))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
