# Konecta: guia de estudo

O Konecta é uma rede social completa: cadastro, login, feed, curtidas, comentários, amizades, chat, comunidades e um painel de administração. O [README](README.md) descreve **o que** o sistema faz. Este guia explica **como** ele funciona por dentro, na ordem em que vale a pena estudar.

> **Pré-requisitos:** Java com orientação a objetos, o básico de HTTP (métodos, status, cabeçalhos) e os primeiros capítulos de Angular.

## O que você pratica

| Conceito | Onde olhar |
|---|---|
| Arquitetura em camadas (controller → service → repository) | `api/src/main/java/br/com/konecta/` |
| Um service por caso de uso | `service/post/CurtirPostService.java` e vizinhos |
| DTOs de entrada e saída + mapper | `controller/request`, `controller/response`, `mapper/` |
| Login com JWT assinado por chave RSA | `config/SecurityConfig.java`, `service/auth/LoginService.java` |
| Descobrir quem é o usuário logado | `service/auth/UsuarioAutenticadoService.java` |
| Autorização por papel (`USER` × `ADMIN`) | `@PreAuthorize` nos controllers |
| Regras de negócio em validators | `validator/` |
| Consulta JPQL com `@EntityGraph` (sem N+1) | `repository/PostRepository.java` |
| Erros num formato único | `handler/ErroHandler.java` |
| Testes unitários com Mockito | `api/src/test/java/.../service/` |
| Interceptor e guards no Angular | `app/src/app/auth/` |

## 1. O caminho de uma requisição

Quando alguém curte um post, a requisição atravessa quatro camadas. Cada uma tem **uma** responsabilidade:

```
POST /posts/10/curtidas   (Authorization: Bearer eyJ...)
        │
        ▼
Spring Security ── valida o token; sem token → 401
        │
        ▼
PostController ── só traduz HTTP para Java: lê o {id}, chama o service
        │
        ▼
CurtirPostService ── o caso de uso: quem é o usuário? ele pode curtir?
        │            o post é visível para ele? já curtiu?
        ▼
CurtidaRepository ── conversa com o PostgreSQL (Spring Data JPA)
```

O controller é fino de propósito: nada de regra de negócio nele.

```java
@PostMapping("/{id}/curtidas")
public PostResponse curtir(@PathVariable Long id) {
    return curtirPostService.curtir(id);
}
```

E o service conta a história do caso de uso, passo a passo:

```java
@Transactional
public PostResponse curtir(Long postId) {
    Usuario usuario = usuarioAutenticadoService.get();

    permissaoValidator.validarCurtir(usuario);

    Post post = buscarPostVisivelService.buscar(postId, usuario.getId());

    if (!curtidaRepository.existsByPostIdAndUsuarioId(postId, usuario.getId())) {
        Curtida curtida = new Curtida();
        curtida.setPost(post);
        curtida.setUsuario(usuario);
        curtida.setDataCurtida(LocalDateTime.now());
        curtidaRepository.save(curtida);
    }

    return montarPostResponseService.montar(post, usuario.getId());
}
```

Repare que **curtir duas vezes não duplica a curtida**: o `if` torna a operação *idempotente*. Chamar uma vez ou dez vezes dá o mesmo resultado.

> **Por que um service por caso de uso?** Classes pequenas (`CurtirPostService`, `ComentarPostService`...) são fáceis de ler, de testar e de mudar sem quebrar o vizinho. O custo é ter muitos arquivos, mas cada nome já diz o que a classe faz.

## 2. Autenticação com JWT

O login devolve um **token JWT**: um texto assinado que diz "este é o usuário 7, papel USER, vale até tal hora". Nas próximas requisições o front manda esse token e a API confia nele **sem consultar sessão nenhuma** (por isso `SessionCreationPolicy.STATELESS`).

```java
JwtClaimsSet claims = JwtClaimsSet.builder()
        .issuer("konecta-api")
        .subject(usuario.getId().toString())
        .claim("email", usuario.getEmail())
        .claim("scope", List.of(usuario.getRole().name()))
        .issuedAt(agora)
        .expiresAt(agora.plusSeconds(EXPIRA_EM_SEGUNDOS))
        .build();
```

