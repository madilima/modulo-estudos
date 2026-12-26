# Glossário de R: o que cada termo significa

Todos os termos usados nas aulas de R, na ordem em que aparecem: do primeiro exemplo (`2 + 3`) até os gráficos com `lattice`. Cada linha diz o nome, o que ele significa em português e para que serve.

> **Como usar:** leia junto com o capítulo indicado em cada parte, ou procure um termo com `Ctrl + F` (no Mac, `Cmd + F`). A versão em Python está no [glossário de Python para dados](../python-para-dados/resumos/glossario.md).

## 1. Primeiros passos

Do [capítulo 1](capitulos/01-o-que-e-r.md).

### Sinais

| Código | Significado | Serve para |
|--------|-------------|------------|
| `#` | comentário | escrever uma anotação que o R ignora |
| `<-` | recebe (atribuição) | guardar um valor em uma variável: `idade <- 25` |
| `=` | igual | dar valor a um argumento: `round(x, digits = 2)`; também atribui, mas o costume é `<-` |
| `+` `-` `*` `/` | mais, menos, vezes, dividido | fazer contas |
| `^` | elevado a | calcular potência: `2^10` |
| `%/%` | divisão inteira | dividir sem a parte decimal: `7 %/% 2` dá 3 |
| `%%` | resto da divisão | saber o que sobra: `7 %% 2` dá 1; útil para ver se um número é par |
| `[1]` na saída | posição 1 | mostrar a posição do primeiro valor daquela linha |
| `::` | de dentro do pacote | usar uma função sem carregar o pacote: `dplyr::filter()` |
| `?` | ajuda | abrir a página de ajuda: `?mean` |
| `??` | busca na ajuda | procurar uma palavra em toda a ajuda instalada |

### Funções matemáticas

| Código | Significado | Serve para |
|--------|-------------|------------|
| `sqrt()` | *square root*, raiz quadrada | calcular a raiz: `sqrt(144)` dá 12 |
| `abs()` | *absolute*, valor absoluto | tirar o sinal: `abs(-5)` dá 5 |
| `round()` | arredondar | escolher quantas casas decimais mostrar |
| `log()` | logaritmo | calcular o logaritmo natural, ou em outra base com `base =` |
| `log10()` | logaritmo na base 10 | comparar valores de tamanhos muito diferentes |
| `exp()` | exponencial | calcular *e* elevado a um número; desfaz o `log()` |

### Ajuda, pacotes e pastas

| Código | Significado | Serve para |
|--------|-------------|------------|
| `help()` | ajuda | abrir a página de ajuda, como o `?` |
| `example()` | exemplo | rodar os exemplos da página de ajuda |
| `args()` | argumentos | ver o que uma função recebe |
| pacote | conjunto de funções pronto | acrescentar recursos ao R |
| `install.packages()` | instalar pacotes | baixar um pacote; só uma vez por computador |
| `library()` | biblioteca | carregar um pacote já instalado; toda vez que abrir o R |
| `search()` | procurar | listar os pacotes carregados agora |
| `packageVersion()` | versão do pacote | conferir qual versão está instalada |
| `update.packages()` | atualizar pacotes | baixar as versões novas |
| `remove.packages()` | remover pacotes | desinstalar |
| `requireNamespace()` | exigir o pacote | testar se um pacote está instalado, sem carregá-lo |
| `suppressPackageStartupMessages()` | silenciar mensagens de início | carregar um pacote sem os avisos dele |
| `R.version.string` | texto da versão do R | ver qual R está rodando |
| `data()` | dados | listar as bases de exemplo que vêm com o R |
| `getwd()` | *get working directory*, pegar a pasta de trabalho | saber em que pasta o R está |
| `setwd()` | *set working directory*, definir a pasta de trabalho | mudar de pasta (evite em scripts) |
| `list.files()` | listar arquivos | ver o que há na pasta |

## 2. Tipos e estruturas

Do [capítulo 2](capitulos/02-tipos-e-estruturas.md).

### Tipos de valor

