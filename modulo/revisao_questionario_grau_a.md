# Revisão – Questionário Grau A

Resumo das questões, com a resposta indicada, a justificativa e uma dica para memorizar.

> ⚠️ **Atenção:** três questões têm margem de interpretação ou dependem de material específico da disciplina. Elas estão marcadas com **⚠️ Conferir** e valem uma checagem no material de aula.

---

## Parte 1 – Segurança da Informação

### Q1. Hacker monitora comunicação e obtém projetos confidenciais
**Resposta: b) Vazamento de conteúdo de mensagem**

- O hacker apenas **lê** o conteúdo, sem alterar nada nem se passar por ninguém: é um **ataque passivo** que viola a **confidencialidade**.
- *Modificação de mensagem* e *disfarce* são ataques ativos. *Análise de tráfego* observa só padrões (quem, quando, quanto), sem acessar o conteúdo.

💡 **Leu o conteúdo = vazamento. Só observou padrões = análise de tráfego.**

### Q2. Marketplace fora do ar por três horas na promoção
**Resposta: c) Disponibilidade**

- Disponibilidade garante que sistemas e dados estejam acessíveis quando necessário. Queda de serviço é falha de disponibilidade.
- Não houve vazamento (confidencialidade), alteração de dados (integridade) nem falsificação de identidade (autenticidade).

💡 **"Fora do ar" = disponibilidade.**

### Q3. Formatos em que uma informação confidencial pode estar
**Resposta: e) Todas as opções estão corretas**

- O que torna a informação confidencial é o **conteúdo**, não o formato: documento, planilha, vídeo, e-mail ou papel.

💡 **Informação valiosa pode estar em qualquer meio.**

### Q4. Planilha anexa bloqueia arquivos e pede R$ 50.000
**Resposta: d) Ransomware**

- Arquivos inacessíveis + pedido de pagamento = sequestro de dados.
- Trojan disfarça-se de programa legítimo; keylogger registra digitação; spyware espiona; backdoor abre acesso oculto.

💡 **Arquivos sequestrados + resgate = ransomware.**

### Q5. Ligação falsa do banco + banco sofreu violação de dados (ENISA) ⚠️ Conferir
**Resposta mais provável: e) Ameaças de engenharia social**

- A ligação se passando pelo banco para obter dados é **vishing** (phishing por voz), uma forma de engenharia social.
- **Ambiguidade:** a violação de dados do banco se enquadra em **c) Ameaças contra dados**. Os dados vazados provavelmente foram usados para tornar a ligação convincente. Se o material enfatizou violações de dados, a resposta esperada pode ser a **c**.

### Q6. E-mail falso da TI pede usuário e senha de professores
**Resposta: c) Um ativo humano**

- Nenhuma falha técnica foi explorada: os professores foram **enganados** (phishing/engenharia social).
- O sistema é o objetivo final, mas a vulnerabilidade explorada foi o comportamento humano.

💡 **Ataque funciona porque alguém foi enganado = ativo humano.** Defesa: treinamento e conscientização.

---

## Parte 2 – Legislação e LGPD

### Q7. Lei que deu validade jurídica a documentos eletrônicos assinados digitalmente
**Resposta: a) MP 2.200-2**

| Norma | Assunto |
|---|---|
| **MP 2.200-2/2001** | Cria a **ICP-Brasil** e dá validade jurídica à assinatura digital |
| Lei 11.829/2008 | Altera o ECA (combate à pornografia infantil) |
| Lei 12.737/2012 | **Lei Carolina Dieckmann** (crimes informáticos) |
| Lei 9.609/1998 | **Lei do Software** |
| Lei 13.709/2018 | **LGPD** |

### Q8. Qual NÃO é dado pessoal sensível (LGPD)?
**Resposta: c) Dados acadêmicos**

- Dados sensíveis (art. 5º, II): origem racial ou étnica, convicção religiosa, opinião política, filiação sindical ou a organização religiosa, filosófica ou política, saúde, vida sexual, dados genéticos e biométricos.
- Dados acadêmicos são dados pessoais **comuns**.

💡 **Sensível = dado que pode gerar discriminação.**

### Q9. Afirmações sobre GDPR, ANPD e agentes de tratamento
**Resposta: c) Apenas I e II estão corretas**

- **I – Correta:** a GDPR exige nível adequado de proteção para transferir dados, pressionando países e empresas a terem legislação própria.
- **II – Correta:** a ANPD fiscaliza a aplicação da LGPD.
- **III – Incorreta:** controlador e operador são **organizações**, não colaboradores. A pessoa designada internamente é o **encarregado (DPO)**.

💡 **Controlador e operador = organizações. Encarregado (DPO) = pessoa.**

---

## Parte 3 – SGSI e Política de Segurança

### Q10. O que NÃO é passo para implementar o SGSI
**Resposta: c) Desenvolver um software para gestão dos controles**

