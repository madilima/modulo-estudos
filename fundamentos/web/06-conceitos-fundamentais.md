# Aula 6 — Conceitos que Fazem Diferença

Esta última aula reúne os conceitos "transversais" — aqueles que não pertencem só ao front, só ao back ou só ao banco, mas que aparecem em qualquer parte de um projeto fullstack e fazem a diferença entre alguém que "só copia código" e alguém que realmente entende o que está construindo.

---

## 1. Lógica de programação

**O que é:** a capacidade de quebrar um problema em passos pequenos e traduzir isso em instruções que o computador executa. É o alicerce de tudo — sem lógica, nenhum framework (React, Spring, Flask) faz sentido.

**Resposta direta:** lógica de programação não é sobre uma linguagem específica, é sobre **raciocínio**. Por isso, quem domina lógica aprende qualquer linguagem nova com muito mais facilidade.

### Elementos básicos de lógica (exemplo em JavaScript, mas o raciocínio vale para qualquer linguagem)

```javascript
// Condicional: tomar decisões
const idade = 20;

if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}

// Repetição: repetir uma ação várias vezes
for (let i = 1; i <= 5; i++) {
  console.log("Contando: " + i);
}

// Função: bloco de código reutilizável
function calcularDesconto(preco, percentual) {
  return preco - (preco * percentual / 100);
}

console.log(calcularDesconto(100, 10)); // 90
```

**Exercício mental que ajuda muito:** antes de escrever código, escreva o passo a passo em português (pseudocódigo):

```
1. Pegar o preço do produto
2. Verificar se o cliente tem cupom de desconto
3. Se tiver, calcular o novo preço com desconto
4. Se não tiver, manter o preço original
5. Mostrar o preço final
```

---

## 2. Estruturas de dados básicas

### Arrays (listas)

Guardam **vários valores em sequência**, acessados por índice (começando do 0).

```javascript
const frutas = ["Maçã", "Banana", "Uva"];

console.log(frutas[0]);       // "Maçã"
console.log(frutas.length);   // 3

frutas.push("Laranja");       // adiciona no final
frutas.pop();                 // remove o último

frutas.forEach((fruta) => {
  console.log(fruta);
});

const frutasMaiusculas = frutas.map((fruta) => fruta.toUpperCase());
```

### Objetos / Dicionários

Guardam dados como **pares de chave e valor**, ao invés de posições numéricas.

```javascript
const usuario = {
  nome: "Ana",
  idade: 28,
  email: "ana@exemplo.com"
};

console.log(usuario.nome);      // "Ana"
console.log(usuario["email"]);  // "ana@exemplo.com"
```

**Resposta direta:** use **array** quando a ordem importa e os itens são parecidos entre si (lista de produtos); use **objeto** quando você quer descrever características de "algo" (dados de um usuário).

### Combinando os dois (o que você mais vai encontrar no dia a dia)

```javascript
const usuarios = [
  { id: 1, nome: "Ana", ativo: true },
  { id: 2, nome: "Bruno", ativo: false },
  { id: 3, nome: "Carla", ativo: true }
];

// Filtrar só os usuários ativos
const ativos = usuarios.filter((usuario) => usuario.ativo);

// Buscar um usuário específico
const encontrado = usuarios.find((usuario) => usuario.id === 2);
```

Isso é exatamente o formato **JSON** que você recebe de uma API — por isso entender arrays e objetos é essencial tanto no front quanto no back.

---

## 3. Autenticação e Autorização

São dois conceitos parecidos, mas diferentes — e essa é uma das perguntas mais comuns em entrevistas.

| Conceito | Pergunta que responde | Exemplo |
|---|---|---|
| **Autenticação** | "Quem é você?" | Login com e-mail e senha |
| **Autorização** | "O que você pode fazer?" | Um usuário comum não pode acessar o painel de admin |

**Resposta direta:** autenticação vem sempre **antes** da autorização — primeiro o sistema confirma sua identidade, depois decide o que você tem permissão de fazer.

### O que é JWT (JSON Web Token)

É o método mais comum hoje para manter um usuário autenticado em uma API. Depois do login, o servidor gera um **token** que o front-end guarda e envia em cada requisição seguinte para provar quem é o usuário.

**Fluxo básico:**

```
1. Usuário envia email + senha para /login
2. Back-end valida e gera um token JWT
3. Front-end guarda esse token (geralmente no localStorage ou em memória)
4. Em cada requisição seguinte, o front envia o token no cabeçalho:
   Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
5. Back-end valida o token antes de responder
```

### Exemplo de requisição autenticada (front-end React)

