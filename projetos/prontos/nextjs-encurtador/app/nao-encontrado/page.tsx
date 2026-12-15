import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Link não encontrado", robots: { index: false } };

export default function LinkNaoEncontrado() {
  return (
    <div className="py-20 text-center">
      <p className="text-5xl">🔗💥</p>
      <h1 className="mt-4 text-2xl font-bold">Esse link curto não existe</h1>
      <p className="mt-2 text-slate-500">Ele pode ter sido digitado errado ou removido.</p>
      <Link href="/" className="mt-6 inline-block rounded-xl bg-teal-600 px-5 py-3 font-semibold text-white">
        Criar um link
      </Link>
    </div>
  );
}
