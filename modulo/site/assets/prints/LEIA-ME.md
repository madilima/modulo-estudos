# Prints dos projetos

Coloque aqui as imagens dos projetos publicados. O nome do arquivo precisa ser
o **apelido** do projeto, que está em `site/gerar-dados.js`, na lista
`publicados`:

```
hairday.png
convert.png
refund-system.png
vscode-portfolio.png
refund-system-backend.png
rocketlog.png
support-ticket.png
gestao-vagas.png
senhor-dos-aneis.png
```

Formatos aceitos: `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`.

Depois de salvar as imagens, rode:

```bash
node site/gerar-dados.js
```

O cartão do projeto passa a mostrar o print no lugar da capa tipográfica.
Enquanto não houver imagem, o cartão continua funcionando normalmente — só com
o nome do projeto sobre uma trama discreta.

Dica: um print de 1200×750 (proporção 16:10) cai bem no recorte do cartão, que
mostra a imagem a partir do topo.
