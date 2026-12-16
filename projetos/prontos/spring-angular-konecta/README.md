# Konecta

Rede social feita com **Spring Boot** (pasta `api`) e **Angular** (pasta `app`), seguindo a mesma estrutura dos projetos feitos em aula (`controller` → `service` → `repository`, `mapper` com métodos estáticos, `request`/`response` com Lombok, erros com `ResponseStatusException`, testes unitários com JUnit + Mockito).

## Prints

Telas com os dados do `data/insert.sql`.

### Login e cadastro

| Login | Cadastro |
|---|---|
| ![Tela de login](docs/prints/login.png) | ![Tela de cadastro](docs/prints/cadastro.png) |

### Feed (home)

![Feed com perfil, novo post, solicitações de amizade e mensagens](docs/prints/feed.png)

### Perfil e chat

| Perfil | Chat |
|---|---|
| ![Perfil com o diário de posts](docs/prints/perfil.png) | ![Chat com a lista de conversas](docs/prints/chat.png) |

### Comunidades

| Lista de comunidades | Página da comunidade |
|---|---|
| ![Lista de comunidades](docs/prints/comunidades.png) | ![Página da comunidade Amantes de Gatos](docs/prints/comunidade.png) |

### Administração

| Comunidades | Gerenciar comunidade | Usuários e permissões |
|---|---|---|
| ![Admin - comunidades](docs/prints/admin-comunidades.png) | ![Admin - gerenciar comunidade](docs/prints/admin-comunidade.png) | ![Admin - usuários e permissões](docs/prints/admin-usuarios.png) |

## O que foi feito

### Requisito 1 - Cadastro

- `POST /usuarios` (público): cadastra o usuário com a senha criptografada (BCrypt).
  - 400 se algum campo obrigatório vier vazio ou inválido, 409 se o e-mail já estiver cadastrado.
- Tela `/cadastro` no front.

### Requisito 2 - Autenticação

- `POST /login` (público): recebe e-mail e senha e devolve um token JWT assinado com chave RSA (`authz.key` / `authz.pub`), válido por 10 minutos.
- Tela `/login` no front. Sem token (ou com token vencido) o usuário volta para o login.

### Requisito 3 - Dashboard (home)

Todas as rotas abaixo são privadas (`Authorization: Bearer <token>`).

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/usuarios/me` | Dados do usuário logado |
| `GET` | `/amizades/solicitacoes` | Solicitações de amizade recebidas (pendentes) |
| `POST` | `/posts` | Cria um post (`PUBLICO` ou `PRIVADO`), com foto e tags opcionais |
| `GET` | `/posts/feed?page=0&size=10&tag=cafe` | Posts do usuário e dos amigos, paginados, mais recentes primeiro. Com `tag`, só os que têm essa tag |
| `GET` | `/posts/tags/em-alta` | As 8 tags mais usadas nos posts do feed, com o total de posts de cada uma |
| `GET` | `/mensagens?page=0&size=10` | Mensagens enviadas e recebidas pelo usuário, mais recentes primeiro |
| `POST` | `/mensagens/{usuarioId}` | Envia uma mensagem (`conteudo`, até 1000) para qualquer usuário |
| `GET` | `/mensagens/conversas` | Uma linha por pessoa com quem o usuário já conversou, com a última mensagem (a mais recente primeiro). Usado na tela `/chat` |
| `GET` | `/mensagens/{usuarioId}?page=0&size=20` | Histórico da conversa com a pessoa, mais recentes primeiro (404 se o usuário não existir) |
| `POST` | `/posts/{id}/curtidas` | Curte o post |
| `DELETE` | `/posts/{id}/curtidas` | Remove a curtida |
| `POST` | `/posts/{id}/comentarios` | Comenta no post |
| `PUT` | `/posts/{id}/visibilidade` | Altera a visibilidade (só o autor) |
| `DELETE` | `/posts/{id}` | Exclui o post, com curtidas e comentários (só o autor, 204) |

Regras:

- Post `PRIVADO` só aparece para o autor e para os amigos (amizade `ACEITA`). Para os outros a resposta é 404.
- Só o autor pode alterar a visibilidade do post (403 para os demais).
- Curtir duas vezes não duplica a curtida.
- Tags: campo opcional `tags` no `POST /posts`, até 5, cada uma com letras, números ou `_` (até 30). O `#` na frente é opcional; a API guarda sem `#`, em minúsculas e sem repetir (`#Café` vira `café`).
- Mensagens podem ser enviadas para qualquer usuário, amigo ou não (400 para si mesmo, 404 se o usuário não existir).