| Claim | Para que serve |
|---|---|
| `sub` (subject) | O id do usuário. É lido de volta a cada requisição |
| `scope` | O papel. O Spring transforma em `SCOPE_USER` ou `SCOPE_ADMIN` |
| `exp` | Validade de 10 minutos. Depois disso a API responde 401 |

### Chave privada e chave pública

A assinatura usa um par de chaves RSA:

- `authz.key` (privada) **assina** o token. Só a API tem essa chave, e ela **não vai para o Git** (está no `.gitignore`; por isso esta cópia não tem o arquivo).
- `authz.pub` (pública) **confere** a assinatura. Ela pode ser pública: quem tem só a pública consegue verificar, mas não falsificar um token.

Para rodar, gere o par com os comandos do [README da API](api/README.md).

### Quem está logado?

Como o token chega já validado, basta ler o `sub`:

```java
public Long getId() {
    Jwt jwt = (Jwt) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    return Long.valueOf(jwt.getSubject());
}
```

Isso é importante para a segurança: **o id do usuário nunca vem do corpo da requisição**. Ninguém consegue curtir ou postar "em nome de" outra pessoa mudando um campo do JSON.

## 3. Autorização: 401, 403 e `@PreAuthorize`

| Status | Significa | Quem responde |
|---|---|---|
| 401 | "Não sei quem você é" (sem token ou token vencido) | Spring Security, antes do controller |
| 403 | "Sei quem você é, mas você não pode" | `@PreAuthorize` ou um validator |

```java
@RestController
@PreAuthorize("hasAuthority('SCOPE_USER')")
@RequestMapping("/posts")
public class PostController { ... }
```

A anotação na classe vale para todos os métodos: as rotas da rede social são só de `USER`, e as de `/admin` só de `ADMIN`.

Já as **permissões do usuário** (o admin pode proibir alguém de comentar) são regra de negócio, então ficam num validator:

```java
public void validarCurtir(Usuario usuario) {
    validar(usuario.isPermiteCurtir(), SEM_PERMISSAO_CURTIR);
}

private void validar(boolean permitido, String mensagem) {
    if (!permitido) {
        throw new ResponseStatusException(HttpStatus.FORBIDDEN, mensagem);
    }
}
```

## 4. Banco de dados: o problema do N+1

O feed mostra posts **com o autor** de cada um. Sem cuidado, o JPA faria 1 consulta para os posts e mais 1 para o autor de **cada** post: 10 posts, 11 consultas. É o famoso problema **N+1**.

A solução está no repositório:

```java
@EntityGraph(attributePaths = {"autor", "comunidade"})
Page<Post> findByAutorId(Long autorId, Pageable pageable);
```

O `@EntityGraph` manda o Hibernate trazer `autor` e `comunidade` **na mesma consulta**, com JOIN. Para o feed, cujo filtro ("meus posts + posts dos meus amigos, nos dois sentidos da amizade") não cabe num nome de método, o repositório usa `@Query` em JPQL junto com o mesmo `@EntityGraph`.

O `Pageable` faz a paginação: `GET /posts/feed?page=0&size=10` devolve uma `Page` com os itens e o total.

## 5. Testes com Mockito

Um teste de service não precisa de banco nem de servidor. As dependências viram **mocks** (dublês) e o teste diz como eles respondem:

```java
@Test
void deveCurtirPost() {
    Usuario usuario = usuario();
    Post post = new Post();
    PostResponse response = new PostResponse();
    when(usuarioAutenticadoService.get()).thenReturn(usuario);
    when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);
    when(curtidaRepository.existsByPostIdAndUsuarioId(10L, 1L)).thenReturn(false);
    when(montarPostResponseService.montar(post, 1L)).thenReturn(response);

    assertSame(response, tested.curtir(10L));

    verify(curtidaRepository).save(curtidaCaptor.capture());
    Curtida salva = curtidaCaptor.getValue();
    assertSame(post, salva.getPost());
    assertSame(usuario, salva.getUsuario());
    assertNotNull(salva.getDataCurtida());
}
```

