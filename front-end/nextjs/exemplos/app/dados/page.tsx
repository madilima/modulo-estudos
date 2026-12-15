// Três jeitos de lidar com dados na mesma página (modelo Cache Components):
//  1. conteúdo estático           → entra no HTML gerado no build
//  2. dados com "use cache"       → também entram no HTML do build e são revalidados
//  3. dados de cada requisição    → dentro de <Suspense>: o fallback vai no HTML
//                                   e o conteúdo chega depois (streaming)
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Dados e cache" };

type Citacao = { id: number; quote: string; author: string };

// 2) Cache no nível dos DADOS: o resultado é guardado e reaproveitado
async function buscarCitacoes(): Promise<Citacao[]> {
  "use cache";
  cacheLife("hours"); // considerado velho depois de 1 hora (revalida em segundo plano)
  cacheTag("citacoes"); // permite invalidar depois com updateTag/revalidateTag
  const resposta = await fetch("https://dummyjson.com/quotes?limit=3");
  const dados: { quotes: Citacao[] } = await resposta.json();
  return dados.quotes;
}

async function Citacoes() {
  const citacoes = await buscarCitacoes();
  return (
    <ul className="space-y-2">
      {citacoes.map((c) => (
        <li key={c.id} className="text-sm">
          “{c.quote}” <span className="text-zinc-500">— {c.author}</span>
        </li>
      ))}
    </ul>
  );
}

// 3a) Dado que precisa ser NOVO a cada requisição
async function HorarioDaRequisicao() {
  await connection(); // "espere a requisição chegar": não roda no build
  const agora = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo" });
  return <p className="font-mono text-2xl">{agora}</p>;
}

// 3b) Dado lento e sem cache: a página não espera por ele
async function ProdutoLento() {
  const resposta = await fetch("https://dummyjson.com/products/1?delay=2000&select=title,price");
  const produto: { title: string; price: number } = await resposta.json();
  return (
    <p>
      {produto.title} — US$ {produto.price}
    </p>
  );
}

function Caixa({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-2 font-semibold">{titulo}</h2>
      {children}
    </section>
  );
}

export default function PaginaDados() {
  return (
    <>
      {/* 1) Estático */}
      <h1 className="text-2xl font-bold">Dados, cache e streaming</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Recarregue a página: o horário muda, as citações não (estão em cache) e o produto chega depois.
      </p>

      <Caixa titulo='Citações com "use cache" (vêm prontas no HTML)'>
        <Citacoes />
      </Caixa>

      <Caixa titulo="Horário desta requisição (connection + Suspense)">
        <Suspense fallback={<p className="text-zinc-400">Calculando…</p>}>
          <HorarioDaRequisicao />
        </Suspense>
      </Caixa>

      <Caixa titulo="Dado lento sem cache (2 segundos, chega por streaming)">
        <Suspense fallback={<p className="animate-pulse text-zinc-400">Carregando produto…</p>}>
          <ProdutoLento />
        </Suspense>
      </Caixa>
    </>
  );
}