| Código | Significado | Serve para |
|--------|-------------|------------|
| `numeric` | numérico | números com casas decimais: `1.65` |
| `integer` | inteiro | números sem casas decimais: `25L` |
| `character` | caractere, texto | palavras e frases, entre aspas |
| `logical` | lógico | verdadeiro ou falso: `TRUE` e `FALSE` |
| `NA` | *not available*, não disponível | marcar um valor que falta |
| `NULL` | nulo | dizer que não existe nada ali |
| `NaN` | *not a number*, não é um número | resultado de conta impossível, como `0 / 0` |
| `Inf` | infinito | resultado de `1 / 0` |
| `class()` | classe | ver que tipo de objeto é |
| `typeof()` | tipo de | ver como o R guarda o valor por dentro |
| `is.na()` | é `NA`? | achar valores faltantes |
| `is.numeric()`, `is.character()`, `is.null()` | é número? é texto? é nulo? | testar o tipo antes de usar |
| `as.numeric()`, `as.integer()` | como número, como inteiro | converter para número |
| `as.character()`, `as.logical()` | como texto, como lógico | converter para texto ou para `TRUE`/`FALSE` |

### Vetores

| Código | Significado | Serve para |
|--------|-------------|------------|
| vetor | sequência de valores do mesmo tipo | guardar uma coluna de dados |
| `c()` | *combine*, combinar | criar um vetor: `c(10, 20, 30)` |
| `:` | até | criar uma sequência: `1:5` |
| `seq()` | *sequence*, sequência | criar uma sequência com o passo que você quiser |
| `seq_along()` | sequência ao longo de | gerar 1, 2, 3… até o tamanho de um vetor |
| `rep()` | *repeat*, repetir | repetir valores |
| `[ ]` | posição | pegar parte de um vetor; a contagem começa em 1 |
| `length()` | comprimento | contar quantos elementos há |
| `names()` | nomes | ver ou trocar os nomes dos elementos ou das colunas |
| `sum()` | soma | somar tudo; com uma condição, conta quantos a atendem |
| `mean()` | média | calcular a média |
| `max()`, `min()` | máximo, mínimo | achar o maior e o menor valor |
| `range()` | amplitude, faixa | ver o menor e o maior de uma vez |
| `cumsum()` | *cumulative sum*, soma acumulada | somar aos poucos, valor por valor |
| `diff()` | diferença | subtrair cada valor do anterior |
| `sort()` | ordenar | colocar os valores em ordem |
| `order()` | ordem | saber as **posições** que ordenam; usado para ordenar tabelas |
| `rev()` | *reverse*, inverter | virar a ordem |
| `unique()` | únicos | tirar as repetições |
| `which()` | qual | achar as posições em que a condição é verdadeira |
| `which.max()` | qual é o máximo | achar a posição do maior valor |
| `%in%` | está em | testar se um valor faz parte de uma lista |
| `ifelse()` | se, senão | escolher entre dois valores, para o vetor inteiro |

### Texto

| Código | Significado | Serve para |
|--------|-------------|------------|
| `paste()` | colar | juntar textos, com espaço entre eles |
| `paste0()` | colar com zero espaço | juntar textos sem separador |
| `nchar()` | *number of characters*, número de caracteres | contar as letras |
| `toupper()` | para maiúsculas | deixar tudo em maiúsculas (`tolower()` faz o contrário) |
| `substr()` | *substring*, pedaço do texto | cortar um trecho: `substr("Maria", 1, 3)` dá `"Mar"` |
| `sub()` | substituir | trocar só a primeira ocorrência |
| `gsub()` | *global substitute*, substituir em tudo | trocar todas as ocorrências |
| `grepl()` | procurar, com resposta lógica | saber se um texto contém outro |
| `grep()` | procurar | achar as posições dos textos que contêm outro |
| `strsplit()` | *string split*, dividir texto | separar um texto em pedaços |
| `trimws()` | *trim whitespace*, aparar espaços | tirar espaços do começo e do fim |
| `sprintf()` | imprimir com formato | montar um texto com números: `sprintf("%.2f", x)` |
| `format()` | formatar | mudar a aparência de números e datas |

### Tabelas, listas e fatores

