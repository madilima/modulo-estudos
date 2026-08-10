# JavaScript - Aula 04 - HTTP e JavaScript Assíncrono

> Comunicação entre cliente e servidor: métodos HTTP, códigos de resposta e a aba Network. Em seguida, os fundamentos do código assíncrono — `setTimeout`, callbacks, Callback Hell e a refatoração para Promises.

---

## Aula 4.1 - HTTP

### Introdução ao HTTP

O **HTTP** (*Hypertext Transfer Protocol*) é um protocolo de comunicação essencial para o desenvolvimento web, permitindo a troca de informações entre clientes e servidores. Ele estabelece um padrão que facilita a comunicação, definindo como as requisições e respostas devem ser estruturadas.

### Métodos HTTP

Existem diversos métodos HTTP que definem a ação a ser realizada em uma requisição. Os principais métodos que abordaremos são:

#### 1. GET

O método `GET` é utilizado para **buscar** dados no servidor. Ele é um método de leitura, ou seja, não altera ou cria novos dados.

```javascript
fetch('https://api.exemplo.com/dados')
  .then(response => response.json())
  .then(data => console.log(data));
```

#### 2. POST

O método `POST` é utilizado para **gravar novos dados** no servidor, como ao criar um novo registro.

```javascript
fetch('https://api.exemplo.com/cadastro', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ nome: 'Novo Usuário', email: 'usuario@exemplo.com' })
});
```

#### 3. PUT

O método `PUT` é utilizado para **atualizar** dados existentes no servidor. Ele substitui todos os dados antigos por novos.

```javascript
fetch('https://api.exemplo.com/usuario/1', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ nome: 'Usuário Atualizado', email: 'atualizado@exemplo.com' })
});
```

#### 4. PATCH

O método `PATCH` também é utilizado para atualizar dados, mas permite modificar **apenas informações específicas**.

```javascript
fetch('https://api.exemplo.com/usuario/1', {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ email: 'novoemail@exemplo.com' })
});
```

#### 5. DELETE

O método `DELETE` é utilizado para **remover** dados do servidor.

```javascript
fetch('https://api.exemplo.com/usuario/1', {
  method: 'DELETE'
});
```

### Conclusão

Nesta aula, abordamos os métodos principais do HTTP e suas funções. Esses métodos são fundamentais para interagir com APIs e servidores em aplicações web.

### Try it out

**Exemplo 1 — Requisição GET:**

```javascript
fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(data => console.log(data));
```

**Exemplo 2 — Requisição POST:**

```javascript
fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ title: 'Novo Post', body: 'Conteúdo do post', userId: 1 })
});
```

**Exemplo 3 — Requisição DELETE:**

```javascript
fetch('https://jsonplaceholder.typicode.com/posts/1', {
  method: 'DELETE'
});
```

---

## Aula 4.2 - Códigos de resposta HTTP

### Grupos de códigos de resposta

Os códigos de resposta HTTP são divididos em cinco grupos principais:

- **1XX - Informativos:** indicam que a requisição foi recebida e está sendo processada.
- **2XX - Sucesso:** indicam que a requisição foi bem-sucedida. Exemplos:
  - `200` **OK** — a requisição foi bem-sucedida.
  - `201` **Criado** — um novo recurso foi criado com sucesso.
- **3XX - Redirecionamentos:** indicam que a requisição requer ações adicionais para ser completada. Exemplo: `301` (redirecionamento permanente).
- **4XX - Erros do cliente:** indicam que houve um erro na requisição feita pelo cliente. Exemplos:
  - `400` **Bad Request** — a requisição não pôde ser entendida pelo servidor.
  - `401` **Não Autorizado** — o cliente não tem permissão para acessar o recurso.
  - `404` **Não Encontrado** — o recurso solicitado não foi encontrado.
- **5XX - Erros do servidor:** indicam que houve um erro no servidor ao processar a requisição. Exemplo: `500` (erro interno do servidor).

### Exemplos de códigos de resposta

- **`200 OK`** — quando você faz uma requisição `GET` para visualizar uma lista de fotos no Instagram e recebe este código, significa que tudo ocorreu bem.
- **`201 Created`** — ao cadastrar um novo usuário em uma plataforma, se o servidor retornar `201`, o cadastro foi realizado com sucesso.
- **`404 Not Found`** — se você busca um usuário em uma rede social e ele não é encontrado, o servidor retornará `404`.

