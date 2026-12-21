# Vocabulário de Programação e Falsos Amigos

Os termos de código, os símbolos do teclado, os verbos do dia a dia e os falsos amigos que confundem quem programa.

## 1. Código

| Inglês | Português |
|---|---|
| source code / codebase | código-fonte / base de código |
| variable / constant | variável / constante |
| function / method | função / método |
| argument / parameter | argumento (valor passado) / parâmetro (na definição) |
| return value | valor de retorno |
| loop / iteration | laço / iteração |
| statement / expression | instrução / expressão |
| string / integer / float / boolean | texto / inteiro / decimal / booleano |
| array / list / map / set | vetor / lista / mapa / conjunto |
| key / value | chave / valor |
| class / object / instance | classe / objeto / instância |
| inheritance / interface | herança / interface |
| scope | escopo |
| null / undefined | nulo / indefinido |
| callback / promise | função de retorno / promessa |
| thread / process | thread / processo |
| library / framework / package | biblioteca / framework / pacote |
| dependency | dependência |
| feature | funcionalidade, recurso |
| bug / issue | defeito / problema, chamado |
| edge case | caso extremo, caso de borda |
| workaround | gambiarra, solução paliativa |
| boilerplate | código repetitivo, padrão |
| legacy code | código legado |

### Símbolos

| Símbolo | Nome |
|---|---|
| `( )` | parentheses (*parenthesis* no singular) |
| `[ ]` | square brackets |
| `{ }` | curly braces / curly brackets |
| `< >` | angle brackets |
| `;` / `:` | semicolon / colon |
| `.` / `,` | dot (period) / comma |
| `" "` / `' '` | double quotes / single quotes |
| `_` / `-` | underscore / dash, hyphen |
| `/` / `\` | slash (forward slash) / backslash |
| `*` / `&` / `#` | asterisk / ampersand / hash (pound) |
| `\|` / `~` / `^` | pipe / tilde / caret |
| `=` / `==` / `!=` | equals / double equals / not equal |

A crase sozinha (o acento grave) se chama **backtick** — é ela que marca código no Markdown e nas template strings do JavaScript.

## 2. Verbos que você vai usar todo dia

| Inglês | Português | Exemplo |
|---|---|---|
| to run / to execute | executar, rodar | *Run the script.* |
| to build / to compile | compilar, gerar o build | *The project doesn't **build**.* |
| to deploy / to ship | implantar / entregar | *We **ship** every Friday.* |
| to debug | depurar | *I spent hours **debugging** this.* |
| to refactor | refatorar | ***Refactor** the long function.* |
| to throw / to raise / to catch | lançar / lançar / capturar (exceção) | *It **throws** an error if...* |
| to call / to invoke | chamar | ***Call** this method first.* |
| to pass (an argument) | passar | ***Pass** the ID as a parameter.* |
| to store / to fetch / to retrieve | armazenar / buscar / recuperar | ***Fetch** the data from the API.* |
| to parse | analisar, interpretar (texto) | ***Parse** the JSON.* |
| to override / to overwrite | sobrescrever (método) / sobrescrever (arquivo) | — |
| to handle | tratar, lidar com | ***Handle** the error.* |
| to fail / to break | falhar / quebrar | *The test **fails**.* |
| to set / to get | definir / obter | ***Set** the variable.* |
| to rename / to remove / to update | renomear / remover / atualizar | — |
| to install / to upgrade / to downgrade | instalar / atualizar versão / voltar versão | — |

## 3. Falsos amigos da área

| Inglês | Significa | Não é |
|---|---|---|
| **library** | biblioteca (de código) | livraria |
| **actually** | na verdade | atualmente (= *currently*) |
| **eventually** | no fim, com o tempo | eventualmente (= *occasionally*) |
| **application** | aplicação, app; **candidatura** (a vaga) | aplicação financeira (= *investment*) |
| **support** | dar suporte, oferecer compatibilidade | suportar (aguentar) |
| **assume** | supor, presumir | assumir (= *take on*: *take on a role*) |
| **realize** | perceber | realizar (= *accomplish, carry out*) |
| **record** | registro (no banco) | recorde (também é, mas em TI é registro) |
| **comprehensive** | abrangente, completo | compreensivo (= *understanding*) |
| **argument** | argumento de função; discussão, briga | — |
| **notice** | perceber; aviso | notícia (= *news*) |
| **data** | dados | data (= *date*) |
| **dashboard** | painel | — |
| **deprecated** | obsoleto, descontinuado | depreciado (desvalorizado) |
| **resume** | retomar; *résumé* = currículo (US) | resumir (= *summarize*) |

## 4. Como ler código em voz alta

| Código | Leitura |
|---|---|
| `x = 5` | *x equals five* / *set x to five* |
| `a == b` | *a equals b* / *a is equal to b* |
| `i++` | *i plus plus* / *increment i* |
| `user.name` | *user dot name* |
| `arr[0]` | *arr at index zero* / *arr sub zero* |
| `getUser(id)` | *get user, passing id* / *call get user with id* |
| `if (x > 10)` | *if x is greater than ten* |
| `x <= y` | *x is less than or equal to y* |
| `!isValid` | *not is valid* |
| `a && b` / `a \|\| b` | *a and b* / *a or b* |
| `=>` | *arrow* / *fat arrow* |
| `src/app/main.ts` | *src slash app slash main dot ts* |

## 5. Exercícios

### A. Traduza os termos

1. caso de borda
2. gambiarra
3. herança
4. chaves `{ }`
5. ponto e vírgula
6. obsoleto (método)

### B. Escolha a palavra certa

1. I'm using a JavaScript ___ (library / bookstore) for dates.
2. ___ (Actually / Currently), I work as a QA, but I want to be a dev.
3. The method ___ (throws / launches) an exception.
4. Don't forget to ___ (treat / handle) the error.
5. Our app doesn't ___ (support / bear) Internet Explorer.

### C. Leia em voz alta (escreva por extenso)

1. `if (count >= 3)`
2. `config.port`
3. `list[1]`

<details>
<summary>Ver respostas</summary>

**A.**
1. edge case
2. workaround (ou *hack*)
3. inheritance
4. curly braces
5. semicolon
6. deprecated

**B.**
1. library
2. Currently
3. throws
4. handle
5. support

**C.**
1. *if count is greater than or equal to three*
2. *config dot port*
3. *list at index one* (o segundo item)

</details>
