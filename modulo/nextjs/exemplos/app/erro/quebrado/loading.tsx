// Mostrado na hora, enquanto a página da mesma pasta carrega
// (o Next.js envolve a página num <Suspense> com isto como fallback)
export default function Carregando() {
  return <p className="animate-pulse text-zinc-500">Carregando a página…</p>;
}