### Recursos adicionais

Um site interessante que ilustra os códigos de status é o **Status Code Dog**, que utiliza imagens de cachorros para representar cada código, facilitando a memorização e compreensão.

### Try it out

**Exemplo — Verificando um código de resposta:**

```java
class HttpResponseExample {
    public static void main(String[] args) {
        int statusCode = 200; // Simulando um código de resposta
        if (statusCode == 200) {
            System.out.println("Requisição bem sucedida.");
        } else if (statusCode == 404) {
            System.out.println("Recurso não encontrado.");
        } else if (statusCode == 500) {
            System.out.println("Erro interno do servidor.");
        }
    }
}
```

---

## Aula 4.3 - Redirecionamento e Barra Network

### Acessando a aba Network

1. Abra o seu navegador.
2. Clique com o botão direito e selecione **Inspecionar**.
3. Vá até a aba **Network** e marque a opção **Dock**.

Essa aba permite que você veja **todas as requisições** feitas do cliente (navegador) para o servidor ao acessar qualquer site.

### Realizando uma requisição

Para ver o HTTP em funcionamento, siga os passos:

1. Digite uma URL no navegador e pressione **Enter**.
2. Observe a requisição que aparece na aba Network. Você verá:
   - A URL acessada
   - O método utilizado (ex: `GET`)
   - O código de status da requisição (ex: `200` para sucesso)

### Exemplo de requisição

Acesse o site da CWE e veja como a requisição é registrada na aba Network. Você poderá acessar detalhes como o HTML retornado pelo servidor na seção **Preview**.

### Redirecionamento

Os códigos de status `3XX` indicam redirecionamentos. Vamos focar no código **`301`**, que representa um redirecionamento permanente. Para visualizar isso, utilize o comando `curl` no terminal:

```bash
curl -I cwe.com.br
```

O servidor retornará um status `301`, indicando que a URL foi movida permanentemente.

### Exemplo de redirecionamento

Ao acessar a URL `cwe.com.br`, você notará que o servidor redireciona para a versão **sem `www`** e **com `https`**, que é a versão segura do protocolo HTTP.

### Conclusão

Nesta aula, você aprendeu a utilizar a aba Network para visualizar requisições HTTP e entender os códigos de status, incluindo redirecionamentos. Na próxima aula, começaremos a fazer requisições utilizando JavaScript.

### Try it out

**Exemplo — Requisição e leitura do código de resposta:**

```java
class HttpRequestExample {
    public static void main(String[] args) {
        try {
            java.net.URL url = new java.net.URL("http://cwe.com.br");
            java.net.HttpURLConnection con = (java.net.HttpURLConnection) url.openConnection();
            con.setRequestMethod("GET");
            int responseCode = con.getResponseCode();
            System.out.println("Response Code: " + responseCode);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

---

## Aula 4.4 - JS Assíncrono

### O que é `setTimeout`?

A função `setTimeout` é utilizada para executar um bloco de código **após um determinado tempo**. Sua sintaxe é:

```javascript
setTimeout(funcao, delay);
```

- **`funcao`** — a função que será executada após o tempo especificado.
- **`delay`** — o tempo em **milissegundos** que a função deve esperar antes de ser executada.

### Exemplo de `setTimeout`

Vamos criar uma função que simula a obtenção de uma raça de personagem:

```javascript
function obterRaca(callback) {
    const tempoResposta = Math.random() * 10000; // tempo aleatório entre 0 e 10 segundos

    setTimeout(() => {
        const raca = 'Humano'; // Simulando a resposta do servidor
        callback(raca);
    }, tempoResposta);
}
```

Neste exemplo, a função `obterRaca` simula uma requisição a um servidor que retorna uma raça após um tempo aleatório.

### Problema com código assíncrono

Um erro comum ao trabalhar com código assíncrono é tentar acessar o resultado de uma operação **antes que ela tenha sido concluída**. Por exemplo:

```javascript
let raca;

obterRaca((resultado) => {
    raca = resultado;
    console.log('Raça obtida:', raca);
});

