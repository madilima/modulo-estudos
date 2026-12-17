# Lista 02: tratar os dados de `tempo.csv` (enunciado)

> Solução comentada: [lista-02-tempo.md](lista-02-tempo.md) · Código: [lista-02-tempo.R](lista-02-tempo.R) · Teoria: [capítulo 11](../capitulos/11-limpeza-e-tratamento-de-dados.md)

A base [`dados/tempo.csv`](../dados/tempo.csv) registra, a cada dia, o tempo e se foi possível jogar ao ar livre. Separador: ponto e vírgula.

Trate os dados para que cada coluna respeite o seu domínio:

| Coluna | Domínio |
|--------|---------|
| Aparência | sol, nublado, chuva |
| Temperatura | −130 a 130 °F |
| Umidade | 0 a 100 |
| Vento | VERDADEIRO, FALSO |
| Jogar | sim, nao |

E trate os valores `NA`.

Passos sugeridos:

1. Importe a base tratando célula vazia como `NA` e texto como fator. Use `summary()` para encontrar os problemas.
2. Corrija a Aparência fora do domínio.
3. Corrija a Temperatura fora do domínio.
4. Corrija a Umidade fora do domínio e os `NA` dela.
5. Trate os `NA` de Vento.
6. Confira se Jogar está dentro do domínio.
7. Confira que não sobrou nenhum `NA` e que nenhuma categoria tem níveis vazios.

> 📌 A base deste repositório foi montada para estudo, com os mesmos tipos de problema da base usada na aula 62 ("Faça você mesmo") da Formação Cientista de Dados.
