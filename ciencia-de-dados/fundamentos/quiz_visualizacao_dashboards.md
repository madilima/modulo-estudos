# Quiz: Visualização de Dados e Dashboards

> Dez questões comentadas sobre percepção visual, escolha do gráfico, *data-ink ratio*, boxplot e boas práticas de dashboard.
>
> A teoria está em [visualizacao-graficos-dashboards.md](visualizacao-graficos-dashboards.md), e a aplicação em uma reunião simulada está em [caso-dashboard-marketing.md](caso-dashboard-marketing.md).

---

## 1. Qual é a opção falsa sobre a capacidade de percepção do cérebro humano?

- [ ] Temos dificuldade de distinguir dados que usam saturação.
- [x] **O cérebro tem maior capacidade de perceber volume do que ângulos.**
- [ ] Distinguimos melhor dados em uma escala do que dados representados por uma área.
- [ ] Temos certa facilidade de distinguir dados em uma escala não alinhada.

**Explicação:** É o contrário: percebemos ângulos melhor do que volume. No ranking de Cleveland e McGill, da leitura mais precisa para a menos precisa, vêm posição em escala comum, posição em escala não alinhada, comprimento, ângulo, área, volume e, por último, saturação de cor.

---

## 2. Um dashboard tem 5 gráficos: 1 no canto superior esquerdo, 2 no superior direito, 3 no centro, 4 no inferior esquerdo e 5 no inferior direito. Em quais áreas ficam os 2 mais importantes?

- [ ] 1 e 2
- [x] **1 e 3**
- [ ] 3 e 2
- [ ] 4 e 3

**Explicação:** Segundo Stephen Few, o canto superior esquerdo (onde a leitura começa) e o centro são as áreas de maior ênfase. O superior direito e o inferior esquerdo são neutros, e o inferior direito é o de menor destaque. O centro só ganha essa força quando se diferencia do que está em volta, com espaço em branco ou contraste.

---

## 3. Qual opção melhor define o conceito de Data-Ink Ratio, criado por Edward Tufte?

- [ ] Todo gráfico deve ter um título.
- [ ] Jamais usar ornamentos em gráficos.
- [x] **Maximizar o uso da tinta para mostrar dados.**
- [ ] Produzir gráficos usando apenas a cor preta.

**Explicação:** O data-ink ratio é a tinta usada nos dados dividida pela tinta total do gráfico; quanto mais perto de 1, melhor. "Tinta" é qualquer elemento visual, de qualquer cor. Reduzir ornamentos é uma consequência do princípio, não a definição dele.

---

## 4. Qual é o melhor gráfico para comparar dois valores contínuos?

- [ ] Histograma
- [ ] Gráfico de barras
- [ ] Boxplot
- [x] **Gráfico de dispersão**

**Explicação:** A dispersão põe uma variável contínua em cada eixo e mostra a relação entre elas: correlação, grupos e outliers. O histograma mostra uma variável só, as barras comparam categorias e o boxplot resume uma distribuição.

---

## 5. Qual é a afirmação falsa sobre gráficos de setores (pizza)?

- [x] **Não devem ser usados.**
- [ ] São bons para comparar partes de um todo.
- [ ] Por usarem ângulos, nosso cérebro pode ter dificuldade para distinguir dados.
- [ ] Devem ser usados quando não é necessária precisão.

**Explicação:** O erro está na generalização. A pizza tem limitações, mas funciona para passar uma ideia geral de partes de um todo, com poucas fatias e diferenças visíveis. Quando a comparação precisa ser exata, barras são a melhor escolha.

---

## 6. Quais gráficos são recomendados para analisar a distribuição de uma variável contínua?

- [x] **Boxplot e histograma**
- [ ] Dispersão e setores
- [ ] Boxplot e setores
- [ ] Dispersão e histograma

**Explicação:** Os dois se complementam: o histograma mostra a forma da distribuição (concentração, assimetria, mais de um pico), e o boxplot resume mediana, quartis e outliers. A dispersão relaciona duas variáveis, e setores servem para dados categóricos.

---

## 7. Quais gráficos são recomendados para visualizar dados categóricos?

- [ ] Histograma e barras
- [ ] Barras e boxplot
- [x] **Barras e setores**
- [ ] Histograma e boxplot

**Explicação:** Barras comparam o valor de cada categoria, e setores mostram quanto cada uma representa do total. O histograma se parece com o gráfico de barras, mas o eixo x dele tem faixas numéricas contínuas, sem espaço entre as barras e em ordem fixa.

---

## 8. Ao revisar um dashboard pelas boas práticas, qual destes itens você não aplicaria?

- [ ] Verificar se existe um número excessivo de elementos.
- [x] **Verificar se todos os elementos estão nas áreas de mais ênfase (superior esquerda e central).**
- [ ] Verificar se o dashboard trata de um mesmo assunto (tema único).
- [ ] Trocar por barras os gráficos de setores que precisam de maior precisão.

**Explicação:** O problema está na palavra "todos". As áreas de ênfase são para os elementos mais importantes: se tudo tem destaque, nada se destaca. As outras três são boas práticas.

---

## 9. Qual gráfico é ideal para comparar variáveis contínuas, mas pode apresentar sobreposição de dados?

- [ ] Boxplot
- [ ] Barras
- [x] **Dispersão**
- [ ] Setores

**Explicação:** A dispersão desenha um ponto por observação, então com muitos dados os pontos caem uns sobre os outros (overplotting). Transparência, pontos menores, jitter, hexbin e amostragem reduzem o problema. O boxplot quase não sofre com isso porque resume os dados.

---

## 10. Em um boxplot, o que representa um ponto isolado além do fim da haste?

- [ ] 3º quartil
- [ ] Desvio padrão
- [ ] Mediana
- [x] **Observação fora do padrão (outlier)**

**Explicação:** Pela regra mais usada, é outlier o valor acima de Q3 + 1,5 × IQR ou abaixo de Q1 − 1,5 × IQR. Com Q1 = 19 e Q3 = 37, o IQR é 18 e o limite superior é 64, então um ponto em 77 é outlier. O 3º quartil é o topo da caixa, a mediana é a linha dentro dela e o desvio padrão não aparece no boxplot.
