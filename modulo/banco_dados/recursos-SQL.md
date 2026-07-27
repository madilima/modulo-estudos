## Recursos SQL


Consultas Básicas
Tipos de Imóveis
Para descobrir quais tipos de imóveis existem em uma tabela, podemos realizar uma consulta simples:

sql

SELECT tipo_imovel FROM imovel;
Este comando retornará todos os tipos de imóveis, incluindo repetições. Para obter apenas os tipos distintos, utilizamos o recurso DISTINCT:

sql

SELECT DISTINCT tipo_imovel FROM imovel;
Contagem de Bairros
Para saber quantos bairros existem, podemos usar o DISTINCT novamente:

sql

SELECT DISTINCT bairro FROM imovel;
Para contar quantos bairros distintos temos, utilizamos a função COUNT:

sql

SELECT COUNT(DISTINCT bairro) FROM imovel;
Funções de Agregação
Encontrar a Pessoa Mais Velha
Para encontrar a pessoa mais velha na base de dados, podemos ordenar por data de nascimento e limitar o resultado:

sql

SELECT id, nome, data_nascimento FROM pessoa ORDER BY data_nascimento ASC LIMIT 1;
Encontrar a Pessoa Mais Nova
Da mesma forma, para encontrar a pessoa mais nova, alteramos a ordenação:

sql

SELECT id, nome, data_nascimento FROM pessoa ORDER BY data_nascimento DESC LIMIT 1;
Documentação e Recursos
Recomenda-se consultar a documentação oficial do PostgreSQL ou sites especializados para aprofundar o conhecimento sobre funções e recursos disponíveis. Um exemplo de site útil é:

Documentação PostgreSQL
Try it out
Exemplos Práticos
Consultar tipos distintos de imóveis:
sql

SELECT DISTINCT tipo_imovel FROM imovel;
Contar bairros distintos:
sql

SELECT COUNT(DISTINCT bairro) FROM imovel;
Encontrar a pessoa mais velha:
sql

SELECT id, nome, data_nascimento FROM pessoa ORDER BY data_nascimento ASC LIMIT 1;