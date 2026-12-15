# Questões resolvidas: SCM, ERP, SOA e Desenvolvimento Web

---

## 1. Ferramentas de SCM são indicadas para qual tipo de empresa?

**Resposta: c) Empresas que produzem ou vendem bens físicos e que possuem uma rede grande e complexa de fornecedores e parceiros.**

As ferramentas de SCM (Supply Chain Management) gerenciam o fluxo de materiais, informações e recursos entre fornecedores, fabricantes, distribuidores e clientes. Trazem mais benefício a empresas que lidam com bens físicos (estoques, logística, transporte) e cuja cadeia de suprimentos é extensa e complexa.

- **a** e **d** são amplas demais: empresas pequenas ou com cadeias simples geralmente não justificam o custo e a complexidade de um SCM.
- **b**: empresas de serviços não costumam ter uma cadeia de bens físicos que exija esse tipo de gestão.
- **e**: micro e pequenas empresas raramente têm uma rede de fornecedores complexa o suficiente.

---

## 2. Integração entre clientes e fornecedores por arquivos padronizados, geralmente via VAN

**Resposta: e) EDI – Intercâmbio Eletrônico de Dados.**

O EDI é a troca de documentos comerciais (pedidos, notas fiscais, avisos de embarque) entre empresas em formato eletrônico padronizado (EDIFACT, ANSI X12). A troca costuma passar por uma VAN, rede privada que recebe, traduz, armazena e entrega os arquivos com segurança.

- **TMS**: gestão de transportes e fretes.
- **MES**: execução da produção no chão de fábrica.
- **RFID**: identificação de itens por radiofrequência.
- **WMS**: gestão de armazém e estoque.

---

## 3. Características das etiquetas RFID

**Resposta: b) II, apenas.**

- **I – Falsa.** Quem precisa ficar alinhado e de frente para o leitor é o código de barras (leitura óptica). O RFID usa ondas de rádio e não exige linha de visada.
- **II – Verdadeira.** O RFID lê objetos em movimento, embalados e até várias etiquetas ao mesmo tempo.
- **III – Falsa.** A padronização mundial e nacional consolidada é do código de barras (GS1/EAN). O RFID tem padrões menos uniformes, com variação de frequências e protocolos.

---

## 4. Autonomia da equipe de implantação do ERP

**Resposta: b) Autogestão, definição de métodos e processos de trabalho, alinhados com objetivos da organização.**

Autonomia não é independência total: é a liberdade para a equipe se organizar e definir como vai trabalhar, sempre alinhada aos objetivos da organização e com apoio da alta direção.

- **a**: decisões sem interferência de outros níveis contrariam o alinhamento organizacional.
- **c** e **d**: orçamento e customizações dependem de aprovação da gestão ou de um comitê.
- **e**: os processos pós-implantação cabem às áreas de negócio.

---

## 5. Gestão de mudanças

**Resposta: e) Na fase de descongelamento, a empresa sensibiliza as pessoas sobre as possibilidades de mudança e que essa mudança será benéfica a todos.**

Modelo de Kurt Lewin: **descongelamento** (preparar e sensibilizar), **mudança/transição** (implantar o novo) e **recongelamento** (consolidar e estabilizar).

- **a**: e-mails periódicos sozinhos não resolvem; é preciso envolvimento, treinamento e diálogo.
- **b**: a transição não deve ser prolongada; isso gera insegurança e custo.
- **c**: o conhecimento anterior ajuda na adaptação e não deve ser ignorado.
- **d**: o modelo prevê uma fase de estabilização, que é benéfica.

---

## 6. FCS na implantação de ERP (Pietro e Maçada, 2010) – EXCEÇÃO

**Resposta: d) Customização máxima.**

A literatura recomenda **customização mínima**. Muitas customizações aumentam custo, prazo e complexidade e dificultam atualizações. As demais alternativas (apoio da alta administração, boa liderança, treinamento, seleção cuidadosa do pacote) são FCS clássicos.

---

## Resumo: Web Services e SOA

- **SOA ≠ web services.** SOA é um *estilo de arquitetura* baseado em serviços disponíveis em rede; web services são a forma mais comum de implementá-la.
- **Reuso e interoperabilidade:** reaproveita sistemas e investimentos de TI e integra tecnologias heterogêneas.
- **Padrões baseados em XML:** WSDL (descrição do serviço), SOAP (troca de mensagens), UDDI (registro e descoberta).
- **Desafios:** adoção **incremental**, com planejamento de quais serviços oferecer e como.
- **Benefícios:** menores custos de integração e maior flexibilidade.
- **Conceito-chave:** separação entre a **interface** (o quê) e a **implementação** (o como).
- **Atenção:** o conceito correto é **baixo acoplamento** entre componentes.

---

## 7. O que viabiliza que uma única ação do usuário dispare a execução de outros aplicativos?

**Resposta: d) APIs (Interface de Programação de Aplicações).**

As APIs permitem que uma aplicação acione funcionalidades de outras de forma transparente. Um clique em "finalizar compra" pode chamar APIs de pagamento, frete, estoque e e-mail nos bastidores.

- **SOAP** e **REST**: padrões/estilos para construir APIs.
- **Métodos HTTP**: operações usadas nas requisições.
- **XML**: formato de dados das mensagens.

---

## 8. Arquitetura orientada a aspectos

**Resposta: b) Um dos principais benefícios dessa arquitetura é a separação de interesses.**

A AOP isola em **aspectos** as funcionalidades que se espalham pelo sistema (log, segurança, transações, tratamento de erros).

- **a**: os **interesses transversais** são justamente o foco da AOP.
- **c**: **pointcuts** são o mecanismo que define onde o aspecto é aplicado, não uma desvantagem.
- **d**: testar aspectos é, na verdade, uma das dificuldades da abordagem.
- **e**: não há restrição de porte.

