"use client";
import { useActionState, useState } from "react";
import { encurtar, type EstadoEncurtar } from "./actions";

const classeCampo =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30 dark:border-slate-700 dark:bg-slate-900";

export function FormularioEncurtar() {
  const [estado, acao, enviando] = useActionState<EstadoEncurtar, FormData>(encurtar, {});
  const [copiado, setCopiado] = useState<string | null>(null);

  async function copiar(texto: string) {
    await navigator.clipboard.writeText(texto); // API do navegador: só em Client Component
    setCopiado(texto);
  }

  return (
    <>
      <form action={acao} className="space-y-3" noValidate>
        <div>
          <label htmlFor="url" className="sr-only">
            Endereço longo
          </label>
          <input
            id="url"
            name="url"
            type="url"
            placeholder="Cole aqui um endereço longo (https://...)"
            defaultValue={estado.valores?.url}
            aria-invalid={!!estado.erros?.url}
            className={classeCampo}
          />
          {estado.erros?.url && <p className="mt-1 text-sm text-rose-600">{estado.erros.url[0]}</p>}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="codigo" className="sr-only">
              Apelido (opcional)
            </label>
            <input
              id="codigo"
              name="codigo"
              placeholder="Apelido opcional (ex.: meu-curriculo)"
              defaultValue={estado.valores?.codigo}
              aria-invalid={!!estado.erros?.codigo}
              className={classeCampo}
            />
            {estado.erros?.codigo && <p className="mt-1 text-sm text-rose-600">{estado.erros.codigo[0]}</p>}
          </div>
          <button
            disabled={enviando}
            className="h-[50px] rounded-xl bg-teal-600 px-6 font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
          >
            {enviando ? "Encurtando…" : "Encurtar"}
          </button>
        </div>
      </form>

      {estado.criado && (
        <div role="status" className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-4 dark:border-teal-900 dark:bg-teal-950">
          <p className="text-sm text-slate-600 dark:text-slate-300">Seu link curto:</p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <a href={`/${estado.criado.codigo}`} className="text-lg font-bold text-teal-700 dark:text-teal-300" target="_blank">
              {estado.criado.urlCurta}
            </a>
            <button
              onClick={() => copiar(estado.criado!.urlCurta)}
              className="rounded-lg border border-teal-300 px-3 py-1 text-sm dark:border-teal-800"
            >
              {copiado === estado.criado.urlCurta ? "Copiado ✓" : "Copiar"}
            </button>
          </div>
          <p className="mt-1 truncate text-xs text-slate-500">→ {estado.criado.destino}</p>
        </div>
      )}
    </>
  );
}
