# Fundamentos de Cloud e Armazenamento de Dados

> Resumo dos conceitos de computação em nuvem aplicados a dados: o que é, para que serve, modelos de serviço (IaaS, PaaS, SaaS), os três grandes provedores (AWS, Azure, Google Cloud), BigQuery e Azure SQL, e a integração com ferramentas de BI.

---

## 1. O que é Computação em Nuvem (Cloud Computing)

**Cloud** é o fornecimento de recursos de computação — servidores, armazenamento, banco de dados, rede e software — **pela internet**, sob demanda, pagando apenas pelo que se usa.

Em vez de comprar e manter máquinas físicas (o modelo **on-premise**, "no local"), a empresa **aluga** a capacidade de um provedor (AWS, Azure, Google Cloud) e usa pelo tempo que precisar.

### O antes e o depois

| | On-premise (antes) | Cloud (hoje) |
|---|---|---|
| Investimento | Alto e antecipado (CAPEX) — comprar servidores | Custo operacional (OPEX) — paga o uso mensal |
| Tempo para começar | Semanas ou meses | Minutos |
| Crescer/diminuir | Comprar hardware novo | Aumentar com alguns cliques |
| Manutenção | Equipe interna cuida de tudo | O provedor cuida da infraestrutura |
| Backup / segurança | Responsabilidade total da empresa | Replicação e criptografia nativas |

> **Por que isso revolucionou o armazenamento de dados:** antes, guardar 10 TB significava comprar discos, prever espaço, contratar equipe e torcer para nada quebrar. Hoje significa criar um bucket e enviar os arquivos — sem limite prático de tamanho e com cópias automáticas em vários lugares.

---

## 2. As características que definem a nuvem

- **Escalabilidade** → aumentar ou reduzir recursos conforme a demanda.
  - **Vertical (scale up)** → deixar a máquina mais forte (mais CPU/RAM).
  - **Horizontal (scale out)** → colocar mais máquinas trabalhando juntas.
  - *Exemplo:* uma loja virtual sobe de 2 para 20 servidores na Black Friday e volta para 2 no dia seguinte.
- **Elasticidade** → a escala acontece **automaticamente**, sem alguém apertar botão.
- **Pagamento por uso (pay-as-you-go)** → cobra-se por GB armazenado, por hora de processamento, por consulta executada.
- **Alta disponibilidade** → o serviço continua no ar mesmo se um servidor cair, porque existem cópias em outros locais.
- **Segurança** → criptografia em repouso e em trânsito, controle de acesso por identidade (IAM), logs de auditoria e conformidade com normas (LGPD, GDPR, ISO).
- **Acesso global** → o dado fica disponível de qualquer lugar, para pessoas e para sistemas.

### Regiões e Zonas de Disponibilidade

- **Região** → área geográfica onde ficam os data centers (ex.: São Paulo, Virgínia do Norte).
- **Zona de disponibilidade (AZ)** → data centers independentes dentro da mesma região.

Guardar o dado em mais de uma AZ é o que garante que uma falha física não derrube o serviço. Escolher a região próxima dos usuários reduz a latência — e, no caso de dados pessoais, atende exigências legais de onde o dado pode residir.

---

## 3. Modelos de implantação (onde a nuvem fica)

| Modelo | O que é | Quando usar |
|---|---|---|
| **Nuvem pública** | Infraestrutura do provedor, compartilhada entre vários clientes | Maioria dos casos — menor custo e mais agilidade |
| **Nuvem privada** | Infraestrutura dedicada a uma única empresa | Setores muito regulados (bancos, governo) |
| **Nuvem híbrida** | Mistura das duas, com integração entre elas | Empresa que migra aos poucos ou mantém dado sensível no local |
| **Multicloud** | Uso de mais de um provedor ao mesmo tempo | Evitar dependência de um fornecedor (*vendor lock-in*) |

---

## 4. Principais modelos de serviço: IaaS, PaaS e SaaS

A diferença entre eles é **quanto da pilha você gerencia e quanto o provedor gerencia**.

```
              IaaS            PaaS            SaaS
Aplicação     você            você            provedor
Dados         você            você            provedor
Runtime       você            provedor        provedor
S.O.          você            provedor        provedor
Servidor      provedor        provedor        provedor
Rede/Storage  provedor        provedor        provedor
```

### A analogia da pizza

- **On-premise** → você faz a pizza em casa, do zero.
- **IaaS** → compra a massa pronta e monta o recheio.
- **PaaS** → pede a pizza por delivery e come em casa.
- **SaaS** → vai à pizzaria: só senta e come.

---

