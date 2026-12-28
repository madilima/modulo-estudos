# Glossário de Python para dados: o que cada termo significa

Todos os termos usados nas aulas de Python para dados: do primeiro `print()` até os modelos de machine learning. Cada linha diz o nome, o que ele significa em português e para que serve.

> **Como usar:** leia junto com as aulas da parte indicada, ou procure um termo com `Ctrl + F` (no Mac, `Cmd + F`). A versão em R está no [glossário de R](../../linguagem-r/glossario.md).

## 1. Primeiros passos

### Python básico

| Código | Significado | Serve para |
|--------|-------------|------------|
| `#` | comentário | escrever uma anotação que o Python ignora |
| `=` | recebe (atribuição) | guardar um valor em uma variável |
| `==` `!=` | igual a, diferente de | comparar dois valores |
| `import` | importar | carregar uma biblioteca |
| `from` | de | importar só uma parte: `from math import sqrt` |
| `as` | como | dar um apelido: `import pandas as pd` |
| `.` | de dentro de | usar algo que pertence ao objeto: `base.shape` |
| `print()` | imprimir | mostrar na tela |
| `input()` | entrada | pedir um texto a quem usa o programa |
| `help()` | ajuda | ver a explicação de uma função |
| `len()` | *length*, comprimento | contar quantos itens há |
| `type()` | tipo | ver que tipo de valor é |
| `int()`, `float()` | inteiro, decimal | converter para número |
| `str()` | *string*, texto | converter para texto |
| `bool()` | booleano | converter para verdadeiro (`True`) ou falso (`False`) |
| `None` | nada | dizer que não há valor |
| `f"..."` | texto formatado | colocar variáveis dentro do texto: `f"Total: {x}"` |
| `:.2f` | duas casas decimais | escolher como o número aparece no texto |
| `.format()` | formatar | outro jeito de encaixar valores no texto |
| `sum()` | soma | somar uma lista |
| `round()` | arredondar | escolher quantas casas decimais |
| `sorted()` | ordenado | devolver uma cópia em ordem |
| `range()` | intervalo | gerar uma sequência; o último número fica de fora |
| `enumerate()` | enumerar | percorrer com a posição e o valor |
| `zip()` | zíper | percorrer duas listas ao mesmo tempo |
| `iter()`, `next()` | iterador, próximo | pegar os itens um a um |
| `hasattr()` | tem o atributo? | testar se um objeto tem certo recurso |
| `sqrt()` (de `math`) | raiz quadrada | calcular a raiz |
| `time()` (de `time`) | tempo | medir quanto o código demora |

### Listas, dicionários e textos

| Código | Significado | Serve para |
|--------|-------------|------------|
| `[ ]` ou `list()` | lista | guardar vários itens em ordem |
| `{chave: valor}` ou `dict()` | dicionário | guardar pares, como nome e preço |
| `set()` | conjunto | tirar as repetições; não guarda a ordem |
| `[0]` | posição zero | pegar o **primeiro** item: a contagem começa em 0 |
| `[1:4]` | fatia | pegar da posição 1 até a 3; a 4 fica de fora |
| `[-1]` | posição a partir do fim | pegar o último item |
| `.append()` | acrescentar | colocar um item no fim da lista |
| `.extend()` | estender | acrescentar vários itens |
| `.sort()` | ordenar | colocar a própria lista em ordem |
| `.keys()`, `.items()` | chaves, itens | percorrer as chaves, ou os pares de chave e valor |
| `.get()` | pegar | buscar uma chave sem dar erro se ela não existir |
| `.update()` | atualizar | acrescentar ou trocar pares do dicionário |
| `.lower()`, `.upper()` | minúsculas, maiúsculas | padronizar o texto |
| `.strip()` | despir, aparar | tirar espaços das pontas |
| `.split()` | dividir | separar um texto em pedaços |
| `.join()` (em texto) | juntar | unir uma lista em um texto só |
| `.replace()` | substituir | trocar um trecho ou um valor por outro |
| `.startswith()`, `.endswith()` | começa com, termina com | testar o começo ou o fim do texto |
| `.isdigit()`, `.isalpha()`, `.isalnum()` | só dígitos? só letras? letras e números? | conferir o conteúdo do texto |
| `.islower()`, `.isspace()` | tudo minúsculo? só espaços? | conferir o formato do texto |
| `.zfill()` | *zero fill*, preencher com zeros | completar à esquerda: `"7".zfill(3)` dá `"007"` |
| `.encode()`, `.decode()` | codificar, decodificar | converter entre texto e bytes |

### Decisões, repetições e funções

| Código | Significado | Serve para |
|--------|-------------|------------|
| `if`, `elif`, `else` | se, senão se, senão | escolher o que o código faz |
| `and`, `or`, `not` | e, ou, não | combinar condições |
| `in` | em | testar se um item está na lista |
| `for` | para cada | repetir para cada item |
| `while` | enquanto | repetir enquanto a condição valer |
| `def` | *define*, definir | criar uma função |
| `return` | devolver | dizer qual é o resultado da função |
| `lambda` | função sem nome | escrever uma função curta em uma linha |
| `try`, `except` | tentar, exceto | tratar um erro sem parar o programa |
| `ValueError` | erro de valor | avisar que o valor não é aceito |
| `[x * 2 for x in lista]` | *list comprehension*, compreensão de lista | criar uma lista a partir de outra |

## 2. pandas: as tabelas