- Passos (ISO/IEC 27000): identificar ativos e requisitos → avaliar e tratar riscos → selecionar e implementar controles → monitorar, manter e melhorar.
- SGSI é um **sistema de gestão** (políticas, processos, pessoas), não um software.

### Q11. Desafio do SGSI NÃO citado pelos especialistas (artigo da semana 4) ⚠️ Conferir
**Palpite: b) Falta de capacitação do time de segurança da informação**

- As demais (resistência a mudança, cultura organizacional, investimento de TI não aplicado em segurança, falta de apoio da liderança) são desafios organizacionais muito citados na literatura.
- **Depende do artigo específico da disciplina.** Conferir na seção de resultados.

### Q12. Afirmações sobre Política de Segurança da Informação
**Resposta: b) Apenas a afirmação III está correta**

- **I – Incorreta:** o direcionamento estratégico está nas **diretrizes**, não nas normas.
- **II – Incorreta:** a política **deve** estar alinhada ao planejamento da organização desde o início.
- **III – Correta:** o escopo define ambientes e pessoas abrangidos pela política.

| Nível | Elemento | Função |
|---|---|---|
| Estratégico | **Diretrizes** | O quê e por quê |
| Tático | **Normas** | Regras |
| Operacional | **Procedimentos** | Como fazer |

---

## Parte 4 – Organizações, Cadeia de Valor e ERP

### Q13. Cadeia de Valor de Porter em empresa que desenvolve ERP
**Resposta: c)**

- Desenvolver o ERP é a atividade-fim, então faz parte de **Operações** (atividade primária).
- A empresa também usa TI interna para se gerir, e essa TI é atividade de **apoio**.

💡 **TI é primária quando é o que a empresa vende; é de apoio quando ajuda a empresa a funcionar.**

### Q14. Funções organizacionais, Marketing, Operações e Vendas
**Resposta: b) II, apenas**

- **I – Incorreta:** função ≠ departamento. A estrutura varia conforme a empresa.
- **II – Correta:** a satisfação do cliente (Marketing) depende da qualidade entregue (Operações).
- **III – Incorreta:** Vendas nem sempre fica dentro de Marketing.

💡 **"Cada", "todas", "sempre" em estrutura organizacional costumam indicar erro.**

### Q15. Afirmação verdadeira sobre ERP
**Resposta: c) Recebimento de mercadoria atualiza estoque e contas a pagar e desencadeia outras atividades**

- ERP integra processos **primários e de apoio**, não só um grupo.
- Vendas precisa consultar o estoque.
- Integração não significa acesso total: o acesso é controlado por perfil.

### Q16. Característica do ERP
**Resposta: a) Módulos integrados que podem ser adquiridos em separado**

- Módulos correspondem a processos, não a setores.
- ERP é **pacote pronto**, não sistema sob medida.
- Reduz, mas não elimina, o papel.
- Traz processos genéricos (boas práticas), não os específicos de cada empresa.

### Q17. Personalização que muda o funcionamento só para uma empresa
**Resposta: c) Customização**

| Termo | Significado |
|---|---|
| **Parametrização** | Configurar opções que o sistema já oferece |
| **Customização** | Alterar o sistema só para aquela empresa |
| **Localização** | Adaptar o ERP às exigências de um país (impostos, idioma, moeda) |
| **Atualização** | Nova versão liberada pelo fornecedor para todos |

### Q18. Sobre a implantação de ERP
**Resposta: d) A empresa terá oportunidade (ou necessidade) de revisar e melhorar seus processos**

- Competitividade não é automática; departamentos passam a ser integrados; o ciclo de vida continua após a implantação; a empresa segue dependente do fornecedor.

💡 **Implantar ERP é um projeto de mudança organizacional.**

---

## Parte 5 – Sistemas Produtivos (BoM, MRP, SKU)

### Q19. Ficha técnica / BoM
**Resposta: c) I e II, apenas**

- **I e II – Corretas:** a BoM lista componentes e quantidades e mostra a estrutura do produto.
- **III – Incorreta:** localização de armazenagem é papel da gestão de estoque/armazém (WMS).

💡 **BoM = do que o produto é feito, não onde ele está guardado.**

### Q20. MRP e MRP II
**Resposta: e) II e III, apenas**

- **I – Incorreta:** MRP e MRP II são diferentes e vieram **antes** do ERP.
- **II – Correta:** MRP II bem implantado reduz custos de produção.
- **III – Correta:** MRP II amplia o MRP para recursos de produção (máquinas, mão de obra) e outras áreas.

💡 **MRP (materiais) → MRP II (+ recursos de produção) → ERP (empresa toda).**

### Q21. Finalidade do SKU
**Resposta: c) Facilitar a identificação e rastreamento de itens de estoque**

- Código único para cada item, inclusive variações (cor, tamanho).

---

## Parte 6 – CRM

### Q22. Relacionar ferramentas às etapas do CRM ⚠️ Conferir
**Resposta mais provável: b) 2, 1, 3, 1, 3**

