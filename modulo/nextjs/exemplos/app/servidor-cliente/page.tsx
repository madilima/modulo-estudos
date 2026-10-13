// Server Component (padrão): pode ler arquivos, banco e segredos.
// O código desta função NUNCA vai para o navegador.
import type { Metadata } from "next";
import os from "node:os";
import { Contador } from "./contador";
import { PainelExpansivel } from "./painel-expansivel";

export const metadata: Metadata = { title: "Server x Client" };

// Lido uma vez quando o módulo carrega (é o mesmo para todas as visitas,
// então entra no HTML gerado no build)
const infoDoServidor = {
  sistema: `${os.type()} ${os.arch()}`,
  node: process.version,
  // Isto só existe no servidor. No navegador, process.env.HOME não existe.
  temVariavelSecreta: Boolean(process.env.HOME),
};

export default function PaginaServidorCliente() {
  return (
    <>
      <h1 className="text-2xl font-bold">Server Components x Client Components</h1>

      <section className="mt-6 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="font-semibold">🖥️ Isto foi renderizado no servidor</h2>
        <p className="text-sm">
          Sistema: {infoDoServidor.sistema} · Node {infoDoServidor.node}
        </p>
        <p className="text-sm">Leu uma variável de ambiente do servidor: {infoDoServidor.temVariavelSecreta ? "sim" : "não"}</p>
      </section>

      <section className="mt-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="font-semibold">🖱️ Client Component (tem estado e evento de clique)</h2>
        {/* O servidor passa dados para o cliente por PROPS (precisam ser serializáveis) */}
        <Contador inicial={10} />
      </section>

      {/* Server Component passado como children de um Client Component:
          o conteúdo é renderizado no servidor e só "encaixado" no cliente */}
      <PainelExpansivel titulo="Abrir conteúdo vindo do servidor">
        <p className="text-sm">
          Este parágrafo foi renderizado no servidor (veja: ele sabe que o servidor usa Node{" "}
          {infoDoServidor.node}), mas o botão que mostra e esconde é do cliente.
        </p>
      </PainelExpansivel>
    </>
  );
}