Das aulas da pasta [`pandas/`](../pandas/). O nome vem de *panel data* (dados em painel), e o apelido é `pd`.

### Criar e olhar

| Código | Significado | Serve para |
|--------|-------------|------------|
| `pd.Series()` | série | criar uma coluna |
| `pd.DataFrame()` | tabela de dados | criar uma tabela |
| `index` | índice | dar o rótulo de cada linha |
| `columns` | colunas | ver ou definir os nomes das colunas |
| `.values` | valores | pegar só os dados, sem os rótulos |
| `.to_numpy()` | para NumPy | transformar a coluna ou a tabela em array |
| `.head()` | cabeça | ver as primeiras linhas |
| `.tail()` | cauda | ver as últimas linhas |
| `.shape` | forma | ver quantas linhas e colunas |
| `.info()` | informações | ver colunas, tipos e quantos valores não são nulos |
| `.describe()` | descrever | ver contagem, média, desvio e quartis |
| `.dtypes` | *data types*, tipos de dados | ver o tipo de cada coluna |
| `.sample()` | amostra | sortear linhas |
| `.empty` | vazio | saber se a tabela não tem dados |
| `.equals()` | é igual? | comparar duas tabelas inteiras |
| `.copy()` | copiar | fazer uma cópia independente |
| `pd.set_option()` | definir opção | mudar como o pandas mostra as tabelas |

### Escolher e filtrar

| Código | Significado | Serve para |
|--------|-------------|------------|
| `df['coluna']` | a coluna chamada | pegar uma coluna pelo nome |
| `.loc[ ]` | *location*, localização | escolher pelo **nome** da linha e da coluna |
| `.iloc[ ]` | *integer location*, localização por número | escolher pela **posição**: `base.iloc[:, 1]` é a segunda coluna |
| `:` | tudo | pegar todas as linhas, ou todas as colunas |
| `df[df['x'] > 10]` | filtro | ficar só com as linhas que atendem à condição |
| `&` `\|` `~` | e, ou, não | combinar condições; cada uma vai entre parênteses |
| `.query()` | consulta | filtrar escrevendo a condição em texto |
| `.filter()` | filtrar | escolher colunas ou linhas pelo nome |
| `.isin()` | está em | testar se o valor faz parte de uma lista |
| `.between()` | entre | testar se está dentro de uma faixa |
| `.select_dtypes()` | selecionar por tipo | pegar só as colunas numéricas, por exemplo |
| `.nlargest()`, `.nsmallest()` | os n maiores, os n menores | pegar o topo ou o fim do ranking |

### Mudar a tabela

| Código | Significado | Serve para |
|--------|-------------|------------|
| `.rename()` | renomear | trocar nomes de colunas |
| `.rename_axis()` | renomear o eixo | dar nome ao índice |
| `.drop()` | descartar | apagar colunas ou linhas |
| `.assign()` | atribuir | criar colunas em uma cópia da tabela |
| `.insert()` | inserir | colocar uma coluna na posição escolhida |
| `.astype()` | como tipo | mudar o tipo da coluna |
| `.sort_values()` | ordenar pelos valores | colocar as linhas em ordem |
| `.sort_index()` | ordenar pelo índice | colocar o índice em ordem |
| `.set_index()` | definir o índice | usar uma coluna como índice |
| `.reset_index()` | reiniciar o índice | voltar a numerar as linhas a partir de 0 |
| `.apply()` | aplicar | usar uma função em cada linha ou coluna |
| `.map()` | mapear | trocar cada valor conforme um dicionário ou uma função |
| `.str` | *string*, texto | usar funções de texto na coluna: `.str.lower()` |
| `.str.contains()` | contém | procurar um trecho na coluna |
| `.str.len()`, `.str.slice()` | comprimento, fatia | contar letras, ou cortar um trecho |
| `axis` | eixo | dizer a direção: `0` são as linhas; `1`, as colunas |
| `inplace` | no lugar | alterar a própria tabela em vez de devolver outra |
| `ascending` | crescente | com `False`, ordenar do maior para o menor |

### Contas e grupos

| Código | Significado | Serve para |
|--------|-------------|------------|
| `.sum()`, `.mean()`, `.median()` | soma, média, mediana | resumir uma coluna |
| `.mode()` | moda | achar o valor mais frequente |
| `.min()`, `.max()` | mínimo, máximo | achar o menor e o maior |
| `.std()`, `.var()` | desvio padrão, variância | medir o espalhamento |
| `.count()` | contar | contar os valores que não são nulos |
| `.size()` | tamanho | contar as linhas de cada grupo |
| `.unique()` | únicos | listar os valores sem repetição |
| `.nunique()` | *number of unique*, número de únicos | contar quantos valores diferentes há |
| `.value_counts()` | contagem de valores | contar quantas vezes cada valor aparece |
| `.groupby()` | agrupar por | separar em grupos para fazer contas |
| `.agg()` | agregar | fazer várias contas de uma vez |
| `.transform()` | transformar | calcular por grupo e devolver um valor por linha |
| `.cumsum()`, `.cumcount()` | soma acumulada, contagem acumulada | somar ou contar aos poucos |
| `.rank()` | posição no ranking | dar o lugar de cada valor |
| `.shift()` | deslocar | trazer o valor da linha anterior |
| `.diff()` | diferença | subtrair a linha anterior |
| `.abs()` | valor absoluto | tirar o sinal |
| `.idxmax()`, `.idxmin()` | índice do máximo, do mínimo | achar **qual linha** tem o maior ou o menor valor |
| `.pivot()`, `.pivot_table()` | girar, tabela dinâmica | transformar linhas em colunas |
| `.stack()`, `.unstack()` | empilhar, desempilhar | passar as colunas para o índice, e o contrário |
| `pd.crosstab()` | tabela cruzada | contar combinações de duas categorias |

