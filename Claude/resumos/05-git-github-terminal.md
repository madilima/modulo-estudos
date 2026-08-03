# Aula 5 — Git, GitHub e Terminal

## O que é Git?

**Git** é um **sistema de controle de versão**. Ele registra o histórico de todas as mudanças feitas no código, permitindo voltar no tempo, comparar versões e trabalhar em equipe sem sobrescrever o trabalho dos outros.

**Resposta direta:** Git roda **localmente no seu computador** — é a ferramenta em si, não um site.

## O que é GitHub?

**GitHub** é uma **plataforma online** que hospeda repositórios Git na nuvem, permitindo colaboração, backup do código e portfólio público.

**Resposta direta:** Git é a ferramenta, GitHub é o serviço na nuvem que guarda e compartilha o que o Git versiona. Existem outros serviços parecidos (GitLab, Bitbucket), mas o GitHub é o mais usado no mercado.

```
[Seu computador: Git] ---> push ---> [Nuvem: GitHub]
[Seu computador: Git] <--- pull  <--- [Nuvem: GitHub]
```

---

## 1. Por que isso é indispensável

- Nenhuma empresa contrata sem esperar que você saiba usar Git
- É como você compartilha e mostra seus projetos (portfólio)
- Permite trabalhar em equipe sem apagar o trabalho de ninguém
- Permite reverter erros — voltar para uma versão anterior do código quando algo quebra

---

## 2. Terminal / Linha de comando — o básico necessário

Git é usado principalmente via **terminal** (linha de comando). Antes de mais nada, você precisa saber navegar por ele.

### Comandos básicos de navegação

| Comando | O que faz | Exemplo |
|---|---|---|
| `pwd` | Mostra a pasta atual (Linux/Mac) | `pwd` |
| `cd` | Entra em uma pasta | `cd projetos` |
| `cd ..` | Volta uma pasta | `cd ..` |
| `ls` | Lista arquivos e pastas (Linux/Mac) | `ls` |
| `dir` | Lista arquivos e pastas (Windows) | `dir` |
| `mkdir` | Cria uma pasta nova | `mkdir meu-projeto` |
| `touch` | Cria um arquivo vazio (Linux/Mac) | `touch index.html` |
| `rm` | Remove um arquivo | `rm arquivo.txt` |
| `rm -r` | Remove uma pasta e seu conteúdo | `rm -r pasta-antiga` |
| `clear` | Limpa a tela do terminal | `clear` |

### Exemplo prático de navegação

```bash
pwd
# /home/usuario

mkdir meu-projeto
cd meu-projeto
touch index.html style.css script.js
ls
# index.html  style.css  script.js
```

**Resposta direta:** o terminal é só uma forma de dar comandos ao computador digitando texto, em vez de clicar em ícones. No começo parece mais difícil, mas é muito mais rápido depois que você pega o costume.

---

## 3. Configurando o Git (feito uma única vez)

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seuemail@exemplo.com"
```

Isso identifica quem fez cada alteração no histórico do projeto.

---

## 4. O fluxo básico do Git

### Iniciando um repositório

```bash
git init
```

Isso transforma a pasta atual em um repositório Git (cria uma pasta oculta `.git` que guarda todo o histórico).

### Os três estágios do Git

```
[Diretório de trabalho] --add--> [Área de Stage] --commit--> [Repositório (histórico)]
```

| Estágio | O que significa |
|---|---|
| Diretório de trabalho | Onde você edita os arquivos normalmente |
| Área de stage (`git add`) | Onde você "separa" o que quer incluir no próximo commit |
| Repositório (`git commit`) | Onde a mudança fica registrada permanentemente no histórico |

### Comandos do dia a dia

```bash
# Ver o status atual (o que mudou, o que está em stage, etc.)
git status

# Adicionar um arquivo específico à área de stage
git add index.html

# Adicionar TODOS os arquivos modificados
git add .

# Registrar as mudanças no histórico (commit)
git commit -m "Adiciona estrutura inicial da página"

