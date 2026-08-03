# Aula 3 — Back-end (Java + Spring e Python + Flask)

## O que é Back-end?

É a parte da aplicação que roda **no servidor**, invisível para o usuário final. É responsável por:

- Regras de negócio (ex: "um pedido só pode ser cancelado em até 24h")
- Acesso e manipulação do banco de dados
- Autenticação e segurança
- Disponibilizar dados para o front-end através de **APIs**

**Resposta direta:** o back-end é o "cérebro" da aplicação — o front-end pede, o back-end decide o que fazer e responde.

---

## 1. O que é uma API REST

**API** (Application Programming Interface) é uma forma padronizada de dois sistemas conversarem. **REST** é um estilo arquitetural para construir APIs usando HTTP.

### Exemplo de rotas REST para um recurso "produtos"

| Método | Rota | Ação |
|---|---|---|
| `GET` | `/produtos` | Listar todos os produtos |
| `GET` | `/produtos/1` | Buscar o produto de id 1 |
| `POST` | `/produtos` | Criar um novo produto |
| `PUT` | `/produtos/1` | Atualizar o produto de id 1 |
| `DELETE` | `/produtos/1` | Excluir o produto de id 1 |

Isso vai se repetir tanto em Java quanto em Python — o conceito de API REST é o mesmo, só muda a linguagem e o framework.

---

# PARTE 1 — Java com Spring

## 2. O que é Java

Java é uma linguagem de programação **orientada a objetos**, fortemente tipada, muito usada em sistemas corporativos, bancos e grandes empresas por sua robustez e escalabilidade.

## 3. O que é Spring (Spring Boot)

**Spring** é o principal framework Java para back-end. **Spring Boot** é a versão que facilita a configuração, permitindo criar uma API funcional em minutos, sem configurar tudo manualmente.

**Resposta direta:** Spring Boot está para Java assim como Flask/Django estão para Python — um framework que acelera a criação de aplicações back-end.

### Estrutura básica de um projeto Spring Boot

```
meu-projeto/
├── src/
│   └── main/
│       ├── java/com/exemplo/app/
│       │   ├── controller/     # recebe as requisições HTTP
│       │   ├── service/        # regras de negócio
│       │   ├── repository/     # acesso ao banco de dados
│       │   ├── model/          # entidades (representam tabelas do banco)
│       │   └── AppApplication.java  # ponto de entrada
│       └── resources/
│           └── application.properties  # configurações (banco, porta, etc.)
└── pom.xml  # dependências do projeto (Maven)
```

### Exemplo: Model (entidade)

```java
package com.exemplo.app.model;

import jakarta.persistence.*;

@Entity
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private Double preco;

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public Double getPreco() { return preco; }
    public void setPreco(Double preco) { this.preco = preco; }
}
```

### Exemplo: Repository (acesso ao banco)

```java
package com.exemplo.app.repository;

import com.exemplo.app.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    // Métodos de CRUD (criar, ler, atualizar, deletar) já vêm prontos aqui!
}
```

### Exemplo: Controller (recebe as requisições)

```java
package com.exemplo.app.controller;

import com.exemplo.app.model.Produto;
import com.exemplo.app.repository.ProdutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/produtos")
public class ProdutoController {

    @Autowired
    private ProdutoRepository produtoRepository;

    @GetMapping
    public List<Produto> listarTodos() {
        return produtoRepository.findAll();
    }

    @GetMapping("/{id}")
    public Produto buscarPorId(@PathVariable Long id) {
        return produtoRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Produto criar(@RequestBody Produto produto) {
        return produtoRepository.save(produto);
    }

    @PutMapping("/{id}")
    public Produto atualizar(@PathVariable Long id, @RequestBody Produto novoProduto) {
        novoProduto.setId(id);
        return produtoRepository.save(novoProduto);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        produtoRepository.deleteById(id);
    }
}
```

### O que essas anotações (`@...`) significam

| Anotação | Para que serve |
|---|---|
| `@RestController` | Diz ao Spring que essa classe responde requisições HTTP e retorna JSON |
| `@RequestMapping("/produtos")` | Define o caminho base das rotas dessa classe |
| `@GetMapping`, `@PostMapping`, etc. | Define o método HTTP e a rota específica |
| `@Autowired` | Injeção de dependência — o Spring "entrega" automaticamente uma instância pronta |
| `@PathVariable` | Captura um valor da URL (ex: o `1` em `/produtos/1`) |
| `@RequestBody` | Captura os dados enviados no corpo da requisição (JSON) |

### Como rodar um projeto Spring Boot

```bash
./mvnw spring-boot:run
```

A API normalmente sobe em `http://localhost:8080`.

---

# PARTE 2 — Python com Flask

## 4. O que é Python

Python é uma linguagem de sintaxe simples e legível, muito usada em back-end, automação, ciência de dados e IA. Para back-end web, é excelente para quem está começando por ser mais direta que Java.

## 5. O que é Flask

**Flask** é um **microframework** Python para criar APIs e aplicações web. É chamado de "micro" porque vem enxuto — você adiciona só o que precisa, ao contrário de frameworks mais robustos como o Django.

**Resposta direta:** Flask é ideal para quem está aprendendo porque o código fica bem próximo do Python "puro", sem tanta configuração automática escondida.