### Juntar tabelas

| Código | Significado | Serve para |
|--------|-------------|------------|
| `pd.concat()` | *concatenate*, concatenar | empilhar tabelas, ou colocá-las lado a lado |
| `.merge()` | fundir | juntar por uma coluna em comum |
| `.join()` | juntar | juntar pelo índice |
| `on` | em | dizer qual coluna liga as tabelas |
| `how` | como | escolher o tipo de junção |
| `inner`, `outer` | interna, externa | só o que existe nas duas, ou tudo das duas |
| `left`, `right` | esquerda, direita | manter tudo da primeira, ou tudo da segunda |
| `ignore_index` | ignorar o índice | numerar as linhas de novo |

### Datas

| Código | Significado | Serve para |
|--------|-------------|------------|
| `pd.to_datetime()` | para data e hora | transformar texto em data |
| `dayfirst` | dia primeiro | ler `01/02` como 1º de fevereiro |
| `.dt` | *datetime*, data e hora | usar as partes da data: `.dt.year`, `.dt.month`, `.dt.day`, `.dt.hour` |
| `.dt.day_name()`, `.dt.month_name()` | nome do dia, nome do mês | escrever por extenso (em inglês) |
| `.dt.dayofweek` | dia da semana | ver o número do dia: segunda é 0 |
| `.dt.isocalendar()` | calendário ISO | achar o número da semana |
| `.dt.days` | dias | transformar uma diferença de datas em número |
| `.dt.normalize()` | normalizar | zerar o horário |
| `.dt.to_period()` | para período | agrupar por mês ou trimestre |
| `.strftime()` | formatar a data como texto | escrever a data do seu jeito: `"%d/%m/%Y"` |
| `pd.date_range()` | intervalo de datas | gerar uma sequência de datas |
| `pd.Timedelta()`, `pd.to_timedelta()` | diferença de tempo | somar ou subtrair dias e horas |
| `pd.DateOffset()` | deslocamento de data | somar meses ou anos |
| `.today()` | hoje | pegar a data atual |
| `.resample()` | reamostrar | agrupar por dia, semana ou mês |

## 3. NumPy: os números

Das aulas da pasta [`numpy/`](../numpy/). O nome vem de *Numerical Python* (Python numérico), e o apelido é `np`.

### Criar arrays

| Código | Significado | Serve para |
|--------|-------------|------------|
| array | arranjo | guardar números do mesmo tipo e fazer contas rápidas |
| `np.array()` | criar array | transformar uma lista em array |
| `np.arange()` | *array range*, intervalo | criar uma sequência com passo fixo |
| `np.linspace()` | espaço linear | criar uma quantidade certa de pontos igualmente espaçados |
| `np.zeros()`, `np.ones()` | zeros, uns | criar um array só de 0 ou só de 1 |
| `np.full()` | cheio | preencher com um valor |
| `np.eye()` | matriz identidade | colocar 1 na diagonal e 0 no resto |
| `np.nan` | *not a number*, não é um número | marcar um valor que falta |
| `np.inf`, `np.pi` | infinito, pi | usar essas constantes |

### Forma

| Código | Significado | Serve para |
|--------|-------------|------------|
| `.shape` | forma | ver o tamanho em cada dimensão |
| `.size` | tamanho | contar todos os elementos |
| `.ndim` | número de dimensões | saber se é vetor (1) ou matriz (2) |
| `.dtype` | *data type*, tipo de dado | ver o tipo dos números |
| `.reshape()` | dar nova forma | reorganizar em outras linhas e colunas |
| `.resize()` | mudar o tamanho | mudar a forma e o tamanho do próprio array |
| `.flatten()`, `.ravel()` | achatar, desenrolar | virar uma dimensão só; o `flatten()` sempre copia |
| `.transpose()` ou `.T` | transpor | trocar linhas por colunas |
| `np.newaxis`, `np.expand_dims()` | novo eixo, expandir dimensões | acrescentar uma dimensão |
| `np.squeeze()` | espremer | tirar dimensões de tamanho 1 |
| `.tolist()` | para lista | voltar para uma lista do Python |

### Juntar e dividir

| Código | Significado | Serve para |
|--------|-------------|------------|
| `np.concatenate()` | concatenar | juntar arrays |
| `np.append()` | acrescentar | devolver uma cópia com itens no fim |
| `np.insert()`, `np.delete()` | inserir, apagar | devolver uma cópia com ou sem certos itens |
| `np.vstack()`, `np.row_stack()` | *vertical stack*, pilha vertical | empilhar linhas; `row_stack` é o nome antigo |
| `np.hstack()` | *horizontal stack*, pilha horizontal | juntar lado a lado |
| `np.column_stack()` | empilhar em colunas | transformar vetores em colunas |
| `np.stack()` | empilhar | juntar criando uma dimensão nova |
| `np.split()`, `np.array_split()` | dividir | cortar em partes iguais, ou quase iguais |
| `np.vsplit()`, `np.hsplit()` | dividir na vertical, na horizontal | separar as linhas, ou as colunas |