console.log('Raça:', raca); // Isso pode imprimir undefined
```

Neste caso, o `console.log('Raça:', raca);` pode imprimir `undefined` porque a função `obterRaca` ainda não terminou sua execução quando essa linha é alcançada.

### Conclusão

A programação assíncrona é uma parte fundamental do JavaScript, especialmente ao lidar com operações que dependem de respostas externas. Compreender como usar callbacks e o `setTimeout` é essencial para evitar problemas comuns.

### Try it out

**Exemplo 1 — Uso de callback:**

```javascript
function obterArma(callback) {
    const tempoResposta = Math.random() * 10000;

    setTimeout(() => {
        const arma = 'Sabre de Luz';
        callback(arma);
    }, tempoResposta);
}

obterArma((resultado) => {
    console.log('Arma obtida:', resultado);
});
```

**Exemplo 2 — Uso de `setTimeout`:**

```javascript
setTimeout(() => {
    console.log('Este código é executado após 3 segundos');
}, 3000);
```

**Exemplo 3 — Função assíncrona:**

```javascript
function criarPersonagem(nome, callback) {
    setTimeout(() => {
        console.log(`Personagem ${nome} criado!`);
        callback();
    }, 2000);
}

criarPersonagem('Luke Skywalker', () => {
    console.log('Pronto para a aventura!');
});
```

---

## Aula 4.5 - Callback Hell

### O que é Callback Hell?

**Callback Hell** refere-se à situação em que callbacks são aninhados dentro de outros callbacks, resultando em um código difícil de ler e entender. Isso ocorre frequentemente em operações assíncronas, como chamadas a servidores.

### Exemplo de Callback Hell

Considere o seguinte exemplo, onde fazemos chamadas assíncronas para obter informações de um personagem:

```javascript
function obterRace(callback) {
    setTimeout(() => {
        const race = 'Jedi';
        callback(race);
    }, Math.random() * 1000);
}

function obterArma(race, callback) {
    setTimeout(() => {
        const weapon = 'sabre de luz';
        callback(race, weapon);
    }, Math.random() * 1000);
}

function criarPersonagem(race, weapon, callback) {
    setTimeout(() => {
        const personagem = { race, weapon };
        callback(personagem);
    }, Math.random() * 1000);
}

obterRace((race) => {
    obterArma(race, (race, weapon) => {
        criarPersonagem(race, weapon, (personagem) => {
            console.log(personagem);
        });
    });
});
```

Neste exemplo, cada função depende da anterior, criando uma estrutura em forma de **pirâmide** que se torna difícil de seguir.

### Problemas com Callback Hell

- **Dificuldade de leitura:** o código se torna confuso com muitos níveis de aninhamento.
- **Manutenção complicada:** modificações em uma parte do código podem causar efeitos colaterais em outras partes.
- **Debugging desafiador:** identificar onde um erro ocorreu pode ser complicado devido à estrutura em cascata.

### Soluções para Callback Hell

Devido aos problemas apresentados pelo Callback Hell, surgiram soluções mais elegantes para gerenciar a assincronia em JavaScript, como **Promises** e **Async/Await**. Vamos explorar essas alternativas nas próximas aulas.

### Try it out

Vamos experimentar um exemplo simples usando **Promises** para evitar o Callback Hell:

```javascript
function obterRace() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Jedi');
        }, Math.random() * 1000);
    });
}

function obterArma(race) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('sabre de luz');
        }, Math.random() * 1000);
    });
}

function criarPersonagem(race, weapon) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ race, weapon });
        }, Math.random() * 1000);
    });
}

obterRace()
    .then(race => obterArma(race))
    .then(weapon => criarPersonagem('Jedi', weapon))
    .then(personagem => console.log(personagem));
```

---

## Aula 4.6 - Promise

### O que é uma Promise?

Uma **Promise** representa uma operação que pode ser concluída no futuro, resultando em um valor ou em um erro. Ela possui **três estados**:

- **Pendente** — o estado inicial, quando a operação ainda não foi concluída.
- **Resolvida** — quando a operação foi concluída com sucesso.
- **Rejeitada** — quando a operação falhou.

### Estrutura de uma Promise

Para criar uma Promise, utilizamos a seguinte sintaxe:

```javascript
const minhaPromise = new Promise((resolver, rejeitar) => {
    // lógica assíncrona aqui
});
```

### Parâmetros da Promise

- **`resolver`** — função chamada quando a operação é bem-sucedida.
- **`rejeitar`** — função chamada quando a operação falha.

### Exemplo de uso de Promise

Vamos criar um exemplo simples onde uma Promise é resolvida após um atraso de um segundo:

```javascript
function exemploPromise() {
    return new Promise((resolver, rejeitar) => {
        setTimeout(() => {
            const sucesso = true; // Simulando sucesso ou falha

            if (sucesso) {
                resolver('Promise resolvida');
            } else {
                rejeitar('Promise rejeitada');
            }
        }, 1000);
    });
}

