# Aula 1 — Fundamentos da Web

## O que é?

Antes de escrever qualquer linha de código, você precisa entender **como a internet funciona por baixo dos panos**. Isso é o que separa quem só "decora comandos" de quem realmente entende o que está fazendo.

---

## 1. Cliente e Servidor

A web funciona no modelo **cliente-servidor**:

- **Cliente**: é o navegador (Chrome, Firefox, etc.) ou qualquer aplicativo que faz uma solicitação.
- **Servidor**: é a máquina que recebe a solicitação, processa e devolve uma resposta.

**Exemplo do dia a dia:**
Quando você digita `google.com` no navegador, seu navegador (cliente) manda um pedido para os servidores do Google, que respondem com o HTML da página de busca.

```
Cliente (navegador) ---> Requisição ---> Servidor
Cliente (navegador) <--- Resposta    <--- Servidor
```

---

## 2. O que é uma URL

Uma URL é o "endereço" de um recurso na web. Ela tem partes bem definidas:

```
https://www.exemplo.com.br:443/produtos/tenis?cor=azul&tamanho=42#detalhes
```

| Parte | O que é |
|---|---|
| `https` | Protocolo usado |
| `www.exemplo.com.br` | Domínio |
| `443` | Porta (geralmente oculta, padrão do HTTPS) |
| `/produtos/tenis` | Caminho (path) do recurso |
| `?cor=azul&tamanho=42` | Query string (parâmetros) |
| `#detalhes` | Fragmento (âncora dentro da página) |

---

## 3. DNS — Domain Name System

Computadores se comunicam por **endereços IP** (ex: `142.250.219.14`), não por nomes como "google.com". O **DNS** é o serviço que traduz nomes de domínio em IPs.

**Fluxo simplificado:**

1. Você digita `google.com`
2. Seu computador pergunta ao servidor DNS: "qual o IP disso?"
3. O DNS responde com o IP
4. Seu navegador se conecta diretamente a esse IP

**Resposta direta:** DNS é tipo a agenda de contatos da internet — você lembra do nome, o DNS lembra do "número" (IP).

---

## 4. HTTP e HTTPS

**HTTP** (HyperText Transfer Protocol) é o protocolo usado para trafegar dados entre cliente e servidor. **HTTPS** é a versão criptografada (segura) dele.

### Métodos HTTP mais usados

| Método | Uso | Exemplo |
|---|---|---|
| `GET` | Buscar dados | Listar produtos |
| `POST` | Criar um novo dado | Cadastrar usuário |
| `PUT` | Atualizar um dado por completo | Editar perfil inteiro |
| `PATCH` | Atualizar parte de um dado | Mudar só o e-mail |
| `DELETE` | Remover um dado | Excluir conta |

### Exemplo de requisição HTTP (visão simplificada)

```http
GET /produtos/42 HTTP/1.1
Host: www.exemplo.com.br
```

### Exemplo de resposta

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 42,
  "nome": "Tênis Azul",
  "preco": 199.90
}
```

### Códigos de status HTTP (os mais importantes)

| Código | Significado |
|---|---|
| `200` | OK — deu certo |
| `201` | Criado com sucesso |
| `301` | Redirecionamento permanente |
| `400` | Erro do cliente (requisição mal formada) |
| `401` | Não autenticado |
| `403` | Sem permissão |
| `404` | Não encontrado |
| `500` | Erro interno do servidor |

**Dica prática:** quando algo der errado no seu projeto, o primeiro lugar a olhar é o código de status HTTP retornado. Ele já te diz se o problema é seu (front) ou do servidor (back).

---

## 5. Como o navegador renderiza uma página

1. O navegador recebe o **HTML** e começa a montar o **DOM** (Document Object Model — a estrutura da página em forma de árvore).
2. Ele encontra o **CSS** e aplica os estilos (formando o **CSSOM**).
3. Ele executa o **JavaScript**, que pode alterar o DOM dinamicamente.
4. O navegador combina tudo e desenha (renderiza) a página na tela.

**Resposta direta:** DOM não é o HTML em si, é a representação em memória que o navegador cria a partir do HTML — e o JavaScript manipula essa representação, não o arquivo original.

---

## 6. Front-end vs Back-end vs Fullstack

- **Front-end**: tudo que roda no navegador do usuário (interface, interação).
- **Back-end**: tudo que roda no servidor (regras de negócio, banco de dados, segurança).
- **Fullstack**: profissional que trabalha nas duas pontas.

```
[Usuário] <-> [Front-end: HTML/CSS/JS] <-> [Back-end: API/Servidor] <-> [Banco de Dados]
```

---

## Resumo rápido (perguntas e respostas diretas)

**O que é cliente-servidor?**
Um modelo onde um lado pede (cliente) e o outro responde (servidor).

**Para que serve o DNS?**
Traduzir nomes de domínio (google.com) em endereços IP.

**Qual a diferença entre HTTP e HTTPS?**
HTTPS é o HTTP com criptografia (SSL/TLS).

**O que é o DOM?**
A representação em árvore do HTML que o navegador cria e que pode ser manipulada via JavaScript.

**Quando devo usar POST em vez de GET?**
GET para buscar dados sem alterá-los; POST quando você está criando ou enviando dados novos.

---

## Próximos passos

Com esses fundamentos, você já entende o "esqueleto" de como tudo se comunica na web. A próxima aula (Front-end) mostra como construir a parte visual que roda no navegador.
