Importação da Base


Comando SELECT
O comando SELECT é fundamental para a consulta de dados. Sua estrutura básica é a seguinte:

sql

SELECT colunas
FROM fonte_de_dados
WHERE condição;
SELECT: Define quais colunas serão projetadas.
FROM: Indica a fonte de dados.
WHERE: Aplica filtros opcionais.
Exemplo de Consulta
Vamos explorar dados de filmes, buscando entender a bilheteira e o orçamento:

sql

SELECT posição, título, ano, faturamento, orçamento, média_IMDB
FROM filmes
ORDER BY faturamento DESC;
Cálculo do Lucro
Para calcular o lucro, utilizamos uma expressão que subtrai o orçamento da bilheteira:

sql

SELECT título, (faturamento - orçamento) AS lucro
FROM filmes;
Importância dos Apelidos
Usar apelidos (AS) para colunas facilita a leitura e interpretação dos resultados. Por exemplo:

sql

SELECT título, (faturamento - orçamento) AS lucro
FROM filmes
ORDER BY lucro DESC;
Retorno sobre Orçamento
Podemos também calcular o retorno sobre o orçamento (ROE) utilizando a seguinte expressão:

sql

SELECT título, (faturamento - orçamento) / orçamento AS retorno_orçamento
FROM filmes;
Criação de Novas Bases de Dados
Para criar uma nova base de dados, você pode seguir os passos abaixo:

Crie um novo arquivo SQL:
sql

CREATE DATABASE Monterjo;
Salve o script com um nome apropriado, como consulta_filmes.sql.
Para restaurar a base, utilize:
sql

RESTORE DATABASE Monterjo FROM 'caminho/para/arquivo.pack';
Try it out
Exemplo de Criação de Base de Dados



CREATE DATABASE Monterjo;
CREATE DATABASE Monterjo;
Exemplo de Cálculo de Lucro



SELECT título, (faturamento - orçamento) AS lucro
FROM filmes;
SELECT título, (faturamento - orçamento) AS lucro
FROM filmes;
Exemplo de Retorno sobre Orçamento



SELECT título, (faturamento - orçamento) / orçamento AS retorno_orçamento
FROM filmes;