---

## 9. Implementação de serviços web no estado da arte (substituindo o SOAP)

**Resposta: d) Arquitetura RESTful.**

**REST** é o estilo arquitetural (princípios de Roy Fielding); **RESTful** são os serviços que implementam esses princípios. Como a pergunta fala em **implementação**, a resposta é RESTful.

- **a) CORBA/IIOP**: tecnologia ainda mais antiga que o SOAP.
- **b) REST**: estilo conceitual, não a implementação.
- **c) HTTP**: protocolo de transporte.
- **e) Web services/SOA**: contexto geral, que inclui o próprio SOAP.

---

## 10. Web Semântica

**Resposta: d) Pode-se dizer que a web semântica é uma evolução da web, a "web dos dados" e não só a "web de textos".**

A proposta é que o conteúdo tenha significado compreensível por máquinas, com dados estruturados e interligados.

- **a**: usa várias tecnologias além do XML: RDF, RDFS, OWL, SPARQL.
- **b**: o HTML é voltado à apresentação e não carrega semântica para máquinas.
- **c** e **e**: divisão de classes não é característica da web semântica (**e** lembra MVC).

---

## 11. Protocolo HTTP (estado, aplicação, métodos)

**Resposta: c) Apenas as afirmações II e III estão corretas.**

- **I – Falsa.** O HTTP é **sem estado** (*stateless*). Estado é mantido por cookies, sessões e tokens.
- **II – Verdadeira.** É protocolo de aplicação e base da Web.
- **III – Verdadeira.** Define métodos: GET, POST, PUT, DELETE etc.

---

## 12. Tecnologias de desenvolvimento web (HTTP, POST, CSS)

**Resposta: d) Apenas as afirmações II e III estão corretas.**

- **I – Falsa.** O HTTP é *stateless*, mas não *sessionless*: cookies permitem manter sessões.
- **II – Verdadeira.** Requisição POST tem cabeçalhos e corpo.
- **III – Verdadeira.** O CSS é aplicado aos elementos HTML e processado pelo navegador.

---

## 13. Aplicação de estilos CSS

**Resposta: e) Apenas as afirmações II e III estão corretas.**

- **I – Falsa.** Um elemento pode ser alvo de vários seletores, e as regras podem ser sobrepostas (cascata, especificidade, ordem, `!important`).
- **II – Verdadeira.** Uma classe (ex.: `.destaque`) pode ser usada em elementos de tipos diferentes.
- **III – Verdadeira.** `text-shadow` (texto) e `box-shadow` (caixa do elemento).

---

## 14. Arquitetura cliente-servidor

**Resposta: d) Apenas as afirmações I e III estão corretas.**

- **I – Verdadeira.** Os dados ficam centralizados nos servidores.
- **II – Falsa.** Os computadores em **data centers** são os servidores, não os clientes.
- **III – Verdadeira.** A comunicação usa HTTP/HTTPS.

---

## 15. Promises e AJAX em JavaScript

**Resposta: Apenas as afirmações II e III estão corretas.**
(Apareceu duas vezes com ordens diferentes: alternativa **c** na primeira versão e **d** na segunda.)

- **I – Falsa.** Promise representa operação **assíncrona**, não síncrona.
- **II – Verdadeira.** Chamadas AJAX tratam o retorno com função de sucesso e de erro (`success`/`error`, `.then()`/`.catch()`).
- **III – Verdadeira.** É possível encadear/aninhar chamadas assíncronas, por exemplo `fetch(url1).then(r => fetch(url2)).then(...)`.

---

## 16. Objeto JavaScript, alert e console.log

```javascript
var objeto1 = { firstname: "John", lastname: "Doe", idade: 35 };
objeto1["idade"] = "40";
objeto1["universidade"] = { nome: "Universidade do Vale do Rio dos Sinos", apelido: "Unisinos" };
alert(objeto1);
console.log(objeto1);
```

**Resposta: e) Todas estão erradas.**

- **I – Falsa.** JavaScript tem **tipagem dinâmica**; atribuir `"40"` a `idade` é válido.
- **II – Falsa.** `console.log` mostra o objeto completo, mas `alert` exibe apenas `[object Object]`. Para ver os dados: `alert(JSON.stringify(objeto1))`.
- **III – Falsa.** É um **objeto literal**; não existe classe `Aluno` no código.

---

## 17. Number, notação científica e length

**Resposta: e) Apenas as afirmações II e III estão corretas.**

- **I – Falsa.** `2e-5` = 0.00002, valor **positivo**. O negativo é o expoente. Negativo seria `-2e-5`.
- **II – Verdadeira.** `Number` representa inteiros e reais (ponto flutuante de 64 bits).
- **III – Verdadeira.** `length` indica a quantidade de elementos do array.

---

## 18. prompt, comparação e concatenação

```javascript
var a = 5000;
var b = prompt("Digite um valor");
if (a == b) {
   console.log("A e B são iguais");
} else {
   var c = b + a;
   console.log("Resultado de A + B é " + c);
}
```

**Resposta: b) Todas estão erradas.**

O `prompt` sempre retorna uma **string**.

- **I – Falsa.** Com 1000, `"1000" + 5000` concatena e resulta em `"10005000"`, não 6000.
- **II – Falsa.** O `==` converte tipos: `"5000" == 5000` é `true`, então a mensagem **é exibida**. Só não seria com `===`.
- **III – Falsa.** Com letras, o `+` concatena (`"abc5000"`), sem gerar `NaN`. `NaN` aparece em `"abc" - 5000` ou `Number("abc")`.
