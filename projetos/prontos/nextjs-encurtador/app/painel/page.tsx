import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { estatisticas, listarLinks } from "@/lib/links";
import { exigirLogin } from "@/lib/sessao";
import { excluirLink, sair } from "../actions";

export const metadata: Metadata = { title: "Painel", robots: { index: false } };

const formatarData = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" })
    : "—";

// Tudo o que depende do login e do banco fica aqui dentro, sob <Suspense>.
// exigirLogin() lê cookies(): isso já faz a parte rodar a cada requisição.
async function ConteudoPainel() {
  await exigirLogin();
  const links = listarLinks();
  const { cliques } = estatisticas();

  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">Links</p>
          <p className="text-3xl font-bold">{links.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">Cliques</p>
          <p className="text-3xl font-bold">{cliques}</p>
        </div>
      </div>

      {links.length === 0 ? (
        <p className="mt-10 text-center text-slate-500">
          Nenhum link ainda. <Link href="/" className="text-teal-600 underline">Crie o primeiro</Link>.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-sm">
            <thead className="text-left text-slate-500">
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="p-3">Código</th>
                <th className="p-3">Destino</th>
                <th className="p-3 text-right">Cliques</th>
                <th className="p-3">Último clique</th>
                <th className="p-3">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {links.map((link) => (
                <tr key={link.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                  <td className="p-3 font-mono font-semibold">
                    <a href={`/${link.codigo}`} target="_blank" className="text-teal-700 dark:text-teal-300">
                      /{link.codigo}
                    </a>
                  </td>
                  <td className="max-w-xs truncate p-3 text-slate-600 dark:text-slate-400" title={link.url}>
                    {link.url}
                  </td>
                  <td className="p-3 text-right tabular-nums">{link.cliques}</td>
                  <td className="p-3 whitespace-nowrap text-slate-500">{formatarData(link.ultimoClique)}</td>
                  <td className="p-3 text-right">
                    {/* Formulário com Server Action: funciona até sem JavaScript */}
                    <form action={excluirLink}>
                      <input type="hidden" name="id" value={link.id} />
                      <button className="text-rose-600 hover:underline" aria-label={`Excluir /${link.codigo}`}>
                        Excluir
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default function PaginaPainel() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Painel</h1>
        <form action={sair}>
          <button className="text-sm text-slate-500 hover:underline">Sair</button>
        </form>
      </div>
      <Suspense fallback={<p className="mt-6 animate-pulse text-slate-400">Carregando links…</p>}>
        <ConteudoPainel />
      </Suspense>
    </div>
  );
}
