"use client";
import { useActionState } from "react";
import { entrar, type EstadoLogin } from "../actions";

export function FormularioEntrar() {
  const [estado, acao, enviando] = useActionState<EstadoLogin, FormData>(entrar, {});

  return (
    <form action={acao} className="mt-6 space-y-3">
      <label className="block text-sm">
        Senha
        <input
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 dark:border-slate-700 dark:bg-slate-900"
        />
      </label>
      {estado.erro && (
        <p role="alert" className="text-sm text-rose-600">
          {estado.erro}
        </p>
      )}
      <button
        disabled={enviando}
        className="w-full rounded-xl bg-teal-600 py-2.5 font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
      >
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
