// Ponto de entrada do projeto: `node index.js` roda a corrida inteira.
// Toda a lógica mora em src/; aqui só chamamos e tratamos o erro.
import { executarAplicacao } from "./src/app.js";

try {
  // `await` no topo do arquivo funciona porque este projeto usa ES Modules.
  await executarAplicacao();
} catch (error) {
  // Qualquer falha (arquivo de dados ausente, personagem inexistente...) vira uma
  // mensagem amigável, e o código de saída 1 avisa o terminal que deu errado.
  console.error(`Não foi possível realizar a corrida: ${error.message}`);
  process.exitCode = 1;
}