| Código | Significado | Serve para |
|--------|-------------|------------|
| `matrix()` | matriz | criar uma tabela em que tudo é do mesmo tipo |
| `t()` | *transpose*, transpor | trocar linhas por colunas |
| `list()` | lista | guardar coisas de tipos e tamanhos diferentes juntas |
| `data.frame()` | tabela de dados | criar uma tabela, com um tipo por coluna |
| `$` | a coluna chamada | pegar uma coluna pelo nome: `trees$Height` |
| `[linha, coluna]` | posição na tabela | pegar um pedaço: `trees[1:3, 2]` |
| `[[ ]]` | conteúdo do elemento | tirar um item de uma lista ou uma coluna de uma tabela |
| `head()` | cabeça | ver as primeiras linhas |
| `tail()` | cauda | ver as últimas linhas |
| `str()` | *structure*, estrutura | ver colunas, tipos e alguns valores |
| `summary()` | resumo | ver mínimo, quartis, média e máximo de cada coluna |
| `dim()` | dimensão | ver quantas linhas e colunas |
| `nrow()`, `ncol()` | número de linhas, número de colunas | contar linhas ou colunas |
| `colnames()`, `rownames()` | nomes das colunas, nomes das linhas | ver ou trocar esses nomes |
| `cbind()` | *column bind*, juntar por coluna | colocar colunas lado a lado |
| `rbind()` | *row bind*, juntar por linha | empilhar linhas |
| `merge()` | fundir | juntar duas tabelas por uma coluna em comum |
| `subset()` | subconjunto | filtrar linhas e escolher colunas |
| `factor()` | fator | criar uma variável de categorias |
| `levels()` | níveis | ver as categorias de um fator |
| `table()` | tabela de contagem | contar quantas vezes cada valor aparece |
| `cut()` | cortar | transformar números em faixas |

### Datas

| Código | Significado | Serve para |
|--------|-------------|------------|
| `as.Date()` | como data | transformar texto em data |
| `weekdays()` | dias da semana | descobrir o dia da semana |
| `%d` `%m` `%Y` | dia, mês, ano | dizer em que formato a data está escrita |

## 3. Decisões, repetições e funções

Do [capítulo 3](capitulos/03-fluxo-funcoes-pacotes.md).

| Código | Significado | Serve para |
|--------|-------------|------------|
| `==` `!=` | igual a, diferente de | comparar dois valores |
| `>` `<` `>=` `<=` | maior, menor, maior ou igual, menor ou igual | comparar tamanhos |
| `&` `&&` | e | exigir que as duas condições sejam verdadeiras: `&` compara vetores; `&&`, um valor só, no `if` |
| `\|` `\|\|` | ou | aceitar que uma das condições seja verdadeira: `\|` compara vetores; `\|\|`, um valor só, no `if` |
| `!` | não | inverter a condição |
| `if`, `else` | se, senão | escolher o que o código faz |
| `switch()` | trocar, escolher | escolher entre várias opções |
| `for` | para cada | repetir para cada item |
| `while` | enquanto | repetir enquanto a condição valer |
| `next`, `break` | próximo, parar | pular uma volta, ou sair do laço |
| `function()` | função | criar a sua própria função |
| `return()` | devolver | dizer qual é o resultado da função |
| argumento | informação que a função recebe | mudar o comportamento dela: `round(x, 2)` |
| `...` | outros argumentos | repassar argumentos extras |
| `print()` | imprimir | mostrar um valor na tela |
| `cat()` | *concatenate*, concatenar | mostrar texto simples, sem o `[1]` |
| `sapply()` | *simplify apply*, aplicar e simplificar | aplicar uma função a cada item e receber um vetor |
| `lapply()` | *list apply*, aplicar em lista | aplicar uma função a cada item e receber uma lista |
| `vapply()` | aplicar com tipo definido | como o `sapply()`, mas garantindo o tipo do resultado |
| `apply()` | aplicar | usar uma função em cada linha (`1`) ou coluna (`2`) |
| `tapply()` | aplicar por grupo | calcular algo para cada categoria |
| `Map()` | mapear | percorrer duas ou mais listas ao mesmo tempo |
| `\|>` | *pipe*, cano: "e então" | passar o resultado para a próxima função |
| `stop()` | parar | interromper com um erro |
| `warning()` | aviso | avisar de um problema sem parar |
| `message()` | mensagem | dar uma informação |
| `stopifnot()` | pare se não for | conferir uma condição e parar se ela falhar |
| `tryCatch()` | tentar e capturar | tratar o erro sem derrubar o código |
| `conditionMessage()` | mensagem da condição | ler o texto do erro capturado |
| `source()` | fonte | rodar outro arquivo `.R` |
| `invisible()` | invisível | devolver um valor sem mostrá-lo |
| `exists()` | existe? | testar se uma variável foi criada |
| `get()` | pegar | buscar uma variável pelo nome escrito em texto |
| `rm()` | *remove*, remover | apagar uma variável |
| `numeric()`, `integer()` | vetor numérico, vetor inteiro | criar um vetor de zeros para preencher depois |
| `identical()` | idêntico | testar se dois objetos são exatamente iguais |
| `all.equal()` | tudo igual | comparar números com uma pequena tolerância |
| `isTRUE()` | é verdadeiro? | garantir uma resposta única, `TRUE` ou `FALSE` |

