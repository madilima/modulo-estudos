# TCC - Requisitos de Entrega

Regras de entrega e testes obrigatórios do projeto **The Cresims**.
O escopo funcional do jogo está em [tcc-escopo.md](./tcc-escopo.md).

---

## Observações

- Os exercícios devem ser realizados em **Node.js 24** utilizando o [test runner nativo](https://nodejs.org/docs/latest-v24.x/api/test.html) (`node:test`). Caso encontre alguma diferença em relação a exemplos antigos com Jest ou outras libs, consulte a documentação oficial.
- **Não modifique** os arquivos listados abaixo. Eles fazem parte da validação automática da entrega (CI):
  - `package.json`
  - `package-lock.json`
  - `expected_tests.txt`
  - `.node-version`
  - `.gitea/workflows/ci.yaml`

---

## Testes Obrigatórios

Devem existir obrigatoriamente na solução entregue testes unitários com os seguintes nomes:

### Criação e aspiração

- [ ] Deve conseguir criar um novo Cresim com nome, pontos de higiene e energia carregados e 1500 Cresceleons
- [ ] Deve conseguir atribuir uma aspiração ao Cresim

### Energia

- [ ] Deve validar os pontos de energia do personagem para que não passem de 32 pontos
- [ ] Deve validar os pontos de energia do personagem para que não fiquem negativados
- [ ] Deve conseguir dormir e receber seus pontos de energia

### Habilidades e treino

- [ ] Deve conseguir comprar um item de habilidade
- [ ] Deve validar ao tentar comprar um item de habilidade sem Cresceleons suficientes
- [ ] Deve conseguir concluir um ciclo de treino com habilidade que não é aspiração e receber os pontos corretamente
- [ ] Deve conseguir concluir um ciclo de treino com habilidade que é sua aspiração e receber os pontos corretamente
- [ ] Deve perder pontos de energia ao terminar um ciclo de treino
- [ ] Deve perder pontos de higiene ao terminar um ciclo de treino
- [ ] Deve avançar o nivel de habilidade quando completar os pontos necessarios

### Trabalho

- [ ] Deve perder os pontos de energia ao trabalhar uma jornada padrão
- [ ] Deve receber o salario do dia ao trabalhar uma jornda padrão
- [ ] Deve receber o salario equivalente quando começar a trabalhar com os pontos de energia menores que 10
- [ ] Deve receber o salario equivalente quando começar a trabalhar com os pontos de energia menores que 10 e pontos de higiene menores que 4
- [ ] Deve validar para que o Cresim não consiga começar a trabalhar com os pontos de energia menores que 4

### Higiene

- [ ] Deve descontar 10 Cresceleons ao tomar banho

### Relacionamentos

- [ ] Deve evoluir o relacionamento de dois Cresims para AMIZADE
- [ ] Deve recuar o relacionamento de dois Cresims para INIMIZADE
- [ ] Deve descontar os pontos de energia em uma interação entre dois Cresims

### Cheats

- [ ] Deve conseguir aplicar o cheat SORTENAVIDA e receber as recompensas
- [ ] Deve conseguir aplicar o cheat DEITADONAREDE e receber as recompensas
- [ ] Deve conseguir aplicar o cheat TERAPIA e receber as recompensas
- [ ] Deve conseguir aplicar o cheat DESODORANTE e receber as recompensas
- [ ] Deve conseguir aplicar o cheat WHEYPROTEIN e receber as recompensas
- [ ] Deve conseguir aplicar o cheat SINUSITE e ter a vida zerada

> ⚠️ Os nomes dos testes precisam ser **idênticos** aos da lista (incluindo os erros de digitação originais, como "jornda" e "nivel"), pois são comparados com o `expected_tests.txt` pelo CI.