### Contas

| Código | Significado | Serve para |
|--------|-------------|------------|
| `np.add()`, `np.multiply()` | somar, multiplicar | o mesmo que `+` e `*` |
| `np.sqrt()`, `np.abs()` | raiz quadrada, valor absoluto | calcular em todos os elementos |
| `np.exp()`, `np.log()`, `np.log10()` | exponencial, logaritmo natural, logaritmo na base 10 | transformar valores muito espalhados |
| `np.sin()` | seno | criar ondas, como em dados sazonais |
| `np.sign()` | sinal | saber se é negativo, zero ou positivo |
| `np.floor()`, `np.ceil()` | chão, teto | arredondar para baixo, ou para cima |
| `np.prod()` | produto | multiplicar tudo |
| `np.dot()` | produto escalar | multiplicar matrizes e vetores |
| `np.nansum()`, `np.nanmean()` | soma e média sem os `nan` | ignorar os valores faltantes |
| `np.percentile()` | percentil | achar o valor abaixo do qual está certa porcentagem |
| `np.histogram()` | histograma | contar quantos valores há em cada faixa, sem desenhar |
| `np.cov()`, `np.corrcoef()` | covariância, coeficiente de correlação | medir se duas variáveis andam juntas |

### Procurar e comparar

| Código | Significado | Serve para |
|--------|-------------|------------|
| `np.where()` | onde | escolher entre dois valores conforme a condição, ou achar posições |
| `np.sort()`, `np.argsort()` | ordenar, posições que ordenam | colocar em ordem, ou saber a ordem |
| `np.argmax()`, `np.argmin()` | posição do máximo, do mínimo | achar **onde** está o maior ou o menor |
| `np.unravel_index()` | desenrolar o índice | transformar a posição em linha e coluna |
| `np.any()`, `np.all()` | algum, todos | testar se um ou todos atendem à condição |
| `np.logical_and()`, `np.logical_or()`, `np.logical_not()` | e, ou, não | combinar condições |
| `np.count_nonzero()` | contar os que não são zero | contar os verdadeiros |
| `np.isnan()` | é `nan`? | achar valores faltantes |
| `np.array_equal()`, `np.allclose()` | arrays iguais, todos próximos | comparar exatamente, ou com tolerância |
| `np.clip()` | cortar | limitar os valores a um mínimo e um máximo |
| `np.unique()` | únicos | tirar repetições |
| `np.union1d()`, `np.intersect1d()`, `np.setdiff1d()` | união, interseção, diferença | comparar dois conjuntos |
| `np.ndenumerate()` | enumerar em n dimensões | percorrer com a posição e o valor |

### Sorteios e arquivos

| Código | Significado | Serve para |
|--------|-------------|------------|
| `np.random` | aleatório | gerar números sorteados |
| `np.random.seed()` | semente | repetir o mesmo sorteio sempre |
| `np.random.default_rng()` | gerador padrão | o jeito mais novo de sortear |
| `.integers()`, `.randint()` | inteiros | sortear números inteiros |
| `.random()`, `.rand()` | aleatório | sortear entre 0 e 1 |
| `.normal()`, `.randn()` | normal | sortear em volta de uma média |
| `.uniform()` | uniforme | sortear com a mesma chance em toda a faixa |
| `.binomial()`, `.lognormal()` | binomial, log-normal | sortear acertos, ou valores com cauda longa |
| `.choice()` | escolha | sortear itens de uma lista |
| `np.save()`, `np.load()` | salvar, carregar | guardar um array em arquivo `.npy` |
| `np.savetxt()`, `np.loadtxt()` | salvar texto, carregar texto | guardar um array em arquivo de texto |

## 4. Coletar os dados

Das aulas da pasta [`coletando-os-dados/`](../coletando-os-dados/).

| Código | Significado | Serve para |
|--------|-------------|------------|
| `pd.read_csv()` | ler CSV | abrir um arquivo separado por vírgula |
| `pd.read_excel()`, `pd.ExcelFile()` | ler Excel, arquivo do Excel | abrir uma planilha, ou ver as abas dela |
| `pd.read_json()` | ler JSON | abrir dados com chaves e valores |
| `pd.read_parquet()` | ler Parquet | abrir um formato compacto e rápido |
| `pd.read_sql()` | ler SQL | receber o resultado de uma consulta |
| `pd.read_html()` | ler HTML | pegar as tabelas de uma página |
| `pd.read_clipboard()` | ler a área de transferência | transformar em tabela o que você copiou |
| `.to_csv()`, `.to_excel()` | para CSV, para Excel | salvar a tabela |
| `.to_json()`, `.to_parquet()` | para JSON, para Parquet | salvar nesses formatos |
| `sep` | separador | dizer o que separa as colunas |
| `encoding` | codificação | acertar os acentos: `utf-8` ou `latin-1` |
| `decimal`, `thousands` | decimal, milhar | ler números no formato brasileiro |
| `usecols` | usar colunas | ler só algumas colunas |
| `nrows` | número de linhas | ler só o começo do arquivo |
| `na_values` | valores que são `NaN` | dizer o que deve virar faltante |
| `parse_dates` | interpretar datas | ler colunas já como data |
| `sheet_name` | nome da planilha | escolher a aba do Excel |
| `requests.get()` | pedir | buscar dados na internet |
| `.json()` | JSON | transformar a resposta em dicionário ou lista |
| `.raise_for_status()` | gerar erro conforme a situação | parar se o pedido deu errado |
| `pd.json_normalize()` | normalizar JSON | transformar um JSON aninhado em tabela |
| `StringIO()` | texto como arquivo | ler um texto como se fosse um arquivo |
| `time.sleep()` | dormir | esperar entre um pedido e outro |
| `drive.mount()` | montar | ligar o Google Drive ao Colab |
| `drive.flush_and_unmount()` | gravar e desmontar | desligar o Drive com segurança |
| `files.upload()` | enviar | mandar um arquivo do computador para o Colab |
| `open()` | abrir | abrir um arquivo |
| `os.listdir()`, `glob.glob()` | listar a pasta, buscar por padrão | achar arquivos: `"*.csv"` |
| `os.makedirs()`, `os.path.exists()` | criar pastas, existe? | preparar a pasta de saída |