## 4. Importar e gravar dados

Do [capítulo 4](capitulos/04-importando-dados.md).

| Código | Significado | Serve para |
|--------|-------------|------------|
| CSV | *comma-separated values*, valores separados por vírgula | guardar uma tabela em arquivo de texto |
| `read.csv()` | ler CSV | abrir um CSV separado por vírgula |
| `read.csv2()` | ler CSV, versão 2 | abrir um CSV com `;` e vírgula decimal, comum no Brasil |
| `sep` | separador | dizer o que separa as colunas |
| `header` | cabeçalho | dizer se a primeira linha traz os nomes |
| `na.strings` | textos que são `NA` | dizer o que deve virar valor faltante, como `""` |
| `stringsAsFactors` | textos como fatores | transformar os textos em categorias ao ler |
| `write.table()` | gravar tabela | salvar em arquivo de texto |
| `file.path()` | caminho do arquivo | montar um caminho que funciona em qualquer sistema |
| `file.exists()` | o arquivo existe? | conferir antes de abrir |
| `tempfile()`, `tempdir()` | arquivo temporário, pasta temporária | gravar algo só para teste |
| `readLines()`, `writeLines()` | ler linhas, escrever linhas | trabalhar com texto puro |
| `I()` | *as is*, do jeito que está | dizer que um texto já é o conteúdo, e não o nome de um arquivo: `read_csv(I("a,b\n1,2"))` |
| `readRDS()`, `saveRDS()` | ler RDS, salvar RDS | guardar um objeto do R exatamente como ele é |

### Pacote `readr`

| Código | Significado | Serve para |
|--------|-------------|------------|
| `read_csv()`, `read_csv2()` | ler CSV | ler mais rápido, com vírgula ou com `;` |
| `read_delim()` | ler com delimitador | escolher o separador com `delim` |
| `write_csv()`, `write_csv2()` | gravar CSV | salvar com vírgula ou com `;` |
| `locale()` | localidade | dizer qual é o separador decimal e a codificação |
| `cols()` | colunas | definir o tipo de cada coluna na leitura |
| `col_double()`, `col_integer()` | coluna decimal, coluna inteira | ler como número |
| `col_character()`, `col_date()`, `col_factor()` | coluna de texto, de data, de fator | ler com esse tipo |
| `problems()` | problemas | listar o que não foi lido direito |
| `show_col_types` | mostrar os tipos das colunas | ligar ou desligar a mensagem da leitura |

### Excel, JSON, APIs e bancos

| Código | Significado | Serve para |
|--------|-------------|------------|
| `read_excel()` | ler Excel | abrir `.xls` e `.xlsx` |
| `excel_sheets()` | planilhas do Excel | listar as abas |
| `readxl_example()` | exemplo do `readxl` | achar os arquivos de exemplo do pacote |
| JSON | formato de texto com chaves e valores | trocar dados entre sistemas |
| `fromJSON()`, `toJSON()` | de JSON, para JSON | converter entre JSON e tabela |
| API | interface entre programas | pedir dados a um serviço na internet |
| `request()` | pedido | começar a montar o pedido |
| `req_headers()` | cabeçalhos do pedido | mandar informações extras, como o formato aceito |
| `req_perform()` | executar o pedido | enviar |
| `resp_status()` | situação da resposta | ver o código: `200` é sucesso |
| `resp_body_json()` | corpo da resposta em JSON | ler os dados recebidos |
| `dbConnect()`, `dbDisconnect()` | conectar, desconectar | abrir e fechar o banco de dados |
| `RSQLite::SQLite()` | banco SQLite | dizer qual é o tipo de banco |
| `dbWriteTable()` | gravar tabela | mandar uma tabela para o banco |
| `dbListTables()` | listar tabelas | ver as tabelas do banco |
| `dbGetQuery()` | buscar consulta | rodar um `SELECT` e receber uma tabela |

## 5. Manipular dados: `dplyr` e `tidyr`

Do [capítulo 5](capitulos/05-dplyr-tidyr.md).