# Ver o histórico de commits
git log
```

**Resposta direta:** um **commit** é como um "print" (foto) do estado do projeto naquele momento, com uma mensagem explicando o que mudou. Quanto mais claras e específicas as mensagens, mais fácil entender o histórico depois.

---

## 5. Trabalhando com o GitHub

### Criando o vínculo entre seu Git local e o GitHub

1. Crie um repositório vazio no site do GitHub
2. Conecte seu repositório local a ele:

```bash
git remote add origin https://github.com/seu-usuario/meu-projeto.git
```

3. Envie seu código para o GitHub:

```bash
git push -u origin main
```

### Trazendo mudanças do GitHub para o seu computador

```bash
git pull origin main
```

### Clonando um projeto que já existe no GitHub

```bash
git clone https://github.com/usuario/nome-do-repositorio.git
```

**Resposta direta:**
- `push` = enviar suas mudanças locais para o GitHub
- `pull` = trazer as mudanças do GitHub para o seu computador
- `clone` = baixar um repositório inteiro do GitHub pela primeira vez

---

## 6. Branches — trabalhando em paralelo sem bagunçar o projeto

Uma **branch** (ramificação) é uma "cópia paralela" do projeto onde você pode fazer mudanças sem afetar a versão principal (geralmente chamada `main`).

```bash
# Criar e já mudar para uma nova branch
git checkout -b nova-funcionalidade

# Ver todas as branches existentes
git branch

# Voltar para a branch principal
git checkout main

# Juntar as mudanças de uma branch na main
git merge nova-funcionalidade
```

**Exemplo de fluxo prático:**

```bash
git checkout -b login-usuario
# ... faz alterações no código ...
git add .
git commit -m "Implementa tela de login"
git checkout main
git merge login-usuario
git push origin main
```

**Resposta direta:** branches existem para você desenvolver uma funcionalidade nova (ou corrigir um bug) sem correr o risco de quebrar a versão que já está funcionando (`main`).

---

## 7. Pull Request (PR) — colaboração no GitHub

Um **Pull Request** é uma solicitação para juntar as mudanças de uma branch a outra (geralmente para a `main`), permitindo que outras pessoas revisem o código antes de aceitar.

**Fluxo típico em equipe:**

1. Você cria uma branch e faz suas alterações
2. Sobe (`push`) essa branch para o GitHub
3. Abre um **Pull Request** no site do GitHub
4. Colegas revisam, comentam, pedem ajustes
5. Quando aprovado, o PR é "mergeado" (unido) à `main`

**Resposta direta:** Pull Request não é um comando do Git — é uma funcionalidade do GitHub (a "ponte" entre branches, com espaço para revisão e discussão).

---

## 8. Arquivo `.gitignore`

Serve para dizer ao Git quais arquivos/pastas **não devem** ser versionados (ex: senhas, dependências, arquivos temporários).

```
# .gitignore
node_modules/
.env
*.log
venv/
```

**Resposta direta:** sem isso, você corre o risco de subir arquivos sensíveis (senhas, chaves de API) ou pastas gigantes e desnecessárias (como `node_modules`) para o GitHub.

---

## 9. Cheat sheet — comandos mais usados no dia a dia

```bash
git init                        # inicia um repositório
git clone <url>                 # baixa um repositório existente
git status                      # vê o que mudou
git add .                       # adiciona tudo à área de stage
git commit -m "mensagem"        # registra as mudanças
git push origin main            # envia para o GitHub
git pull origin main            # traz mudanças do GitHub
git checkout -b nome-da-branch  # cria e muda para uma nova branch
git merge nome-da-branch        # junta uma branch na atual
git log                         # vê o histórico de commits
```

---

## Resumo rápido (perguntas e respostas diretas)

**Qual a diferença entre Git e GitHub?**
Git é a ferramenta de controle de versão que roda no seu computador; GitHub é a plataforma na nuvem que hospeda esses repositórios.

**O que é um commit?**
Um registro (com mensagem) de um conjunto de mudanças no código, salvo no histórico do projeto.

**O que é uma branch?**
Uma linha paralela de desenvolvimento, usada para trabalhar em algo novo sem afetar a versão principal do projeto.

**O que é um Pull Request?**
Uma solicitação no GitHub para unir as mudanças de uma branch a outra, geralmente passando por revisão antes.

**Para que serve o `.gitignore`?**
Para impedir que certos arquivos ou pastas (senhas, dependências, arquivos temporários) sejam enviados ao repositório.

---

## Próximos passos

Com controle de versão dominado, a última aula (Conceitos Fundamentais) fecha o ciclo com lógica de programação, estruturas de dados, autenticação e deploy — o que realmente coloca seu projeto fullstack "no ar".