## 5. Explorar e tratar os dados

Das aulas de [`analise-exploratoria/`](../analise-exploratoria/) e [`tratando-os-dados/`](../tratando-os-dados/).

### Faltantes e duplicados

| Código | Significado | Serve para |
|--------|-------------|------------|
| `NaN` | *not a number*, não é um número | marcar um valor que falta |
| `.isna()`, `.isnull()` | é faltante? | achar os vazios; os dois fazem o mesmo |
| `.notna()` | não é faltante? | achar os preenchidos |
| `.dropna()` | descartar faltantes | apagar linhas ou colunas com vazios |
| `.fillna()` | preencher faltantes | colocar um valor no lugar do vazio |
| `.ffill()`, `.bfill()` | *forward fill*, *backward fill*: preencher para frente, para trás | repetir o valor anterior, ou o próximo |
| `.interpolate()` | interpolar | estimar o valor entre dois conhecidos |
| `.duplicated()` | duplicado | achar linhas repetidas |
| `.drop_duplicates()` | descartar duplicados | apagar as repetições |
| `subset` | subconjunto | dizer em quais colunas procurar |
| `keep` | manter | escolher qual repetição fica: `first` (a primeira) ou `last` (a última) |

### Transformar

| Código | Significado | Serve para |
|--------|-------------|------------|
| `pd.to_numeric()` | para número | converter texto em número |
| `errors='coerce'` | em caso de erro, forçar | transformar em `NaN` o que não der para converter |
| `pd.cut()` | cortar | criar faixas com os limites que você escolher |
| `pd.qcut()` | cortar por quantil | criar faixas com a mesma quantidade de linhas |
| `pd.get_dummies()` | pegar variáveis 0 e 1 | transformar categorias em colunas numéricas |
| `pd.Categorical()` | categórico | definir a ordem das categorias |
| normalização | colocar na faixa de 0 a 1 | comparar colunas de tamanhos diferentes |
| padronização | deixar com média 0 e desvio 1 | o mesmo, em número de desvios |

### Outliers e estatística

| Código | Significado | Serve para |
|--------|-------------|------------|
| outlier | valor muito fora do padrão | investigar: pode ser erro ou um caso raro |
| `.quantile()` | quantil | achar os quartis: `0.25`, `0.5` e `0.75` |
| IQR | *interquartile range*, intervalo interquartil | medir a largura dos 50% do meio: Q3 − Q1 |
| `zscore()` | escore z | ver a quantos desvios da média o valor está |
| `.corr()` | correlação | medir, de −1 a 1, se duas colunas andam juntas |
| `sts.median()` | mediana (biblioteca `statistics`) | achar o valor do meio |
| `sts.stdev()` | *standard deviation*, desvio padrão | medir o espalhamento |

## 6. Gráficos

Das aulas de [`visualizacao/`](../visualizacao/) e [`tratando-os-dados/`](../tratando-os-dados/). O apelido `plt` é do `matplotlib.pyplot`; `sns` (ou `srn`, em algumas aulas) é do `seaborn`.

### Tipos de gráfico

| Código | Significado | Serve para |
|--------|-------------|------------|
| `plt.hist()` | histograma | ver em que faixas os valores se concentram |
| `plt.plot()` | plotar, desenhar | fazer gráfico de linha |
| `plt.bar()`, `plt.barh()` | barras, barras horizontais | comparar categorias |
| `plt.scatter()` | espalhar, dispersão | ver a relação entre dois números |
| `plt.boxplot()` | diagrama de caixa | ver a mediana, os quartis e os outliers |
| `plt.pie()` | torta, pizza | mostrar as partes de um todo |
| `.plot.bar()`, `.plot.barh()`, `.plot.pie()` | desenhar barras, barras deitadas, pizza | fazer o gráfico direto de uma tabela do pandas |
| `plt.imshow()` | *image show*, mostrar imagem | desenhar uma matriz como cores |
| `.pcolormesh()` | malha de cores | desenhar uma grade colorida |
| `projection='3d'` | projeção em três dimensões | criar um gráfico com os eixos x, y e z |
| `.set_zlabel()` | rótulo do eixo z | dar nome ao terceiro eixo |
| `.view_init()` | ponto de vista inicial | girar o gráfico 3D (`elev` é a altura, `azim` é o giro) |
| `.bar3d()` | barras em 3D | mostrar barras em três dimensões; difícil de ler |
| `pd.plotting.scatter_matrix()` | matriz de dispersão | cruzar todas as colunas numéricas |
| `sns.histplot()`, `sns.distplot()` | histograma do seaborn | ver a distribuição; `distplot` é o nome antigo |
| `sns.displot()` | gráfico de distribuição | fazer um histograma por grupo, em painéis, com `col` |
| `sns.kdeplot()` | gráfico de densidade | ver a distribuição como curva suave |
| `sns.boxplot()`, `sns.barplot()` | caixa, barras | o mesmo, com visual pronto |
| `sns.scatterplot()` | dispersão | colorir os pontos por categoria com `hue` |
| `sns.relplot()` | gráfico de relação | fazer um painel de dispersão por grupo, na mesma escala |
| `sns.catplot()` | gráfico categórico | mostrar números por categoria, como pontos ou caixas |
| `sns.heatmap()` | mapa de calor | mostrar uma tabela em cores, como a de correlação |

