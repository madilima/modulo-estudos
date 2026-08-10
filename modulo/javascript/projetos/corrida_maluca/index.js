import { executarAplicacao } from "./src/app.js";

try {
  await executarAplicacao();
} catch (error) {
  console.error(`Não foi possível realizar a corrida: ${error.message}`);
  process.exitCode = 1;
}