### Requisito 4 - Busca de contatos (só API)

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/usuarios?busca=texto&page=0&size=10` | Busca usuários pelo nome **ou** e-mail no mesmo parâmetro (sem diferenciar maiúsculas), em ordem de nome. O próprio usuário não aparece. Sem `busca`, lista todos |
| `POST` | `/amizades/solicitacoes/{usuarioId}` | Envia solicitação de amizade (201) |

Regras do envio:

- Para si mesmo: 400.
- Usuário inexistente: 404.
- Já são amigos: 409 "Vocês já são amigos".
- Já existe solicitação pendente entre os dois (em qualquer sentido): 409.

### Requisito 5 - Lista de amigos (só API)

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/amizades?busca=texto&page=0&size=10` | Lista os amigos (amizade `ACEITA`, nos dois sentidos), com o mesmo filtro por nome ou e-mail |
| `DELETE` | `/amizades/{amigoId}` | Desfaz a amizade (204). 404 se não forem amigos |
| `GET` | `/usuarios/{id}` | Perfil do usuário (ver requisito 6) |

### Requisito 6 - Perfil de usuários (tela `/perfil` e `/perfil/{id}`)

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/usuarios/{id}` | Dados do perfil de qualquer usuário (inclui `descricao` e `dataNascimento`), com `amigo: true/false` (404 se não existir) |
| `GET` | `/usuarios/{id}/posts?page=0&size=10` | Posts do usuário, mais recentes primeiro (o "diário" da tela) |
| `GET` | `/usuarios/{id}/fotos?page=0&size=12` | Só os posts com `imagem`, mais recentes primeiro (a "galeria" da tela) |
| `GET` | `/usuarios/{id}/amigos?page=0&size=10` | Amigos do usuário, em ordem de nome (404 se não existir) |

Regras:

- Quem não é amigo vê só os posts `PUBLICO`. Amigos (e o próprio usuário) veem também os `PRIVADO`. Vale para o diário e para a galeria.
- O post pode ter uma foto: campo opcional `imagem` no `POST /posts`. Aceita uma URL ou a foto anexada em base64 (`data:image/jpeg;base64,...`), até 1,5 MB. O front reduz a foto antes de enviar.
- O campo `amigo` diz qual botão a tela mostra: `true` → desfazer amizade (`DELETE /amizades/{id}`); `false` → enviar solicitação (`POST /amizades/solicitacoes/{id}`).

### Requisito 7 - Edição de perfil (só API)

| Método | Rota | O que faz |
|---|---|---|
| `PUT` | `/usuarios/me` | Altera nome, apelido, imagem de perfil e descrição do usuário logado |

- Mesmas validações do cadastro: nome obrigatório (até 255), apelido até 50, foto de perfil até 1,5 MB (URL ou a foto anexada em base64, que o front reduz antes de enviar). Descrição até 500. 400 com o erro de cada campo.
- Apelido, imagem ou descrição vazios são apagados (ficam `null`). E-mail, senha e data de nascimento não mudam por aqui.

### Requisito 8 - Administração de usuários (tela `/admin/usuarios`)

- O papel (`USER` ou `ADMIN`) vai no token, no claim `scope` (igual ao projeto de security). O `POST /login` também devolve `role`, para o front saber para qual tela mandar.
- No login, o front lê o papel do token: o admin vai para `/admin` e o usuário para o feed. O admin não abre as telas da rede social, e o usuário não abre as do admin.
- O admin inicial vem do `data/insert.sql` (`admin@konecta.com` / `admin123`). O cadastro público sempre cria `USER`, com as 4 permissões ligadas.
- As rotas de admin exigem `ADMIN`. Todas as rotas da rede social (posts, amizades, busca, perfil, edição de perfil) exigem `USER`. Os dois podem usar `GET /usuarios/me`. Sem o papel certo a resposta é 403 "Acesso negado".

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/admin/usuarios?busca=texto&page=0&size=10` | Lista os usuários comuns com as permissões, filtrando por nome ou e-mail |
| `PUT` | `/admin/usuarios/{id}/permissoes` | Altera `permitePostar`, `permiteCurtir`, `permiteComentar` e `permiteSolicitarAmizade` (os 4 obrigatórios) |
| `DELETE` | `/admin/usuarios/{id}` | Exclui o usuário (204) |