### Montar a figura

| Código | Significado | Serve para |
|--------|-------------|------------|
| `plt.figure()` | figura | criar a área do gráfico |
| `figsize` | tamanho da figura | definir largura e altura, em polegadas |
| `plt.subplot()`, `plt.subplots()`, `.add_subplot()` | subgráficos | colocar vários gráficos na mesma figura |
| `fig`, `ax` | figura, *axes* (área de um gráfico) | guardar cada parte para mexer nela |
| `plt.gca()` | *get current axes*, pegar os eixos atuais | mexer no gráfico que está aberto |
| `plt.title()`, `.set_title()` | título | escrever o título |
| `plt.suptitle()` | supertítulo | escrever um título para a figura inteira |
| `plt.xlabel()`, `plt.ylabel()` | rótulo de x, rótulo de y | dar nome aos eixos |
| `.set_xlabel()`, `.set_ylabel()` | definir rótulo de x, de y | o mesmo, em um subgráfico |
| `plt.xticks()`, `plt.yticks()` | marcas do eixo x, do eixo y | escolher ou girar os valores do eixo |
| `.set_xticks()`, `.set_yticks()`, `.set_xticklabels()` | definir as marcas, os textos das marcas | o mesmo, em um subgráfico |
| `.set()` | definir | mudar título, rótulos e limites de uma vez: `.set(title='...')` |
| `.tick_params()` | parâmetros das marcas | mudar o tamanho e a cor das marcas |
| `.set_xlim()`, `.set_ylim()` | limite de x, limite de y | definir onde os eixos começam e terminam |
| `.invert_yaxis()` | inverter o eixo y | deixar a maior barra em cima |
| `.axis()` | eixo | ligar, desligar ou ajustar os eixos |
| `plt.legend()` | legenda | explicar as cores |
| `plt.grid()` | grade | desenhar linhas de apoio |
| `.set_axisbelow()` | eixos por baixo | deixar a grade atrás das barras |
| `plt.colorbar()` | barra de cores | mostrar o que cada cor vale |
| `plt.axhline()` | *horizontal line*, linha horizontal | marcar uma meta ou uma média |
| `plt.fill_between()` | preencher entre | pintar uma faixa, como a margem de erro |
| `plt.text()`, `.annotate()` | texto, anotar | escrever dentro do gráfico |
| `FuncFormatter()`, `.set_major_formatter()` | formatador por função, definir o formatador | mostrar os números do eixo como R$ ou % |
| `.get_height()`, `.get_width()`, `.get_x()` | pegar a altura, a largura, a posição | saber onde escrever o valor de cada barra |
| `.set_visible()` | definir se é visível | esconder as bordas do gráfico |
| `.set_facecolor()`, `.get_facecolor()` | definir a cor de fundo, pegar a cor | mudar ou consultar a cor |
| `.set_linewidth()` | definir a largura da linha | engrossar ou afinar |
| `.to_rgb()` | para vermelho, verde e azul | converter uma cor em números |
| `plt.cm.rainbow()` | mapa de cores arco-íris | gerar várias cores |
| `plt.style.use()`, `sns.set()` | usar estilo, definir estilo | mudar o visual de todos os gráficos |
| `plt.tight_layout()` | layout apertado | ajustar os espaços para nada ficar cortado |
| `plt.savefig()` | salvar a figura | gravar em arquivo |
| `plt.show()` | mostrar | exibir o gráfico |

### Argumentos