```jsx
fetch('http://localhost:8080/perfil', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
  .then(res => res.json())
  .then(data => console.log(data));
```

**Resposta direta:** o JWT em si já contém as informações do usuário (codificadas), então o servidor não precisa consultar o banco de dados toda vez só para saber quem está fazendo a requisição — só valida a assinatura do token.

---

## 4. Deploy — colocando o projeto no ar

**Deploy** é o processo de publicar sua aplicação para que outras pessoas possam acessá-la pela internet, e não só no seu computador (`localhost`).

**Resposta direta:** enquanto sua aplicação só roda em `localhost`, ela só existe para você. Deploy é o que transforma um projeto de portfólio em algo que você pode enviar o link para um recrutador acessar.

### Onde fazer deploy de cada parte

| Camada | Onde hospedar (opções fáceis para iniciantes) |
|---|---|
| Front-end (React) | Vercel, Netlify |
| Back-end (Spring / Flask) | Railway, Render |
| Banco de dados | Railway, Render, Supabase (para PostgreSQL) |

### Exemplo de deploy de um front-end React na Vercel (linha de raciocínio)

```bash
# 1. Ter o projeto no GitHub (aula anterior)
# 2. Criar conta na Vercel e conectar com o GitHub
# 3. Selecionar o repositório
# 4. A Vercel detecta automaticamente que é um projeto React/Vite
# 5. Clicar em "Deploy"
```

### Exemplo de deploy de back-end (Flask) no Render (linha de raciocínio)

```bash
# 1. Ter o projeto no GitHub, com um arquivo requirements.txt listando as dependências
# 2. Criar conta no Render e conectar o repositório
# 3. Definir o comando de start, por exemplo:
gunicorn app:app
# 4. Configurar variáveis de ambiente (ex: URL do banco de dados)
# 5. Clicar em "Deploy"
```

**Resposta direta sobre variáveis de ambiente:** são configurações sensíveis (senhas, chaves de API, URL de banco) que **nunca** devem ficar escritas diretamente no código — ficam guardadas separadamente na plataforma de hospedagem e acessadas via código (ex: `process.env.DATABASE_URL` em Node, `os.environ.get('DATABASE_URL')` em Python).

---

## 5. Juntando tudo — visão de um projeto fullstack completo

```
[Usuário] 
   |
   v
[Front-end: React] --- hospedado na Vercel
   |
   | (requisições HTTP com fetch, algumas com token JWT)
   v
[Back-end: Spring ou Flask] --- hospedado no Render
   |
   | (consultas via ORM: JPA ou SQLAlchemy)
   v
[Banco de Dados: PostgreSQL] --- hospedado no Render/Supabase
```

Toda a jornada de aprendizado seguida nas 6 aulas se conecta assim:

1. **Fundamentos da web** → entender como cliente e servidor se falam (HTTP)
2. **Front-end (React)** → construir a interface que o usuário usa
3. **Back-end (Java/Spring ou Python/Flask)** → construir a API que processa as regras
4. **Banco de dados** → guardar os dados de forma permanente
5. **Git e GitHub** → versionar e compartilhar o código
6. **Conceitos fundamentais** → lógica, estruturas de dados, autenticação e deploy — o que junta tudo e coloca no ar

---

## Resumo rápido (perguntas e respostas diretas)

**O que é lógica de programação?**
A capacidade de quebrar um problema em passos e traduzir isso em instruções executáveis — a base de tudo, independente da linguagem.

**Qual a diferença entre array e objeto?**
Array guarda uma lista ordenada de valores; objeto guarda dados descritos por pares chave-valor.

**Qual a diferença entre autenticação e autorização?**
Autenticação confirma quem você é; autorização define o que você pode fazer.

**O que é JWT?**
Um token gerado após o login que o front-end envia em cada requisição para provar a identidade do usuário, sem precisar reenviar login e senha toda vez.

**O que é deploy?**
O processo de publicar sua aplicação (front, back e banco) em servidores acessíveis pela internet, saindo do ambiente local (`localhost`).

---

## Conclusão do curso

Com essas 6 aulas, você tem o mapa completo do que é necessário para começar em fullstack:

1. Fundamentos da Web
2. Front-end com React
3. Back-end com Java/Spring e Python/Flask
4. Banco de Dados
5. Git e GitHub
6. Conceitos Fundamentais (lógica, estruturas de dados, autenticação, deploy)

**Próximo passo prático recomendado:** escolha um projeto pequeno (ex: uma lista de tarefas com login) e construa ele do zero, aplicando uma aula de cada vez — é construindo que esse conhecimento realmente se fixa.
