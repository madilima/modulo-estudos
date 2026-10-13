// Dados gerais do site, usados no layout, nos metadados, no sitemap e no RSS
export const SITE = {
  nome: "Caderno Dev",
  descricao: "Anotações de estudo sobre React, Next.js, COBOL e boas práticas.",
  autora: "Maria Pereira",
  // Em produção, defina NEXT_PUBLIC_SITE_URL com o endereço real do site
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