exemploPromise()
    .then(resultado => {
        console.log(resultado);
    })
    .catch(erro => {
        console.log(erro);
    });
```

### Tratamento de erros

Para tratar erros, utilizamos o método `.catch()`:

- O método `.then()` é chamado quando a Promise é **resolvida** com sucesso.
- O método `.catch()` é chamado quando a Promise é **rejeitada**.

### Fluxo de controle com números aleatórios

Podemos adicionar lógica para resolver ou rejeitar a Promise com base em uma condição:

```javascript
function numeroAleatorioPromise() {
    return new Promise((resolver, rejeitar) => {
        const numero = Math.floor(Math.random() * 10);

        if (numero > 5) {
            resolver('Número maior que 5: ' + numero);
        } else {
            rejeitar('Número menor ou igual a 5: ' + numero);
        }
    });
}

numeroAleatorioPromise()
    .then(resultado => {
        console.log(resultado);
    })
    .catch(erro => {
        console.log(erro);
    });
```

### Try it out

**Exemplo 1 — Promise com `setTimeout`:**

```javascript
function exemploPromise() {
    return new Promise((resolver, rejeitar) => {
        setTimeout(() => {
            const sucesso = true; // Simulando sucesso ou falha

            if (sucesso) {
                resolver('Promise resolvida');
            } else {
                rejeitar('Promise rejeitada');
            }
        }, 1000);
    });
}

exemploPromise()
    .then(resultado => {
        console.log(resultado);
    })
    .catch(erro => {
        console.log(erro);
    });
```

**Exemplo 2 — Promise com número aleatório:**

```javascript
function numeroAleatorioPromise() {
    return new Promise((resolver, rejeitar) => {
        const numero = Math.floor(Math.random() * 10);

        if (numero > 5) {
            resolver('Número maior que 5: ' + numero);
        } else {
            rejeitar('Número menor ou igual a 5: ' + numero);
        }
    });
}

numeroAleatorioPromise()
    .then(resultado => {
        console.log(resultado);
    })
    .catch(erro => {
        console.log(erro);
    });
```

---

## Exercício - Encadeamento de Transformações

### Objetivo

Consolidar a ideia de **encadeamento** (como em Promises), de forma síncrona: aplicar uma sequência de transformações sobre uma lista.

### Entrada

- Inteiro `N`
- Linha com `N` inteiros
- Linha com operações separadas por espaço (apenas `DOBRAR`, `SOMAR1`, `NEGAR`)

### Operações

| Operação | Efeito |
|---|---|
| `DOBRAR` | `n * 2` |
| `SOMAR1` | `n + 1` |
| `NEGAR` | `-n` |

Aplique as operações **na ordem**, cada uma sobre o resultado da anterior, para todos os valores.

### Saída

Uma linha com os valores finais separados por espaço.

### Exemplo

**Entrada:**

```text
3
1 2 3
DOBRAR SOMAR1
```

Passo a passo para `1`: `1 → 2 → 3`

**Saída:**

```text
3 5 7
```

### Solução

```javascript
const n = Number(readLine());
const valores = readLine().split(' ').map(Number);
const operacoes = readLine().split(' ').filter(Boolean);

const ops = {
  DOBRAR: n => n * 2,
  SOMAR1: n => n + 1,
  NEGAR: n => -n
};

const resultado = valores.map(v =>
  operacoes.reduce((acc, op) => ops[op](acc), v)
);

