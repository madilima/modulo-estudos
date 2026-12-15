import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Sobre", description: `Quem escreve o ${SITE.nome}.` };

export default function PaginaSobre() {
  return (
    <div className="conteudo-post">
      <h1>Sobre</h1>
      <p>
        O <strong>{SITE.nome}</strong> reúne anotações de estudo de {SITE.autora}: React, Next.js, COBOL e boas
        práticas de desenvolvimento.
      </p>
      <p>
        Este site é um projeto de estudo feito com <strong>Next.js 16</strong>. Os posts são arquivos Markdown na pasta{" "}
        <code>conteudo/posts</code>, transformados em páginas estáticas no build.
      </p>
    </div>
  );
}
