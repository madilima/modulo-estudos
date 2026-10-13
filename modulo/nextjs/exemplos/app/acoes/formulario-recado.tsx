"use client";
import { useActionState } from "react";
import { enviarRecado, type EstadoRecado } from "./actions";

const INICIAL: EstadoRecado = { ok: false };

export function FormularioRecado() {
  // O mesmo hook do React 19, mas agora a action roda no SERVIDOR
  const [estado, acao, enviando] = useActionState(enviarRecado, INICIAL);

  return (
    <form action={acao} className="space-y-3" noValidate>
      <label className="block text-sm">
        Seu nome
        <input
          name="nome"
          defaultValue={estado.valores?.nome}
          className="mt-1 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
      </label>
      {estado.erros?.nome && <p className="text-sm text-red-600">{estado.erros.nome[0]}</p>}

      <label className="block text-sm">
        Mensagem
        <textarea
          name="mensagem"
          rows={3}
          defaultValue={estado.valores?.mensagem}
          className="mt-1 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
      </label>
      {estado.erros?.mensagem && <p className="text-sm text-red-600">{estado.erros.mensagem[0]}</p>}

      <button
        disabled={enviando}
        className="rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Deixar recado"}
      </button>
      {estado.ok && (
        <p role="status" className="text-sm text-green-600">
          Recado publicado!
        </p>
      )}
    </form>
  );
}