console.log(resultado.join(' '));
```

### Explicação

- Para cada valor da lista, uso `reduce` sobre o array de `operacoes`, começando com o próprio valor (`v`) como acumulador inicial.
- A cada passo do `reduce`, aplico a função correspondente à operação atual (`ops[op]`) sobre o acumulador, encadeando o resultado para a próxima operação — exatamente a ideia de encadeamento síncrono pedida (cada transformação recebe a saída da anterior).
- O objeto `ops` mapeia o nome da operação para a função de transformação, evitando um `if/else` ou `switch` repetitivo.
- No final, junto os resultados com espaço e imprimo.

Testando com o exemplo: `1 → DOBRAR → 2 → SOMAR1 → 3`, `2 → 4 → 5`, `3 → 6 → 7`, dando **`3 5 7`**.

---

## Aula 4.7 - Refatorando com Promise

### O que são Promises?

**Promises** são objetos que representam a eventual conclusão (ou falha) de uma operação assíncrona. Elas permitem que você escreva código assíncrono de forma mais legível e fácil de entender.

### Refatorando o código

Vamos refatorar um exemplo onde utilizamos callbacks e substituí-los por Promises. Abaixo está um exemplo de como podemos fazer isso:

```javascript
function obterRaca() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const raca = 'Jedi';
            resolve(raca);
        }, 1000);
    });
}

function obterArma() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const arma = 'Sabre de Luz';
            resolve(arma);
        }, 1000);
    });
}

function criarPersonagem(raca, arma) {
    return new Promise((resolve, reject) => {
        if (!raca || !arma) {
            reject('É necessário informar raça e arma.');
        } else {
            const personagem = { raca, arma };
            resolve(personagem);
        }
    });
}

obterRaca()
    .then(raca => {
        console.log('Raça obtida:', raca);
        return obterArma();
    })
    .then(arma => {
        console.log('Arma obtida:', arma);
        return criarPersonagem('Jedi', arma);
    })
    .then(personagem => {
        console.log('Personagem criado:', personagem);
    })
    .catch(error => {
        console.error('Erro:', error);
    });
```

### Tratamento de erros

No exemplo acima, utilizamos o método `.catch()` para tratar erros que possam ocorrer durante o processo de criação do personagem. Isso é fundamental para garantir que o usuário receba feedback adequado em caso de falhas.

### Encadeamento de Promises

Uma das grandes vantagens das Promises é a possibilidade de **encadeá-las**. Isso significa que você pode retornar uma Promise de outra Promise, permitindo um fluxo de execução mais claro e organizado.

```javascript
obterRaca()
    .then(raca => obterArma().then(arma => criarPersonagem(raca, arma)))
    .then(personagem => {
        console.log('Personagem criado:', personagem);
    })
    .catch(error => {
        console.error('Erro:', error);
    });