| Código | Significado | Serve para |
|--------|-------------|------------|
| `bins` | caixas, faixas | escolher quantas faixas o histograma tem |
| `color` | cor | escolher a cor |
| `edgecolor` | cor da borda | separar uma barra da outra |
| `alpha` | transparência | deixar ver o que está atrás: de `0` a `1` |
| `linewidth`, `linestyle` | largura da linha, estilo da linha | engrossar ou deixar tracejada |
| `marker` | marcador | escolher o símbolo do ponto |
| `label` | rótulo | dar o nome que aparece na legenda |
| `loc` | *location*, localização | escolher o canto da legenda: `'lower right'` |
| `sharex`, `sharey` | compartilhar x, compartilhar y | deixar os subgráficos na mesma escala |
| `rotation` | rotação | girar os textos do eixo |
| `hue` | matiz, cor | separar por categoria no seaborn |
| `palette`, `cmap` | paleta, *color map* (mapa de cores) | escolher o conjunto de cores |
| `annot`, `fmt` | anotar, formato | escrever os valores no mapa de calor |
| `kde` | *kernel density estimate*, estimativa de densidade | desenhar a curva suave sobre o histograma |
| `bw_adjust` | *bandwidth adjust*, ajuste da largura | deixar a curva de densidade mais detalhada ou mais lisa |
| `col`, `col_wrap` | coluna, quebra de coluna | criar um painel por categoria, e dizer quantos cabem em cada linha |
| `jitter` | tremulação | espalhar um pouco os pontos para não ficarem uns sobre os outros |
| `stat` | estatística | escolher o que a barra do `histplot` mostra: contagem, porcentagem ou densidade |
| `orientation`, `orient` | orientação | deitar ou levantar o boxplot, no matplotlib e no seaborn; antes, `vert=False` |
| `showfliers` | mostrar os *outliers* | com `False`, esconder os pontos soltos; eles continuam nos dados |
| `notch` | entalhe | mostrar o intervalo de confiança da mediana |
| `patch_artist` | desenhar como área | preencher a caixa do boxplot com cor |
| `tick_labels` | rótulos das marcas | dar nome a cada caixa do boxplot |
| `autopct` | porcentagem automática | escrever a porcentagem em cada fatia da pizza |
| `ha`, `va` | alinhamento horizontal, vertical | posicionar o texto |

## 7. Testes estatísticos

Da aula [Testes estatísticos](../transformando-dados-em-insights/Testes_Estatisticos.ipynb) e da de [correlação](../transformando-dados-em-insights/Correlacao_Prática.ipynb).

| Código | Significado | Serve para |
|--------|-------------|------------|
| valor-p | probabilidade de um resultado assim, ou mais extremo, se não houver efeito | decidir se rejeita a hipótese nula |
| `stats.ttest_ind()` | teste t independente | comparar as médias de dois grupos |
| `stats.f_oneway()` | ANOVA de um fator | comparar três ou mais médias |
| `chi2_contingency()` | qui-quadrado | ver se duas categorias estão associadas |
| `stats.shapiro()` | teste de Shapiro-Wilk | verificar se os dados fogem da normal |
| `.cdf()` | *cumulative distribution function*, distribuição acumulada | calcular a probabilidade até um valor |
| `pearsonr()` | correlação de Pearson | medir uma relação em linha reta |
| `spearmanr()`, `kendalltau()` | correlação de Spearman, de Kendall | medir se um sobe quando o outro sobe, mesmo sem linha reta |
| `sm.qqplot()` | gráfico quantil-quantil | comparar os dados com a distribuição normal |

## 8. Modelos de machine learning

Das aulas da pasta [`transformando-dados-em-insights/`](../transformando-dados-em-insights/). O `sklearn` é o `scikit-learn`.

### Preparar

| Código | Significado | Serve para |
|--------|-------------|------------|
| `X`, `y` | entradas, resposta | separar o que o modelo usa do que ele prevê |
| `train_test_split()` | dividir em treino e teste | guardar dados para avaliar o modelo |
| `test_size` | tamanho do teste | dizer que parte vai para o teste |
| `random_state` | estado aleatório | repetir o mesmo sorteio |
| `stratify` | estratificar | manter a proporção das classes nas duas partes |
| `StandardScaler()` | escala padrão | deixar cada coluna com média 0 e desvio 1 |
| `OneHotEncoder()` | codificador de um ativo | transformar categorias em colunas de 0 e 1 |
| `SimpleImputer()` | preenchedor simples | preencher faltantes |
| `ColumnTransformer()` | transformador de colunas | aplicar um preparo diferente a cada tipo de coluna |
| `Pipeline()` | linha de produção | encadear preparo e modelo |
| `make_classification()`, `make_blobs()` | criar classificação, criar grupos | gerar dados de exemplo |
| `SelectKBest()` | selecionar os k melhores | ficar com as variáveis mais úteis |
| `RFE()` | eliminação recursiva de variáveis | tirar as piores, uma a uma |
| `.get_support()`, `.get_feature_names_out()` | pegar as escolhidas, pegar os nomes | saber quais variáveis ficaram |

### Treinar e prever

| Código | Significado | Serve para |
|--------|-------------|------------|
| `.fit()` | ajustar | treinar o modelo |
| `.predict()` | prever | gerar as previsões |
| `.predict_proba()` | prever a probabilidade | saber a chance de cada classe |
| `.fit_transform()` | ajustar e transformar | aprender o preparo e já aplicá-lo |
| `.fit_predict()` | ajustar e prever | treinar e já receber os grupos |
| `LinearRegression()` | regressão linear | prever um número |
| `LogisticRegression()` | regressão logística | prever uma categoria |
| `DecisionTreeClassifier()` | árvore de decisão | classificar com perguntas de sim ou não |
| `RandomForestClassifier()` | floresta aleatória | juntar várias árvores |
| `XGBClassifier()` | *extreme gradient boosting* | criar árvores em sequência, cada uma corrigindo a anterior |
| `lgb.Dataset()`, `lgb.train()` | dados e treino do LightGBM | outro modelo de árvores em sequência, mais rápido |
| `n_estimators` | número de estimadores | escolher quantas árvores |
| `max_depth` | profundidade máxima | limitar o tamanho da árvore |
| `learning_rate` | taxa de aprendizado | dizer quanto cada árvore corrige |
| `plot_tree()` | desenhar a árvore | ver as perguntas do modelo |
| `sm.OLS()` | *ordinary least squares*, mínimos quadrados | fazer regressão linear com relatório estatístico |
| `sm.Logit()` | regressão logística do `statsmodels` | ver coeficientes e valor-p |
| `sm.add_constant()` | acrescentar constante | incluir o intercepto da reta |
| `.summary()` | resumo | ver o relatório do modelo |
| `variance_inflation_factor()` | fator de inflação da variância (VIF) | achar variáveis de entrada repetitivas |