### IaaS — Infrastructure as a Service (Infraestrutura como Serviço)

**O que é:** aluguel de infraestrutura bruta — máquinas virtuais, disco, rede. Você recebe o servidor vazio e instala tudo por conta.

**Para que serve:** máximo controle e liberdade. Bom para migrar sistemas antigos ("levantar e mover"), rodar software com configuração específica ou criar seu próprio ambiente de dados.

**Você gerencia:** sistema operacional, atualizações, banco instalado, aplicação.

**Exemplos:**
- AWS EC2 (máquinas virtuais) e Amazon S3 (armazenamento de objetos)
- Azure Virtual Machines
- Google Compute Engine
- DigitalOcean Droplets

**No dia a dia de dados:** subir uma VM Linux e instalar PostgreSQL, Airflow ou um servidor Jupyter.

---

### PaaS — Platform as a Service (Plataforma como Serviço)

**O que é:** o provedor entrega uma **plataforma pronta** — servidor, sistema operacional e runtime já configurados. Você só coloca o código ou os dados.

**Para que serve:** desenvolver e publicar sem perder tempo com infraestrutura. É o modelo dominante em engenharia e análise de dados modernas.

**Você gerencia:** somente a aplicação e os dados.

**Exemplos:**
- Google BigQuery, AWS Redshift, Azure Synapse (data warehouses)
- Databricks
- AWS Lambda / Azure Functions / Cloud Functions (*serverless*)
- Heroku, Azure App Service
- Amazon RDS (banco gerenciado)

**No dia a dia de dados:** escrever uma query SQL no BigQuery sobre 500 GB sem nunca ter provisionado um servidor — a plataforma aloca o processamento, executa e cobra pelo volume lido.

---

### SaaS — Software as a Service (Software como Serviço)

**O que é:** software pronto, acessado pelo navegador por assinatura. Nada para instalar ou manter.

**Para que serve:** usar a ferramenta imediatamente, sem qualquer preocupação técnica.

**Você gerencia:** apenas seus dados e configurações dentro do produto.

**Exemplos:**
- Google Workspace (Gmail, Drive, Sheets), Microsoft 365
- Salesforce, Slack, Notion, Trello
- **Em dados:** Power BI Service, Looker Studio, Tableau Cloud, Google Colab, Snowflake, Fivetran

**No dia a dia de dados:** publicar um dashboard no Power BI Service e compartilhar o link com a área de negócio.

---

### Comparativo rápido

| | IaaS | PaaS | SaaS |
|---|---|---|---|
| Entrega | Servidor vazio | Plataforma pronta | Software pronto |
| Controle | Alto | Médio | Baixo |
| Responsabilidade técnica | Alta | Média | Quase nenhuma |
| Quem usa | Infra / DevOps | Devs, engenheiros de dados | Usuário final, analista |
| Exemplo em dados | EC2 com Postgres instalado | BigQuery | Power BI Service |

> Existem ainda variações como **DBaaS** (banco como serviço), **DaaS** (dados como serviço) e **FaaS** (funções/serverless) — todas derivam da mesma lógica de terceirizar camadas.

---

## 5. Armazenamento de dados na nuvem

### Tipos de armazenamento

| Tipo | Como funciona | Uso típico |
|---|---|---|
| **Objeto** | Arquivos soltos em "buckets", com metadados | Data lake, CSV, imagens, backups, logs |
| **Bloco** | Disco virtual anexado a uma máquina | Sistema operacional, banco de dados |
| **Arquivo** | Pasta compartilhada em rede (NFS/SMB) | Compartilhamento entre equipes e sistemas |

Para análise de dados, **armazenamento de objetos é o mais usado** — é barato, praticamente ilimitado e serve de base para o data lake.

### Data Lake × Data Warehouse × Lakehouse

- **Data Lake** → guarda dados **crus**, em qualquer formato (estruturado, semiestruturado, não estruturado). Barato e flexível. *Ex.: S3, Google Cloud Storage, Azure Data Lake Storage.*
- **Data Warehouse** → guarda dados **tratados e organizados** em tabelas, otimizado para consulta analítica e BI. *Ex.: BigQuery, Redshift, Synapse, Snowflake.*
- **Lakehouse** → junta os dois: flexibilidade do lake com desempenho e governança do warehouse. *Ex.: Databricks, BigLake.*

> Fluxo comum: o dado cru chega ao **lake** → é tratado por um pipeline → vai limpo para o **warehouse** → alimenta o **dashboard**.

### Classes de armazenamento (custo × frequência de acesso)

Quanto menos você acessa o dado, mais barato guardá-lo — mas mais caro e lento recuperá-lo.

