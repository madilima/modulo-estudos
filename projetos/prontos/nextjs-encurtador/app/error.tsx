"use client";

// Erros inesperados (banco fora do ar, bug...) caem aqui, sem derrubar o layout
export default function Erro({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-md py-20 text-center">
      <p className="text-5xl">😵</p>
      <h1 className="mt-4 text-2xl font-bold">Algo deu errado</h1>
      <p className="mt-2 text-sm text-slate-500">
        Tente de novo. Se continuar, avise informando o código {error.digest ?? "(sem código)"}.
      </p>
      <button onClick={() => retry()} className="mt-6 rounded-xl bg-teal-600 px-5 py-2.5 font-semibold text-white">
        Tentar de novo
      </button>
    </div>
  );
}
