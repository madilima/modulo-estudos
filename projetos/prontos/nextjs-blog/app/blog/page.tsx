import type { Metadata } from "next";
import { listarResumos } from "@/lib/posts";
import { BuscaPosts } from "./busca-posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Todos os posts do Caderno Dev.",
};

export default function PaginaBlog() {
  // O servidor lê os posts e entrega só os RESUMOS (sem o texto inteiro)
  // ao Client Component: menos dados viajando para o navegador
  const posts = listarResumos();

  return (
    <>
      <h1 className="text-3xl font-bold">Blog</h1>
      <BuscaPosts posts={posts} />
    </>
  );
}
