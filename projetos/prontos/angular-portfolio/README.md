# Portfólio em Angular

O meu portfólio, no ar em [madu.dev](https://madu.dev): apresentação, experiência, projetos, formação e contato, em português e inglês, com um dragão de ossos desenhado em canvas voando atrás do mouse.

O que cada parte ensina está no [guia de estudo](ESTUDO.md).

## Tecnologias

- Angular 22 (componentes standalone, signals, `@if`/`@for`)
- TypeScript
- Canvas 2D para o dragão
- Vitest para os testes
- GitHub Actions + GitHub Pages para publicar

## Como rodar

```bash
npm install
```

```bash
npm start
```

Depois acesse <http://localhost:4200/>.

```bash
npm test
```

```bash
npm run build
```

O build fica em `dist/portfolio/browser/`. O workflow `.github/workflows/deploy.yml` faz o build a cada push na `main`, copia o `index.html` para `404.html` (fallback de uma página só) e publica no GitHub Pages.

## Estrutura

```
src/app/
├── i18n/idioma.ts        idioma atual (signal), título e descrição da página
├── pages/portfolio/      a página: junta todas as seções
└── components/
    ├── menu/             navegação, seção ativa e troca de idioma
    ├── sobre/ experiencia/ projetos/ educacao/ contato/
    └── dragao/           o canvas e a animação do dragão
public/assets/            ícones, fotos dos projetos e currículos
```

Para acrescentar um projeto, inclua um item na lista de `components/projetos/projetos.ts` e a foto em `public/assets/imagens`.

Cópia do repositório [madilima/portfolio-angular](https://github.com/madilima/portfolio-angular).
