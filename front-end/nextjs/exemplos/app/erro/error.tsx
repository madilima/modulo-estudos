"use client"; // error.tsx precisa ser Client Component

// Pega erros de renderização desta pasta e das subpastas (como /erro/quebrado).
// O layout continua na tela; só este pedaço é trocado.
export default function ErroDaSecao({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-100">
      <h2 className="text-lg font-bold">😵 Algo deu errado nesta parte do site</h2>
      {/* Em produção, a mensagem real fica escondida (pode ter dados sensíveis):
          aparece só um "digest" para achar o erro nos logs do servidor */}
      <p className="mt-2 text-sm">{error.message}</p>
      {error.digest && <p className="mt-1 text-xs">Código do erro: {error.digest}</p>}
      <button onClick={() => retry()} className="mt-4 rounded-md bg-red-600 px-4 py-2 font-semibold text-white">
        Tentar de novo
      </button>
    </div>
  );
}
