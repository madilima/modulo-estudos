/* Arquivo gerado por gerar-dados.js - nao edite a mao. */
window.DADOS = {
  "geradoEm": "2026-08-20",
  "perfil": {
    "nome": "Maria Pereira",
    "nomeCompleto": "Maria Eduarda Lima Pereira",
    "papel": "Desenvolvimento & Dados",
    "bio": "Tenho 23 anos, moro no Rio Grande do Sul e estudo Análise e Desenvolvimento de Sistemas na UNISINOS. Trabalho com JavaScript, TypeScript, React e Java, com interesse forte em front-end e design. Estudo com um método simples: cada assunto vira um resumo escrito com as minhas palavras e, logo depois, um projeto que roda e tem teste.",
    "github": "https://github.com/madilima",
    "linkedin": "https://www.linkedin.com/in/madi-pereira",
    "portfolio": "https://madu.dev",
    "email": "madulpereira28@gmail.com",
    "repositorio": "formacao"
  },
  "topicos": [
    {
      "id": "big-data",
      "numero": "01",
      "titulo": "Big Data",
      "subtitulo": "Volume, velocidade, variedade",
      "descricao": "Fundamentos de Big Data: os 5 V's, a natureza dos dados (estruturados, semi e não estruturados), mineração, o caminho coleta → tratamento → análise e a relação com IA, Machine Learning e Deep Learning.",
      "destaques": [
        "5 V's",
        "Data Mining",
        "Pipeline de dados",
        "IA · ML · DL",
        "Visualização"
      ],
      "pastas": [
        "big_data/"
      ],
      "projetos": [],
      "trechos": [
        {
          "titulo": "Do dado bruto ao resultado de negócio",
          "nota": "O caminho que um dado percorre até virar decisão — o resumo visual do módulo.",
          "linguagem": "texto",
          "arquivo": "big_data/big_data_fundamentos.md",
          "referencia": "bloco 1",
          "codigo": " DADOS (variados, volumosos, rápidos)\n             │\n             ▼\n       [ COLETA ]\n             │\n             ▼\n      [ TRATAMENTO ]\n             │\n             ▼\n       [ ANÁLISE ]\n             │\n             ▼\n   INSIGHTS PARA OS GESTORES\n             │\n             ▼\nRESULTADOS POSITIVOS PARA O NEGÓCIO"
        },
        {
          "titulo": "Hierarquia IA → ML → Deep Learning",
          "nota": "Cada camada é um subconjunto da anterior, e não um sinônimo dela.",
          "linguagem": "texto",
          "arquivo": "big_data/big_data_fundamentos.md",
          "referencia": "bloco 3",
          "codigo": "Inteligência Artificial (IA)\n        │\n        └── Machine Learning (ML)\n                    │\n                    └── Deep Learning (DL)"
        },
        {
          "titulo": "Pipeline de visualização de dados",
          "nota": "Do ambiente físico até a percepção humana, com retroalimentação.",
          "linguagem": "texto",
          "arquivo": "big_data/big_data_fundamentos.md",
          "referencia": "bloco 4",
          "codigo": "Dados (Ambiente Físico / Ambiente Social)\n        │  (coleta)\n        ▼\nPré-processamento e Transformação\n        │\n        ▼\n   Motor Gráfico\n        │\n        ▼\nAnalista de Informação Humano\n(processamento visual e cognitivo)\n        │\n        └── Exploração de dados / Manipulação dos dados (retroalimenta o processo)"
        }
      ],
      "materiais": [
        {
          "apelido": "big-data-big-data-fundamentos",
          "caminho": "big_data/big_data_fundamentos.md",
          "formato": "markdown",
          "titulo": "Big Data: Fundamentos Essenciais",
          "resumo": "Big Data é o termo usado para descrever o grande volume de dados — estruturados, semiestruturados e não estruturados — gerados a todo momento por pessoas, empresas, sensores e d…",
          "palavras": 4879,
          "minutos": 24,
          "secoes": 20
        },
        {
          "apelido": "big-data-gabarito-questionario",
          "caminho": "big_data/gabarito_questionario.md",
          "formato": "markdown",
          "titulo": "Gabarito Comentado — Ciência de Dados e Big Data",
          "resumo": "I. Dados categóricos podem ser ordinais ou nominais;",
          "palavras": 2636,
          "minutos": 13,
          "secoes": 18
        }
      ]
    },
    {
      "id": "analytics",
      "numero": "02",
      "titulo": "Data Analytics",
      "subtitulo": "Da pergunta ao insight",
      "descricao": "A trilha completa de análise de dados: entender o problema, coletar, tratar, explorar e comunicar. Inclui estatística aplicada, limpeza de bases sujas e modelos preditivos.",
      "destaques": [
        "Análise exploratória",
        "Outliers",
        "Correlação",
        "Regressão",
        "Clusterização"
      ],
      "pastas": [
        "analytics/",
        "analytics/python/transformando_dados_em_insights/"
      ],
      "projetos": [
        {
          "nome": "Desafio TechStore",
          "descricao": "Análise de vendas de ponta a ponta: leitura do CSV, receita por produto e gráficos.",
          "caminho": "analytics/python/python_desafio_coletando_dados/analise_vendas_techstore.py",
          "tecnologias": [
            "Python",
            "pandas",
            "matplotlib"
          ]
        },
        {
          "nome": "Desafio Shoply",
          "descricao": "Base de pedidos de e-commerce explorada em notebook, do carregamento às conclusões.",
          "caminho": "analytics/python/python_desafio_shoply/desafio_de_dados_shoply.ipynb",
          "tecnologias": [
            "Jupyter",
            "pandas"
          ]
        },
        {
          "nome": "Tratando dados de clientes",
          "descricao": "Limpeza de uma base suja: nulos, duplicatas, tipos e padronização de texto.",
          "caminho": "analytics/python/python_desafio_tratando_dados/tratamento_dados_gabarito.py",
          "tecnologias": [
            "Python",
            "pandas"
          ]
        },
        {
          "nome": "Churn de SaaS — dados em insights",
          "descricao": "Caso completo com testes estatísticos, regressão e árvores para prever cancelamento.",
          "caminho": "analytics/python/python_desafio_transformando_dados_em_insights/gabarito.py",
          "tecnologias": [
            "Python",
            "scikit-learn"
          ]
        }
      ],
      "trechos": [
        {
          "titulo": "Receita total do TechStore",
          "nota": "Leitura do CSV e exploração inicial: o começo de toda análise.",
          "linguagem": "python",
          "arquivo": "analytics/python/python_desafio_coletando_dados/analise_vendas_techstore.py",
          "referencia": "linhas 10–33",
          "codigo": "import pandas as pd\nimport matplotlib.pyplot as plt\n\n# ---\n# ## 2. Leitura do arquivo CSV\n# Assim como fizemos nas aulas da trilha, usamos o método `read_csv()` do pandas.\n# No ambiente local, o arquivo 'vendas.csv' deve estar na mesma pasta do notebook.\n\nvendas = pd.read_csv('vendas.csv')\n\n# Visualizando as primeiras linhas\nprint('Visualizando as 5 primeiras linhas:')\nprint(vendas.head())\n\n# ---\n# ## 3. Exploração inicial dos dados\n# Vamos verificar o formato geral da base: colunas, tipos e contagem de registros.\n\nprint('\\nInformações gerais:')\nprint(vendas.info())\n\nprint('\\nNúmero total de registros:', len(vendas))\n\n# ---"
        },
        {
          "titulo": "Limpando uma base de clientes",
          "nota": "Antes de analisar, é preciso poder confiar no dado.",
          "linguagem": "python",
          "arquivo": "analytics/python/python_desafio_tratando_dados/tratamento_dados_gabarito.py",
          "referencia": "linhas 11–38",
          "codigo": "# ---\n# ## 1. Importação das bibliotecas\n# pandas para manipulação tabular, numpy para cálculos numéricos e matplotlib para gráficos.\nimport pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\n\n# Garantir que os gráficos abram em janelas separadas quando usado em alguns ambientes:\n# (Em notebooks não é necessário.)\n# plt.switch_backend(\"agg\")  # Descomente caso precise salvar sem interface gráfica\n\n# ---\n# ## 2. Leitura do arquivo CSV\n# Lemos o CSV gerado para o desafio. Ele contém intencionalmente nulos, duplicatas,\n# formatações diferentes de data e alguns outliers realistas.\nprint(\"== 2) Leitura do CSV ==\")\ndf = pd.read_csv(\"dados_clientes.csv\")\nprint(\"5 primeiras linhas:\")\nprint(df.head(), \"\\n\")\n\n# ---\n# ## 3. Exploração inicial dos dados (overview)\nprint(\"== 3) Overview ==\")\nprint(\"Informações gerais:\")\nprint(df.info(), \"\\n\")\nprint(\"Formato (linhas, colunas):\", df.shape)\nprint(\"Tipos de dados:\\n\", df.dtypes, \"\\n\")\nprint(\"Estatísticas descritivas (numéricas):\\n\", df.describe(numeric_only=True), \"\\n\")"
        }
      ],
      "materiais": [
        {
          "apelido": "analytics-bancos-dados-relacionais",
          "caminho": "analytics/bancos-dados-relacionais.md",
          "formato": "markdown",
          "titulo": "Bancos de Dados Relacionais",
          "resumo": "O nome \"relacional\" não vem de \"relação entre tabelas\" no sentido comum — vem da álgebra relacional, a teoria matemática de Edgar Codd (1970) que sustenta o modelo. Mas, na prát…",
          "palavras": 1923,
          "minutos": 10,
          "secoes": 10
        },
        {
          "apelido": "analytics-caso-churn-saas",
          "caminho": "analytics/caso-churn-saas.md",
          "formato": "markdown",
          "titulo": "Caso Prático — Prevendo o Churn de um SaaS",
          "resumo": "Você é analista de dados em uma empresa SaaS que oferece planos mensais de assinatura. A diretoria está preocupada com o aumento da taxa de cancelamento (churn) e quer prever qu…",
          "palavras": 901,
          "minutos": 5,
          "secoes": 7
        },
        {
          "apelido": "analytics-causalidade-vieses",
          "caminho": "analytics/causalidade-vieses.md",
          "formato": "markdown",
          "titulo": "Causalidade e Vieses — Cuidado com Conclusões Precipitadas",
          "resumo": "Esta é a parte em que se aprende que ver duas coisas acontecendo juntas não significa que uma causou a outra.",
          "palavras": 879,
          "minutos": 4,
          "secoes": 6
        },
        {
          "apelido": "analytics-cloud-armazenamento",
          "caminho": "analytics/cloud-armazenamento.md",
          "formato": "markdown",
          "titulo": "Fundamentos de Cloud e Armazenamento de Dados",
          "resumo": "Em vez de comprar e manter máquinas físicas (o modelo on-premise, \"no local\"), a empresa aluga a capacidade de um provedor (AWS, Azure, Google Cloud) e usa pelo tempo que precisar.",
          "palavras": 3383,
          "minutos": 17,
          "secoes": 10
        },
        {
          "apelido": "analytics-data-analytics",
          "caminho": "analytics/data-analytics.md",
          "formato": "markdown",
          "titulo": "Resumo — Formação Analista de Dados (Data Analytics)",
          "resumo": "Módulo introdutório com os fundamentos essenciais da área.",
          "palavras": 1118,
          "minutos": 6,
          "secoes": 3
        },
        {
          "apelido": "analytics-distribuicoes-estatisticas",
          "caminho": "analytics/distribuicoes-estatisticas.md",
          "formato": "markdown",
          "titulo": "Distribuições Estatísticas na Prática",
          "resumo": "Distribuições são o jeito da estatística mostrar como os dados se comportam.",
          "palavras": 1884,
          "minutos": 9,
          "secoes": 10
        },
        {
          "apelido": "analytics-engenharia-variaveis-features",
          "caminho": "analytics/engenharia-variaveis-features.md",
          "formato": "markdown",
          "titulo": "Engenharia de Variáveis — Escolhendo Features",
          "resumo": "1. Transformações básicas → transformações diretas em colunas existentes.",
          "palavras": 1483,
          "minutos": 7,
          "secoes": 6
        },
        {
          "apelido": "analytics-estatistica-para-analise",
          "caminho": "analytics/estatistica-para-analise.md",
          "formato": "markdown",
          "titulo": "Por que Precisamos de Estatística",
          "resumo": "Estatística é o conjunto de métodos usados para:",
          "palavras": 636,
          "minutos": 3,
          "secoes": 6
        },
        {
          "apelido": "analytics-estrutura-dados",
          "caminho": "analytics/estrutura-dados.md",
          "formato": "markdown",
          "titulo": "Estrutura de Dados",
          "resumo": "Estrutura de dados é a forma como organizamos e armazenamos vários valores dentro de um programa. Em Python, as quatro estruturas nativas principais são:",
          "palavras": 2225,
          "minutos": 11,
          "secoes": 14
        },
        {
          "apelido": "analytics-excel-exploracao-dados",
          "caminho": "analytics/excel-exploracao-dados.md",
          "formato": "markdown",
          "titulo": "Explorando Dados com Excel",
          "resumo": "Antes de partir para Python ou SQL, abrir a base no Excel é a forma mais rápida de ver o dado com os próprios olhos. Em poucos minutos dá para responder:",
          "palavras": 2687,
          "minutos": 13,
          "secoes": 11
        },
        {
          "apelido": "analytics-explainable-ai",
          "caminho": "analytics/explainable-ai.md",
          "formato": "markdown",
          "titulo": "Explainable AI — Tornando Modelos Complexos Compreensíveis",
          "resumo": "- Em modelos de árvore (Random Forest, XGBoost): mede a redução de impureza.",
          "palavras": 1373,
          "minutos": 7,
          "secoes": 8
        },
        {
          "apelido": "analytics-formatos-arquivos-dados",
          "caminho": "analytics/formatos-arquivos-dados.md",
          "formato": "markdown",
          "titulo": "Formatos de Arquivos de Dados — CSV, XLSX e JSON",
          "resumo": "É um arquivo que armazena informações organizadas de forma digital. Esses formatos são usados para troca, armazenamento e análise de dados.",
          "palavras": 2311,
          "minutos": 12,
          "secoes": 8
        },
        {
          "apelido": "analytics-funcoes-modulos",
          "caminho": "analytics/funcoes-modulos.md",
          "formato": "markdown",
          "titulo": "Funções e Módulos",
          "resumo": "Por que usar funções:",
          "palavras": 2422,
          "minutos": 12,
          "secoes": 14
        },
        {
          "apelido": "analytics-fundamento-dados",
          "caminho": "analytics/fundamento-dados.md",
          "formato": "markdown",
          "titulo": "Fundamentos de Python para Dados",
          "resumo": "Python é uma linguagem interpretada, de tipagem dinâmica e fortemente tipada:",
          "palavras": 3124,
          "minutos": 16,
          "secoes": 20
        },
        {
          "apelido": "analytics-hipoteses-formular-testar",
          "caminho": "analytics/hipoteses-formular-testar.md",
          "formato": "markdown",
          "titulo": "Hipóteses — Como Formular e Testar",
          "resumo": "Toda tomada de decisão baseada em dados começa com uma pergunta. E essa pergunta, para virar análise, precisa virar hipótese.",
          "palavras": 1187,
          "minutos": 6,
          "secoes": 11
        },
        {
          "apelido": "analytics-kpis-areas-negocio",
          "caminho": "analytics/kpis-areas-negocio.md",
          "formato": "markdown",
          "titulo": "KPIs para Áreas de Negócio",
          "resumo": "Exemplo:",
          "palavras": 1472,
          "minutos": 7,
          "secoes": 7
        },
        {
          "apelido": "analytics-lendo-dados-google-drive",
          "caminho": "analytics/lendo-dados-google-drive.md",
          "formato": "markdown",
          "titulo": "Lendo Arquivos do Google Drive no Colab",
          "resumo": "No Colab existem três formas de trazer um arquivo — e elas não são equivalentes:",
          "palavras": 1664,
          "minutos": 8,
          "secoes": 9
        },
        {
          "apelido": "analytics-lendo-dados-pandas",
          "caminho": "analytics/lendo-dados-pandas.md",
          "formato": "markdown",
          "titulo": "Lendo Dados com Pandas",
          "resumo": "Ela permite:",
          "palavras": 2537,
          "minutos": 13,
          "secoes": 8
        },
        {
          "apelido": "analytics-lendo-dados-url-api",
          "caminho": "analytics/lendo-dados-url-api.md",
          "formato": "markdown",
          "titulo": "Lendo Dados de URL e APIs com Python",
          "resumo": "Até aqui o dado vinha de um arquivo local. Mas boa parte do dado real está em outro lugar — num portal público, num repositório, num sistema que expõe uma API.",
          "palavras": 2784,
          "minutos": 14,
          "secoes": 6
        },
        {
          "apelido": "analytics-metas-indicadores",
          "caminho": "analytics/metas-indicadores.md",
          "formato": "markdown",
          "titulo": "Transformando Metas em Indicadores",
          "resumo": "Uma meta que não vira número não passa de intenção. Ela não diz quanto é \"bom\", não avisa quando o objetivo foi atingido e não permite comparar dois períodos.",
          "palavras": 610,
          "minutos": 3,
          "secoes": 5
        },
        {
          "apelido": "analytics-modelos-machine-learning",
          "caminho": "analytics/modelos-machine-learning.md",
          "formato": "markdown",
          "titulo": "Modelos de Machine Learning — Tipos, Escolhas e Estratégias",
          "resumo": "Um modelo de Machine Learning aprende padrões a partir de dados para fazer previsões ou descobrir relações.",
          "palavras": 1521,
          "minutos": 8,
          "secoes": 6
        },
        {
          "apelido": "analytics-notebooks",
          "caminho": "analytics/notebooks.md",
          "formato": "markdown",
          "titulo": "Notebooks — Jupyter e Google Colab",
          "resumo": "É um documento interativo que mistura:",
          "palavras": 1582,
          "minutos": 8,
          "secoes": 16
        },
        {
          "apelido": "analytics-questoes-analise-dados",
          "caminho": "analytics/questoes_analise_dados.md",
          "formato": "markdown",
          "titulo": "Questionário: Fundamentos de Análise de Dados",
          "resumo": "Esse código solicita autenticação com a conta Google e monta o Drive como um diretório acessível dentro do ambiente do Colab.",
          "palavras": 652,
          "minutos": 3,
          "secoes": 7
        },
        {
          "apelido": "analytics-quiz-eda-sql",
          "caminho": "analytics/quiz_eda_sql.md",
          "formato": "markdown",
          "titulo": "Quiz: EDA, Tratamento de Dados e SQL",
          "resumo": "",
          "palavras": 1553,
          "minutos": 8,
          "secoes": 15
        },
        {
          "apelido": "analytics-sql-queries",
          "caminho": "analytics/sql-queries.md",
          "formato": "markdown",
          "titulo": "SQL — Consultas (SELECT e WHERE)",
          "resumo": "Lendo a consulta como uma frase:",
          "palavras": 2382,
          "minutos": 12,
          "secoes": 11
        },
        {
          "apelido": "analytics-sqlite-python",
          "caminho": "analytics/sqlite-python.md",
          "formato": "markdown",
          "titulo": "SQLite com Python e Pandas",
          "resumo": "Os bancos que você já ouviu falar — PostgreSQL, MySQL, SQL Server — funcionam como servidores: um programa fica rodando o tempo todo, escutando conexões, com usuário, senha e po…",
          "palavras": 1692,
          "minutos": 8,
          "secoes": 9
        },
        {
          "apelido": "analytics-tratando-os-dados",
          "caminho": "analytics/tratando_os_dados.md",
          "formato": "markdown",
          "titulo": "Questionário: Tratando os Dados",
          "resumo": "",
          "palavras": 821,
          "minutos": 4,
          "secoes": 10
        },
        {
          "apelido": "analytics-valor-p",
          "caminho": "analytics/valor-p.md",
          "formato": "markdown",
          "titulo": "Explicando o Valor-p",
          "resumo": "É uma medida de surpresa: quanto menor o valor-p, mais estranho seria ver aquele dado se H₀ fosse verdadeira.",
          "palavras": 1438,
          "minutos": 7,
          "secoes": 9
        }
      ]
    },
    {
      "id": "python",
      "numero": "03",
      "titulo": "Python",
      "subtitulo": "Fundamentos, pandas e NumPy",
      "descricao": "Do primeiro print às estruturas de dados, funções e módulos — e depois a dupla pandas + NumPy, que é onde o Python vira ferramenta de análise.",
      "destaques": [
        "Listas e dicionários",
        "Funções",
        "List comprehension",
        "DataFrames",
        "Arrays"
      ],
      "pastas": [
        "analytics/python/python_fundamentos/",
        "analytics/python/python_estrutura_de_dados/",
        "analytics/python/python_funcoes_modulos/",
        "analytics/python/python_pandas/",
        "analytics/python/python_numpy/"
      ],
      "projetos": [
        {
          "nome": "To-Do List (terminal)",
          "descricao": "Lista de tarefas em Python puro: adicionar, concluir, salvar e carregar de JSON.",
          "caminho": "analytics/python/todo-list-python.py",
          "tecnologias": [
            "Python"
          ]
        },
        {
          "nome": "To-Do List (web)",
          "descricao": "A mesma lógica do terminal, agora servida por Flask com templates.",
          "caminho": "web/python/app.py",
          "tecnologias": [
            "Python",
            "Flask"
          ]
        },
        {
          "nome": "Mini projeto pandas + NumPy",
          "descricao": "Cruzamento de vendas e produtos para responder perguntas de negócio.",
          "caminho": "analytics/python/python_mini_projeto_pandas_numpy/projeto_pandas_np.ipynb",
          "tecnologias": [
            "Jupyter",
            "pandas",
            "NumPy"
          ]
        }
      ],
      "trechos": [
        {
          "titulo": "To-Do List em Flask",
          "nota": "As mesmas funções do programa de terminal, agora respondendo ao navegador.",
          "linguagem": "python",
          "arquivo": "web/python/app.py",
          "referencia": "linhas 12–46",
          "codigo": "import json\nimport os\n\nfrom flask import Flask, redirect, render_template, request, url_for\n\napp = Flask(__name__)\n\n# Mesma estrutura do arquivo original: lista de dicionários.\ntarefas = []\n\n# Arquivo usado pelos botões \"Save Tasks\" e \"Load Tasks\".\nARQUIVO = os.path.join(os.path.dirname(os.path.abspath(__file__)), \"tarefas.json\")\n\n\n# ---------------------------------------------------------------------------\n# Funções de negócio (as mesmas do programa de terminal)\n# ---------------------------------------------------------------------------\n\ndef adicionar_tarefa(descricao):\n  descricao = descricao.strip()\n  if not descricao:\n    return \"Digite uma descrição para a tarefa.\"\n  tarefas.append({\"descricao\": descricao, \"concluida\": False})\n  return f\"Tarefa '{descricao}' adicionada com sucesso!\"\n\n\ndef marcar_concluida(indice):\n  if 0 <= indice < len(tarefas):\n    tarefas[indice][\"concluida\"] = not tarefas[indice][\"concluida\"]\n    status = \"concluída\" if tarefas[indice][\"concluida\"] else \"reaberta\"\n    return f\"Tarefa marcada como {status}.\"\n  return \"Selecione uma tarefa na lista.\""
        },
        {
          "titulo": "pandas na prática",
          "nota": "Trecho do resumo de pandas: leitura e inspeção de um DataFrame.",
          "linguagem": "python",
          "arquivo": "analytics/python/pandas.md",
          "referencia": "bloco 5",
          "codigo": "vendas.values        # array([120, 340,  90])  → o array NumPy por baixo\nvendas.index         # Index(['Mouse', 'Teclado', 'Cabo'], dtype='object')\nvendas.dtype         # int64\nvendas.size          # 3\nvendas.name = \"vendas_jan\"\n\nvendas * 2           # vetorizado, mantém o índice\nvendas[vendas > 100] # filtro booleano → Mouse e Teclado\nvendas.sum()         # 550\nvendas.mean()        # 183.33"
        },
        {
          "titulo": "NumPy: arrays de verdade",
          "nota": "Operações vetorizadas — o motivo de o NumPy existir.",
          "linguagem": "python",
          "arquivo": "analytics/python/numpy.md",
          "referencia": "bloco 5",
          "codigo": "# 1D — vetor\na = np.array([1, 2, 3, 4])\nprint(a)                  # [1 2 3 4]\n\n# 2D — matriz (lista de listas)\nb = np.array([[1, 2, 3],\n              [4, 5, 6]])\nprint(b)\n# [[1 2 3]\n#  [4 5 6]]\n\n# 3D — cada elemento é uma matriz\nc = np.array([[[1, 2], [3, 4]],\n              [[5, 6], [7, 8]]])"
        }
      ],
      "materiais": [
        {
          "apelido": "analytics-python-coletando-os-dados-aula-3-6-lendo-dados-com-pandas",
          "caminho": "analytics/python/coletando_os_dados/Aula 3.6_Lendo_dados_com_pandas.ipynb",
          "formato": "notebook",
          "titulo": "Lendo dados com Pandas",
          "resumo": "Pandas é a principal biblioteca de Python para análise de dados tabulares (tipo Excel).",
          "palavras": 958,
          "minutos": 5,
          "secoes": 11
        },
        {
          "apelido": "analytics-python-coletando-os-dados-aula-3-7-lendo-dados-url-e-api",
          "caminho": "analytics/python/coletando_os_dados/Aula 3.7_Lendo_dados_URL_e_API.ipynb",
          "formato": "notebook",
          "titulo": "Lendo dados de URL e APIs com Python",
          "resumo": "Você pode usar pd.read_csv() diretamente com o link para o arquivo.",
          "palavras": 360,
          "minutos": 2,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-coletando-os-dados-aula-3-8-lendo-arquivos-google-drive",
          "caminho": "analytics/python/coletando_os_dados/Aula 3.8_Lendo_arquivos_Google_Drive.ipynb",
          "formato": "notebook",
          "titulo": "Lendo arquivos diretamente do Google Drive no Colab",
          "resumo": "✅ Ideal para: CSVs, Excel, imagens, e qualquer outro arquivo usado em análise de dados.",
          "palavras": 167,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "analytics-python-coletando-os-dados-aula-3-10-usando-sqlite-no-google-colab",
          "caminho": "analytics/python/coletando_os_dados/Aula 3.10_Usando_SQLite_no_Google_Colab.ipynb",
          "formato": "notebook",
          "titulo": "Usando SQLite no Google Colab com dados de CSV",
          "resumo": "Vamos carregar um arquivo CSV com pandas, transformá-lo em uma tabela SQLite, e então usar SQL para consultar os dados.",
          "palavras": 594,
          "minutos": 3,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-coletando-os-dados-aula-3-11-sql-queries",
          "caminho": "analytics/python/coletando_os_dados/Aula 3.11_SQL_queries.ipynb",
          "formato": "notebook",
          "titulo": "Fazendo queries no Google Colab (SQL no pandas)",
          "resumo": "!operador-logico-e.png!operador-logico-ou.png",
          "palavras": 1557,
          "minutos": 8,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-coletando-os-dados-aula-3-12-sql-joins",
          "caminho": "analytics/python/coletando_os_dados/Aula 3.12_SQL_JOINs.ipynb",
          "formato": "notebook",
          "titulo": "Juntando tabelas com SQL (JOIN)",
          "resumo": "JOIN é a operação que permite cruzar dados de duas ou mais tabelas que possuem uma coluna em comum.",
          "palavras": 416,
          "minutos": 2,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-desafio-de-dados-shoply",
          "caminho": "analytics/python/desafio_de_dados_shoply.ipynb",
          "formato": "notebook",
          "titulo": "Análise de Dados - Shoply",
          "resumo": "Tipagem de dados",
          "palavras": 9712,
          "minutos": 49,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-numpy",
          "caminho": "analytics/python/numpy.md",
          "formato": "markdown",
          "titulo": "NumPy",
          "resumo": "O que o módulo cobre:",
          "palavras": 3551,
          "minutos": 18,
          "secoes": 17
        },
        {
          "apelido": "analytics-python-pandas",
          "caminho": "analytics/python/pandas.md",
          "formato": "markdown",
          "titulo": "Pandas",
          "resumo": "As duas estruturas centrais:",
          "palavras": 3756,
          "minutos": 19,
          "secoes": 18
        },
        {
          "apelido": "analytics-python-python-desafio-lista-compras-lista-compras-gabarito",
          "caminho": "analytics/python/python_desafio_lista_compras/lista_compras_gabarito.ipynb",
          "formato": "notebook",
          "titulo": "Lista de Compras — Gabarito",
          "resumo": "Este notebook implementa uma Lista de Compras, com menu interativo e funções básicas.",
          "palavras": 264,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-desafio-pandas-numpy-desafio-pandas-numpy-gabarito",
          "caminho": "analytics/python/python_desafio_pandas_numpy/desafio_pandas_numpy_gabarito.ipynb",
          "formato": "notebook",
          "titulo": "Desafio Pandas/NumPy: Delivery de Refeições — Gabarito",
          "resumo": "Este notebook resolve o desafio usando os arquivos em dados/.",
          "palavras": 316,
          "minutos": 2,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-desafio-shoply-desafio-de-dados-shoply",
          "caminho": "analytics/python/python_desafio_shoply/desafio_de_dados_shoply.ipynb",
          "formato": "notebook",
          "titulo": "Análise de Dados - Shoply",
          "resumo": "Tipagem de dados",
          "palavras": 8374,
          "minutos": 42,
          "secoes": 6
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-dicionarios-aninhados",
          "caminho": "analytics/python/python_estrutura_de_dados/Dicionários Aninhados.ipynb",
          "formato": "notebook",
          "titulo": "Dicionários Aninhados",
          "resumo": "",
          "palavras": 162,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-exercicios",
          "caminho": "analytics/python/python_estrutura_de_dados/exercicios.ipynb",
          "formato": "notebook",
          "titulo": "📚 Pack de Exercícios - Estruturas de Dados em Python",
          "resumo": "Bem-vindo ao pack de exercícios! Complete cada exercício nas células de código fornecidas.",
          "palavras": 2449,
          "minutos": 12,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-gabarito",
          "caminho": "analytics/python/python_estrutura_de_dados/gabarito.ipynb",
          "formato": "notebook",
          "titulo": "✅ Gabarito - Pack de Exercícios Estruturas de Dados em Python",
          "resumo": "Este notebook contém as soluções comentadas de todos os exercícios.",
          "palavras": 4458,
          "minutos": 22,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-introducao-a-conjuntos",
          "caminho": "analytics/python/python_estrutura_de_dados/Introdução a Conjuntos.ipynb",
          "formato": "notebook",
          "titulo": "Introdução a Conjuntos",
          "resumo": "Um set é uma coleção não ordenada, mutável e que não permite elementos duplicados.",
          "palavras": 273,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-introducao-a-dicionarios",
          "caminho": "analytics/python/python_estrutura_de_dados/Introdução a Dicionários.ipynb",
          "formato": "notebook",
          "titulo": "Introdução a Dicionários",
          "resumo": "Um dicionário em Python é uma coleção não ordenada e mutável, composta por pares de chave e valor (key: value)",
          "palavras": 139,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-introducao-a-listas",
          "caminho": "analytics/python/python_estrutura_de_dados/Introdução a listas.ipynb",
          "formato": "notebook",
          "titulo": "Introdução a listas",
          "resumo": "Uma lista é uma estrutura de dados que pode ser utilizada para armazenar  vários elementos, de forma ordenada, utilizando um índice como referência. Ela pode receber valores num…",
          "palavras": 130,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-listas-aninhadas",
          "caminho": "analytics/python/python_estrutura_de_dados/Listas Aninhadas.ipynb",
          "formato": "notebook",
          "titulo": "Listas Aninhadas em Python",
          "resumo": "Uma lista aninhada é uma estrutura de dados onde listas estão dentro de outras listas. Vamos explorar a criação, acesso, modificação e iteração dessas estruturas.",
          "palavras": 157,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-metodos-de-conjunto",
          "caminho": "analytics/python/python_estrutura_de_dados/Métodos de Conjunto.ipynb",
          "formato": "notebook",
          "titulo": "Métodos de Conjunto",
          "resumo": "",
          "palavras": 94,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-metodos-de-lista",
          "caminho": "analytics/python/python_estrutura_de_dados/Métodos de Lista.ipynb",
          "formato": "notebook",
          "titulo": "Métodos de Lista",
          "resumo": "",
          "palavras": 232,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-percorrendo-dicionarios-e-metodos",
          "caminho": "analytics/python/python_estrutura_de_dados/Percorrendo dicionários e Métodos.ipynb",
          "formato": "notebook",
          "titulo": "Percorrendo dicionários e Métodos",
          "resumo": "",
          "palavras": 290,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-percorrendo-e-fatiando-listas",
          "caminho": "analytics/python/python_estrutura_de_dados/Percorrendo e fatiando listas.ipynb",
          "formato": "notebook",
          "titulo": "Percorrendo e fatiando listas",
          "resumo": "",
          "palavras": 100,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-retornando-chaves-e-valores-de-um-dicionario",
          "caminho": "analytics/python/python_estrutura_de_dados/Retornando chaves e valores de um dicionário.ipynb",
          "formato": "notebook",
          "titulo": "Retornando chaves e valores de um dicionário",
          "resumo": "",
          "palavras": 306,
          "minutos": 2,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-estrutura-de-dados-tuplas",
          "caminho": "analytics/python/python_estrutura_de_dados/Tuplas.ipynb",
          "formato": "notebook",
          "titulo": "Tuplas",
          "resumo": "Uma tupla é uma estrutura de dados utilizada também para armazenar mais de um dado por vez na mesma estrutura. Porém, ela tem características diferentes de uma lista.",
          "palavras": 252,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-como-criar-modulo-drive",
          "caminho": "analytics/python/python_funcoes_modulos/Como criar módulo Drive.ipynb",
          "formato": "notebook",
          "titulo": "Como criar um módulo no Google Drive",
          "resumo": "",
          "palavras": 86,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-como-criar-modulo-no-colab",
          "caminho": "analytics/python/python_funcoes_modulos/Como criar módulo no Colab.ipynb",
          "formato": "notebook",
          "titulo": "Como criar um módulo no Google Colab",
          "resumo": "",
          "palavras": 83,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-exercicios",
          "caminho": "analytics/python/python_funcoes_modulos/exercicios.ipynb",
          "formato": "notebook",
          "titulo": "📚 Pack de Exercícios - Funções e Módulos em Python",
          "resumo": "Bem-vindo ao pack de exercícios! Complete cada exercício nas células de código fornecidas.",
          "palavras": 2471,
          "minutos": 12,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-funcoes-com-parametros",
          "caminho": "analytics/python/python_funcoes_modulos/Funções com parâmetros.ipynb",
          "formato": "notebook",
          "titulo": "Parâmetros",
          "resumo": "Você pode enviar valores para as funções através dos parâmetros. Esses valores são enviados dentro dos parênteses das funções. Você pode enviar um ou mais valores, desde que sep…",
          "palavras": 407,
          "minutos": 2,
          "secoes": 2
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-funcoes-com-retorno",
          "caminho": "analytics/python/python_funcoes_modulos/Funções com retorno.ipynb",
          "formato": "notebook",
          "titulo": "Funções com retorno",
          "resumo": "",
          "palavras": 202,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-funcoes-lambda",
          "caminho": "analytics/python/python_funcoes_modulos/Funções Lambda.ipynb",
          "formato": "notebook",
          "titulo": "Funções Lambda",
          "resumo": "Funções lambda são funções anônimas em Python — ou seja, funções sem nome, criadas para tarefas rápidas e pontuais.",
          "palavras": 112,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-gabarito",
          "caminho": "analytics/python/python_funcoes_modulos/gabarito.ipynb",
          "formato": "notebook",
          "titulo": "✅ Gabarito - Pack de Exercícios Funções e Módulos em Python",
          "resumo": "Este notebook contém as soluções comentadas de todos os exercícios.",
          "palavras": 4645,
          "minutos": 23,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-introducao-a-funcoes",
          "caminho": "analytics/python/python_funcoes_modulos/Introdução a Funções.ipynb",
          "formato": "notebook",
          "titulo": "FUNÇÕES",
          "resumo": "Funções são blocos de código que executam uma tarefa específica. Elas são definidas uma vez e podem ser reutilizadas sempre que necessário.",
          "palavras": 766,
          "minutos": 4,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-list-comprehension",
          "caminho": "analytics/python/python_funcoes_modulos/List Comprehension.ipynb",
          "formato": "notebook",
          "titulo": "List Comprehension",
          "resumo": "List Comprehension é uma forma concisa e elegante de criar listas a partir de iteráveis, como listas, ranges e outros.",
          "palavras": 316,
          "minutos": 2,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-funcoes-modulos-modulos-em-python",
          "caminho": "analytics/python/python_funcoes_modulos/Módulos em Python.ipynb",
          "formato": "notebook",
          "titulo": "Módulos Python",
          "resumo": "Módulos em Python são arquivos que contêm definições e implementações de funções, classes ou variáveis, que podem ser reutilizados em outros programas.",
          "palavras": 193,
          "minutos": 1,
          "secoes": 2
        },
        {
          "apelido": "analytics-python-python-fundamentos-comentarios-em-python",
          "caminho": "analytics/python/python_fundamentos/Comentários em Python.ipynb",
          "formato": "notebook",
          "titulo": "Comentários em Python",
          "resumo": "",
          "palavras": 41,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-entrada-de-dados-em-python",
          "caminho": "analytics/python/python_fundamentos/Entrada de Dados em Python.ipynb",
          "formato": "notebook",
          "titulo": "Entrada de Dados em Python",
          "resumo": "",
          "palavras": 161,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-exercicios",
          "caminho": "analytics/python/python_fundamentos/exercicios.ipynb",
          "formato": "notebook",
          "titulo": "📚 Pack de Exercícios - Python Fundamentos",
          "resumo": "Bem-vindo ao pack de exercícios! Complete cada exercício nas células de código fornecidas.",
          "palavras": 2259,
          "minutos": 11,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-python-fundamentos-formatacao-de-strings",
          "caminho": "analytics/python/python_fundamentos/Formatação de Strings.ipynb",
          "formato": "notebook",
          "titulo": "Formatação de Strings",
          "resumo": "As f-strings são uma maneira de inserir variáveis e expressões diretamente dentro de uma string, de forma fácil e legível.",
          "palavras": 195,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-gabarito",
          "caminho": "analytics/python/python_fundamentos/gabarito.ipynb",
          "formato": "notebook",
          "titulo": "✅ Gabarito - Pack de Exercícios Python Fundamentos",
          "resumo": "Este notebook contém as soluções comentadas de todos os exercícios.",
          "palavras": 3895,
          "minutos": 19,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-python-fundamentos-if-elif-else",
          "caminho": "analytics/python/python_fundamentos/If elif else.ipynb",
          "formato": "notebook",
          "titulo": "If elif else",
          "resumo": "As estruturas condicionais são utilizadas para que o programa tome uma decisão com base em uma condição, que pode ser verdadeira ou falsa. Caso a condição seja verdadeira, ele r…",
          "palavras": 259,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-laco-de-repeticao-for",
          "caminho": "analytics/python/python_fundamentos/Laço de Repetição FOR.ipynb",
          "formato": "notebook",
          "titulo": "Laço de Repetição FOR",
          "resumo": "O for é uma estrutura de repetição usada para percorrer uma sequência de dados como listas, strings, intervalos numéricos, entre outros.",
          "palavras": 165,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-laco-de-repeticao-while",
          "caminho": "analytics/python/python_fundamentos/Laço de Repetição While.ipynb",
          "formato": "notebook",
          "titulo": "Laço de Repetição While",
          "resumo": "O laço de repetição while é uma estrutura de repetição que continua executando um bloco de código enquanto a condição definida for verdadeira.",
          "palavras": 186,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-operadores-aritmeticos",
          "caminho": "analytics/python/python_fundamentos/Operadores Aritméticos.ipynb",
          "formato": "notebook",
          "titulo": "Operadores Aritméticos",
          "resumo": "Os operadores aritméticos são utilizados para realizar cálculos matemáticos entre números (Que podem estar dentro de variáveis)",
          "palavras": 195,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-operadores-atribuicao",
          "caminho": "analytics/python/python_fundamentos/Operadores Atribuição.ipynb",
          "formato": "notebook",
          "titulo": "Operadores de Atribuição",
          "resumo": "Os operadores de atribuição são usados para armazenar valores em variáveis, e também para atualizar esses valores com base em operações matemáticas ou lógicas.",
          "palavras": 193,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-fundamentos-operadores-logicos",
          "caminho": "analytics/python/python_fundamentos/Operadores Lógicos.ipynb",
          "formato": "notebook",
          "titulo": "Operadores Lógicos",
          "resumo": "Os operadores lógicos são usados para conectar duas ou mais expressões booleanas, ou seja, expressões que retornam True ou False.\"",
          "palavras": 144,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-operadores-relacionais",
          "caminho": "analytics/python/python_fundamentos/Operadores Relacionais.ipynb",
          "formato": "notebook",
          "titulo": "Operadores Relacionais",
          "resumo": "Os Operadores relacionais servem para comparar valores. O resultado de uma comparação sempre será um valor booleano: True (verdadeiro) ou False (falso).\"",
          "palavras": 125,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-percorrendo-e-fatiando-strings",
          "caminho": "analytics/python/python_fundamentos/Percorrendo e Fatiando Strings.ipynb",
          "formato": "notebook",
          "titulo": "Percorrendo e Fatiando Strings",
          "resumo": "",
          "palavras": 76,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-saida-de-dados-em-python",
          "caminho": "analytics/python/python_fundamentos/Saída de Dados em Python.ipynb",
          "formato": "notebook",
          "titulo": "Saída de Dados em Python",
          "resumo": "",
          "palavras": 132,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-strings",
          "caminho": "analytics/python/python_fundamentos/Strings.ipynb",
          "formato": "notebook",
          "titulo": "STRINGS",
          "resumo": "Uma string é uma variável do tipo texto. Ela possui diversos métodos em Python. O tipo de dados de uma string em Python é o str. Vamos conhecer os principais métodos de string.",
          "palavras": 407,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-fundamentos-variaveis-e-tipos-de-dados",
          "caminho": "analytics/python/python_fundamentos/Variáveis e Tipos de Dados.ipynb",
          "formato": "notebook",
          "titulo": "Variáveis e Tipos de Dados",
          "resumo": "",
          "palavras": 105,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-fundamentos-while-true-break-e-continue",
          "caminho": "analytics/python/python_fundamentos/While True, Break e Continue.ipynb",
          "formato": "notebook",
          "titulo": "While True, Break e Continue",
          "resumo": "",
          "palavras": 114,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-mini-projeto-fundamentos-sistema-python",
          "caminho": "analytics/python/python_mini_projeto_fundamentos/sistema_python.ipynb",
          "formato": "notebook",
          "titulo": "Sistema python",
          "resumo": "",
          "palavras": 233,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-mini-projeto-pandas-numpy-projeto-pandas-np",
          "caminho": "analytics/python/python_mini_projeto_pandas_numpy/projeto_pandas_np.ipynb",
          "formato": "notebook",
          "titulo": "Simular valores ausentes dentro do DF",
          "resumo": "",
          "palavras": 459,
          "minutos": 2,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-numpy-atributos-array",
          "caminho": "analytics/python/python_numpy/Atributos_array.ipynb",
          "formato": "notebook",
          "titulo": "Atributos de um Array NumPy",
          "resumo": "Os arrays NumPy possuem vários atributos que fornecem informações sobre sua estrutura e dados.",
          "palavras": 345,
          "minutos": 2,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-python-numpy-combinacao-divisao-arrays",
          "caminho": "analytics/python/python_numpy/Combinacao_divisao_arrays.ipynb",
          "formato": "notebook",
          "titulo": "Combinação e Divisão de Arrays",
          "resumo": "NumPy oferece diversas funções para combinar e dividir arrays, o que é fundamental para manipular conjuntos de dados maiores ou reestruturá-los para análises específicas.",
          "palavras": 1172,
          "minutos": 6,
          "secoes": 3
        },
        {
          "apelido": "analytics-python-python-numpy-exercicios",
          "caminho": "analytics/python/python_numpy/exercicios.ipynb",
          "formato": "notebook",
          "titulo": "📚 Pack de Exercícios - NumPy",
          "resumo": "Bem-vindo ao pack de exercícios! Complete cada exercício nas células de código fornecidas.",
          "palavras": 3062,
          "minutos": 15,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-python-numpy-funcoes-agregacao",
          "caminho": "analytics/python/python_numpy/Funcoes_agregacao.ipynb",
          "formato": "notebook",
          "titulo": "Funções de Agregação",
          "resumo": "NumPy oferece várias funções para agregar (resumir) dados em um array.",
          "palavras": 488,
          "minutos": 2,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-python-numpy-funcoes-uteis",
          "caminho": "analytics/python/python_numpy/Funcoes_uteis.ipynb",
          "formato": "notebook",
          "titulo": "np.any() - Verifica se há ALGUM True",
          "resumo": "",
          "palavras": 682,
          "minutos": 3,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-numpy-gabarito",
          "caminho": "analytics/python/python_numpy/gabarito.ipynb",
          "formato": "notebook",
          "titulo": "✅ Gabarito - Pack de Exercícios NumPy",
          "resumo": "Este notebook contém as soluções comentadas de todos os exercícios.",
          "palavras": 5933,
          "minutos": 30,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-python-numpy-indexacao-booleana",
          "caminho": "analytics/python/python_numpy/Indexacao_booleana.ipynb",
          "formato": "notebook",
          "titulo": "Indexação Booleana e Filtragem Condicional",
          "resumo": "A indexação booleana é uma técnica poderosa para filtrar elementos de um array com base em uma ou mais condições lógicas. Você cria um array booleano (True/False) e o usa para s…",
          "palavras": 381,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-numpy-indexacao-fatiamento",
          "caminho": "analytics/python/python_numpy/Indexacao_fatiamento.ipynb",
          "formato": "notebook",
          "titulo": "Indexação e Fatiamento",
          "resumo": "A indexação e o fatiamento são operações cruciais para acessar e manipular subconjuntos de dados dentro dos arrays NumPy.",
          "palavras": 385,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-numpy-instalacao-numpy",
          "caminho": "analytics/python/python_numpy/Instalacao_numpy.ipynb",
          "formato": "notebook",
          "titulo": "Instalacao numpy",
          "resumo": "",
          "palavras": 106,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-numpy-intro-arrays-numpy",
          "caminho": "analytics/python/python_numpy/Intro_Arrays_numpy.ipynb",
          "formato": "notebook",
          "titulo": "Arrays Numpy",
          "resumo": "Similar à função range() do Python, np.arange() cria arrays com valores dentro de um intervalo especificado.",
          "palavras": 451,
          "minutos": 2,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-python-numpy-manipulacao-de-formas",
          "caminho": "analytics/python/python_numpy/Manipulacao_de_formas.ipynb",
          "formato": "notebook",
          "titulo": "Manipulação de Formas (Shapes)",
          "resumo": "A manipulação da forma (shape) de um array é uma operação fundamental no NumPy, permitindo que você reestruture seus dados sem alterá-los. Isso é muito comum em tarefas de Machi…",
          "palavras": 1080,
          "minutos": 5,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-python-numpy-operacoes-arrays",
          "caminho": "analytics/python/python_numpy/Operacoes_arrays.ipynb",
          "formato": "notebook",
          "titulo": "Operações Elementares (Aritméticas)",
          "resumo": "As operações aritméticas com arrays NumPy são realizadas elemento a elemento.",
          "palavras": 299,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-numpy-operacoes-logicas-comparacoes",
          "caminho": "analytics/python/python_numpy/Operacoes_logicas_comparacoes.ipynb",
          "formato": "notebook",
          "titulo": "Operações Lógicas e Comparações",
          "resumo": "As operações lógicas e comparações com arrays NumPy também são realizadas elemento a elemento, resultando em arrays booleanos.",
          "palavras": 175,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-apply-map",
          "caminho": "analytics/python/python_pandas/Apply_Map.ipynb",
          "formato": "notebook",
          "titulo": "Apply e Map",
          "resumo": "Esses métodos permitem aplicar funções a elementos de um DataFrame ou Series.",
          "palavras": 208,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-astype-isna-fillna-dropna",
          "caminho": "analytics/python/python_pandas/Astype_isna_fillna_dropna.ipynb",
          "formato": "notebook",
          "titulo": "Converter 'Numero_String' para int",
          "resumo": "indicando True onde há valores ausentes e False onde não há.",
          "palavras": 263,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-concat",
          "caminho": "analytics/python/python_pandas/Concat.ipynb",
          "formato": "notebook",
          "titulo": "Concat",
          "resumo": "A função pd.concat() é usada para concatenar objetos Pandas (Series ou",
          "palavras": 252,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-dataframes",
          "caminho": "analytics/python/python_pandas/DataFrames.ipynb",
          "formato": "notebook",
          "titulo": "DataFrames",
          "resumo": "Um DataFrame é uma estrutura de dados bidimensional, tabular, com rótulos de",
          "palavras": 238,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-exercicios",
          "caminho": "analytics/python/python_pandas/exercicios.ipynb",
          "formato": "notebook",
          "titulo": "📚 Pack de Exercícios - Python Pandas",
          "resumo": "Bem-vindo ao pack de exercícios! Complete cada exercício nas células de código fornecidas.",
          "palavras": 5470,
          "minutos": 27,
          "secoes": 10
        },
        {
          "apelido": "analytics-python-python-pandas-filter",
          "caminho": "analytics/python/python_pandas/Filter.ipynb",
          "formato": "notebook",
          "titulo": "Filtrar por idade maior que 30",
          "resumo": "",
          "palavras": 301,
          "minutos": 2,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-funcoes-agregacao",
          "caminho": "analytics/python/python_pandas/Funcoes_Agregacao.ipynb",
          "formato": "notebook",
          "titulo": "Funções de Agregação",
          "resumo": "As funções de agregação no Pandas permitem resumir e analisar dados, agrupando-os",
          "palavras": 432,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-pandas-funcoes-data",
          "caminho": "analytics/python/python_pandas/Funcoes_Data.ipynb",
          "formato": "notebook",
          "titulo": "pd.to_datetime()",
          "resumo": "A função pd.to_datetime() é usada para converter argumentos para datetime. Isso é",
          "palavras": 341,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-python-pandas-funcoes-formatacao",
          "caminho": "analytics/python/python_pandas/Funcoes_Formatacao.ipynb",
          "formato": "notebook",
          "titulo": "Criando colunas",
          "resumo": "",
          "palavras": 169,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-gabarito",
          "caminho": "analytics/python/python_pandas/gabarito.ipynb",
          "formato": "notebook",
          "titulo": "✅ Gabarito - Pack de Exercícios Python Pandas",
          "resumo": "Este notebook contém as soluções comentadas de todos os exercícios.",
          "palavras": 6411,
          "minutos": 32,
          "secoes": 10
        },
        {
          "apelido": "analytics-python-python-pandas-head-tail-shape-info-describe",
          "caminho": "analytics/python/python_pandas/Head_tail_shape_info_describe.ipynb",
          "formato": "notebook",
          "titulo": "Criando um DataFrame de exemplo",
          "resumo": "",
          "palavras": 188,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-join",
          "caminho": "analytics/python/python_pandas/Join.ipynb",
          "formato": "notebook",
          "titulo": "JOIN",
          "resumo": "O método .join() é uma forma conveniente de combinar DataFrames com base em",
          "palavras": 242,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-ler-salvar",
          "caminho": "analytics/python/python_pandas/Ler_Salvar.ipynb",
          "formato": "notebook",
          "titulo": "Leitura de Arquivos com Pandas",
          "resumo": "",
          "palavras": 255,
          "minutos": 1,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-python-pandas-loc-iloc",
          "caminho": "analytics/python/python_pandas/Loc_Iloc.ipynb",
          "formato": "notebook",
          "titulo": "Seleção de dados de um DataFrame",
          "resumo": "Esses são os principais métodos para selecionar dados em um DataFrame.",
          "palavras": 272,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-merge",
          "caminho": "analytics/python/python_pandas/Merge.ipynb",
          "formato": "notebook",
          "titulo": "Merge",
          "resumo": "A função pd.merge() é usada para combinar DataFrames com base em colunas",
          "palavras": 331,
          "minutos": 2,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-series",
          "caminho": "analytics/python/python_pandas/Series.ipynb",
          "formato": "notebook",
          "titulo": "Series",
          "resumo": "Uma Series é um objeto unidimensional semelhante a um array, lista ou coluna em",
          "palavras": 206,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-pandas-sort-values",
          "caminho": "analytics/python/python_pandas/Sort_Values.ipynb",
          "formato": "notebook",
          "titulo": "Ordenar por 'Preco' em ordem crescente",
          "resumo": "",
          "palavras": 102,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-python-data-analytics",
          "caminho": "analytics/python/python-data-analytics.md",
          "formato": "markdown",
          "titulo": "Resumo — Python para Dados (Data Analytics)",
          "resumo": "Base da linguagem Python, essencial porque ela será usada em todos os módulos seguintes.",
          "palavras": 703,
          "minutos": 4,
          "secoes": 1
        },
        {
          "apelido": "analytics-python-questoes-python",
          "caminho": "analytics/python/questoes_python.md",
          "formato": "markdown",
          "titulo": "Questões de Python, NumPy e Pandas",
          "resumo": "As outras opções correspondem a outros métodos:",
          "palavras": 1608,
          "minutos": 8,
          "secoes": 15
        },
        {
          "apelido": "analytics-python-quiz-numpy-respostas",
          "caminho": "analytics/python/quiz_numpy_respostas.md",
          "formato": "markdown",
          "titulo": "Quiz NumPy — Perguntas e Respostas",
          "resumo": "O atributo .ndim retorna o número de dimensões de um array NumPy.",
          "palavras": 1036,
          "minutos": 5,
          "secoes": 10
        },
        {
          "apelido": "analytics-python-quiz-pandas-perguntas-respostas",
          "caminho": "analytics/python/quiz_pandas_perguntas_respostas.md",
          "formato": "markdown",
          "titulo": "Quiz Pandas — Perguntas e Respostas",
          "resumo": "Uma Series do Pandas é uma estrutura de dados unidimensional (como um array) que possui um índice associado a cada valor, permitindo acesso rápido pelos rótulos (labels). Ela é…",
          "palavras": 1453,
          "minutos": 7,
          "secoes": 15
        },
        {
          "apelido": "analytics-python-quiz-python",
          "caminho": "analytics/python/quiz-python.md",
          "formato": "markdown",
          "titulo": "Saída: 0, 1, 3, 4  (o 2 é pulado)",
          "resumo": "O operador == em Python compara os valores de duas variáveis e retorna True se forem iguais, ou False caso contrário. Por exemplo:",
          "palavras": 507,
          "minutos": 3,
          "secoes": 0
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-analise-temporal-arima",
          "caminho": "analytics/python/transformando_dados_em_insights/Analise_Temporal_ARIMA.ipynb",
          "formato": "notebook",
          "titulo": "Análise Temporal: Padrões, Tendências e Sazonalidade",
          "resumo": "Aprender a manipular dados temporais, criar colunas úteis de tempo, e detectar padrões como tendências de longo prazo, picos sazonais e comportamentos recorrentes em séries temp…",
          "palavras": 1138,
          "minutos": 6,
          "secoes": 8
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-arvores-rf-xgb",
          "caminho": "analytics/python/transformando_dados_em_insights/Arvores_RF_XGB.ipynb",
          "formato": "notebook",
          "titulo": "Escolhendo com Árvores de Decisão, Random Forest e XGBoost",
          "resumo": "!image.png",
          "palavras": 1965,
          "minutos": 10,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-avaliando-modelos",
          "caminho": "analytics/python/transformando_dados_em_insights/Avaliando_Modelos.ipynb",
          "formato": "notebook",
          "titulo": "Avaliando Modelos: Regressão e Classificação",
          "resumo": "Aprender as principais métricas de avaliação para modelos de regressão e classificação.",
          "palavras": 896,
          "minutos": 4,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-caso-pratico-completo",
          "caminho": "analytics/python/transformando_dados_em_insights/Caso_Pratico_Completo.ipynb",
          "formato": "notebook",
          "titulo": "Previsão de Churn em Clientes SaaS",
          "resumo": "1. Pré-processamento e tratamento de dados",
          "palavras": 1263,
          "minutos": 6,
          "secoes": 11
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-clusterizacao",
          "caminho": "analytics/python/transformando_dados_em_insights/Clusterizacao.ipynb",
          "formato": "notebook",
          "titulo": "Clusterização para Segmentação de Clientes",
          "resumo": "Aprender a usar técnicas de clusterização para agrupar clientes (ou produtos) com base em seu comportamento.",
          "palavras": 921,
          "minutos": 5,
          "secoes": 10
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-correlacao-pratica",
          "caminho": "analytics/python/transformando_dados_em_insights/Correlacao_Prática.ipynb",
          "formato": "notebook",
          "titulo": "Correlação: Pearson, Spearman e Kendall na prática",
          "resumo": "Vamos explorar as três principais medidas de correlação usadas na prática: Pearson, Spearman e Kendall.",
          "palavras": 1002,
          "minutos": 5,
          "secoes": 6
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-regressao-linear-pratico",
          "caminho": "analytics/python/transformando_dados_em_insights/Regressao_Linear_Pratico.ipynb",
          "formato": "notebook",
          "titulo": "Aula Prática: Regressão Linear Simples e Múltipla",
          "resumo": "Este notebook é uma continuação da aula teórica de regressão e traz prática completa sobre:",
          "palavras": 610,
          "minutos": 3,
          "secoes": 8
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-regressao-logistica",
          "caminho": "analytics/python/transformando_dados_em_insights/Regressao_Logistica.ipynb",
          "formato": "notebook",
          "titulo": "Regressão Logística: Prevendo Categorias",
          "resumo": "Aprender quando e como usar a regressão logística para prever categorias, especialmente em situações reais como churn de clientes, conversão de leads e respostas a campanhas.",
          "palavras": 947,
          "minutos": 5,
          "secoes": 12
        },
        {
          "apelido": "analytics-python-transformando-dados-em-insights-testes-estatisticos",
          "caminho": "analytics/python/transformando_dados_em_insights/Testes_Estatisticos.ipynb",
          "formato": "notebook",
          "titulo": "Testes estatísticos: t, ANOVA e Qui-quadrado",
          "resumo": "Eles nos ajudam a responder perguntas como:",
          "palavras": 1148,
          "minutos": 6,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-5-quartis",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_5_quartis.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.5 – O que são Quartis?",
          "resumo": "Nesta aula, você vai aprender o que são quartis, como usá-los na prática com Pandas e por que eles são úteis para análise de dados.",
          "palavras": 467,
          "minutos": 2,
          "secoes": 6
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-6-histogramas-boxplots",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_6_histogramas_boxplots.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.6 – Visualizando Variáveis com Histogramas e Boxplots",
          "resumo": "Vamos aprender com dois gráficos muito úteis:",
          "palavras": 593,
          "minutos": 3,
          "secoes": 4
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-7-scatterplot-heatmap",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_7_scatterplot_heatmap.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.7 – Visualizando Relações com Scatterplots e Heatmaps",
          "resumo": "Correlação é quando duas variáveis se movem juntas:",
          "palavras": 836,
          "minutos": 4,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-8-outliers",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_8_outliers.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.8 – Detectando e Tratando Outliers",
          "resumo": "⚠️ Nem todo outlier deve ser removido! Às vezes, ele é o dado mais importante.",
          "palavras": 770,
          "minutos": 4,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-9-valores-ausentes",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_9_valores_ausentes.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.9 – Lidando com Valores Ausentes",
          "resumo": "É comum! O importante é saber lidar com isso corretamente.",
          "palavras": 600,
          "minutos": 3,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-10-duplicatas",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_10_Duplicatas.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.10 Duplicatas",
          "resumo": "Duplicatas são registros que aparecem mais de uma vez em uma base de dados.",
          "palavras": 555,
          "minutos": 3,
          "secoes": 5
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-11-normalizacao-transformacoes",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_11_normalizacao_transformacoes.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.11 – Normalizando e Transformando Dados",
          "resumo": "Transforma os valores para uma escala entre 0 e 1.",
          "palavras": 961,
          "minutos": 5,
          "secoes": 6
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-12-encoding-categoricas",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_12_encoding_categoricas.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.12 – Lidando com Variáveis Categóricas (Encoding)",
          "resumo": "Modelos matemáticos e estatísticos só trabalham com números.",
          "palavras": 485,
          "minutos": 2,
          "secoes": 7
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-13-datas",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_13_datas.ipynb",
          "formato": "notebook",
          "titulo": "Aula 4.13 – Lidando com Datas no Pandas",
          "resumo": "📉 Problema: Datas às vezes aparecem como inteiros: 45023 (que seria uma data no Excel)",
          "palavras": 630,
          "minutos": 3,
          "secoes": 9
        },
        {
          "apelido": "analytics-python-tratando-os-dados-aula-4-14-exercicio",
          "caminho": "analytics/python/tratando_os_dados/Aula_4_14_exercicio.ipynb",
          "formato": "notebook",
          "titulo": "A loja vende mais no verão? ⛵",
          "resumo": "!Gráfico gerado no notebook",
          "palavras": 1420,
          "minutos": 7,
          "secoes": 0
        }
      ]
    },
    {
      "id": "orientacao-objetos",
      "numero": "04",
      "titulo": "Orientação a Objetos",
      "subtitulo": "Sete projetos em Java",
      "descricao": "Os quatro pilares aplicados em projetos que crescem em dificuldade: de uma calculadora com testes até uma arena de batalha Pokémon com estratégias, itens e matriz de efetividade.",
      "destaques": [
        "Abstração",
        "Encapsulamento",
        "Herança",
        "Polimorfismo",
        "Interfaces",
        "JUnit"
      ],
      "pastas": [
        "modulo/orientacao-objetos/",
        "module/OO/"
      ],
      "projetos": [
        {
          "nome": "1º projeto — Calculadora",
          "descricao": "Primeiro contato com classes, métodos e testes automatizados.",
          "caminho": "modulo/orientacao-objetos/primeiro_projeto/",
          "tecnologias": [
            "Java",
            "JUnit"
          ]
        },
        {
          "nome": "2º projeto — Batalha Ninja",
          "descricao": "Ninjas, jutsus e uma batalha por turnos para exercitar estado e regras.",
          "caminho": "modulo/orientacao-objetos/segundo_projeto/",
          "tecnologias": [
            "Java"
          ]
        },
        {
          "nome": "3º projeto — Clube de futebol",
          "descricao": "Jogadores por posição e negociação: herança e polimorfismo em um domínio real.",
          "caminho": "modulo/orientacao-objetos/terceiro_projeto/",
          "tecnologias": [
            "Java"
          ]
        },
        {
          "nome": "4º projeto — Nave e planetas",
          "descricao": "Recursos, prioridades e enums governando uma missão espacial.",
          "caminho": "modulo/orientacao-objetos/quarto_projeto/",
          "tecnologias": [
            "Java",
            "enum"
          ]
        },
        {
          "nome": "5º projeto — Veículos militares",
          "descricao": "Classe abstrata e interfaces de habilitação decidindo quem pode pilotar o quê.",
          "caminho": "modulo/orientacao-objetos/quinto_projeto/",
          "tecnologias": [
            "Java",
            "BigDecimal"
          ]
        },
        {
          "nome": "6º projeto — Dicionário bidirecional",
          "descricao": "Dois mapas, exceção própria e encapsulamento levado a sério.",
          "caminho": "modulo/orientacao-objetos/sexto_projeto/",
          "tecnologias": [
            "Java",
            "Map"
          ]
        },
        {
          "nome": "7º projeto — Arena Pokémon",
          "descricao": "O maior deles: tipos, movimentos, itens, sorteio injetável e testes por toda parte.",
          "caminho": "modulo/orientacao-objetos/setimo_projeto/",
          "tecnologias": [
            "Java",
            "JUnit",
            "Strategy"
          ]
        }
      ],
      "trechos": [
        {
          "titulo": "Pokemon — a classe base da arena",
          "nota": "Atributos privados, vida com limites e a aleatoriedade injetada para poder testar.",
          "linguagem": "java",
          "arquivo": "modulo/orientacao-objetos/setimo_projeto/main/java/batalha/Pokemon.java",
          "referencia": "linhas 18–45",
          "codigo": "public abstract class Pokemon {\n\n    private final String nome;\n    private final Tipo tipo;\n    private final int pontosDeSaudeIniciais; // vida máxima, nunca muda\n    private int pontosDeSaudeAtuais;         // vida atual, varia durante a batalha\n    private int ataque;\n    private int defesa;\n    private int ataqueEspecial;\n    private int defesaEspecial;\n    private final int velocidade;\n    private final List<Movimento> movimentos;\n    private Sorteador sorteador; // fonte de aleatoriedade para o acerto crítico\n\n    // Construtor \"de produção\": usado pelos Pokémon concretos (Charmander,\n    // Squirtle, etc.) quando ninguém precisa controlar a aleatoriedade —\n    // nesse caso, cria um sorteador aleatório de verdade por baixo dos panos.\n    //\n    // Repare que os 6 atributos numéricos (vida, ataque, defesa, ataque\n    // especial, defesa especial, velocidade) vêm agrupados em um único\n    // objeto Atributos, em vez de 6 parâmetros soltos — isso é o que\n    // mantém este construtor com poucos parâmetros (regra de qualidade\n    // de código: construtores/métodos não devem ter parâmetros demais).\n    protected Pokemon(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos) {\n        this(nome, tipo, atributos, movimentos, new SorteadorAleatorio());\n    }\n\n    // Construtor \"testável\": permite injetar um Sorteador controlado"
        },
        {
          "titulo": "Veículo — classe abstrata",
          "nota": "O que todo veículo tem em comum fica aqui; o que muda vira método abstrato.",
          "linguagem": "java",
          "arquivo": "modulo/orientacao-objetos/quinto_projeto/Veiculo.java",
          "referencia": "linhas 5–28",
          "codigo": "/**\n * Classe base para todos os veículos da missão.\n * Todo veículo tem um piloto, uma tripulação, um consumo (km por litro)\n * e um preço do litro do combustível.\n */\npublic abstract class Veiculo {\n\n    protected Militar piloto;\n    protected List<Militar> tripulacao;\n    protected double quilometragemPorLitro;\n    protected BigDecimal precoPorLitro;\n\n    protected Veiculo(Militar piloto, List<Militar> tripulacao, double quilometragemPorLitro,\n                       BigDecimal precoPorLitro) {\n        this.piloto = piloto;\n        this.tripulacao = tripulacao;\n        this.quilometragemPorLitro = quilometragemPorLitro;\n        this.precoPorLitro = precoPorLitro;\n    }\n\n    /**\n     * Valida se a tripulação (piloto + tripulantes) atende às regras do veículo.\n     */\n    public abstract boolean tripulacaoValida();"
        },
        {
          "titulo": "Dicionário — encapsulamento na prática",
          "nota": "Dois mapas privados, dois métodos públicos: o resto é detalhe de implementação.",
          "linguagem": "java",
          "arquivo": "modulo/orientacao-objetos/sexto_projeto/Dicionario.java",
          "referencia": "linhas 25–45",
          "codigo": "// Mapa usado quando a operação é feita com TipoDicionario.INGLES.\n// Chave = palavra cadastrada (sempre em minúsculas), Valor = tradução.\n// Guardamos a chave em minúsculas para permitir busca \"case insensitive\"\n// (ex.: \"Carro\", \"CARRO\" e \"carro\" devem ser tratados como a mesma chave).\nprivate final Map<String, String> dicionarioIngles;\n\n// Mesma ideia do mapa acima, mas para quando a operação usa\n// TipoDicionario.PORTUGUES.\nprivate final Map<String, String> dicionarioPortugues;\n\n/**\n * Construtor: cria os dois mapas vazios.\n * Usamos HashMap por ser a implementação de Map mais simples e eficiente\n * para busca por chave (O(1) em média), que é exatamente a operação mais\n * usada aqui: \"dada uma palavra, encontre sua tradução\".\n * A ordem de inserção não importa para este problema, então não há\n * necessidade de um LinkedHashMap ou TreeMap.\n */\npublic Dicionario() {\n    this.dicionarioIngles = new HashMap<>();"
        },
        {
          "titulo": "Interfaces — implementando um contrato",
          "nota": "Exemplo da aula: um celular que também é câmera.",
          "linguagem": "java",
          "arquivo": "modulo/orientacao-objetos/aula17-interfaces.md",
          "referencia": "bloco 4",
          "codigo": "public class Nokia6101 extends Celular implements Camera {\n    private boolean cameraAtiva;\n\n    public Nokia6101(String nome) {\n        super(nome);\n    }\n\n    public void ativarCamera() {\n        cameraAtiva = true;\n    }\n\n    public void desativarCamera() {\n        cameraAtiva = false;\n    }\n\n    public void capturarFoto() {\n        if (cameraAtiva) {\n            this.nivelBateria -= CUSTO_ENERGIA_FOTO;\n        }\n    }\n}"
        }
      ],
      "materiais": [
        {
          "apelido": "modulo-orientacao-objetos-oo",
          "caminho": "modulo/orientacao-objetos/OO.md",
          "formato": "markdown",
          "titulo": "Aula 02 - Variáveis e Tipos Primitivos",
          "resumo": "`Tipos Primitivos em Java",
          "palavras": 8376,
          "minutos": 42,
          "secoes": 27
        },
        {
          "apelido": "modulo-orientacao-objetos-resumo",
          "caminho": "modulo/orientacao-objetos/resumo.md",
          "formato": "markdown",
          "titulo": "Resumo Java e Orientação a Objetos — Respostas Diretas",
          "resumo": "Guia de consulta rápida do módulo. Cada tópico responde três perguntas: O que é, Como usa, Por que usa.",
          "palavras": 10885,
          "minutos": 54,
          "secoes": 43
        },
        {
          "apelido": "claude-resumos-modulo-oo-by-claude",
          "caminho": "Claude/resumos/modulo/OO-by-claude.md",
          "formato": "markdown",
          "titulo": "Base de Estudos — Java (Aula 01 a Aula 20)",
          "resumo": "Comentários não são executados; servem para explicar o código para humanos. // comenta até o fim da linha; / ... / comenta um bloco inteiro, mesmo em várias linhas.",
          "palavras": 5521,
          "minutos": 28,
          "secoes": 22
        },
        {
          "apelido": "modulo-orientacao-objetos-aula1",
          "caminho": "modulo/orientacao-objetos/aula1.md",
          "formato": "markdown",
          "titulo": "Aula1",
          "resumo": "",
          "palavras": 19,
          "minutos": 1,
          "secoes": 0
        },
        {
          "apelido": "modulo-orientacao-objetos-aula2-variaveis",
          "caminho": "modulo/orientacao-objetos/aula2-variaveis.md",
          "formato": "markdown",
          "titulo": "Aula 02 - Variáveis e Tipos Primitivos",
          "resumo": "`Tipos Primitivos em Java",
          "palavras": 257,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula3-operadores",
          "caminho": "modulo/orientacao-objetos/aula3-operadores.md",
          "formato": "markdown",
          "titulo": "Aula 03 - Operadores Aritméticos",
          "resumo": "Convenções de Nomenclatura",
          "palavras": 329,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula4-operadores-testes",
          "caminho": "modulo/orientacao-objetos/aula4-operadores-testes.md",
          "formato": "markdown",
          "titulo": "Aula 04 - Operadores Aritméticos",
          "resumo": "Estrutura do teste unitário",
          "palavras": 396,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula5-operadores-logicos",
          "caminho": "modulo/orientacao-objetos/aula5-operadores-logicos.md",
          "formato": "markdown",
          "titulo": "Aula 05 - Operadores Lógicos com Testes Unitários",
          "resumo": "Revisão de Variáveis Booleanas",
          "palavras": 553,
          "minutos": 3,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula6-operadores-relacionais",
          "caminho": "modulo/orientacao-objetos/aula6-operadores-relacionais.md",
          "formato": "markdown",
          "titulo": "Aula 06 - Operadores Relacionais com Testes Unitários",
          "resumo": "O que são Operadores Relacionais?",
          "palavras": 283,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula7-paradigma-pilares",
          "caminho": "modulo/orientacao-objetos/aula7-paradigma-pilares.md",
          "formato": "markdown",
          "titulo": "Aula 07 - Paradigma e Pilares de OO",
          "resumo": "No contexto da programação, o paradigma de orientação a objetos foi definido por Alan Kay como o desenvolvimento de sistemas que funcionam como seres vivos. Cada objeto é uma un…",
          "palavras": 345,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula8-pilar-abstracao",
          "caminho": "modulo/orientacao-objetos/aula8-pilar-abstracao.md",
          "formato": "markdown",
          "titulo": "Aula 08 - Pilar de Abstração",
          "resumo": "A abstração é a capacidade de simplificar a complexidade de um problema, focando nos aspectos mais relevantes. Cada observador pode perceber a abstração de maneira diferente, co…",
          "palavras": 476,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula9-pilar-encapsulamento",
          "caminho": "modulo/orientacao-objetos/aula9-pilar-encapsulamento.md",
          "formato": "markdown",
          "titulo": "Aula 09 - Pilar de Encapsulamento, Condicionais e Construtor",
          "resumo": "## Aula 09 - Pilar de Encapsulamento, Condicionais e Construtor",
          "palavras": 966,
          "minutos": 5,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula10-pilar-heranca",
          "caminho": "modulo/orientacao-objetos/aula10-pilar-heranca.md",
          "formato": "markdown",
          "titulo": "Aula 10 - Pilar de Herança e Atributo de Composição",
          "resumo": "Antes de começarmos, vamos revisar rapidamente nosso projeto atual:",
          "palavras": 413,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula11-polimorfismo",
          "caminho": "modulo/orientacao-objetos/aula11-polimorfismo.md",
          "formato": "markdown",
          "titulo": "Aula 11 - Polimorfismo",
          "resumo": "Na aula anterior, discutimos herança, onde a classe Funcionário herda da classe Pessoa, e as classes Gerente e Vendedor herdam de Funcionário. Essa estrutura permite que Gerente…",
          "palavras": 269,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula12-array",
          "caminho": "modulo/orientacao-objetos/aula12-array.md",
          "formato": "markdown",
          "titulo": "Aula 12 - Array e Debug",
          "resumo": "Um Array é uma estrutura de dados que permite armazenar múltiplos valores do mesmo tipo em uma única variável. As principais características dos Arrays são:",
          "palavras": 463,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula13-laco-for",
          "caminho": "modulo/orientacao-objetos/aula13-laco-for.md",
          "formato": "markdown",
          "titulo": "Aula 13 - Laço For e Debug",
          "resumo": "Um laço for é uma estrutura de repetição que permite executar um bloco de código várias vezes, enquanto uma condição for verdadeira. Ele é composto por três partes principais:",
          "palavras": 361,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula14-laco-while",
          "caminho": "modulo/orientacao-objetos/aula14-laco-while.md",
          "formato": "markdown",
          "titulo": "Aula 14 - Laço while e Debug",
          "resumo": "O laço WHILE pode ser utilizado de forma semelhante ao FOR, mas possui uma estrutura diferente. Vamos ver um exemplo de um WHILE determinado:",
          "palavras": 292,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula15-lista",
          "caminho": "modulo/orientacao-objetos/aula15-lista.md",
          "formato": "markdown",
          "titulo": "Aula 15 - Listas e Debug",
          "resumo": "Para começar, vamos criar uma lista de strings. Em Java, utilizamos a classe ArrayList para isso:",
          "palavras": 258,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula16-map",
          "caminho": "modulo/orientacao-objetos/aula16-map.md",
          "formato": "markdown",
          "titulo": "Aula 16 - Map e Debug",
          "resumo": "Um mapa é uma estrutura de dados que associa chaves a valores. Em Java, a interface Map e suas implementações, como HashMap, são amplamente utilizadas para armazenar pares chave…",
          "palavras": 485,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula17-interfaces",
          "caminho": "modulo/orientacao-objetos/aula17-interfaces.md",
          "formato": "markdown",
          "titulo": "Aula 17 - Interfaces",
          "resumo": "Interfaces em Java são contratos que definem um conjunto de métodos que uma classe deve implementar. Elas permitem a abstração e a implementação de funcionalidades específicas s…",
          "palavras": 563,
          "minutos": 3,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula18-classe-abstrata",
          "caminho": "modulo/orientacao-objetos/aula18-classe-abstrata.md",
          "formato": "markdown",
          "titulo": "Aula 18 - Classe Abstrata e Método Abstrato",
          "resumo": "Uma classe abstrata é uma classe que não pode ser instanciada diretamente. Ela serve como um modelo para outras classes, que herdarão suas características e comportamentos. No e…",
          "palavras": 307,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula19-enum",
          "caminho": "modulo/orientacao-objetos/aula19-enum.md",
          "formato": "markdown",
          "titulo": "Aula 19 - Enum",
          "resumo": "Enum, ou enumerador, é uma estrutura de dados que permite definir um conjunto fixo de constantes. Em Java, isso é útil para representar tipos específicos de objetos, como tipos…",
          "palavras": 351,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-aula20-exceptions",
          "caminho": "modulo/orientacao-objetos/aula20-exceptions.md",
          "formato": "markdown",
          "titulo": "Aula 20 - Exceptions",
          "resumo": "Exceções são erros que ocorrem durante a execução de um programa. Em Java, esses erros são tratados como exceções, e o tratamento adequado é essencial para evitar o encerramento…",
          "palavras": 367,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-criando-projeto",
          "caminho": "modulo/orientacao-objetos/criando-projeto.md",
          "formato": "markdown",
          "titulo": "Aula de Projeto",
          "resumo": "Ao comparar um projeto Maven com um projeto convencional, você notará algumas diferenças:",
          "palavras": 225,
          "minutos": 1,
          "secoes": 2
        },
        {
          "apelido": "modulo-orientacao-objetos-primeiro-projeto-primeiro-projeto",
          "caminho": "modulo/orientacao-objetos/primeiro_projeto/primeiro-projeto.md",
          "formato": "markdown",
          "titulo": "Primeiro Projeto",
          "resumo": "Como exercício para a aula de hoje deve ser implementado uma calculadora. Todas as operações pedidas devem receber dois números e retornar o resultado da operação. As operações…",
          "palavras": 224,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-quarto-projeto-quarto-projeto",
          "caminho": "modulo/orientacao-objetos/quarto_projeto/quarto-projeto.md",
          "formato": "markdown",
          "titulo": "Projeto - Exploração Espacial",
          "resumo": "Devido a eventos trágicos ocorridos no planeta Terra a raça humana se deparou com uma escacez de recursos naturais em seu habitat de origem e se viu obrigada a explorar outros p…",
          "palavras": 1764,
          "minutos": 9,
          "secoes": 2
        },
        {
          "apelido": "modulo-orientacao-objetos-quinto-projeto-quinto-projeto",
          "caminho": "modulo/orientacao-objetos/quinto_projeto/quinto-projeto.md",
          "formato": "markdown",
          "titulo": "Projeto - Army Manager",
          "resumo": "Com os constates conflitos na Síria, os terroristas do estado islamico, a disputa de territorio entre Japão e China pelas ilhas Senkaku/Diaoyu e a crise na Ucrânia, temos motivo…",
          "palavras": 693,
          "minutos": 3,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-segundo-projeto-segundo-projeto",
          "caminho": "modulo/orientacao-objetos/segundo_projeto/segundo_projeto.md",
          "formato": "markdown",
          "titulo": "Segundo Projeto - Naruto - Batalha Ninja",
          "resumo": "Neste exercício, vamos modelar e simular uma batalha entre dois nijas. Leia atentamente as regras e transforme tudo o que está sendo solicitado em classes Java respeitando os pr…",
          "palavras": 697,
          "minutos": 3,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-setimo-projeto-setimo-projeto",
          "caminho": "modulo/orientacao-objetos/setimo_projeto/setimo-projeto.md",
          "formato": "markdown",
          "titulo": "Projeto - Batalha Pokémon",
          "resumo": "Pokémon é uma das franquias de entretenimento mais populares do mundo, criada pela Nintendo, Game Freak e Creatures em 1996. O primeiro jogo foi originalmente lançado para o Gam…",
          "palavras": 2383,
          "minutos": 12,
          "secoes": 5
        },
        {
          "apelido": "modulo-orientacao-objetos-sexto-projeto-sexto-projeto",
          "caminho": "modulo/orientacao-objetos/sexto_projeto/sexto-projeto.md",
          "formato": "markdown",
          "titulo": "Projeto - Dicionário",
          "resumo": "Neste exercício vamos modelar um dicionário que armazena palavras em Português e sua respectiva tradução para o Inglês, bem como palavras do Inglês e sua equivalente em Português.",
          "palavras": 380,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-orientacao-objetos-terceiro-projeto-terceiro-projeto",
          "caminho": "modulo/orientacao-objetos/terceiro_projeto/terceiro-projeto.md",
          "formato": "markdown",
          "titulo": "Projeto - Mercado da Bola",
          "resumo": "Modele uma solução na qual as principais classes são Jogador e Clube. O detalhamento de cada uma delas está específicado ao longo desta seção.",
          "palavras": 960,
          "minutos": 5,
          "secoes": 1
        }
      ]
    },
    {
      "id": "banco-de-dados",
      "numero": "05",
      "titulo": "Banco de Dados",
      "subtitulo": "SQL, joins e uma investigação",
      "descricao": "Modelagem, consultas e relacionamentos em SQL — terminando em uma tarefa final que usa consultas para descobrir quem roubou uma carga de vinho.",
      "destaques": [
        "SELECT",
        "JOIN",
        "GROUP BY",
        "Subqueries",
        "Transações"
      ],
      "pastas": [
        "modulo/banco_dados/",
        "module/database/"
      ],
      "projetos": [
        {
          "nome": "Tarefa final — o roubo do vinho",
          "descricao": "Uma investigação inteira conduzida por consultas SQL, com a explicação de cada passo.",
          "caminho": "modulo/banco_dados/tarefa_final/tarefa-final-SQL.md",
          "tecnologias": [
            "PostgreSQL",
            "Postbird"
          ]
        },
        {
          "nome": "SQLite no Google Colab",
          "descricao": "Banco relacional dentro do notebook: criação, queries e JOINs.",
          "caminho": "analytics/python/coletando_os_dados/",
          "tecnologias": [
            "SQLite",
            "Python"
          ]
        }
      ],
      "trechos": [
        {
          "titulo": "Quem mais comprou vinho",
          "nota": "A consulta que expôs a receptadora: agrupamento, HAVING e um recorte de 6 meses.",
          "linguagem": "sql",
          "arquivo": "modulo/banco_dados/tarefa_final/tarefa-final-SQL.md",
          "referencia": "bloco 1",
          "codigo": "SELECT\n  pessoa_id,\n  nome_pessoa,\n  tipo_pessoa,                       -- F = pessoa física, J = pessoa jurídica (empresa)\n  COUNT(*)         AS qtd_compras,\n  SUM(qtde)        AS total_garrafas,\n  SUM(valor_item)  AS total_gasto\nFROM investigacao_compra\nWHERE data_compra >= DATE '2024-11-18' - INTERVAL '6 months'   -- 6 meses antes do crime\nGROUP BY pessoa_id, nome_pessoa, tipo_pessoa\nHAVING COUNT(*) > 1                                            -- mais de 1 compra\nORDER BY total_gasto DESC;"
        },
        {
          "titulo": "IN versus EXISTS",
          "nota": "Subquery aninhada: EXISTS para quando basta saber que existe pelo menos uma linha.",
          "linguagem": "sql",
          "arquivo": "modulo/banco_dados/subqueries.md",
          "referencia": "bloco 3",
          "codigo": "SELECT p.id\nFROM pessoa p\nWHERE EXISTS (\n    SELECT 1\n    FROM proprietario_imovel pi\n    WHERE pi.proprietario_id = p.id\n    AND pi.imovel_id IN (\n        SELECT imovel_id\n        FROM imoveis\n        WHERE cidade = 'Valíria' AND tipo IN ('comercial', 'residencial')\n    )\n);"
        },
        {
          "titulo": "Funções de grupo",
          "nota": "Agregação com GROUP BY — a base de qualquer relatório.",
          "linguagem": "sql",
          "arquivo": "modulo/banco_dados/funcao-grupo.md",
          "referencia": "bloco 5",
          "codigo": "SELECT ramo_atuacao, SUM(faturamento)\nFROM EMPRESA\nGROUP BY ramo_atuacao;"
        }
      ],
      "materiais": [
        {
          "apelido": "modulo-banco-dados-introducao",
          "caminho": "modulo/banco_dados/introducao.md",
          "formato": "markdown",
          "titulo": "Introdução — SQL e Bancos de Dados",
          "resumo": "A competência em SQL é essencial para praticamente todos os papéis que lidam com dados, porque é a linguagem usada para consultar e manipular dados armazenados em bancos de dado…",
          "palavras": 412,
          "minutos": 2,
          "secoes": 4
        },
        {
          "apelido": "modulo-banco-dados-resumo",
          "caminho": "modulo/banco_dados/resumo.md",
          "formato": "markdown",
          "titulo": "Resumo Banco de Dados / SQL — Respostas Diretas",
          "resumo": "Guia de consulta rápida. Cada tópico responde três perguntas: O que é, Como usa, Por que usa.",
          "palavras": 5941,
          "minutos": 30,
          "secoes": 27
        },
        {
          "apelido": "modulo-banco-dados-ambiente-trabalho",
          "caminho": "modulo/banco_dados/ambiente-trabalho.md",
          "formato": "markdown",
          "titulo": "Aula 2 — Ambiente de Trabalho com PostgreSQL e PgAdmin",
          "resumo": "Com o ambiente configurado (ver ambiente), acesse o PgAdmin em http://localhost:5050/browser. Ali você vê a estrutura do servidor e gerencia suas bases de dados.",
          "palavras": 414,
          "minutos": 2,
          "secoes": 6
        },
        {
          "apelido": "modulo-banco-dados-ambiente",
          "caminho": "modulo/banco_dados/ambiente.md",
          "formato": "markdown",
          "titulo": "Aula 1 — Configuração do Ambiente (Docker, Postgres e PgAdmin)",
          "resumo": "O Docker é uma ferramenta que gerencia containers — ambientes isolados onde cada aplicação roda de forma independente do sistema. Isso facilita instalar e gerenciar serviços com…",
          "palavras": 528,
          "minutos": 3,
          "secoes": 6
        },
        {
          "apelido": "modulo-banco-dados-base",
          "caminho": "modulo/banco_dados/base.md",
          "formato": "markdown",
          "titulo": "Aula 3 — Conhecendo as Bases de Dados",
          "resumo": "A base Montergio é fictícia e serve para demonstrar os conceitos durante as aulas. Ela contém várias tabelas que representam informações do mundo real. Duas se destacam:",
          "palavras": 445,
          "minutos": 2,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-caso",
          "caminho": "modulo/banco_dados/caso.md",
          "formato": "markdown",
          "titulo": "Caso Prático — Resolvendo uma Investigação",
          "resumo": "Vamos começar identificando pessoas com idade entre 17 e 20 anos. Para isso, utilizamos a seguinte instrução SQL:",
          "palavras": 375,
          "minutos": 2,
          "secoes": 6
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-1",
          "caminho": "modulo/banco_dados/exercicios/exercicio-1.md",
          "formato": "markdown",
          "titulo": "Exercício 1 — Nomes e telefones dos clientes",
          "resumo": "Escreva uma consulta que retorne os nomes e telefones de todos os clientes cadastrados. Atenção:",
          "palavras": 135,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-2",
          "caminho": "modulo/banco_dados/exercicios/exercicio-2.md",
          "formato": "markdown",
          "titulo": "Exercício 2 — Produtos criados a partir de 2020",
          "resumo": "Precisamos identificar os produtos mais novos do catálogo. Selecione todos os produtos criados a partir do ano de 2020 (inclusive). Atenção:",
          "palavras": 187,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-3",
          "caminho": "modulo/banco_dados/exercicios/exercicio-3.md",
          "formato": "markdown",
          "titulo": "Exercício 3 — Preços com valor de venda acima de 100",
          "resumo": "Exiba todos os registros de preços em que o valor de venda do produto seja maior que 100. Atenção:",
          "palavras": 169,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-4",
          "caminho": "modulo/banco_dados/exercicios/exercicio-4.md",
          "formato": "markdown",
          "titulo": "Exercício 4 — Quantidade de marcas distintas",
          "resumo": "Precisamos saber a variedade do nosso catálogo. Escreva uma consulta que retorne a quantidade de marcas diferentes cadastradas na base, utilizando a tabela produto. Atenção:",
          "palavras": 137,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-5",
          "caminho": "modulo/banco_dados/exercicios/exercicio-5.md",
          "formato": "markdown",
          "titulo": "Exercício 5 — Total de produtos por ano de criação",
          "resumo": "A diretoria quer entender o volume de lançamentos. Mostre o total de produtos cadastrados agrupados por ano de criação. Atenção:",
          "palavras": 205,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-6",
          "caminho": "modulo/banco_dados/exercicios/exercicio-6.md",
          "formato": "markdown",
          "titulo": "Exercício 6 — Maior e menor valor de venda",
          "resumo": "Para entender a variação do nosso portfólio, descubra qual é o maior e o menor valor de venda já cadastrado no sistema. Atenção:",
          "palavras": 139,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-7",
          "caminho": "modulo/banco_dados/exercicios/exercicio-7.md",
          "formato": "markdown",
          "titulo": "Exercício 7 — Criando a tabela categoria",
          "resumo": "Precisamos criar uma nova classificação para nossos produtos. Escreva o comando para criar a tabela categoria com as seguintes colunas e regras:",
          "palavras": 161,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-8",
          "caminho": "modulo/banco_dados/exercicios/exercicio-8.md",
          "formato": "markdown",
          "titulo": "Exercício 8 — Adicionando uma coluna à tabela cliente",
          "resumo": "A equipe de vendas solicitou um novo campo para anotar detalhes específicos sobre os clientes. Altere a tabela cliente adicionando uma nova coluna chamada observacao. Atenção:",
          "palavras": 163,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-9",
          "caminho": "modulo/banco_dados/exercicios/exercicio-9.md",
          "formato": "markdown",
          "titulo": "Exercício 9 — Chave estrangeira entre produto e categoria",
          "resumo": "Como cada exercício do nosso sistema roda em um ambiente isolado, a tabela categoria que você criou anteriormente não existe mais nesta sessão. Para este exercício, você precisa…",
          "palavras": 235,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-10",
          "caminho": "modulo/banco_dados/exercicios/exercicio-10.md",
          "formato": "markdown",
          "titulo": "Exercício 10 — Produtos da linha \"Feminina\"",
          "resumo": "Vamos descobrir quais produtos pertencem a uma linha específica. Exiba todos os produtos da linha \"Feminina\". Atenção:",
          "palavras": 227,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-11",
          "caminho": "modulo/banco_dados/exercicios/exercicio-11.md",
          "formato": "markdown",
          "titulo": "Exercício 11 — Nome do produto, cor e linha",
          "resumo": "Agora vamos buscar descrições em múltiplas tabelas. Liste o nome do produto junto com o nome da sua cor e o nome da sua linha. Atenção:",
          "palavras": 223,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-12",
          "caminho": "modulo/banco_dados/exercicios/exercicio-12.md",
          "formato": "markdown",
          "titulo": "Exercício 12 — Quantidade de cidades por estado",
          "resumo": "Nem sempre temos todas as relações preenchidas, e o LEFT JOIN é perfeito para descobrirmos isso. Liste os nomes dos estados e quantas cidades estão registradas em cada um. Atenção:",
          "palavras": 253,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-13",
          "caminho": "modulo/banco_dados/exercicios/exercicio-13.md",
          "formato": "markdown",
          "titulo": "Exercício 13 — Preços acima da média de venda",
          "resumo": "Vamos usar uma subquery para calcular um valor dinâmico. Exiba os registros de preços em que o valor de venda seja maior que a média geral de todos os valores de venda cadastrad…",
          "palavras": 243,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-14",
          "caminho": "modulo/banco_dados/exercicios/exercicio-14.md",
          "formato": "markdown",
          "titulo": "Exercício 14 — Produtos que já foram vendidos",
          "resumo": "Existem produtos cadastrados que nunca foram vendidos. Sua missão é listar os id e nomes apenas dos produtos que já tiveram pelo menos um item vendido. Atenção:",
          "palavras": 174,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-exercicios-exercicio-15",
          "caminho": "modulo/banco_dados/exercicios/exercicio-15.md",
          "formato": "markdown",
          "titulo": "Exercício 15 — Estados sem cidades cadastradas",
          "resumo": "Agora vamos usar uma subquery com NOT IN em uma situação mais controlada. Liste os estados que não possuem nenhuma cidade cadastrada. Atenção:",
          "palavras": 214,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-funcao-grupo",
          "caminho": "modulo/banco_dados/funcao-grupo.md",
          "formato": "markdown",
          "titulo": "Aula 4 — Funções de Grupo (Agregação)",
          "resumo": "As funções de grupo (ou de agregação) realizam um cálculo sobre um conjunto de linhas e devolvem um único valor. As mais comuns são COUNT (contar), MIN (menor), MAX (maior) e SU…",
          "palavras": 404,
          "minutos": 2,
          "secoes": 7
        },
        {
          "apelido": "modulo-banco-dados-importacao-base",
          "caminho": "modulo/banco_dados/importacao-base.md",
          "formato": "markdown",
          "titulo": "Importação da Base — Consultas com SELECT",
          "resumo": "O comando SELECT é fundamental para a consulta de dados. Sua estrutura básica é a seguinte:",
          "palavras": 252,
          "minutos": 1,
          "secoes": 6
        },
        {
          "apelido": "modulo-banco-dados-recursos-sql",
          "caminho": "modulo/banco_dados/recursos-SQL.md",
          "formato": "markdown",
          "titulo": "Recursos SQL",
          "resumo": "Para descobrir quais tipos de imóveis existem em uma tabela, podemos realizar uma consulta simples:",
          "palavras": 229,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-banco-dados-relacionamento-join",
          "caminho": "modulo/banco_dados/relacionamento-join.md",
          "formato": "markdown",
          "titulo": "Relacionamentos (JOINs)",
          "resumo": "Os relacionamentos, ou joins, permitem relacionar informações de diferentes tabelas em um banco de dados. O comando SELECT é utilizado para projetar os resultados. Os principais…",
          "palavras": 351,
          "minutos": 2,
          "secoes": 6
        },
        {
          "apelido": "modulo-banco-dados-subqueries",
          "caminho": "modulo/banco_dados/subqueries.md",
          "formato": "markdown",
          "titulo": "Subqueries (Subconsultas)",
          "resumo": "Para exemplificar, imagine que você deseja consultar todos os imóveis de uma cidade específica, como Valíria, e filtrar por tipos de imóveis, como comercial e residencial. Em ve…",
          "palavras": 440,
          "minutos": 2,
          "secoes": 6
        },
        {
          "apelido": "modulo-banco-dados-tarefa-final-investigacao-explicada",
          "caminho": "modulo/banco_dados/tarefa_final/investigacao-explicada.md",
          "formato": "markdown",
          "titulo": "Investigação — Roubo da carga de vinhos (Montérgio)",
          "resumo": "Este documento descreve a linha de raciocínio, o SQL utilizado e a conclusão (lista de suspeitos em lista-suspeitos.csv).",
          "palavras": 2401,
          "minutos": 12,
          "secoes": 8
        },
        {
          "apelido": "modulo-banco-dados-tarefa-final-tarefa-final-sql",
          "caminho": "modulo/banco_dados/tarefa_final/tarefa-final-SQL.md",
          "formato": "markdown",
          "titulo": "Tarefa Final — Consultas SQL",
          "resumo": "Todos que realizaram mais de 1 compra nos últimos 6 meses — tabela investigacao_compra.",
          "palavras": 675,
          "minutos": 3,
          "secoes": 5
        },
        {
          "apelido": "modulo-banco-dados-tarefa-final-tarefa-final",
          "caminho": "modulo/banco_dados/tarefa_final/tarefa-final.md",
          "formato": "markdown",
          "titulo": "Tarefa final",
          "resumo": "Tarefa final",
          "palavras": 1367,
          "minutos": 7,
          "secoes": 0
        },
        {
          "apelido": "modulo-banco-dados-transacao",
          "caminho": "modulo/banco_dados/transacao.md",
          "formato": "markdown",
          "titulo": "Transações em Banco de Dados",
          "resumo": "Manipulação de dados refere-se a comandos que alteram informações nas tabelas, incluindo:",
          "palavras": 425,
          "minutos": 2,
          "secoes": 7
        }
      ]
    },
    {
      "id": "javascript",
      "numero": "06",
      "titulo": "JavaScript",
      "subtitulo": "Cinco projetos testados",
      "descricao": "Funções, arrays, objetos, classes, módulos e consumo de API — sempre com testes. Cada projeto isola um assunto novo e reaproveita o anterior.",
      "destaques": [
        "Arrays",
        "Programação funcional",
        "Classes",
        "Módulos",
        "Jest",
        "API"
      ],
      "pastas": [
        "modulo/javascript/",
        "modulo/javascript/projetos/"
      ],
      "projetos": [
        {
          "nome": "Calculadora",
          "descricao": "Uma função que acumula operações sobre uma lista de valores, com o caso inválido tratado.",
          "caminho": "modulo/javascript/projetos/calculadora/",
          "tecnologias": [
            "JavaScript",
            "Jest"
          ]
        },
        {
          "nome": "Super Array",
          "descricao": "Reimplementação de push, pop, forEach, map e filter sem usar nenhum método nativo.",
          "caminho": "modulo/javascript/projetos/super_array/",
          "tecnologias": [
            "JavaScript",
            "Classes"
          ]
        },
        {
          "nome": "Films Array",
          "descricao": "Filtros e buscas sobre um catálogo de séries usando filter, map, some e reduce.",
          "caminho": "modulo/javascript/projetos/films_array/",
          "tecnologias": [
            "JavaScript",
            "API"
          ]
        },
        {
          "nome": "Poke",
          "descricao": "Pokémon imutáveis: subir de level e evoluir sempre devolvendo um objeto novo.",
          "caminho": "modulo/javascript/projetos/poke/",
          "tecnologias": [
            "JavaScript",
            "Imutabilidade"
          ]
        },
        {
          "nome": "Corrida Maluca",
          "descricao": "Projeto final: domínio separado da API, rodadas puras e narração da corrida.",
          "caminho": "modulo/javascript/projetos/corrida_maluca/",
          "tecnologias": [
            "JavaScript",
            "Jest",
            "HTTP"
          ]
        }
      ],
      "trechos": [
        {
          "titulo": "Super Array — push e pop na mão",
          "nota": "Sem método nativo: só índice e length, como a linguagem faz por baixo.",
          "linguagem": "javascript",
          "arquivo": "modulo/javascript/projetos/super_array/src/super-array.js",
          "referencia": "linhas 1–37",
          "codigo": "/**\n * SuperArray\n *\n * Estrutura de dados que reimplementa, do zero, alguns métodos de array.\n * Nenhum método nativo de Array é utilizado: apenas laços, acesso por índice\n * e a propriedade `length`. Os métodos mais complexos reaproveitam os mais\n * simples (map e filter usam o forEach, por exemplo).\n */\nexport default class SuperArray {\n  constructor(itens = []) {\n    this.itens = itens;\n  }\n\n  /**\n   * Adiciona um item novo ao final do SuperArray.\n   * @param {*} item Item a ser adicionado no array.\n   * @returns {void}\n   */\n  push(item) {\n    this.itens[this.itens.length] = item;\n  }\n\n  /**\n   * Remove e devolve o último item do SuperArray.\n   * @returns {*} O item removido, ou undefined se o array estiver vazio.\n   */\n  pop() {\n    if (this.itens.length === 0) {\n      return undefined;\n    }\n\n    const ultimo = this.itens[this.itens.length - 1];\n    this.itens.length = this.itens.length - 1;\n\n    return ultimo;\n  }"
        },
        {
          "titulo": "Poke — evoluir sem mutar",
          "nota": "Cada operação devolve um objeto novo; a lista original nunca é tocada.",
          "linguagem": "javascript",
          "arquivo": "modulo/javascript/projetos/poke/src/pokemon.js",
          "referencia": "linhas 11–40",
          "codigo": "/**\n * Cria uma instância de pokemon a partir da lista.\n * A instância nasce no levelInicial e é um objeto novo,\n * então mexer nela nunca altera a lista original.\n */\nexport function criarPokemon(id) {\n  const base = buscarPokemonPorId(id);\n\n  if (base === null) {\n    return null;\n  }\n\n  return {\n    id: base.id,\n    nome: base.nome,\n    poderAtaque: base.poderAtaque,\n    level: base.levelInicial,\n    evolucao: base.evolucao,\n  };\n}\n\n/**\n * Devolve um novo pokemon com 1 level a mais (o original fica intacto).\n */\nexport function subirLevel(pokemon) {\n  return { ...pokemon, level: pokemon.level + 1 };\n}\n\n/**"
        },
        {
          "titulo": "Corrida Maluca — uma rodada",
          "nota": "Todos jogam olhando o mesmo estado inicial, então ninguém leva vantagem pela ordem.",
          "linguagem": "javascript",
          "arquivo": "modulo/javascript/projetos/corrida_maluca/src/dominio/corrida.js",
          "referencia": "linhas 1–40",
          "codigo": "// Orquestra a corrida: junta as jogadas individuais (movimento.js) em rodadas\n// e roda tudo até alguém cruzar a linha de chegada.\nimport { calcularProximaPosicao } from \"./movimento.js\";\n\n// Trava de segurança: se ninguém vencer em 500 rodadas, a corrida acaba\n// mesmo assim. Evita laço infinito quando todos ficam parados.\nexport const LIMITE_DE_RODADAS_PADRAO = 500;\n\n/**\n * Monta o estado da largada: rodada 0 e todo mundo na casa 0.\n *\n * - posicoes: { \"Dick Vigarista\": 0, ... } — onde cada um está\n * - passagens: quantas vezes cada casa de bônus já foi usada\n * - movimentos: jogadas da última rodada executada\n */\nexport function criarEstadoInicial(corredores) {\n  return {\n    rodada: 0,\n    // Object.fromEntries transforma pares [nome, 0] em um objeto.\n    posicoes: Object.fromEntries(corredores.map(({ nome }) => [nome, 0])),\n    passagens: {},\n    movimentos: [],\n  };\n}\n\n/**\n * Executa uma rodada inteira e devolve o estado seguinte.\n *\n * Detalhe importante: todos os corredores calculam a jogada olhando as\n * posições do INÍCIO da rodada (`posicoesIniciais`), então quem joga primeiro\n * não leva vantagem. Já o contador de `passagens` vai sendo atualizado\n * corredor a corredor, porque a ordem importa para o bônus das casas.\n */\nexport function executarRodada({ pista, corredores, estado }) {\n  const rodada = estado.rodada + 1;\n  const posicoesIniciais = estado.posicoes;\n\n  const resultado = corredores.reduce(\n    (acumulado, corredor) => {\n      // Separa `passagens` (controle interno) do resto, que é o movimento"
        },
        {
          "titulo": "Films Array — funcional puro",
          "nota": "filter, map e some resolvendo buscas de catálogo sem um único for.",
          "linguagem": "javascript",
          "arquivo": "modulo/javascript/projetos/films_array/src/metodos.js",
          "referencia": "linhas 1–39",
          "codigo": "/**\n * Normaliza um nome para comparacao: remove espacos das pontas,\n * colapsa espacos repetidos e ignora maiusculas/minusculas.\n *\n * @param {string} nome\n * @returns {string}\n */\nfunction normalizarNome(nome) {\n  return String(nome).trim().replace(/\\s+/g, \" \").toLowerCase();\n}\n\n/**\n * Filtra as series com ano de estreia maior ou igual ao ano informado\n * e retorna apenas os titulos.\n *\n * @param {Array<Object>} series listagem de series\n * @param {number} ano ano minimo de estreia\n * @returns {Array<string>} titulos das series filtradas\n */\nexport function filtrarPorAnoDeEstreia(series, ano) {\n  return series\n    .filter((serie) => serie.anoEstreia >= ano)\n    .map((serie) => serie.titulo);\n}\n\n/**\n * Verifica se algum ator informado participa do elenco de alguma serie.\n *\n * @param {Array<Object>} series listagem de series\n * @param {string} ator nome do ator procurado\n * @returns {boolean} true quando o ator esta em algum elenco\n */\nexport function possuiAtorNoElenco(series, ator) {\n  const procurado = normalizarNome(ator);\n\n  return series.some((serie) =>\n    serie.elenco.some((nome) => normalizarNome(nome) === procurado)\n  );\n}"
        },
        {
          "titulo": "Calculadora — acumulador",
          "nota": "A conta começa no primeiro valor e vai acumulando os demais.",
          "linguagem": "javascript",
          "arquivo": "modulo/javascript/projetos/calculadora/index.js",
          "referencia": "linhas 1–30",
          "codigo": "// Retorno usado quando a operação pedida não existe na calculadora.\nconst OPERACAO_INVALIDA = \"OPERACAO_INVALIDA\";\n\n/**\n * Aplica uma operação matemática sobre uma lista de valores.\n *\n * A conta sempre começa no primeiro valor e vai acumulando os demais,\n * da esquerda para a direita. Por isso funciona com 2 ou mais números:\n * calcular(\"subtracao\", [5, 2, 1]) => (5 - 2) - 1 => 2\n *\n * @param {string} operacao \"soma\", \"subtracao\", \"multiplicacao\" ou \"divisao\"\n * @param {number[]} valores números da conta, em ordem\n * @returns {number|string} o resultado, ou \"OPERACAO_INVALIDA\"\n */\nexport function calcular(operacao, valores) {\n    // O primeiro valor é o ponto de partida do acumulador.\n    let resultado = valores[0];\n\n    // Cada caso repete a mesma ideia, mudando apenas o operador usado.\n    switch (operacao) {\n        case \"soma\":\n            // Começa do índice 1 porque o índice 0 já está no resultado.\n            for (let i = 1; i < valores.length; i++) {\n                resultado = resultado + valores[i];\n            }\n            break;\n        case \"subtracao\":\n            for (let i = 1; i < valores.length; i++) {\n                resultado = resultado - valores[i];\n            }"
        }
      ],
      "materiais": [
        {
          "apelido": "modulo-javascript-aula0",
          "caminho": "modulo/javascript/aula0.md",
          "formato": "markdown",
          "titulo": "JavaScript - Aula 00 - Introdução ao Módulo",
          "resumo": "Para criar um projeto do zero, basta criar a pasta, entrar nela e gerar o arquivo package.json:",
          "palavras": 190,
          "minutos": 1,
          "secoes": 4
        },
        {
          "apelido": "modulo-javascript-resumo",
          "caminho": "modulo/javascript/resumo.md",
          "formato": "markdown",
          "titulo": "Resumo JavaScript — Respostas Diretas",
          "resumo": "Guia de consulta rápida. Cada tópico responde três perguntas: O que é, Como usa, Por que usa.",
          "palavras": 10158,
          "minutos": 51,
          "secoes": 37
        },
        {
          "apelido": "modulo-javascript-aula1",
          "caminho": "modulo/javascript/aula1.md",
          "formato": "markdown",
          "titulo": "JavaScript - Aula 01 - Fundamentos da Linguagem",
          "resumo": "JavaScript é uma linguagem de programação interpretada, o que significa que um programa executa o código e o traduz para o sistema operacional. É amplamente utilizada no desenvo…",
          "palavras": 3965,
          "minutos": 20,
          "secoes": 12
        },
        {
          "apelido": "modulo-javascript-aula2",
          "caminho": "modulo/javascript/aula2.md",
          "formato": "markdown",
          "titulo": "JavaScript - Aula 02 - Módulos, Callbacks e NPM",
          "resumo": "Os módulos em JavaScript são uma maneira de dividir o código em partes menores e mais gerenciáveis dentro de uma aplicação. Isso é crucial para manter a organização e a legibili…",
          "palavras": 2728,
          "minutos": 14,
          "secoes": 8
        },
        {
          "apelido": "modulo-javascript-aula3",
          "caminho": "modulo/javascript/aula3.md",
          "formato": "markdown",
          "titulo": "JavaScript - Aula 03 - Programação Funcional",
          "resumo": "A programação funcional é um paradigma que se concentra em funções e suas interações. Ao contrário da orientação a objetos, que utiliza classes e objetos, a programação funciona…",
          "palavras": 2001,
          "minutos": 10,
          "secoes": 5
        },
        {
          "apelido": "modulo-javascript-aula4",
          "caminho": "modulo/javascript/aula4.md",
          "formato": "markdown",
          "titulo": "JavaScript - Aula 04 - HTTP e JavaScript Assíncrono",
          "resumo": "O HTTP (Hypertext Transfer Protocol) é um protocolo de comunicação essencial para o desenvolvimento web, permitindo a troca de informações entre clientes e servidores. Ele estab…",
          "palavras": 4670,
          "minutos": 23,
          "secoes": 14
        },
        {
          "apelido": "modulo-javascript-aula5",
          "caminho": "modulo/javascript/aula5.md",
          "formato": "markdown",
          "titulo": "JavaScript - Aula 05 - Explicação da Avaliação Final do Módulo",
          "resumo": "Nesta aula, vamos discutir a dinâmica do projeto de conclusão de curso (PCC), que envolve o desenvolvimento de um jogo de Corrida Maluca utilizando JavaScript. O objetivo é cons…",
          "palavras": 1317,
          "minutos": 7,
          "secoes": 12
        },
        {
          "apelido": "modulo-javascript-desafios",
          "caminho": "modulo/javascript/desafios.md",
          "formato": "markdown",
          "titulo": "Desafio",
          "resumo": "Entrada 7 → ehPar(7) → 7 % 2 === 0 → 1 === 0 → false → saída: IMPAR ✅",
          "palavras": 3404,
          "minutos": 17,
          "secoes": 1
        },
        {
          "apelido": "modulo-javascript-projetos-calculadora-projeto",
          "caminho": "modulo/javascript/projetos/calculadora/projeto.md",
          "formato": "markdown",
          "titulo": "Aula 1.11 - Explicação do Exercício",
          "resumo": "Após baixar o projeto do Moodle, você encontrará um arquivo README que descreve como a calculadora deve funcionar. A função principal a ser implementada é calcular, que recebe d…",
          "palavras": 466,
          "minutos": 2,
          "secoes": 2
        },
        {
          "apelido": "modulo-javascript-projetos-corrida-maluca-corrida-maluca",
          "caminho": "modulo/javascript/projetos/corrida_maluca/corrida-maluca.md",
          "formato": "markdown",
          "titulo": "TCC - Corrida Maluca",
          "resumo": "A corrida consistirá dos seguintes casos de uso:",
          "palavras": 1308,
          "minutos": 7,
          "secoes": 8
        },
        {
          "apelido": "modulo-javascript-projetos-corrida-maluca-notas",
          "caminho": "modulo/javascript/projetos/corrida_maluca/NOTAS.md",
          "formato": "markdown",
          "titulo": "Notas de implementação",
          "resumo": "Decisões tomadas para transformar o enunciado do README em código, e como cada",
          "palavras": 590,
          "minutos": 3,
          "secoes": 3
        },
        {
          "apelido": "modulo-javascript-projetos-films-array-fimls-array",
          "caminho": "modulo/javascript/projetos/films_array/fimls-array.md",
          "formato": "markdown",
          "titulo": "projeto - films-array-js",
          "resumo": "Bora praticar um pouco mais o que aprendemos sobre callback e metodos de array",
          "palavras": 334,
          "minutos": 2,
          "secoes": 3
        },
        {
          "apelido": "modulo-javascript-projetos-poke-poke",
          "caminho": "modulo/javascript/projetos/poke/poke.md",
          "formato": "markdown",
          "titulo": "Projeto - Poke JS",
          "resumo": "Um mundo pokemon é cheio de aventuras, imagine exemplificar ele por meio de algumas funções JS.",
          "palavras": 331,
          "minutos": 2,
          "secoes": 1
        },
        {
          "apelido": "modulo-javascript-projetos-super-array-super-array",
          "caminho": "modulo/javascript/projetos/super_array/super-array.md",
          "formato": "markdown",
          "titulo": "Super Array JS",
          "resumo": "Primeiros passos",
          "palavras": 652,
          "minutos": 3,
          "secoes": 1
        }
      ]
    },
    {
      "id": "html-css",
      "numero": "07",
      "titulo": "HTML & CSS",
      "subtitulo": "Páginas construídas do zero",
      "descricao": "Estrutura semântica, formulários, imagens e layout com Flexbox — praticados em páginas completas, de uma ficha de filme a um site institucional de três páginas.",
      "destaques": [
        "Semântica",
        "Flexbox",
        "Formulários",
        "Responsivo"
      ],
      "pastas": [
        "modulo/HTML/",
        "modulo/HTML/atividades/"
      ],
      "projetos": [
        {
          "nome": "Página Lorem",
          "descricao": "Site de três páginas (home, sobre, contato) com CSS organizado por página.",
          "caminho": "modulo/HTML/atividades/pagina_lorem/",
          "tecnologias": [
            "HTML",
            "CSS"
          ]
        },
        {
          "nome": "Ficha de filme",
          "descricao": "Página sobre um filme favorito, com versão comentada para estudo.",
          "caminho": "modulo/HTML/atividades/filme/",
          "tecnologias": [
            "HTML",
            "CSS"
          ]
        },
        {
          "nome": "Post de Instagram",
          "descricao": "Reprodução da interface de um post, treinando alinhamento e ícones.",
          "caminho": "modulo/HTML/atividades/post_instagram/",
          "tecnologias": [
            "HTML",
            "CSS"
          ]
        },
        {
          "nome": "Livro & Elden Ring",
          "descricao": "Páginas temáticas de conteúdo, incluindo um teste visual automatizado.",
          "caminho": "modulo/HTML/atividades/livro/",
          "tecnologias": [
            "HTML",
            "CSS",
            "Node"
          ]
        }
      ],
      "trechos": [
        {
          "titulo": "O esqueleto de toda página",
          "nota": "O boilerplate que todo documento HTML precisa ter.",
          "linguagem": "html",
          "arquivo": "modulo/HTML/resumo.md",
          "referencia": "bloco 1",
          "codigo": "<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Minha Página</title>\n    <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n    <h1>Olá, mundo!</h1>\n</body>\n</html>"
        }
      ],
      "materiais": [
        {
          "apelido": "modulo-html-resumo",
          "caminho": "modulo/HTML/resumo.md",
          "formato": "markdown",
          "titulo": "Resumo HTML + CSS — Respostas Diretas",
          "resumo": "Guia de consulta rápida. Cada tópico responde três perguntas: O que é, Como usa, Por que usa.",
          "palavras": 5295,
          "minutos": 26,
          "secoes": 26
        },
        {
          "apelido": "modulo-html-atividades-filme-filme",
          "caminho": "modulo/HTML/atividades/filme/filme.md",
          "formato": "markdown",
          "titulo": "🎬 Exercício Filme",
          "resumo": "Escolha um filme que você gosta e crie uma página web usando HTML.",
          "palavras": 127,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-html-atividades-livro-livro",
          "caminho": "modulo/HTML/atividades/livro/livro.md",
          "formato": "markdown",
          "titulo": "📚 Exercício do Livro",
          "resumo": "Repositório de template para projetos em HTML e CSS com validação visual automática na CI.",
          "palavras": 832,
          "minutos": 4,
          "secoes": 4
        },
        {
          "apelido": "modulo-html-atividades-primeiro-exercicio",
          "caminho": "modulo/HTML/atividades/primeiro-exercicio.md",
          "formato": "markdown",
          "titulo": "Primeiro Exercício — Criando uma página HTML",
          "resumo": "Se você ainda não conhece HTML, este exercício é uma oportunidade de sair da zona de conforto e aprender algo novo. 😄",
          "palavras": 202,
          "minutos": 1,
          "secoes": 3
        },
        {
          "apelido": "modulo-html-aula2-html",
          "caminho": "modulo/HTML/aula2-html.md",
          "formato": "markdown",
          "titulo": "HTML - Aula 02 - Introdução ao CSS",
          "resumo": "CSS, ou Cascading Style Sheets, é um mecanismo utilizado para adicionar estilo a documentos web. Enquanto o HTML define a estrutura, o CSS cuida da apresentação, permitindo a ap…",
          "palavras": 447,
          "minutos": 2,
          "secoes": 7
        },
        {
          "apelido": "modulo-html-aula3",
          "caminho": "modulo/HTML/aula3.md",
          "formato": "markdown",
          "titulo": "HTML - Aula 03 - Layout e Box Model",
          "resumo": "Nesta aula vamos estudar layout em CSS, com foco no Box Model e suas propriedades essenciais. Os tópicos abordados são:",
          "palavras": 421,
          "minutos": 2,
          "secoes": 6
        },
        {
          "apelido": "modulo-html-aula4",
          "caminho": "modulo/HTML/aula4.md",
          "formato": "markdown",
          "titulo": "HTML - Aula 04 - Flexbox",
          "resumo": "Nesta aula vamos estudar o Flexbox, um modelo de layout do CSS que facilita o alinhamento e a distribuição de elementos. Os tópicos abordados são:",
          "palavras": 584,
          "minutos": 3,
          "secoes": 9
        },
        {
          "apelido": "modulo-html-aula5",
          "caminho": "modulo/HTML/aula5.md",
          "formato": "markdown",
          "titulo": "HTML - Aula 05 - Position",
          "resumo": "Aprenda sobre a propriedade position em CSS, suas variações (static, relative, absolute e fixed) e quando utilizá-las corretamente.",
          "palavras": 408,
          "minutos": 2,
          "secoes": 8
        },
        {
          "apelido": "modulo-html-aula6",
          "caminho": "modulo/HTML/aula6.md",
          "formato": "markdown",
          "titulo": "HTML - Aula 06 - Responsive Web Design",
          "resumo": "Nesta aula vamos estudar as técnicas principais para deixar uma aplicação responsiva:",
          "palavras": 452,
          "minutos": 2,
          "secoes": 6
        },
        {
          "apelido": "modulo-html-aula7",
          "caminho": "modulo/HTML/aula7.md",
          "formato": "markdown",
          "titulo": "Aula 07 - Formulários",
          "resumo": "Estrutura do Formulário",
          "palavras": 191,
          "minutos": 1,
          "secoes": 2
        },
        {
          "apelido": "modulo-html-aula8",
          "caminho": "modulo/HTML/aula8.md",
          "formato": "markdown",
          "titulo": "Aula 08 - Técnica Container, Pseudo-classes e Pseudo-elementos",
          "resumo": "Técnica Container",
          "palavras": 270,
          "minutos": 1,
          "secoes": 1
        },
        {
          "apelido": "modulo-html-introducao-html",
          "caminho": "modulo/HTML/introducao-html.md",
          "formato": "markdown",
          "titulo": "Introdução ao HTML",
          "resumo": "Vamos começar criando nossa primeira página HTML. Para isso, você pode usar um editor de texto simples como o Bloco de Notas. Siga os passos abaixo:",
          "palavras": 437,
          "minutos": 2,
          "secoes": 9
        }
      ]
    },
    {
      "id": "algoritmos",
      "numero": "08",
      "titulo": "Algoritmos",
      "subtitulo": "LeetCode em Java e C++",
      "descricao": "Problemas clássicos resolvidos e explicados: escolha da estrutura, complexidade e a mesma solução escrita em duas linguagens.",
      "destaques": [
        "Hash map",
        "Dois ponteiros",
        "Complexidade",
        "Java",
        "C++"
      ],
      "pastas": [
        "leetcode/"
      ],
      "projetos": [],
      "trechos": [
        {
          "titulo": "1. Two Sum",
          "nota": "Solução em C++",
          "linguagem": "cpp",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 1",
          "codigo": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> seen; // value -> index\n        for (int i = 0; i < nums.size(); i++) {\n            int complement = target - nums[i];\n            if (seen.count(complement)) {\n                return {seen[complement], i};\n            }\n            seen[nums[i]] = i;\n        }\n        return {}; // no solution found\n    }\n};"
        },
        {
          "titulo": "1. Two Sum",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 2",
          "codigo": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>(); // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (seen.containsKey(complement)) {\n                return new int[] { seen.get(complement), i };\n            }\n            seen.put(nums[i], i);\n        }\n        return new int[] {}; // no solution found\n    }\n}"
        },
        {
          "titulo": "2. Palindrome Number",
          "nota": "",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 3",
          "codigo": "class Solution {\n    public boolean isPalindrome(int x) {\n        if (x < 0 || (x % 10 == 0 && x != 0)) {\n            return false;\n        }\n\n        int reverted = 0;\n        while (x > reverted) {\n            reverted = reverted * 10 + x % 10;\n            x /= 10;\n        }\n\n        return x == reverted || x == reverted / 10;\n    }\n}"
        },
        {
          "titulo": "3. Roman to Integer",
          "nota": "",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 4",
          "codigo": "class Solution {\n    public int romanToInt(String s) {\n        Map<Character, Integer> values = new HashMap<>();\n        values.put('I', 1);\n        values.put('V', 5);\n        values.put('X', 10);\n        values.put('L', 50);\n        values.put('C', 100);\n        values.put('D', 500);\n        values.put('M', 1000);\n\n        int total = 0;\n        int n = s.length();\n\n        for (int i = 0; i < n; i++) {\n            int current = values.get(s.charAt(i));\n\n            if (i + 1 < n && current < values.get(s.charAt(i + 1))) {\n                total -= current;\n            } else {\n                total += current;\n            }\n        }\n\n        return total;\n    }\n}"
        },
        {
          "titulo": "4. Longest Common Prefix",
          "nota": "",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 5",
          "codigo": "class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        if (strs == null || strs.length == 0) {\n            return \"\";\n        }\n\n        String prefix = strs[0];\n\n        for (int i = 1; i < strs.length; i++) {\n            while (!strs[i].startsWith(prefix)) {\n                prefix = prefix.substring(0, prefix.length() - 1);\n                if (prefix.isEmpty()) {\n                    return \"\";\n                }\n            }\n        }\n\n        return prefix;\n    }\n}"
        },
        {
          "titulo": "5. Valid Parentheses",
          "nota": "",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 6",
          "codigo": "class Solution {\n    public boolean isValid(String s) {\n        Deque<Character> stack = new ArrayDeque<>();\n\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '{' || c == '[') {\n                stack.push(c);\n            } else {\n                if (stack.isEmpty()) {\n                    return false;\n                }\n\n                char top = stack.pop();\n                if ((c == ')' && top != '(') ||\n                    (c == '}' && top != '{') ||\n                    (c == ']' && top != '[')) {\n                    return false;\n                }\n            }\n        }\n\n        return stack.isEmpty();\n    }\n}"
        },
        {
          "titulo": "6. Merge Two Sorted Lists",
          "nota": "",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 7",
          "codigo": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        ListNode dummy = new ListNode(-1);\n        ListNode current = dummy;\n\n        while (list1 != null && list2 != null) {\n            if (list1.val <= list2.val) {\n                current.next = list1;\n                list1 = list1.next;\n            } else {\n                current.next = list2;\n                list2 = list2.next;\n            }\n            current = current.next;\n        }\n\n        current.next = (list1 != null) ? list1 : list2;\n\n        return dummy.next;\n    }\n}"
        },
        {
          "titulo": "7. Remove Duplicates from Sorted Array",
          "nota": "",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 8",
          "codigo": "class Solution {\n    public int removeDuplicates(int[] nums) {\n        if (nums.length == 0) {\n            return 0;\n        }\n\n        int slow = 0;\n\n        for (int fast = 1; fast < nums.length; fast++) {\n            if (nums[fast] != nums[slow]) {\n                slow++;\n                nums[slow] = nums[fast];\n            }\n        }\n\n        return slow + 1;\n    }\n}"
        },
        {
          "titulo": "Conceitos gerais explicados",
          "nota": "Solução em HashMap<> (Java)",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 9",
          "codigo": "Map<Character, Integer> values = new HashMap<>();"
        },
        {
          "titulo": "Conceitos gerais explicados",
          "nota": "Solução em HashMap<> (Java)",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 10",
          "codigo": "map.put(chave, valor);       // insere ou atualiza\nmap.get(chave);               // busca o valor de uma chave\nmap.containsKey(chave);       // verifica se a chave existe"
        },
        {
          "titulo": "Conceitos gerais explicados",
          "nota": "Solução em O parâmetro s",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode.md",
          "referencia": "bloco 11",
          "codigo": "s.length()      // tamanho da string\ns.charAt(i)     // caractere na posição i\ns.toCharArray() // converte a string em um array de char"
        },
        {
          "titulo": "1. Remove Element",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 1",
          "codigo": "class Solution {\n    public int removeElement(int[] nums, int val) {\n        int k = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (nums[i] != val) {\n                nums[k] = nums[i];\n                k++;\n            }\n        }\n        return k;\n    }\n}"
        },
        {
          "titulo": "2. Find the Index of the First Occurrence in a String (strStr)",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 2",
          "codigo": "class Solution {\n    public int strStr(String haystack, String needle) {\n        int n = haystack.length();\n        int m = needle.length();\n        \n        for (int i = 0; i + m <= n; i++) {\n            int j = 0;\n            while (j < m && haystack.charAt(i + j) == needle.charAt(j)) {\n                j++;\n            }\n            if (j == m) {\n                return i;\n            }\n        }\n        \n        return -1;\n    }\n}"
        },
        {
          "titulo": "3. Search Insert Position",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 3",
          "codigo": "class Solution {\n    public int searchInsert(int[] nums, int target) {\n        int left = 0;\n        int right = nums.length - 1;\n        \n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            \n            if (nums[mid] == target) {\n                return mid;\n            } else if (nums[mid] < target) {\n                left = mid + 1;\n            } else {\n                right = mid - 1;\n            }\n        }\n        \n        return left;\n    }\n}"
        },
        {
          "titulo": "4. Length of Last Word",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 4",
          "codigo": "class Solution {\n    public int lengthOfLastWord(String s) {\n        int i = s.length() - 1;\n        \n        // Pula os espaços no final da string\n        while (i >= 0 && s.charAt(i) == ' ') {\n            i--;\n        }\n        \n        // Conta os caracteres da última palavra\n        int length = 0;\n        while (i >= 0 && s.charAt(i) != ' ') {\n            length++;\n            i--;\n        }\n        \n        return length;\n    }\n}"
        },
        {
          "titulo": "5. Plus One",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 5",
          "codigo": "class Solution {\n    public int[] plusOne(int[] digits) {\n        int n = digits.length;\n        \n        for (int i = n - 1; i >= 0; i--) {\n            if (digits[i] < 9) {\n                digits[i]++;\n                return digits;\n            }\n            digits[i] = 0;\n        }\n        \n        // Se chegou aqui, todos os dígitos eram 9 (ex: [9,9,9] -> [1,0,0,0])\n        int[] result = new int[n + 1];\n        result[0] = 1;\n        return result;\n    }\n}"
        },
        {
          "titulo": "6. Add Binary",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 6",
          "codigo": "class Solution {\n    public String addBinary(String a, String b) {\n        StringBuilder result = new StringBuilder();\n        int i = a.length() - 1;\n        int j = b.length() - 1;\n        int carry = 0;\n        \n        while (i >= 0 || j >= 0 || carry != 0) {\n            int sum = carry;\n            \n            if (i >= 0) {\n                sum += a.charAt(i) - '0';\n                i--;\n            }\n            if (j >= 0) {\n                sum += b.charAt(j) - '0';\n                j--;\n            }\n            \n            result.append(sum % 2);\n            carry = sum / 2;\n        }\n        \n        return result.reverse().toString();\n    }\n}"
        },
        {
          "titulo": "7. Sqrt(x)",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 7",
          "codigo": "class Solution {\n    public int mySqrt(int x) {\n        if (x < 2) {\n            return x;\n        }\n        \n        long left = 1;\n        long right = x / 2;\n        long ans = 1;\n        \n        while (left <= right) {\n            long mid = left + (right - left) / 2;\n            long square = mid * mid;\n            \n            if (square == x) {\n                return (int) mid;\n            } else if (square < x) {\n                ans = mid;\n                left = mid + 1;\n            } else {\n                right = mid - 1;\n            }\n        }\n        \n        return (int) ans;\n    }\n}"
        },
        {
          "titulo": "8. Climbing Stairs",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 8",
          "codigo": "class Solution {\n    public int climbStairs(int n) {\n        if (n <= 2) {\n            return n;\n        }\n        \n        int prev2 = 1; // formas de chegar no degrau 1\n        int prev1 = 2; // formas de chegar no degrau 2\n        \n        for (int i = 3; i <= n; i++) {\n            int current = prev1 + prev2;\n            prev2 = prev1;\n            prev1 = current;\n        }\n        \n        return prev1;\n    }\n}"
        },
        {
          "titulo": "9. Remove Duplicates from Sorted List",
          "nota": "Solução em Java",
          "linguagem": "java",
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "referencia": "bloco 9",
          "codigo": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode deleteDuplicates(ListNode head) {\n        ListNode current = head;\n        \n        while (current != null && current.next != null) {\n            if (current.val == current.next.val) {\n                current.next = current.next.next;\n            } else {\n                current = current.next;\n            }\n        }\n        \n        return head;\n    }\n}"
        }
      ],
      "trechosDeArquivos": [
        {
          "arquivo": "leetcode/solucoes_leetcode.md"
        },
        {
          "arquivo": "leetcode/solucoes_leetcode_java.md",
          "nota": "Solução em Java"
        }
      ],
      "materiais": [
        {
          "apelido": "leetcode-solucoes-leetcode-java",
          "caminho": "leetcode/solucoes_leetcode_java.md",
          "formato": "markdown",
          "titulo": "Soluções LeetCode em Java",
          "resumo": "Este documento reúne todos os problemas resolvidos nesta conversa, com código Java e explicação detalhada de cada um.",
          "palavras": 1501,
          "minutos": 8,
          "secoes": 9
        },
        {
          "apelido": "leetcode-solucoes-leetcode",
          "caminho": "leetcode/solucoes_leetcode.md",
          "formato": "markdown",
          "titulo": "Soluções LeetCode — Java & C++",
          "resumo": "Compilação de todos os problemas resolvidos e explicados neste chat.",
          "palavras": 1382,
          "minutos": 7,
          "secoes": 8
        }
      ]
    },
    {
      "id": "fundamentos",
      "numero": "09",
      "titulo": "Fundamentos da Web",
      "subtitulo": "O que sustenta o resto",
      "descricao": "Como a internet funciona por baixo dos panos, o papel do front e do back, o terminal e o Git — os conceitos que reaparecem em todos os outros tópicos.",
      "destaques": [
        "Cliente e servidor",
        "HTTP",
        "React",
        "Spring & Flask",
        "Git",
        "Terminal"
      ],
      "pastas": [
        "Claude/resumos/"
      ],
      "projetos": [],
      "trechos": [],
      "materiais": [
        {
          "apelido": "claude-resumos-01-fundamentos-da-web",
          "caminho": "Claude/resumos/01-fundamentos-da-web.md",
          "formato": "markdown",
          "titulo": "Aula 1 — Fundamentos da Web",
          "resumo": "Antes de escrever qualquer linha de código, você precisa entender como a internet funciona por baixo dos panos. Isso é o que separa quem só \"decora comandos\" de quem realmente e…",
          "palavras": 821,
          "minutos": 4,
          "secoes": 9
        },
        {
          "apelido": "claude-resumos-02-frontend-react",
          "caminho": "Claude/resumos/02-frontend-react.md",
          "formato": "markdown",
          "titulo": "Aula 2 — Front-end (React)",
          "resumo": "É a parte da aplicação que roda no navegador do usuário. Tudo que você vê, clica e interage numa página web é front-end: botões, formulários, menus, animações.",
          "palavras": 1195,
          "minutos": 6,
          "secoes": 13
        },
        {
          "apelido": "claude-resumos-03-backend-java-spring-python-flask",
          "caminho": "Claude/resumos/03-backend-java-spring-python-flask.md",
          "formato": "markdown",
          "titulo": "Aula 3 — Back-end (Java + Spring e Python + Flask)",
          "resumo": "É a parte da aplicação que roda no servidor, invisível para o usuário final. É responsável por:",
          "palavras": 1492,
          "minutos": 7,
          "secoes": 10
        },
        {
          "apelido": "claude-resumos-04-banco-de-dados",
          "caminho": "Claude/resumos/04-banco-de-dados.md",
          "formato": "markdown",
          "titulo": "Aula 4 — Banco de Dados",
          "resumo": "É um sistema organizado para armazenar, consultar e gerenciar dados de forma persistente — ou seja, os dados continuam existindo mesmo depois que a aplicação é desligada.",
          "palavras": 1090,
          "minutos": 5,
          "secoes": 10
        },
        {
          "apelido": "claude-resumos-05-git-github-terminal",
          "caminho": "Claude/resumos/05-git-github-terminal.md",
          "formato": "markdown",
          "titulo": "Aula 5 — Git, GitHub e Terminal",
          "resumo": "Git é usado principalmente via terminal (linha de comando). Antes de mais nada, você precisa saber navegar por ele.",
          "palavras": 1351,
          "minutos": 7,
          "secoes": 13
        },
        {
          "apelido": "claude-resumos-06-conceitos-fundamentais",
          "caminho": "Claude/resumos/06-conceitos-fundamentais.md",
          "formato": "markdown",
          "titulo": "Aula 6 — Conceitos que Fazem Diferença",
          "resumo": "Esta última aula reúne os conceitos \"transversais\" — aqueles que não pertencem só ao front, só ao back ou só ao banco, mas que aparecem em qualquer parte de um projeto fullstack…",
          "palavras": 1389,
          "minutos": 7,
          "secoes": 7
        }
      ]
    }
  ],
  "publicados": [
    {
      "apelido": "hairday",
      "nome": "HairDay",
      "descricao": "Simulador de agendamento de horários, feito para treinar manipulação de DOM e estado sem framework.",
      "tecnologias": [
        "JavaScript",
        "HTML",
        "CSS"
      ],
      "repositorio": "https://github.com/madilima/hairday",
      "site": "http://dayforhair.madu.dev",
      "print": null
    },
    {
      "apelido": "convert",
      "nome": "Convert",
      "descricao": "Conversor de moedas estrangeiras para real, com cotação e formatação de valores.",
      "tecnologias": [
        "JavaScript",
        "HTML",
        "CSS"
      ],
      "repositorio": "https://github.com/madilima/convert",
      "site": "https://convert.madu.dev",
      "print": null
    },
    {
      "apelido": "refund-system",
      "nome": "Refund System",
      "descricao": "Aplicação de reembolsos com autenticação, criação de pedidos e acompanhamento das respostas.",
      "tecnologias": [
        "TypeScript",
        "ReactJS",
        "Tailwind"
      ],
      "repositorio": "https://github.com/madilima/refund-system",
      "site": "https://refundsystem.madu.dev",
      "print": null
    },
    {
      "apelido": "vscode-portfolio",
      "nome": "VSCode Portfolio",
      "descricao": "Meu portfólio pessoal, com a interface inspirada no editor: arquivos, abas e explorador.",
      "tecnologias": [
        "TypeScript",
        "ReactJS",
        "Tailwind"
      ],
      "repositorio": "https://github.com/madilima/vscode-portfolio",
      "site": "https://madu.dev",
      "print": null
    },
    {
      "apelido": "refund-system-backend",
      "nome": "Refund System — API",
      "descricao": "Backend das solicitações de reembolso: envio de comprovantes e retorno das respostas.",
      "tecnologias": [
        "TypeScript",
        "Node.js",
        "Express"
      ],
      "repositorio": "https://github.com/madilima/refund-system-backend",
      "site": null,
      "print": null
    },
    {
      "apelido": "rocketlog",
      "nome": "RocketLog",
      "descricao": "API de entregas com perfis de vendedor e cliente, envios e rastreio por status.",
      "tecnologias": [
        "TypeScript",
        "Node.js",
        "Express"
      ],
      "repositorio": "https://github.com/madilima/rocketlog",
      "site": null,
      "print": null
    },
    {
      "apelido": "support-ticket",
      "nome": "Support Ticket",
      "descricao": "API de chamados de suporte: abertura, atualização, filtro por status e encerramento.",
      "tecnologias": [
        "JavaScript",
        "Node.js",
        "Express"
      ],
      "repositorio": "https://github.com/madilima/support-ticket",
      "site": null,
      "print": null
    },
    {
      "apelido": "gestao-vagas",
      "nome": "Gestão de Vagas",
      "descricao": "API para criar, atualizar, listar e remover vagas de emprego — o mesmo Java dos projetos de OO, agora com Spring.",
      "tecnologias": [
        "Java",
        "Spring"
      ],
      "repositorio": "https://github.com/madilima/gestao_vagas",
      "site": null,
      "print": null
    },
    {
      "apelido": "senhor-dos-aneis",
      "nome": "Senhor dos Anéis",
      "descricao": "Simulador de batalhas orientado a objetos: personagens, raças, classes e regras de combate.",
      "tecnologias": [
        "Java",
        "Orientação a Objetos"
      ],
      "repositorio": "https://github.com/madilima/senhor-dos-aneis",
      "site": null,
      "print": null
    }
  ],
  "repositorios": [
    {
      "nome": "pokemon",
      "linguagem": "JavaScript",
      "nota": "Batalha Pokémon no navegador."
    },
    {
      "nome": "refund",
      "linguagem": "JavaScript",
      "nota": "Primeira versão do reembolso."
    },
    {
      "nome": "front_gestao_vagas",
      "linguagem": "Java",
      "nota": "Front da gestão de vagas."
    },
    {
      "nome": "API-restaurant",
      "linguagem": "TypeScript",
      "nota": "API de restaurante."
    },
    {
      "nome": "gallery-plus",
      "linguagem": "TypeScript",
      "nota": "Galeria de fotos."
    },
    {
      "nome": "pizzashop-web",
      "linguagem": "TypeScript",
      "nota": "Painel de pedidos."
    },
    {
      "nome": "keras-tensorflow",
      "linguagem": "Jupyter",
      "nota": "Redes neurais na prática."
    },
    {
      "nome": "portal-noticias",
      "linguagem": "HTML",
      "nota": "Portal de notícias."
    },
    {
      "nome": "projeto-travelgram-css",
      "linguagem": "HTML",
      "nota": "Layout de viagens."
    },
    {
      "nome": "filme-html",
      "linguagem": "HTML",
      "nota": "Página sobre um filme."
    },
    {
      "nome": "zingen",
      "linguagem": "CSS",
      "nota": "Página de letras de música."
    },
    {
      "nome": "patins-animation",
      "linguagem": "CSS",
      "nota": "Animação em CSS puro."
    },
    {
      "nome": "filme-recomendacao",
      "linguagem": "CSS",
      "nota": "Recomendação de filmes."
    },
    {
      "nome": "banco",
      "linguagem": "Java",
      "nota": "Exercício de conta bancária."
    }
  ]
};