| Classe | Acesso | Exemplo AWS |
|---|---|---|
| Quente (*hot*) | Frequente | S3 Standard |
| Morno | Ocasional | S3 Standard-IA |
| Frio / arquivo | Raro (backup legal) | S3 Glacier |

---

## 6. Os três grandes provedores

### AWS — Amazon Web Services

Lançada em 2006, é a **pioneira e líder de mercado**, com o catálogo de serviços mais amplo e a maior comunidade.

| Necessidade | Serviço |
|---|---|
| Máquina virtual (IaaS) | **EC2** |
| Armazenamento de objetos | **S3** — base da maioria dos data lakes |
| Data warehouse | **Redshift** |
| Banco relacional gerenciado | **RDS** / **Aurora** |
| Serverless | **Lambda** |
| ETL | **Glue** |
| Consulta SQL direto no S3 | **Athena** |
| BI | **QuickSight** |

**Forte em:** maturidade, variedade de serviços e presença global. É o provedor mais pedido em vagas.

---

### Microsoft Azure

Nuvem da Microsoft, **líder no ambiente corporativo** por integrar-se nativamente ao que a empresa já usa: Windows Server, Active Directory, Office 365 e Power BI.

| Necessidade | Serviço |
|---|---|
| Máquina virtual | **Azure Virtual Machines** |
| Armazenamento de objetos | **Azure Blob Storage** |
| Data lake | **Azure Data Lake Storage (ADLS)** |
| Data warehouse | **Azure Synapse Analytics** |
| Banco relacional | **Azure SQL Database** |
| ETL / orquestração | **Azure Data Factory** |
| Serverless | **Azure Functions** |
| BI | **Power BI** |

**Forte em:** integração com o ecossistema Microsoft e nuvem híbrida. Se a empresa já vive no Office e no Power BI, o caminho natural é Azure.

---

### Google Cloud Platform (GCP)

Nuvem do Google, reconhecida por **análise de dados, machine learning e infraestrutura de rede**.

| Necessidade | Serviço |
|---|---|
| Máquina virtual | **Compute Engine** |
| Armazenamento de objetos | **Cloud Storage** |
| Data warehouse | **BigQuery** — o serviço mais emblemático |
| Banco relacional | **Cloud SQL** |
| ETL / streaming | **Dataflow** |
| Serverless | **Cloud Functions** / **Cloud Run** |
| Notebooks | **Colab** / **Vertex AI Workbench** |
| BI | **Looker / Looker Studio** |

**Forte em:** BigQuery (serverless, rápido, cobra por dado consultado), ferramentas de IA e integração com o Google Workspace.

---

### Equivalência entre os três

| Função | AWS | Azure | Google Cloud |
|---|---|---|---|
| Máquina virtual | EC2 | Virtual Machines | Compute Engine |
| Objetos / data lake | S3 | Blob Storage / ADLS | Cloud Storage |
| Data warehouse | Redshift | Synapse Analytics | BigQuery |
| Banco relacional | RDS | Azure SQL Database | Cloud SQL |
| Serverless | Lambda | Functions | Cloud Functions |
| ETL | Glue | Data Factory | Dataflow |
| BI | QuickSight | Power BI | Looker Studio |
| Identidade/acesso | IAM | Entra ID | Cloud IAM |

---

## 7. BigQuery e Azure SQL em detalhe

São dois serviços de dados muito cobrados na prática — mas resolvem problemas **diferentes**. Confundi-los é um erro comum.

### BigQuery (Google Cloud) — data warehouse analítico

**O que é:** um **data warehouse serverless** para análise. Você não cria servidor, não define tamanho de disco, não instala nada — escreve SQL e o Google aloca o processamento sozinho.

**Para que serve:** analisar **grandes volumes** (GB a PB) com consultas rápidas — relatórios, KPIs, análise histórica, base para dashboards.

**Características:**
- **Serverless** → zero administração de infraestrutura.
- **Colunar** → lê só as colunas usadas na query, o que a deixa muito mais rápida em análise.
- **Separa armazenamento de processamento** → cada um escala e é cobrado à parte.
- **Cobrança** → por **dado armazenado** (GB/mês) + **dado lido pela consulta** (TB processados). Também existe o modo de capacidade fixa (*slots*).
- **SQL padrão (GoogleSQL)**, com suporte a janelas, arrays e structs.
- **BigQuery ML** → treinar modelos de machine learning com comandos SQL.
- **Datasets públicos** gratuitos para estudo.

