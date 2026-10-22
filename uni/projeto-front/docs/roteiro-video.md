# Roteiro do vídeo (3 a 5 minutos)

Duração sugerida: **cerca de 4 min 30 s**. O vídeo precisa ser entregue em **MP4** e o código precisa estar **legível**.

## Antes de gravar

- Rode `npm run dev` e, no Painel da secretaria, clique em **Restaurar dados de exemplo** (assim a demonstração começa sempre igual).
- No editor, aumente a fonte para **18–20 px** (VS Code: `Ctrl/Cmd +`) e feche painéis laterais desnecessários.
- No navegador, use zoom de 110–125% e deixe só uma aba aberta.
- Combine quem fala em cada parte (dá para dividir as 6 partes entre os integrantes).

## Partes

| Tempo | O que mostrar | O que falar |
|-------|---------------|-------------|
| **0:00 – 0:30** | Tela de entrada | Nome do grupo e do sistema. Problema: a instituição oferta turmas e os alunos se matriculam. Duas visões: secretaria e aluno. Tecnologias: React, Bootstrap, React Router e uma API Express. |
| **0:30 – 1:30** | Secretaria → **Painel**, depois **Turmas → Nova turma** | Painel: ocupação, carga dos professores, disciplinas sem oferta. Na nova turma: escolher *INF201*, marcar **23**, sala **Lab 2** → aparece o choque de sala e o choque de horário da professora Ana. Clicar em **Sugerir professor** (menor carga entre os livres), trocar sala para **C303**, salvar. Mostrar a turma criada e a **Grade**. |
| **1:30 – 2:30** | Sair → entrar como **Júlia** → **Fazer matrícula** | Explicar o código de horário (21 = segunda de manhã). Mostrar os motivos de turmas indisponíveis (lotada, pré-requisito, choque). Matricular em *INF202* e mostrar a barra de créditos subindo. Em *INF401*, mostrar "pedido em análise". |
| **2:30 – 3:00** | Secretaria → **Solicitações** → deferir #2. Voltar como Júlia | A quebra de pré-requisito deferida libera a matrícula em *INF401*. Mostrar **Minhas matrículas** e o **Comprovante**. |
| **3:00 – 4:15** | **Código** (ver lista abaixo) | Mostrar as partes importantes do código. |
| **4:15 – 4:30** | Tela do sistema | Fechamento: casos de uso implementados e o que aprenderam. |

## Trechos de código para mostrar (3:00 – 4:15)

Mostre cada arquivo por ~10–15 segundos, com o trecho selecionado:

1. **`src/App.jsx`** — as rotas da secretaria e do aluno e a `RotaProtegida` (rotas + Context).
2. **`src/hooks/useColecoes.js`** — `useEffect` buscando os dados na API com `Promise.all` e a função de limpeza (**ciclo de vida**).
3. **`src/services/api.js`** — `fetch` com GET/POST/PUT/DELETE e o tratamento de erro (**integração com back-end**).
4. **`shared/regras.js` → `problemasMatricula`** — as regras de matrícula (vagas, pré-requisito, choque de horário, créditos). Comentar que o **mesmo arquivo** é usado pela API em `server/server.js`.
5. **`src/pages/secretaria/FormularioTurma.jsx`** — formulário controlado: `validarTurma(valores, dados)` recalculado a cada renderização e o botão desabilitado enquanto há pendências (**formulários + renderização condicional**).
6. **`src/pages/aluno/Ofertas.jsx` → `CartaoOferta`** — o cartão muda conforme a situação: matriculado, disponível ou indisponível (**renderização condicional + listas com `key`**).
7. **`src/components/ErrorBoundary.jsx`** (opcional) — componente de classe com métodos de ciclo de vida.

## Dica de gravação

- macOS: `Cmd + Shift + 5` grava a tela e salva em `.mov`; converta para MP4 (QuickTime → Exportar, ou um conversor online).
- Windows: `Win + Alt + R` (Xbox Game Bar) já grava em MP4.
- OBS Studio (gratuito) grava direto em MP4 nos dois sistemas.