Regras:

- Com a permissão desligada, postar, curtir/descurtir, comentar e enviar solicitação de amizade respondem 403 com a mensagem do bloqueio (ex.: "Você não tem permissão para comentar").
- O admin não aparece na busca de contatos nem na lista do admin, e o perfil dele responde 404. Também não é possível enviar solicitação de amizade para ele.
- O admin não pode excluir a própria conta (400) nem alterar ou excluir outro admin (404).
- A exclusão é física. Antes de apagar o usuário, o `ExcluirUsuarioService` apaga as curtidas dele e as dos posts dele, os comentários dele e os dos posts dele, os posts e as amizades. O `ON DELETE CASCADE` do `schema.sql` continua lá como garantia extra.

### Comunidades (telas `/comunidades` e `/comunidades/{id}`)

Grupos com capa, foto, membros e publicações. Quem cria e administra as comunidades é o admin. A conta normal pode ver todas, entrar, sair e publicar nas comunidades de que participa.

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/comunidades?busca=texto&page=0&size=12` | Lista as comunidades pelo nome, em ordem alfabética, com `totalMembros` e `membro` (se o usuário participa) |
| `GET` | `/comunidades/{id}` | Dados da comunidade (404 se não existir) |
| `GET` | `/comunidades/{id}/membros?page=0&size=12` | Membros, em ordem de nome |
| `GET` | `/comunidades/{id}/posts?page=0&size=10` | Publicações da comunidade, mais recentes primeiro |
| `POST` | `/comunidades/{id}/posts` | Publica na comunidade (mesmo corpo do `POST /posts`) |
| `POST` | `/comunidades/{id}/membros` | Entra na comunidade (201). 409 se já participa |
| `DELETE` | `/comunidades/{id}/membros` | Sai da comunidade (204). 404 se não participa |

Regras:

- Só quem participa pode publicar (403 "Entre na comunidade para publicar"). A permissão de postar do requisito 8 também vale aqui.
- Post de comunidade é sempre `PUBLICO`: quem abre a comunidade vê tudo. Curtir, comentar e excluir usam as rotas de `/posts` de sempre.
- Os posts de comunidade também aparecem no feed e no perfil de quem publicou, com `comunidade: {id, nome, imagem}` na resposta. No front, aparece "em Nome da comunidade" no topo do post.
- Quem sai ou é removido da comunidade continua com as publicações lá.

### Administração de comunidades (telas `/admin` e `/admin/comunidades/{id}`)

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/admin/comunidades?busca=texto` | Lista as comunidades |
| `GET` | `/admin/comunidades/{id}` | Dados da comunidade |
| `POST` | `/admin/comunidades` | Cria a comunidade (`nome`, `descricao`, `imagem`, `capa`) (201) |
| `PUT` | `/admin/comunidades/{id}` | Altera nome, descrição, foto e capa do header |
| `DELETE` | `/admin/comunidades/{id}` | Exclui a comunidade com as publicações (e as curtidas e comentários delas) e os membros (204) |
| `GET` | `/admin/comunidades/{id}/membros` | Membros |
| `POST` | `/admin/comunidades/{id}/membros/{usuarioId}` | Adiciona um usuário (201). 404 se o usuário não existir (ou for admin), 409 se já participa |
| `DELETE` | `/admin/comunidades/{id}/membros/{usuarioId}` | Remove o usuário (204). 404 se não participa |
| `GET` | `/admin/comunidades/{id}/posts` | Publicações da comunidade |
| `DELETE` | `/admin/posts/{id}` | Exclui o post de qualquer pessoa (204) |