```sql
-- Só lê as colunas citadas: quanto menos colunas, mais barata a consulta
SELECT
  categoria,
  SUM(valor_total) AS receita,
  COUNT(*)         AS pedidos
FROM `meu-projeto.vendas.pedidos`
WHERE data_pedido BETWEEN '2026-01-01' AND '2026-06-30'
GROUP BY categoria
ORDER BY receita DESC;
```

> **Dica de custo:** `SELECT *` em tabela grande é caro, porque lê tudo. Selecione apenas as colunas necessárias e filtre por colunas **particionadas** (geralmente a data).

**Hierarquia:** `Projeto → Dataset → Tabela`

**Não use BigQuery para:** cadastro de clientes de um site com muitos inserts/updates individuais. Ele é feito para **ler muito**, não para **escrever pouco e a toda hora**.

---

### Azure SQL Database (Microsoft Azure) — banco relacional gerenciado

**O que é:** o **SQL Server como serviço (PaaS)**. A Microsoft cuida de patch, backup, alta disponibilidade e atualização; você cuida do banco e das queries.

**Para que serve:** ser o banco **transacional (OLTP)** de aplicações — sistemas de vendas, ERPs, cadastros, e-commerce. Também serve como fonte para análise.

**Características:**
- **T-SQL** — a mesma linguagem do SQL Server local, o que facilita a migração.
- **Backup automático** com *point-in-time restore* (restaurar o banco em um momento exato do passado).
- **Modelos de compra:** DTU (pacote simplificado) ou vCore (CPU e memória explícitos).
- **Serverless tier** → pausa sozinho quando ocioso e cobra só o uso.
- **Elastic pools** → vários bancos dividindo o mesmo pacote de recursos.
- **Segurança:** criptografia transparente (TDE), *Always Encrypted*, máscara dinâmica de dados, firewall por IP e integração com Entra ID.

```sql
-- Transacional: escrita frequente, linha a linha
INSERT INTO dbo.Pedidos (ClienteID, Valor, DataPedido)
VALUES (1042, 289.90, GETDATE());

UPDATE dbo.Pedidos
SET Status = 'Enviado'
WHERE PedidoID = 5871;
```

> **Parentes próximos:** *Azure SQL Managed Instance* (compatibilidade quase total com SQL Server local) e *SQL Server on Azure VM* (IaaS — você mesmo administra).

---

### BigQuery × Azure SQL

| | BigQuery | Azure SQL Database |
|---|---|---|
| Tipo | Data warehouse (OLAP) | Banco relacional (OLTP) |
| Modelo | Serverless | PaaS gerenciado |
| Otimizado para | Ler e agregar volumes enormes | Muitas transações pequenas |
| Armazenamento | Colunar | Linha |
| Escala | Automática, praticamente ilimitada | Definida por vCore/DTU |
| Cobrança | Por TB consultado + GB guardado | Por recurso provisionado (ou uso, no serverless) |
| Linguagem | GoogleSQL | T-SQL |
| Caso típico | Painel de vendas dos últimos 5 anos | Sistema que registra a venda agora |

> **Como convivem:** o Azure SQL **gera** o dado (a venda acontece ali); o BigQuery ou o Synapse **analisa** o dado (o histórico consolidado). Um pipeline leva de um ao outro.

---

## 8. Projetos e integração com BI

### O caminho do dado até o dashboard

```
Fonte            Ingestão         Armazenamento      Transformação     Visualização
(Azure SQL,  →   (Data Factory, →  (S3, GCS, ADLS  →  (SQL, dbt,    →  (Power BI,
 API, CSV)        Glue, Fivetran)   → BigQuery)        Dataflow)        Looker Studio)
```

1. **Coleta** → dado sai do sistema de origem (banco transacional, API, planilha, arquivo).
2. **Ingestão** → uma ferramenta move o dado para a nuvem, em lote (*batch*) ou em tempo real (*streaming*).
3. **Armazenamento cru** → chega ao data lake, sem tratamento.
4. **Transformação** → limpeza, junções, regras de negócio; o resultado vai para o warehouse.
5. **Modelagem** → tabelas organizadas em fato e dimensão (esquema estrela), pensadas para o BI.
6. **Visualização** → a ferramenta de BI lê o warehouse e entrega o painel.

> **ETL × ELT:** no ETL o dado é transformado **antes** de entrar no destino. Na nuvem predomina o **ELT** — carrega-se cru e transforma-se **dentro** do warehouse, aproveitando o poder de processamento dele.

---

### Conectando o BI à nuvem

