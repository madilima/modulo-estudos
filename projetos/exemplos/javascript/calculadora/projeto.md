## Aula 1.11 - Explicação do Exercício

### Estrutura do projeto

Após baixar o projeto do Moodle, você encontrará um arquivo `README` que descreve como a calculadora deve funcionar. A função principal a ser implementada é `calcular`, que recebe dois parâmetros:

- **`operacao`:** uma string que indica a operação (`soma`, `subtracao`, `multiplicacao`, `divisao`).
- **`valores`:** um array de números que a calculadora processará.

### Exemplo de uso da função

```javascript
calcular('soma', [3, 4]);            // deve retornar 7
calcular('subtracao', [5, 2]);       // deve retornar 3
calcular('multiplicacao', [10, 3]);  // deve retornar 30
calcular('divisao', [12, 4]);        // deve retornar 3
calcular('invalidacao', [1, 2]);     // deve retornar 'operação inválida'
```

### Implementação da função

Implemente a função `calcular` no arquivo designado. **Não altere os arquivos de teste**, pois eles já estão prontos para verificar se sua implementação está correta. A função deve tratar operações inválidas e retornar a string `'operação inválida'` quando necessário.

### Instalação de dependências

Antes de rodar os testes, instale as dependências do projeto:

```bash
npm install
```

Esse comando deve ser executado na raiz do projeto e irá baixar todas as bibliotecas necessárias.

### Executando os testes

Para rodar os testes, utilize:

```bash
npm test
```

Os testes verificarão se sua implementação está correta. Se algum teste falhar, revise sua função e faça os ajustes necessários.

### Dicas de debugging

Caso você encontre o erro `NaN` (Not a Number), isso indica que algum valor passado para a operação não é um número válido. Utilize `console.log` para depurar e verificar os valores recebidos pela função:

```javascript
console.log(operacao);
console.log(valores);
```

### Try it out

**Exemplo 1 — Esqueleto da função:**

```javascript
function calcular(operacao, valores) {
    // Sua implementação aqui
}

console.log(calcular('soma', [3, 4])); // deve retornar 7
```

**Exemplo 2 — Testando a função:**

```javascript
console.log(calcular('multiplicacao', [10, 3])); // deve retornar 30
```

**Exemplo 3 — Verificando operações inválidas:**

```javascript
console.log(calcular('invalido', [1, 2])); // deve retornar 'operação inválida'
```

---

## Projeto - Calculadora em JS

Vamos fazer uma calculadora básica com JavaScript, usando o que vimos até agora em aula.

### Requisitos

A calculadora deve ter uma função chamada `calcular`, que recebe **2 parâmetros**:

- **`operacao`:** um valor usado para saber qual operação a calculadora deve fazer.
- **`valores`:** um array de números que a calculadora vai processar.

Essa função deve retornar o valor calculado e, caso o usuário passe uma operação inválida, deve retornar a string `"OPERACAO_INVALIDA"`.

### Exemplo de utilização da função

```javascript
const tresMaisQuatro = calcular("soma", [3, 4]);
console.log(tresMaisQuatro); // 7

const cincoMenosDoisMenosUm = calcular("subtracao", [5, 2, 1]);
console.log(cincoMenosDoisMenosUm); // 2

const operacaoInvalida = calcular("ma oe", [1, 2, 3]);
console.log(operacaoInvalida); // "OPERACAO_INVALIDA"
```

> O array de valores pode ter mais de dois números — a operação é aplicada em sequência, da esquerda para a direita (`5 - 2 - 1 = 2`).