| Código | Significado | Serve para |
|--------|-------------|------------|
| `tibble()` | tabela do tidyverse | criar um data frame com impressão melhor |
| `glimpse()` | espiada | ver todas as colunas deitadas, com os tipos |
| `filter()` | filtrar | escolher **linhas** |
| `select()` | selecionar | escolher **colunas** |
| `mutate()` | mudar | criar ou alterar colunas |
| `arrange()` | arrumar | ordenar as linhas |
| `desc()` | *descending*, decrescente | ordenar do maior para o menor |
| `group_by()`, `ungroup()` | agrupar por, desagrupar | fazer as próximas contas por grupo, e voltar ao normal |
| `summarise()` | resumir | reduzir cada grupo a uma linha |
| `n()` | número de linhas | contar dentro do `summarise()` |
| `count()` | contar | contar por categoria, em um passo só |
| `across()` | através de | aplicar a mesma conta em várias colunas |
| `where()` | onde | escolher colunas pelo tipo: `where(is.numeric)` |
| `starts_with()` | começa com | escolher colunas pelo começo do nome |
| `slice_max()` | fatia dos maiores | ficar com as linhas de maior valor |
| `distinct()` | distintos | tirar linhas repetidas |
| `between()` | entre | testar se está dentro de uma faixa |
| `case_when()` | caso quando | escolher entre várias condições |
| `if_else()` | se, senão | como o `ifelse()`, mais rígido com os tipos |
| `coalesce()` | o primeiro que existir | trocar `NA` por outro valor |
| `left_join()` | junção à esquerda | trazer colunas de outra tabela, mantendo todas as linhas da primeira |
| `anti_join()` | junção contrária | achar as linhas **sem** par na outra tabela |
| `pivot_longer()` | girar para o formato longo | transformar colunas em linhas |
| `pivot_wider()` | girar para o formato largo | transformar linhas em colunas |
| `separate_wider_delim()` | separar pelo delimitador | dividir uma coluna em várias |
| `unite()` | unir | juntar várias colunas em uma |
| `drop_na()` | descartar `NA` | tirar linhas com valores faltantes |
| `replace_na()` | substituir `NA` | trocar os faltantes por um valor |
| `fill()` | preencher | repetir o último valor conhecido |
| `complete()` | completar | criar as combinações que faltam |

### Texto (`stringr`) e datas (`lubridate`)

O começo `str_` vem de *string* (texto).

| Código | Significado | Serve para |
|--------|-------------|------------|
| `str_trim()` | aparar | tirar espaços das pontas |
| `str_to_title()` | para título | deixar a primeira letra de cada palavra em maiúscula |
| `str_detect()` | detectar | saber se o texto contém algo |
| `str_extract()` | extrair | pegar só o trecho que interessa |
| `str_replace_all()` | substituir tudo | trocar todas as ocorrências |
| `regex()` | *regular expression*, expressão regular | descrever um padrão de texto |
| `dmy()`, `ymd()` | dia-mês-ano, ano-mês-dia | transformar texto em data, conforme a ordem escrita |
| `month()`, `wday()` | mês, dia da semana | tirar uma parte da data |
| `days()` | dias | somar ou subtrair dias |
| `floor_date()` | arredondar a data para baixo | agrupar datas por mês ou semana |

## 6. Gráficos com `ggplot2`

Do [capítulo 6](capitulos/06-ggplot2.md). Os nomes com `geom_` vêm de *geometry*: a forma desenhada.

| Código | Significado | Serve para |
|--------|-------------|------------|
| `ggplot()` | *grammar of graphics*, gramática dos gráficos | começar o gráfico e dizer qual é a tabela |
| `aes()` | *aesthetics*, estética | ligar colunas a eixo, cor e tamanho |
| `+` | mais uma camada | acrescentar partes ao gráfico |
| `geom_point()` | pontos | fazer dispersão |
| `geom_jitter()` | pontos tremidos | separar pontos sobrepostos |
| `geom_smooth()` | linha suave | mostrar a tendência |
| `geom_bar()` | barras de contagem | contar as linhas de cada categoria |
| `geom_col()` | colunas | desenhar barras com um valor já calculado |
| `geom_text()` | texto | escrever valores no gráfico |
| `geom_histogram()` | histograma | ver a distribuição em faixas |
| `geom_density()` | densidade | ver a distribuição como curva suave |
| `geom_boxplot()` | boxplot | comparar distribuições e ver outliers |
| `geom_line()` | linha | mostrar a evolução no tempo |
| `facet_wrap()` | facetas em sequência | fazer um gráfico por grupo |
| `labeller()` | rotulador | mudar os títulos das facetas |
| `labs()` | *labels*, rótulos | escrever título, eixos e legenda |
| `reorder()` | reordenar | ordenar as barras pelo valor |
| `coord_flip()` | virar as coordenadas | deitar o gráfico |
| `expand_limits()` | expandir os limites | garantir que um valor, como o zero, apareça no eixo |
| `scale_x_continuous()`, `scale_x_date()` | escala do eixo x: números, datas | controlar as marcas do eixo |
| `scale_fill_manual()` | escala de preenchimento manual | escolher as cores |
| `scales::label_currency()` | rótulo de moeda | mostrar os valores como dinheiro |
| `theme()` | tema | ajustar detalhes da aparência |
| `theme_minimal()` | tema mínimo | usar um visual limpo |
| `element_text()`, `element_blank()` | elemento de texto, elemento vazio | mudar um texto, ou apagar uma parte |
| `ggsave()` | salvar o ggplot | gravar o gráfico em arquivo |
| `color` | cor do contorno | colorir pontos, linhas e bordas |
| `fill` | preenchimento | colorir o interior de barras e caixas |
| `alpha` | transparência | deixar ver o que está atrás: de `0` a `1` |
| `binwidth` | largura da faixa | controlar o histograma |