| Ferramenta | Conecta naturalmente a | Observação |
|---|---|---|
| **Power BI** | Azure SQL, Synapse, Fabric, Excel — e também BigQuery e Redshift | Padrão em empresas Microsoft |
| **Looker Studio** | BigQuery, Google Sheets, Cloud SQL | Gratuito, integra-se ao Workspace |
| **Tableau** | Praticamente qualquer fonte | Forte em visualização |
| **QuickSight** | Redshift, Athena, S3, RDS | Nativo da AWS |
| **Metabase / Superset** | Diversos bancos | Código aberto |

**Dois modos de conexão** (a decisão mais importante ao montar um projeto de BI):

- **Import / Extract** → o BI copia o dado para dentro dele. Painel muito rápido, mas os números só atualizam quando o refresh roda. Bom para volumes moderados.
- **DirectQuery / Live** → toda interação no painel dispara uma consulta no banco. Dado sempre atual, porém mais lento e — no BigQuery — **gerando custo a cada clique**.

> **Cuidado clássico:** painel em DirectQuery sobre BigQuery, aberto por 50 pessoas, pode processar TBs por dia. Prefira importar dados já **agregados** ou criar tabelas resumo.

---

### Boas práticas em projetos de dados na nuvem

- **Camadas no lake** — organize por estágio de maturidade do dado:
  - **Bronze / raw** → dado cru, como chegou.
  - **Silver / trusted** → limpo, padronizado, sem duplicidade.
  - **Gold / refined** → agregado e modelado, pronto para o BI.
- **Não conecte o BI direto ao banco de produção** — consulta pesada de dashboard pode derrubar o sistema que atende os clientes.
- **Entregue ao BI tabelas prontas**, já agregadas; evite jogar a regra de negócio dentro do painel.
- **Particione e agrupe (*cluster*) tabelas grandes** por data — reduz custo e tempo de consulta.
- **Versione o código** (SQL, dbt, notebooks) em Git.
- **Documente o dado** — dicionário de dados e origem de cada métrica evitam o "por que esse número está diferente?".
- **Monitore custo** desde o primeiro dia: alerta de orçamento e limite de bytes por consulta.

---

### Exemplo de projeto ponta a ponta

**Objetivo:** painel de vendas atualizado diariamente.

| Etapa | Stack Google | Stack Microsoft | Stack AWS |
|---|---|---|---|
| Origem | Cloud SQL | Azure SQL Database | RDS |
| Ingestão | Dataflow / Transfer | Data Factory | Glue |
| Lake | Cloud Storage | ADLS Gen2 | S3 |
| Warehouse | BigQuery | Synapse / Fabric | Redshift |
| Transformação | SQL + dbt | Data Factory / Databricks | dbt + Athena |
| BI | Looker Studio | Power BI | QuickSight |
| Agendamento | Cloud Scheduler | Data Factory triggers | EventBridge |

**Ideias de projeto para portfólio:**
- Carregar um CSV público no BigQuery, tratar com SQL e publicar um painel no Looker Studio.
- Criar um banco no Azure SQL, popular com dados fictícios de vendas e conectar ao Power BI.
- Ler uma API pública com Python, salvar em Cloud Storage/S3 e agendar a atualização diária.

---

## 9. Segurança e responsabilidade compartilhada

Na nuvem, a segurança é dividida:

- **O provedor** é responsável **pela** nuvem → data centers, hardware, rede física, hipervisor.
- **O cliente** é responsável **na** nuvem → quem acessa o quê, configuração dos serviços, criptografia dos próprios dados, senhas.

> A maioria dos vazamentos em nuvem não vem de falha do provedor, e sim de **bucket configurado como público** ou permissão excessiva.

**Boas práticas:**
- **Menor privilégio** → cada pessoa/sistema acessa só o necessário.
- **MFA** (autenticação em dois fatores) em todas as contas administrativas.
- **Criptografia** em repouso e em trânsito (geralmente ativada por padrão).
- **Logs e auditoria** → CloudTrail (AWS), Monitor (Azure), Cloud Logging (GCP).
- **Governança de custo** → alertas de orçamento, pois o pay-as-you-go também escala a conta.
- **LGPD** → atenção à região onde o dado pessoal fica armazenado.

---

## 10. Por que isso importa para quem trabalha com dados

- O dado que você vai analisar **provavelmente já está na nuvem** (S3, BigQuery, Blob Storage).
- Consultar terabytes sem servidor próprio só é viável por causa do modelo PaaS.
- Ferramentas do cotidiano — Colab, Power BI Service, Databricks — **são cloud**.
- Vagas de dados pedem, com frequência, ao menos noção de um provedor (AWS ou GCP costumam liderar).
- Entender IaaS/PaaS/SaaS ajuda a escolher a solução certa: nem sempre é preciso construir; muitas vezes basta assinar.