| Ferramenta | Etapa |
|---|---|
| BI / relatórios | 2 – Diferenciar |
| Cadastro de cliente no ERP | 1 – Identificar |
| Formulário Fale Conosco | 3 – Interagir |
| Página no Facebook | 1 – Identificar |
| Call Center | 3 – Interagir |

- **Ambiguidade:** Facebook e call center servem tanto para identificar quanto para interagir. Se o material tratar o Facebook como interação e o call center como identificação, a resposta seria **a) 2, 1, 3, 3, 1**.

### Q23. Compra em dinheiro sem informar CPF
**Resposta: a) Identificar o cliente**

- Sem identificação, as demais etapas (diferenciar, interagir, personalizar) não acontecem.

💡 **No CRM, sem identificar, nada mais acontece.**

### Q24. Categorias de CRM dos serviços da CRMPlus
**Resposta: e) Colaborativo, Operacional, Analítico, Colaborativo, Operacional**

| Serviço | Categoria |
|---|---|
| Integração com redes sociais | Colaborativo |
| Registro de produtos, orçamentos e pedidos | Operacional |
| Painéis gráficos | Analítico |
| Envio de e-mails | Colaborativo |
| Acompanhamento de oportunidades e fechamentos | Operacional |

💡 **Operacional = rotina. Colaborativo = canais de contato. Analítico = análise de dados.**

---

## Parte 7 – Arquitetura de Software

### Q25. Arquitetura em camadas (TCP/IP)
**Resposta: e) Camadas hierárquicas; cada uma usa os serviços da imediatamente inferior**

- Uma camada pode oferecer vários serviços, mas só à camada de cima. Não há limite fixo de camadas.

### Q26. MVC
**Resposta: b) I, II e III**

- **Model** = entidades e regras de negócio. **View** = interface. **Controller** = ponte entre as camadas.

### Q27. Arquitetura em 2 e 3 camadas
**Resposta: d) I, II e IV**

- **I – Correta:** 2 camadas: cliente (interface + regras) e servidor (dados).
- **II – Correta:** 3 camadas: apresentação, **domínio** e dados.
- **III – Incorreta:** não existe limite máximo de camadas.
- **IV – Correta:** a arquitetura em camadas busca a modularização.

### Q28. Padrões de projeto
**Resposta: c) Adapter e Facade são padrões estruturais**

| Grupo | Função | Exemplos |
|---|---|---|
| **Criacionais** | Criar objetos | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| **Estruturais** | Compor classes e objetos | Adapter, Facade, Bridge, Composite, Decorator, Proxy |
| **Comportamentais** | Interação entre objetos | Iterator, Observer, Strategy, Command, State |

### Q29. Exemplo de arquitetura pipes and filters
**Resposta: a) Compiladores**

- Fluxo em sequência: código-fonte → léxica → sintática → semântica → otimização → geração de código.
- Outros exemplos: comandos com `|` no Linux, processos de ETL.

💡 **Pipes and filters = linha de montagem de dados.**

### Q30. Outra vantagem da arquitetura cliente/servidor
**Resposta: b) Definição das responsabilidades entre os elementos**

- Mais clientes **sobrecarregam** o servidor; sobrecarga e indisponibilidade são **desvantagens**; segurança dos dados é **vantagem**.

### Q31. Definição de cliente/servidor
**Resposta: d) Servidores oferecem serviços e clientes usam os serviços**

- Quem inicia a comunicação é o **cliente**; pode haver **vários** servidores; a rede não precisa ser cabeada; a centralização também é vista como desvantagem.

💡 **Cliente pede, servidor atende.**

### Q32. Projeto de componentes
**Resposta: c) I, II e III estão corretas**

- **I:** é possível adquirir componentes reutilizáveis (desenvolvimento **com** reúso).
- **II:** dados, arquitetura e interfaces são a base do projeto de componentes.
- **III:** o projeto de componentes permite revisar correção e consistência com as demais representações do projeto.

**Conceitos do infográfico:**
- **Desenvolvimento para reúso:** criar componentes que serão reutilizados em outras aplicações.
- **Desenvolvimento com reúso:** criar aplicações usando componentes já existentes.
- **Componentes independentes:** especificados por suas interfaces, com separação entre interface e implementação.
- **Middleware:** software de apoio à integração de componentes.
- O projeto de componentes representa o software em um nível de abstração **próximo ao código**.

---

## Gabarito rápido

| Q | Resp. | Q | Resp. | Q | Resp. | Q | Resp. |
|---|---|---|---|---|---|---|---|
| 1 | b | 9 | c | 17 | c | 25 | e |
| 2 | c | 10 | c | 18 | d | 26 | b |
| 3 | e | 11 | b ⚠️ | 19 | c | 27 | d |
| 4 | d | 12 | b | 20 | e | 28 | c |
| 5 | e ⚠️ | 13 | c | 21 | c | 29 | a |
| 6 | c | 14 | b | 22 | b ⚠️ | 30 | b |
| 7 | a | 15 | c | 23 | a | 31 | d |
| 8 | c | 16 | a | 24 | e | 32 | c |