### Avaliar

| Código | Significado | Serve para |
|--------|-------------|------------|
| `accuracy_score()` | acurácia | ver a porcentagem de acertos |
| `precision_score()` | precisão | ver quantos dos previstos como "sim" eram mesmo "sim" |
| `recall_score()` | revocação, sensibilidade | ver quantos dos "sim" reais o modelo achou |
| `f1_score()` | nota F1 | equilibrar precisão e revocação |
| `confusion_matrix()` | matriz de confusão | ver os acertos e os tipos de erro |
| `classification_report()` | relatório de classificação | ver todas essas notas juntas |
| `roc_curve()`, `roc_auc_score()` | curva ROC, área sob a curva | medir se o modelo separa bem as classes |
| `RocCurveDisplay.from_estimator()` | curva ROC a partir do modelo | desenhar a curva direto |
| `mean_squared_error()` | erro quadrático médio (MSE) | medir o erro, com peso maior para os erros grandes |
| `mean_absolute_error()` | erro absoluto médio (MAE) | medir o erro na unidade original |
| `r2_score()` | R² | ver quanto da variação o modelo explica |

### Agrupar sem resposta pronta

| Código | Significado | Serve para |
|--------|-------------|------------|
| *cluster* | grupo | juntar itens parecidos |
| `KMeans()` | k médias | dividir em k grupos |
| `DBSCAN()` | agrupamento por densidade | achar grupos de qualquer formato, e pontos isolados |
| `NearestNeighbors()`, `.kneighbors()` | vizinhos mais próximos | medir a distância até os vizinhos |
| `silhouette_score()` | nota da silhueta | ver se os grupos estão bem separados |

### Séries temporais

| Código | Significado | Serve para |
|--------|-------------|------------|
| `seasonal_decompose()` | decomposição sazonal | separar tendência, repetição e ruído |
| `SARIMAX()` | ARIMA com sazonalidade e variáveis externas | prever os próximos valores |
| `.get_forecast()` | pegar a previsão | calcular os próximos períodos |
| `.conf_int()` | intervalo de confiança | ver a margem de erro |
| `Prophet()` | profeta | prever séries com tendência e sazonalidade |
| `.make_future_dataframe()` | criar tabela do futuro | gerar as próximas datas |
| `.plot_components()` | desenhar os componentes | ver a tendência e a sazonalidade |

### Explicar o modelo

| Código | Significado | Serve para |
|--------|-------------|------------|
| SHAP | contribuição de cada variável | entender por que o modelo previu aquilo |
| `shap.Explainer()`, `shap.TreeExplainer()` | explicador, explicador de árvores | preparar a explicação |
| `.shap_values()` | valores SHAP | calcular a contribuição de cada variável |
| `shap.summary_plot()` | gráfico de resumo | ver as variáveis mais importantes |
| `shap.dependence_plot()` | gráfico de dependência | ver o efeito de uma variável |
| `shap.force_plot()`, `shap.initjs()` | gráfico de forças, iniciar o JavaScript | explicar uma previsão só, em gráfico interativo |
| `.feature_importance()` | importância das variáveis | ver o que mais pesa no modelo |
| `warnings.filterwarnings()` | filtrar avisos | esconder avisos na tela |

## R e Python lado a lado

| Quero… | R | Python |
|--------|---|--------|
| ler um CSV | `read.csv()` | `pd.read_csv()` |
| ver as primeiras linhas | `head(base)` | `base.head()` |
| ver linhas e colunas | `dim(base)` | `base.shape` |
| ver os tipos | `str(base)` | `base.info()` |
| ver o resumo | `summary(base)` | `base.describe()` |
| pegar uma coluna | `base$Height` | `base['Height']` |
| pegar a segunda coluna | `base[, 2]` | `base.iloc[:, 1]` |
| contar por categoria | `table(x)` | `x.value_counts()` |
| achar faltantes | `is.na(x)` | `x.isna()` |
| fazer um histograma | `hist(x)` | `plt.hist(x)` |
| desenhar a densidade | `plot(density(x))` | `sns.kdeplot(x)` |
| fazer um boxplot | `boxplot(x)` | `plt.boxplot(x)` |
| um painel por grupo | `xyplot(y ~ x \| grupo, base)` | `sns.relplot(data=base, x='x', y='y', col='grupo')` |
| fazer dispersão | `plot(x, y)` | `plt.scatter(x, y)` |
| fazer barras | `barplot(x)` | `x.plot.bar()` |
| fazer uma pizza | `pie(x)` | `x.plot.pie()` |
| somar por grupo | `aggregate(count ~ spray, base, sum)` | `base.groupby('spray')['count'].sum()` |
| dividir a tela | `par(mfrow = c(2, 2))` | `plt.subplots(2, 2)` |
| escrever o título | `main = "..."` | `plt.title("...")` |

**Veja também:** [glossário de R](../../linguagem-r/glossario.md) · [resumo de pandas](pandas.md) · [resumo de NumPy](numpy.md) · [histograma com matplotlib](../visualizacao/Histograma_matplotlib.ipynb)