Regras:

- Nome obrigatório (até 80), descrição até 500, foto e capa até 1,5 MB cada (URL ou base64; o front reduz a foto para 400 px e a capa para 1600 px). Foto, capa ou descrição vazias são apagadas.
- Ao excluir um usuário, as participações dele em comunidades também são apagadas.

## Validações e mensagens de erro

- **Campos dos requests:** Bean Validation (`@NotBlank`, `@NotNull`, `@Size`, `@Email`, `@Past`). O erro volta como 400, com a mensagem de cada campo em `campos`.
- **Regras de negócio:** ficam no pacote `validator`, como o `TituloLivroValidator` do projeto de security:

| Validator | O que valida |
|---|---|
| `EmailUnicoValidator` | E-mail já cadastrado (409) |
| `SenhaValidator` | Senha com mais de 72 bytes (400) |
| `PermissaoValidator` | Permissões de postar, curtir, comentar e solicitar amizade (403) |
| `SolicitacaoAmizadeValidator` | Solicitação para si mesmo (400), amizade ou solicitação já existente (409) |
| `AutorPostValidator` | Só o autor altera a visibilidade do post (403) |
| `ExclusaoUsuarioValidator` | Admin não exclui a própria conta (400) |
| `MembroComunidadeValidator` | Só membro publica na comunidade (403), entrar ou adicionar quem já participa (409) |

- **Formato dos erros:** todos voltam como `{status, mensagem, campos}` pelo `ErroHandler`, inclusive:
  - JSON malformado, data em formato errado ou enum inválido: 400;
  - parâmetro de rota inválido: 400;
  - rota inexistente: 404;
  - método não suportado: 405;
  - corpo que não é JSON: 415;
  - conflito no banco: 409;
  - erro inesperado: 500 "Ocorreu um erro inesperado. Tente novamente mais tarde.", e o erro é registrado no log.
- **Exceção:** o 401 (sem token ou com token vencido) é respondido pelo Spring Security, antes de chegar aos controllers, e vem sem corpo. O front trata esse caso mandando o usuário para o login.

## Como rodar

Veja os detalhes em [`api/README.md`](api/README.md) e [`app/README.md`](app/README.md). Resumo:

```bash
docker compose up -d
```

```bash
docker exec -i konecta-postgres psql -U postgres -d konecta < data/schema.sql
```

```bash
docker exec -i konecta-postgres psql -U postgres -d konecta < data/insert.sql
```

```bash
cd api && mvn spring-boot:run
```

```bash
cd app && npm install && npm start
```

Usuários do `insert.sql`: `admin@konecta.com` (senha `admin123`), `madi@konecta.com.br` (senha `1234M`, com 15 amigos) e `ana`, `bruno`, `carla`, `diego`, `elisa`, `felipe`, `gabi`, `henrique`, `isa`, `joao`, `lari`, `marcos`, `nati`, `otavio`, `paula` `@konecta.com` (senha `123456`).

O `insert.sql` também cria 4 comunidades (Amantes de Gatos, Clube do Livro, Pedal & Trilha e Receitas de Casa) com membros, publicações, curtidas e comentários. A Madi participa de três delas e não participa da Pedal & Trilha, para testar o botão de entrar.