### Estrutura básica de um projeto Flask

```
meu-projeto/
├── app.py              # ponto de entrada
├── models.py           # definição das entidades
├── requirements.txt    # dependências do projeto
└── venv/                # ambiente virtual Python
```

### Instalando o Flask

```bash
python -m venv venv
source venv/bin/activate    # No Windows: venv\Scripts\activate
pip install flask flask-sqlalchemy
```

### Exemplo completo de uma API Flask

```python
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///produtos.db'
db = SQLAlchemy(app)

# Model (entidade)
class Produto(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    preco = db.Column(db.Float, nullable=False)

    def to_dict(self):
        return {"id": self.id, "nome": self.nome, "preco": self.preco}


# Rota: listar todos os produtos
@app.route('/produtos', methods=['GET'])
def listar_produtos():
    produtos = Produto.query.all()
    return jsonify([p.to_dict() for p in produtos])


# Rota: buscar produto por id
@app.route('/produtos/<int:id>', methods=['GET'])
def buscar_produto(id):
    produto = Produto.query.get_or_404(id)
    return jsonify(produto.to_dict())


# Rota: criar produto
@app.route('/produtos', methods=['POST'])
def criar_produto():
    dados = request.get_json()
    novo_produto = Produto(nome=dados['nome'], preco=dados['preco'])
    db.session.add(novo_produto)
    db.session.commit()
    return jsonify(novo_produto.to_dict()), 201


# Rota: atualizar produto
@app.route('/produtos/<int:id>', methods=['PUT'])
def atualizar_produto(id):
    produto = Produto.query.get_or_404(id)
    dados = request.get_json()
    produto.nome = dados.get('nome', produto.nome)
    produto.preco = dados.get('preco', produto.preco)
    db.session.commit()
    return jsonify(produto.to_dict())


# Rota: deletar produto
@app.route('/produtos/<int:id>', methods=['DELETE'])
def deletar_produto(id):
    produto = Produto.query.get_or_404(id)
    db.session.delete(produto)
    db.session.commit()
    return '', 204


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
```

### O que cada parte significa

| Trecho | Para que serve |
|---|---|
| `@app.route('/produtos', methods=['GET'])` | Define a rota e o método HTTP aceito |
| `request.get_json()` | Captura os dados JSON enviados no corpo da requisição |
| `jsonify(...)` | Converte dados Python (dict/list) em resposta JSON |
| `db.session.add()` / `db.session.commit()` | Adiciona e efetivamente salva os dados no banco |
| `get_or_404(id)` | Busca pelo id ou já responde erro 404 automaticamente se não achar |

### Como rodar um projeto Flask

```bash
python app.py
```

A API normalmente sobe em `http://localhost:5000`.

---

## 6. Comparando Java/Spring vs Python/Flask

| Critério | Java + Spring | Python + Flask |
|---|---|---|
| Curva de aprendizado | Mais íngreme (mais conceitos, mais verboso) | Mais suave, sintaxe simples |
| Verbosidade | Mais código para a mesma funcionalidade | Código mais enxuto |
| Uso comum no mercado | Grandes empresas, sistemas bancários, corporativo | Startups, automação, dados, APIs rápidas |
| Performance | Excelente para sistemas de alta escala | Boa, mas geralmente inferior ao Java em alta concorrência |
| Configuração inicial | Spring Boot facilita, mas ainda tem mais "boilerplate" | Extremamente rápido para subir um protótipo |

**Resposta direta:** não existe "melhor" — depende do contexto. Java/Spring domina o mercado corporativo tradicional; Python/Flask é ótimo para quem quer prototipar rápido e é muito usado junto com dados/IA.

---

## 7. Conectando o Back-end ao Front-end (React)

Independente da linguagem escolhida, o front-end React vai consumir essas APIs da mesma forma, usando `fetch`:

```jsx
fetch('http://localhost:8080/produtos')   // Java/Spring
// ou
fetch('http://localhost:5000/produtos')   // Python/Flask
  .then(res => res.json())
  .then(data => console.log(data));
```

**Importante:** ao rodar front e back em portas diferentes durante o desenvolvimento, é comum precisar configurar **CORS** (Cross-Origin Resource Sharing) no back-end para permitir que o navegador aceite essa comunicação.

---

## Resumo rápido (perguntas e respostas diretas)

**O que é uma API REST?**
Um padrão de comunicação entre sistemas via HTTP, usando métodos como GET, POST, PUT e DELETE.

**O que é Spring Boot?**
Um framework Java que facilita a criação de aplicações back-end, reduzindo configurações manuais.

**O que é Flask?**
Um microframework Python, leve e direto, para criar APIs e aplicações web.

**O que é um Controller?**
A camada responsável por receber as requisições HTTP e devolver uma resposta (em Java/Spring, a classe com `@RestController`; em Flask, a função associada a uma rota `@app.route`).

**O que é CORS?**
Um mecanismo de segurança do navegador que controla se um front-end de um domínio pode fazer requisições a um back-end de outro domínio/porta.

---

## Próximos passos

Repare que, em ambos os exemplos, os dados precisam ser **salvos em algum lugar**. É isso que a próxima aula (Banco de Dados) explica.