## 7. Estatística

Do [capítulo 7](capitulos/07-estatistica.md).

### Resumir os dados

| Código | Significado | Serve para |
|--------|-------------|------------|
| `median()` | mediana | achar o valor do meio; não se abala com outliers |
| moda | valor mais frequente | ver o que mais aparece; o R não tem função pronta para ela |
| `var()` | variância | medir o espalhamento, em unidade ao quadrado |
| `sd()` | *standard deviation*, desvio padrão | medir o espalhamento em volta da média |
| `quantile()` | quantil | achar os quartis e os percentis |
| `IQR()` | *interquartile range*, intervalo interquartil | medir a largura dos 50% do meio |
| `cor()` | correlação | medir, de −1 a 1, se duas variáveis andam juntas |
| `prop.table()` | tabela de proporções | transformar contagens em percentuais |
| `addmargins()` | acrescentar margens | somar os totais da tabela |
| `aggregate()` | agregar | fazer uma conta por grupo |
| `na.rm` | *NA remove*, remover `NA` | ignorar os faltantes na conta: `mean(x, na.rm = TRUE)` |
| `~` | em função de | escrever uma fórmula: `peso ~ altura` |

### Sorteios e distribuições

A primeira letra diz o que a função faz: `r` sorteia (*random*), `p` dá a probabilidade acumulada, `q` dá o quantil e `d` dá a densidade ou a probabilidade no ponto.

| Código | Significado | Serve para |
|--------|-------------|------------|
| `set.seed()` | definir a semente | repetir o mesmo sorteio sempre |
| `sample()` | amostra | sortear itens |
| `rnorm()`, `pnorm()`, `qnorm()` | distribuição normal | sortear, calcular a probabilidade, achar o quantil |
| `dbinom()`, `rbinom()` | distribuição binomial | probabilidade de um número de acertos, e sorteio |
| `runif()` | distribuição uniforme | sortear com a mesma chance em toda a faixa |
| `rlnorm()` | distribuição log-normal | sortear valores com cauda longa, como salários |

### Testes e regressão

| Código | Significado | Serve para |
|--------|-------------|------------|
| valor-p | probabilidade de um resultado assim, ou mais extremo, se não houver efeito | decidir se rejeita a hipótese nula |
| `t.test()` | teste t | comparar uma ou duas médias |
| `wilcox.test()` | teste de Wilcoxon | comparar grupos quando os dados não são normais |
| `shapiro.test()` | teste de Shapiro-Wilk | verificar se os dados fogem da normal |
| `chisq.test()` | *chi-squared*, qui-quadrado | ver se duas categorias estão associadas |
| `fisher.test()` | teste exato de Fisher | o mesmo, com amostras pequenas |
| `cor.test()` | teste de correlação | ver se a correlação é significativa |
| `aov()` | *analysis of variance*, ANOVA | comparar três ou mais médias |
| `TukeyHSD()` | teste de Tukey | descobrir **quais** grupos diferem depois da ANOVA |
| `lm()` | *linear model*, modelo linear | ajustar uma reta aos dados |
| `coef()` | coeficientes | ver o intercepto e a inclinação da reta |
| `predict()` | prever | estimar valores novos com o modelo |
| `abline()` | linha a + bx | desenhar uma reta sobre o gráfico |

## 8. Modelos com `tidymodels`

Do [capítulo 8](capitulos/08-modelos-tidymodels.md). Nesta parte, `step_` quer dizer "etapa".

