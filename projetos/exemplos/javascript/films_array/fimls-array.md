## projeto - films-array-js
Bora praticar um pouco mais o que aprendemos sobre callback e metodos de array

# Primeiros passos

Clone este repositório (`git clone`) e em seguida instale as dependências (`npm install`). Se deu tudo certo, ao rodar o comando `npm test`, e você deve ter um teste passando.

# Descrição

O objetivo desse exercício, é implementar os metódos do arquivo `src/metodos.js`. Todos os métodos já estão com o contrato desenvolvido. É necessário que você façam o corpo da função para que o resultado esperado nos testes seja atendido. 

Os dados que vocês iram consumir estão localizados no seguinte endpoint: `https://gustavobuttenbender.github.io/film-array/data/films.json`

É um JSON de series que vocês devem consumir, utilizando o `axios`, como vimos em aula. E com esses dados, vocês iram realizar os testes.
Vocês não devem salvar as informaçoes locais, elas devem ser buscadas no servidor no momento do teste.

A ideia é aqui é vocês explorarem os metódos de array e consumirem a informação de um servidor externo. 

# IMPORTANTE!
**Bom Exercício**

## Observações

- Os exercícios devem ser realizados em **Node.js 24** utilizando o [test runner nativo](https://nodejs.org/docs/latest-v24.x/api/test.html) (`node:test`). Caso encontre alguma diferença em relação a exemplos antigos com Jest ou outras libs, consulte a documentação oficial.

- **Não modifique** os arquivos listados abaixo. Eles fazem parte da validação automática da entrega (CI):
  - `package.json`
  - `package-lock.json`
  - `expected_tests.txt`
  - `.node-version`
  - `.gitea/workflows/ci.yaml`

## Testes Obrigatórios

- Devem existir **obrigatoriamente** na solução entregue testes unitários com os seguintes nomes:
  - Deve filtrar as series com ano de estreia maior ou igual a 2010 e retornar uma listagem com os nomes
  - Deve retornar true ao procurar ator que está em elenco
  - Deve retornar false ao procurar ator que não participa de elenco
  - Deve calcular corretamente a media total de episódios de todas as series
  - Deve agrupar corretamente em um objeto os titulos das series baseado na Distribuidora

- A pipeline de CI valida a presença desses testes conforme listado em `expected_tests.txt` na raiz do repositório.