| Peça | Para que serve |
|---|---|
| `@Mock` | Cria o dublê de uma dependência |
| `@InjectMocks` | Cria a classe testada já com os dublês injetados |
| `when(...).thenReturn(...)` | Combina a resposta do dublê |
| `verify(...)` | Confere que um método foi chamado |
| `ArgumentCaptor` | Captura o objeto que foi passado, para examinar os campos |

O teste vizinho, `naoDeveCurtirDuasVezes`, faz o `exists...` devolver `true` e confere com `verify(..., never()).save(any())` que nada foi gravado.

## 6. O front em Angular

### Interceptor: o token em toda requisição

Em vez de cada service lembrar de mandar o cabeçalho, um **interceptor** faz isso para todas as chamadas:

```ts
const reqComToken = req.clone({
  setHeaders: { Authorization: `Bearer ${token}` },
});

return next(reqComToken).pipe(
  catchError((erro: HttpErrorResponse) => {
    if (erro.status === 401) {
      authService.sair();
      router.navigate(['/login']);
    }
    return throwError(() => erro);
  }),
);
```

A requisição é **imutável**: por isso `req.clone(...)` em vez de alterar `req`. E se a API disser 401 (token vencido), o usuário volta para o login.

### Guards: quem pode abrir cada tela

```ts
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.estaLogado()) {
    authService.sair();
    return router.parseUrl('/login');
  }

  if (!authService.ehAdmin()) {
    return router.parseUrl('/');
  }
  return true;
};
```

Devolver um `UrlTree` (`router.parseUrl(...)`) redireciona; devolver `true` deixa entrar.

> **Atenção:** esconder telas no front é conforto, não segurança. Quem decide de verdade é a API, com `@PreAuthorize`. Qualquer pessoa pode chamar a API direto, sem passar pelo Angular.

## Roteiro de leitura

1. `data/modelo.md`: as tabelas e como se relacionam.
2. `api/.../domain/Post.java` e `Usuario.java`: as entidades.
3. `PostController` → `CurtirPostService` → `CurtidaRepository`: uma requisição inteira.
4. `SecurityConfig` e `LoginService`: como o token nasce e é conferido.
5. `CurtirPostServiceTest`: como o caso de uso é testado.
6. `app/src/app/auth/`: o outro lado do login.

## Desafios para evoluir

1. **Refresh token:** hoje o login vence em 10 minutos. Crie um segundo token, de vida longa, para renovar o primeiro sem pedir a senha.
2. **Notificações:** avise quando alguém curtir ou comentar um post seu (uma tabela `notificacao` e um ícone com contador no topo).
3. **Chat em tempo real:** troque a consulta periódica por WebSocket (Spring + STOMP).
4. **Teste de integração do feed:** suba o Spring com um banco de teste e confira que um post `PRIVADO` não aparece para quem não é amigo.

## Perguntas para revisar

### 1. O que a API responde quando o token está vencido?
- [ ] 403 Forbidden
- [x] 401 Unauthorized
- [ ] 404 Not Found
- [ ] 500 Internal Server Error

**Explicação:** 401 quer dizer "não sei quem você é". O 403 é para quem está identificado mas não tem permissão.

### 2. Por que o id do usuário logado é lido do token e não do corpo da requisição?
- [ ] Porque o token é mais rápido de ler
- [ ] Porque o JSON não aceita números
- [x] Para ninguém conseguir agir em nome de outra pessoa trocando um campo
- [ ] Porque o Angular não consegue mandar o id

**Explicação:** o token é assinado pela API; o corpo da requisição qualquer um escreve como quiser.

### 3. O que o `@EntityGraph` evita na consulta do feed?
- [ ] Posts duplicados
- [x] O problema N+1: uma consulta extra para o autor de cada post
- [ ] Que posts privados apareçam
- [ ] Que a paginação funcione

**Explicação:** ele faz o JOIN com `autor` e `comunidade` na mesma consulta.