| Código | Significado | Serve para |
|--------|-------------|------------|
| `tidymodels_prefer()` | preferir o tidymodels | resolver conflito entre funções de mesmo nome |
| `initial_split()` | divisão inicial | separar os dados em treino e teste |
| `training()`, `testing()` | treino, teste | pegar cada parte |
| `recipe()` | receita | descrever como preparar as variáveis |
| `step_normalize()` | etapa: normalizar | deixar os números com média 0 e desvio 1 |
| `step_log()` | etapa: logaritmo | reduzir o efeito de valores muito altos |
| `step_dummy()` | etapa: variáveis 0 e 1 | transformar categorias em números |
| `step_other()` | etapa: outros | juntar as categorias raras |
| `step_zv()` | etapa: *zero variance*, variância zero | tirar colunas com um valor só |
| `all_predictors()` | todos os preditores | escolher todas as variáveis de entrada |
| `all_numeric_predictors()`, `all_nominal_predictors()` | preditores numéricos, preditores de categoria | escolher só um dos tipos |
| `linear_reg()` | regressão linear | prever um número |
| `logistic_reg()` | regressão logística | prever entre duas categorias |
| `decision_tree()` | árvore de decisão | prever com perguntas de sim ou não |
| `set_engine()` | definir o motor | escolher o pacote que faz a conta |
| `set_mode()` | definir o modo | dizer se é regressão ou classificação |
| `workflow()` | fluxo de trabalho | juntar receita e modelo |
| `add_recipe()`, `add_model()`, `update_model()` | acrescentar receita, acrescentar modelo, trocar modelo | montar o fluxo |
| `fit()` | ajustar | treinar o modelo |
| `extract_fit_parsnip()` | extrair o modelo ajustado | ver o modelo treinado dentro do fluxo |
| `tidy()` | arrumar | ver os coeficientes em uma tabela |
| `bind_cols()` | juntar colunas | colocar as previsões ao lado dos dados |
| `vfold_cv()` | validação cruzada em V partes | testar o modelo várias vezes |
| `fit_resamples()` | ajustar nas reamostras | treinar em cada parte |
| `metric_set()` | conjunto de métricas | escolher como avaliar |
| `metrics()`, `collect_metrics()` | métricas, coletar métricas | calcular as notas do modelo, e reuni-las |
| `conf_mat()` | *confusion matrix*, matriz de confusão | ver os acertos e os tipos de erro |
| `roc_curve()`, `roc_auc()` | curva ROC, área sob a curva | medir se o modelo separa bem as classes |
| `autoplot()` | gráfico automático | desenhar o resultado |

## 9. Relatórios

Do [capítulo 9](capitulos/09-relatorios-rmarkdown-quarto.md).

| Código | Significado | Serve para |
|--------|-------------|------------|
| `.Rmd` | R Markdown | misturar texto, código e resultado no mesmo arquivo |
| *chunk* | bloco | cada pedaço de código do relatório |
| `rmarkdown::render()` | renderizar | gerar o HTML, o PDF ou o Word |
| `knitr::knit()` | tricotar | executar os blocos e juntar com o texto |
| `knitr::kable()` | tabela do `knitr` | mostrar uma tabela bonita |
| `stargazer()` | nome do pacote | montar tabelas de resumo e de regressão |
| `knitr::opts_chunk$set()` | definir as opções dos blocos | escolher a configuração de todos os blocos de uma vez |
| `echo` | eco | mostrar ou esconder o código no relatório |

## 11. Limpeza de dados

Do [capítulo 11](capitulos/11-limpeza-e-tratamento-de-dados.md). O capítulo 10 é um guia rápido e usa termos que já apareceram acima.

| Código | Significado | Serve para |
|--------|-------------|------------|
| `colSums()` | somas das colunas | contar os faltantes por coluna: `colSums(is.na(dados))` |
| `complete.cases()` | casos completos | achar as linhas sem nenhum `NA` |
| `na.omit()` | omitir `NA` | tirar as linhas com faltantes |
| `duplicated()` | duplicado | achar linhas repetidas |
| `useNA` | usar `NA` | incluir os faltantes na contagem do `table()` |
| `pmin()`, `pmax()` | mínimo e máximo, valor por valor | limitar valores a um teto ou a um piso |
| outlier | valor muito fora do padrão | investigar: pode ser erro ou um caso raro |
| domínio | valores permitidos | achar o que não pode existir, como idade negativa |

## 12. Gráficos básicos do R

Do [capítulo 12](capitulos/12-graficos-basicos-r-base.md). Para praticar, use o jogo [Ateliê R](../../jogos/atelie-r/README.md).

### Tipos de gráfico