```

### Try it out

```java
class TestePromises {
    public static void main(String[] args) {
        // Chame as funções de obter raça, arma e criar personagem aqui
    }
}
```

---

## Aula 4.8 - async/await

### Introdução ao async/await

O **async/await** é uma forma moderna de lidar com operações assíncronas no JavaScript, permitindo que o código seja escrito de maneira mais legível e fácil de manter. Essa abordagem resolve o problema de encadeamento de callbacks e torna o fluxo do código mais intuitivo.

### O que é async/await?

- **`async`** — ao declarar uma função como `async`, você permite o uso de `await` dentro dela.
- **`await`** — a palavra-chave `await` faz com que o código aguarde a resolução de uma Promise antes de continuar a execução.

### Como usar async/await

Para usar `async/await`, siga os passos abaixo:

**1. Declare uma função como `async`:**

```javascript
async function realizarCriacao() {
    // código aqui
}
```

**2. Utilize `await` para chamar funções assíncronas:**

```javascript
const resultado = await funcaoAssincrona();
```

**3. Trate erros com `try/catch`:**

```javascript
try {
    const resultado = await funcaoAssincrona();
} catch (erro) {
    console.error(erro);
}
```

### Exemplo prático

Vamos ver um exemplo prático de como implementar `async/await`:

```javascript
async function criarPersonagem() {
    try {
        const raca = await obterRaca();
        const arma = await obterArma();
        const personagem = await criarPersonagemComArma(raca, arma);
        console.log(personagem);
    } catch (erro) {
        console.error('Erro ao criar personagem:', erro);
    }
}
```

Neste exemplo, a função `criarPersonagem` aguarda a resolução das funções `obterRaca`, `obterArma` e `criarPersonagemComArma` antes de continuar.

### Try it out

```java
class Exemplo {
    public static void main(String[] args) {
        try {
            criarPersonagem();
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }

    static async void criarPersonagem() {
        // lógica para criar personagem
    }
}
```

---

## Exercício - Média Salarial por Setor

### Objetivo

Consolidar **objetos** e **agrupamentos** (dados "aninhados" por categoria).

### Entrada

- Inteiro `N`
- `N` linhas no formato `nome;setor;salario`

### Saída

Uma linha por setor, em **ordem alfabética** do setor: `{setor}: {media} ({qtd})`

- `media` = média **inteira** dos salários (`Math.trunc`)
- `qtd` = quantidade de pessoas no setor

### Exemplo

**Entrada:**

```text
4
Ana;Engenharia;1000
Bruno;Produto;2000
Carla;Engenharia;3000
Diego;Produto;1000
```

**Saída:**

```text
Engenharia: 2000 (2)
Produto: 1500 (2)
```

### Solução

```javascript
const n = Number(readLine());
const registros = [];
for (let i = 0; i < n; i++) {
  const [nome, setor, salarioRaw] = readLine().split(';');
  registros.push({ nome, setor, salario: Number(salarioRaw) });
}

const grupos = {};
for (const { setor, salario } of registros) {
  if (!grupos[setor]) {
    grupos[setor] = { soma: 0, qtd: 0 };
  }
  grupos[setor].soma += salario;
  grupos[setor].qtd += 1;
}

const setores = Object.keys(grupos).sort();

for (const setor of setores) {
  const { soma, qtd } = grupos[setor];
  const media = Math.trunc(soma / qtd);
  console.log(`${setor}: ${media} (${qtd})`);
}
```

### Explicação

- Percorro os registros e acumulo, para cada setor, a **soma** dos salários e a **quantidade** de pessoas em um objeto `grupos` (chave = setor).
- Depois pego as chaves desse objeto (`Object.keys`) e ordeno alfabeticamente com `.sort()`, garantindo a ordem exigida na saída.
- Para cada setor, calculo a média com `Math.trunc(soma / qtd)` (trunca em vez de arredondar, como pedido) e imprimo no formato `{setor}: {media} ({qtd})`.

Testando com o exemplo:

- **Engenharia:** `1000 + 3000 = 4000`, qtd `2` → média `2000`
- **Produto:** `2000 + 1000 = 3000`, qtd `2` → média `1500`

Saída: `Engenharia: 2000 (2)` / `Produto: 1500 (2)`

---

## Aula 4.9 - axios

### Instalação do Axios

Para começar a usar o Axios, você precisa instalá-lo via NPM. Execute o seguinte comando no terminal:

```bash
npm install axios
```

Após a instalação, você verá o Axios listado nas dependências do seu projeto no `package.json`.

### Importando o Axios

Para utilizar o Axios em seu projeto, você deve importá-lo da seguinte forma:

```javascript
import axios from 'axios';
```

### Fazendo requisições com Axios

#### Método GET

Para realizar uma requisição `GET`, você pode usar o método `axios.get()`. A sintaxe básica é:

```javascript
axios.get('URL_DA_API', {
  headers: {
    // Configurações adicionais
  }
})
.then(resposta => {
  console.log(resposta.data);
})
.catch(erro => {
  console.error(erro);
});
```

O primeiro parâmetro é a **URL** que você deseja acessar, e o segundo é um **objeto de configuração** opcional.

#### Exemplo de requisição GET

Vamos fazer uma requisição para o site do Subway:

```javascript
axios.get('https://www.subway.com')
  .then(resposta => {
    console.log(resposta.data);
  })
  .catch(erro => {
    console.error(erro);
  });
```

#### Usando async/await

Você também pode usar `async/await` para simplificar o código:

```javascript
async function fetchData() {
  try {
    const resposta = await axios.get('https://www.subway.com');
    console.log(resposta.data);
  } catch (erro) {
    console.error(erro);
  }
}

fetchData();
```

### Trabalhando com APIs

#### Exemplo com DogAPI

A **DogAPI** é uma API pública que retorna imagens de cães. Vamos fazer uma requisição para obter uma imagem aleatória:

```javascript
axios.get('https://dog.ceo/api/breeds/image/random')
  .then(resposta => {
    console.log(resposta.data.message);
  })
  .catch(erro => {
    console.error(erro);
  });
```

### Métodos POST, PUT e DELETE

Além do método `GET`, o Axios também suporta outros métodos HTTP:

- **`POST`** — para enviar dados ao servidor.
- **`PUT`** — para atualizar dados existentes.
- **`DELETE`** — para remover dados.

A sintaxe básica para um `POST` é:

```javascript
axios.post('URL_DA_API', {
  // Dados a serem enviados
})
.then(resposta => {
  console.log(resposta.data);
})
.catch(erro => {
  console.error(erro);
});
```

### Try it out

**Exemplo 1 — Requisição GET com Axios:**

```javascript
async function fetchData() {
  try {
    const resposta = await axios.get('https://dog.ceo/api/breeds/image/random');
    console.log(resposta.data.message);
  } catch (erro) {
    console.error(erro);
  }
}

fetchData();
```

**Exemplo 2 — Requisição POST com Axios:**

```javascript
axios.post('URL_DA_API', {
  username: 'usuario',
  password: 'senha'
})
.then(resposta => {
  console.log(resposta.data);
})
.catch(erro => {
  console.error(erro);
});
```

**Exemplo 3 — Usando PUT para atualizar dados:**

```javascript
axios.put('URL_DA_API', {
  username: 'usuario',
  newData: 'novos dados'
})
.then(resposta => {
  console.log(resposta.data);
})
.catch(erro => {
  console.error(erro);
});
```

---

## Aula 4.10 - Explicação exercício

### Objetivo do exercício

O objetivo é implementar métodos pré-desenhados que consomem dados de um **JSON hospedado em um servidor**. Diferente do exercício anterior, onde utilizamos dados locais, aqui utilizaremos dados de uma API. O projeto se chama **tap films** e envolve séries.

### Métodos a serem implementados

Os métodos têm **contratos claros** sobre os parâmetros que devem receber e o que devem retornar. Por exemplo:

- **Filtrar por ano e retornar nome** — este método deve filtrar as séries com base no ano fornecido e retornar os nomes dessas séries.

### Trabalhando com requisições assíncronas

Para realizar as requisições, utilizaremos a biblioteca **axios**, que já está importada. Aqui está um exemplo de como você pode implementar isso:

```javascript
// Exemplo de requisição usando axios
async function buscarSeries() {
    const resposta = await axios.get('URL_DA_API');
    return resposta.data;
}
```

### Estrutura dos testes

Ao criar seus testes, você pode usar o método `beforeAll` do Jest para realizar a requisição **antes de todos os testes**. Isso melhora a performance, pois evita chamadas repetidas:

```javascript
beforeAll(async () => {
    respostaAPI = await axios.get('URL_DA_API');
});
```

### Considerações finais

Certifique-se de que o arquivo **Babel** esteja configurado corretamente para permitir o uso de assincronismo nos testes.

### Try it out

**Exemplo de implementação:**

```javascript
// Classe para manipulação de séries
class Series {
    constructor(data) {
        this.data = data;
    }

