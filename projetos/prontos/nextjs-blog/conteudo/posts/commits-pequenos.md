---
titulo: Commits pequenos, histórico legível
data: 2026-10-12
resumo: Três hábitos de Git que tornam qualquer projeto mais fácil de revisar e de consertar.
tags: git, boas-praticas
---

Um bom histórico de Git é uma documentação que ninguém precisou escrever. Três hábitos ajudam muito:

## 1. Um assunto por commit

"Corrige cálculo do frete" é um commit. "Corrige frete, muda cor do botão e atualiza dependências" são três.

## 2. Mensagens que explicam o porquê

```text
Corrige frete grátis acima de R$ 299

O limite era comparado em reais, mas o subtotal está em centavos.
```

O código mostra **o que** mudou; a mensagem conta **por quê**.

## 3. Revise antes de commitar

```bash
git diff --staged
```

Ler o que vai entrar evita commitar arquivos de teste, senhas e `console.log` esquecidos.