> Quem já tinha o banco criado precisa rodar o `schema.sql` e o `insert.sql` de novo para ter as tabelas `comunidade` e `comunidade_membro`. Os dois scripts apagam e recriam tudo.

## O que foi usado além do visto em aula

Tudo o que não aparece nos projetos da aula (security, curser, crepet, bibliotech, me-leva-ai) e por que foi preciso.

### API

| O que | Onde | Por que |
|---|---|---|
| `SecurityContextHolder` + `Jwt.getSubject()` | `UsuarioAutenticadoService` | No projeto de security o token só protegia as rotas; ninguém precisava saber **quem** estava logado. Aqui o feed, os posts, as curtidas e os comentários são sempre do usuário logado, então o id dele vai no `sub` do token e é lido de volta em cada requisição. |
| `@EntityGraph` junto com `@Query` | `PostRepository.buscarFeed` | O filtro do feed (meus posts + posts de quem é meu amigo, nos dois sentidos da amizade) não cabe num método derivado, por isso a `@Query` em JPQL com subconsultas. O `@EntityGraph` (usado no me-leva-ai em métodos derivados) carrega o autor na mesma consulta, sem uma consulta extra por post. |
| Erros por campo (`campos`) no `ErroResponse` | `ErroHandler` | O `ErroHandler` do bibliotech juntava todas as mensagens numa só. Aqui ele devolve também um mapa `campo → mensagem`, para a tela de cadastro mostrar o erro embaixo de cada campo. |
| `@EnableMethodSecurity` + `@PreAuthorize("hasAuthority('SCOPE_...')")` | `SecurityConfig`, controllers | O projeto de security colocava as permissões no `scope` do token, mas todas as rotas só exigiam estar logado. O requisito 8 pede que as rotas de admin validem a role `ADMIN` (sugerindo `@PreAuthorize`) e que o admin não use as rotas da rede social. O `ErroHandler` trata o `AccessDeniedException` para devolver 403 no mesmo formato dos outros erros. |
| `@Slf4j` (Lombok) | `ErroHandler` | Com o `@ExceptionHandler(Exception.class)` devolvendo uma mensagem amigável, o Spring deixa de registrar o erro sozinho. O `log.error` mantém o erro inesperado no log. |
| `ErrorResponse` do Spring no tratamento genérico | `ErroHandler` | Erros do próprio Spring MVC que não têm handler específico (ex.: parâmetro obrigatório faltando) continuam com o status certo (4xx) em vez de virarem 500. |
| Limite de 72 **bytes** na senha | `SenhaValidator` | O BCrypt só aceita até 72 bytes e, acima disso, o Spring Security lança exceção (viraria erro 500). O `@Size(max = 72)` conta caracteres, e letras acentuadas ocupam 2 bytes, então a conta em bytes é feita no `SenhaValidator` para responder 400. |

### Front (Angular)

| O que | Onde | Por que |
|---|---|---|
| `HttpInterceptorFn` + `withInterceptors` (com `catchError` do RxJS) | `auth/auth.interceptor.ts`, `app.config.ts` | Os fronts da aula não tinham login. O interceptor coloca o `Authorization: Bearer <token>` em todas as requisições, sem repetir isso em cada service, e manda para o login quando a API responde 401 (token vencido). |
| `CanActivateFn` (guard de rota) | `auth/auth.guard.ts`, `app.routes.ts` | Impede abrir a home sem estar logado. O `adminGuard` lê o papel (`scope`) do token: só o admin abre `/admin`, e o admin não abre as telas da rede social. |
| `localStorage` | `auth/auth-api.ts` | Guardar o token para o usuário continuar logado ao recarregar a página. |
| `atob` para ler o `exp` do token | `auth/auth-api.ts` | Saber se o token já venceu sem precisar chamar a API. |
| `computed` (signals) | `components/avatar/avatar.ts`, `components/post-card/post-card.ts` | Valor derivado de outro signal (iniciais do nome; se o usuário é o autor do post). É da mesma família do `signal` usado em aula. |