| Código | Significado | Serve para |
|--------|-------------|------------|
| `hist()` | histograma | ver em que faixas os valores se concentram |
| `density()` | densidade | calcular a curva suave da distribuição; o `plot()` desenha |
| `plot()` | plotar, desenhar | fazer dispersão, linha e outros, conforme os dados |
| `boxplot()` | diagrama de caixa | ver a mediana, os quartis e os outliers |
| `boxplot.stats()` | estatísticas do boxplot | ver os números por trás da caixa |
| `barplot()` | gráfico de barras | comparar categorias |
| `pie()` | torta, pizza | mostrar as partes de um todo |

### Completar o gráfico

| Código | Significado | Serve para |
|--------|-------------|------------|
| `lines()` | linhas | acrescentar uma linha ao gráfico que já existe |
| `legend()` | legenda | explicar as cores e os símbolos |
| `box()` | caixa | desenhar uma moldura |
| `jitter()` | tremulação | deslocar um pouco os pontos sobrepostos |
| `gray.colors()` | tons de cinza | gerar várias cores de cinza |
| `par()` | *parameters*, parâmetros | mudar as configurações da tela de gráficos |
| `mfrow` | gráficos por linha | dividir a tela: `par(mfrow = c(2, 2))` |
| `new` | novo | com `TRUE`, desenhar por cima do gráfico atual |
| `split.screen()` | dividir a tela | criar vários espaços para gráficos |
| `figs` | figuras | dizer quantas linhas e colunas o `split.screen()` cria |
| `screen()` | tela | escolher em qual espaço desenhar |
| `close.screen()` | fechar a tela | desfazer a divisão |

### Argumentos

| Código | Significado | Serve para |
|--------|-------------|------------|
| `main` | principal | escrever o título |
| `xlab`, `ylab` | *x label*, *y label*: rótulo de x, rótulo de y | dar nome aos eixos |
| `xlim`, `ylim` | *x limit*, *y limit*: limite de x, limite de y | definir onde os eixos começam e terminam |
| `col` | *color*, cor | escolher a cor |
| `border` | borda | escolher a cor do contorno |
| `breaks` | quebras | sugerir quantas faixas o histograma terá |
| `density` (no `hist()`) | densidade da hachura | preencher as barras com riscos |
| `freq` | frequência | com `FALSE`, mostrar densidade no lugar da contagem |
| `pch` | *plotting character*, símbolo do ponto | escolher o formato do ponto; `20` é uma bolinha cheia |
| `type` | tipo | desenhar pontos (`"p"`), linha (`"l"`) ou os dois (`"b"`) |
| `lwd` | *line width*, largura da linha | engrossar a linha |
| `cex` | *character expansion*, ampliação | mudar o tamanho do texto ou do símbolo |
| `fill` (na legenda) | preenchimento | mostrar quadradinhos coloridos |
| `horizontal` | horizontal | deitar o boxplot |
| `outline` | contorno | com `FALSE`, esconder os outliers; eles continuam nos dados |
| `notch` | entalhe | mostrar o intervalo de confiança da mediana |
| `names.arg` | nomes das barras | escrever o nome embaixo de cada barra |
| `labels` | rótulos | escrever o nome de cada fatia da pizza |

## 13. Gráficos com `lattice`

Do [capítulo 13](capitulos/13-graficos-lattice.md). *Lattice* quer dizer treliça: vários painéis lado a lado.

| Código | Significado | Serve para |
|--------|-------------|------------|
| `bwplot()` | *box-and-whisker plot*, gráfico de caixa e hastes | fazer boxplot |
| `histogram()` | histograma | fazer histograma, inclusive um por grupo |
| `xyplot()` | gráfico de x e y | fazer dispersão |
| `barchart()` | gráfico de barras | comparar categorias |
| `y ~ x` | y em função de x | dizer o que vai em cada eixo |
| `~ x \| grupo` | x, para cada grupo | fazer um painel por grupo |
| `groups` | grupos | separar por cor no mesmo painel |
| `auto.key` | legenda automática | mostrar a legenda |
| `nint` | *number of intervals*, número de intervalos | escolher quantas faixas o histograma tem |
| `aspect` | proporção | definir a altura em relação à largura |
| `FUN` | *function*, função | dizer ao `aggregate()` qual conta fazer |

**Veja também:** [glossário de Python para dados](../python-para-dados/resumos/glossario.md) · [guia rápido de R](capitulos/10-guia-rapido-e-armadilhas.md) · **Início:** [índice da trilha](README.md)