    filtrarPorAno(ano) {
        return this.data
            .filter(serie => serie.ano === ano)
            .map(serie => serie.nome);
    }
}

// Uso da classe
(async () => {
    const resposta = await axios.get('URL_DA_API');
    const series = new Series(resposta.data);
    console.log(series.filtrarPorAno(2021));
})();
```

---

## Exercício - Simulando um Roteador HTTP

### Objetivo

Consolidar a seção de HTTP simulando um **roteador simples**: você cadastra rotas e responde a chamadas (*requests*).

Pense nisso como um mini servidor: cada rota conhecida devolve um status; se a chamada não existir, responda `404`.

### Entrada

- Inteiro `R` — quantidade de rotas cadastradas
- `R` linhas no formato `METHOD PATH STATUS` — ex.: `GET /users 200`, `POST /users 201`
- Inteiro `C` — quantidade de chamadas
- `C` linhas no formato `METHOD PATH` — ex.: `GET /users`, `DELETE /users`

A chave da rota é a combinação exata `METHOD` + espaço + `PATH` (*case-sensitive*).

### Saída

- Para cada chamada, uma linha com o status correspondente, ou `404` se a rota não existir
- Ao final: `RESUMO ok={ok} not_found={nf}`
  - `ok` = quantidade de respostas diferentes de `404`
  - `not_found` = quantidade de `404`

### Exemplo

**Entrada:**

```text
3
GET /users 200
POST /users 201
GET /health 200
4
GET /users
POST /users
DELETE /users
GET /health
```

**Saída:**

```text
200
201
404
200
RESUMO ok=3 not_found=1
```

**Por quê?**

- `GET /users` e `POST /users` existem → `200` e `201`
- `DELETE /users` não foi cadastrada → `404`
- `GET /health` existe → `200`

### Solução

```javascript
const r = Number(readLine());
const rotas = new Map();
for (let i = 0; i < r; i++) {
  const [method, path, statusRaw] = readLine().split(' ');
  rotas.set(`${method} ${path}`, statusRaw);
}

const c = Number(readLine());
let ok = 0;
let notFound = 0;
for (let i = 0; i < c; i++) {
  const [method, path] = readLine().split(' ');
  const chave = `${method} ${path}`;
  if (rotas.has(chave)) {
    console.log(rotas.get(chave));
    ok++;
  } else {
    console.log('404');
    notFound++;
  }
}

console.log(`RESUMO ok=${ok} not_found=${notFound}`);
```

### Explicação

- Cadastro as rotas em um `Map`, usando `METHOD + ' ' + PATH` como chave (exatamente o formato da chamada) e guardando o status como valor. O `Map` é adequado aqui porque a chave é dinâmica e o `has`/`get` deixam a busca clara.
- Para cada chamada, monto a mesma chave (`METHOD PATH`) e verifico com `rotas.has(chave)`:
  - Se existir, imprimo o status cadastrado (`rotas.get(chave)`) e incremento `ok`.
  - Se não existir, imprimo `404` e incremento `notFound`.
- Note que guardo `statusRaw` como **string** (não converto para número), já que só preciso reimprimir o valor — isso evita conversões desnecessárias.
- No final, imprimo o resumo com os contadores acumulados.

Testando com o exemplo:

- `GET /users` → cadastrada com `200` → imprime `200`, `ok=1`
- `POST /users` → cadastrada com `201` → imprime `201`, `ok=2`
- `DELETE /users` → não cadastrada → imprime `404`, `notFound=1`
- `GET /health` → cadastrada com `200` → imprime `200`, `ok=3`

Saída: `200` / `201` / `404` / `200` / `RESUMO ok=3 not_found=1`

---

## Exercício - Filtrar e Ordenar Filmes

### Objetivo

Preparação para o projeto **Films Array**: filtrar, ordenar e listar títulos.

### Entrada

- Rating mínimo `M` (número)
- Inteiro `N`
- `N` linhas no formato `titulo|ano|rating`

### Regras

- Mantenha só os filmes com `rating >= M`
- Ordene por **rating decrescente**; em caso de empate, **título A–Z** (`localeCompare`)
- Imprima um título por linha
- Se a lista filtrada ficar vazia, imprima `NENHUM`

### Exemplo

**Entrada:**

```text
8
4
Matrix|1999|9
Duna|2021|8
Interestelar|2014|9
Avatar|2009|7
```

**Saída:**

```text
Interestelar
Matrix
Duna
```

Avatar sai porque `7 < 8`; Interestelar vem antes de Matrix no empate em `9`.

### Solução

```javascript
const minimo = Number(readLine());
const n = Number(readLine());
const filmes = [];
for (let i = 0; i < n; i++) {
  const [titulo, anoRaw, ratingRaw] = readLine().split('|');
  filmes.push({
    titulo,
    ano: Number(anoRaw),
    rating: Number(ratingRaw),
  });
}

const filtrados = filmes
  .filter(f => f.rating >= minimo)
  .sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    return a.titulo.localeCompare(b.titulo);
  });

if (filtrados.length === 0) {
  console.log('NENHUM');
} else {
  filtrados.forEach(f => console.log(f.titulo));
}
```

### Explicação

- `filter(f => f.rating >= minimo)` — mantém apenas os filmes que atendem ao rating mínimo.
- `sort(...)` — compara primeiro por **rating decrescente** (`b.rating - a.rating`); se os ratings forem iguais, usa `localeCompare` para ordenar os títulos alfabeticamente (A–Z).
- Se o array resultante estiver vazio, imprime `NENHUM`; caso contrário, imprime um título por linha com `forEach`.

Testando com o exemplo — a primeira linha é o rating mínimo (`M = 8`) e a segunda é a quantidade de filmes (`N = 4`):

```text
Interestelar
Matrix
Duna
```

Avatar (`7`) é excluído por ser menor que `8`, e entre Matrix e Interestelar (ambos com rating `9`), Interestelar vem primeiro por ordem alfabética.
