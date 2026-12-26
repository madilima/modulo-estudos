# Notas de implementação

Decisões tomadas para transformar o enunciado do README em código, e como cada
uma foi conferida contra o teste de mesa.

## Estrutura

```
src/
  api/
    http.js                 chamada GET + parse de JSON (fetch injetável)
    corridaMalucaApi.js     obterPistas/obterPista, obterCorredores/obterCorredor
  dominio/
    atributos.js            atributo da rodada, vantagem de terreno, debuff da pista
    relacoes.js             buff de aliado e debuff de inimigo
    corredor.js             criarCorredor (personagem + aliado/inimigo)
    movimento.js            velocidade total, buff de posição, próxima posição
    corrida.js              rodada, vencedor e corrida completa
index.js                    demonstração: busca pista/personagens na API e corre
```

O domínio é todo escrito com funções puras: nenhuma função altera o estado que
recebe, cada rodada devolve um estado novo (`{ posicoes, passagens }`).

## Regras e como foram interpretadas

**Atributo da rodada.** Rodadas 1–3 usam `aceleracao`; rodadas múltiplas de 4
usam `drift`; as demais usam `velocidade`.

**Vantagem de terreno.** `+2` quando `corredor.vantagem === pista.tipo`.

**Debuff da pista.** Sempre atrapalha, então é normalizado para negativo
(`-Math.abs(pista.debuff)`), independente do sinal que vier no JSON.

**Aliado/inimigo.** Distância de até 2 casas (para mais ou para menos) vale `+1`
para o aliado e `-1` para o inimigo. A distância é medida com as posições do
**início da rodada**, então a ordem dos corredores no array não muda o cálculo.
Aliado ou inimigo que não está na corrida não influencia nada.

**Velocidade total ≤ 0.** O corredor fica parado — nunca anda para trás.

**Dick Vigarista.** Se o movimento calculado o levaria a `posicao >= tamanho`,
ele não anda naquela rodada (parou para trapacear). Como isso vale para toda
rodada, na prática ele nunca vence.

**Buff de posição (a parte mais ambígua do enunciado).** Duas frases do README
guiaram a implementação:

1. *"se o corredor parar exatamente nessa posição, o buff não é aplicado"* → o
   trecho percorrido é `[posicaoAtual, posicaoAtual + avanco)`: fechado no
   início, aberto no fim. Quem para em cima da posição não ganha nada; quem
   estava parado nela e sai na rodada seguinte, aí sim, passa por ela.
2. *"o buff acumula para os corredores seguintes que ainda não passaram pela
   posição"* → cada posição guarda quantos corredores já passaram por ela, e o
   valor recebido é justamente esse acumulado. O 1º a passar ganha `+0`, o 2º
   `+1`, o 3º `+2`.

Essa leitura reproduz o teste de mesa do README em 5 das 6 passagens por buff
(inclusive o `+2` do Peter Perfeito na 5ª rodada, que só se explica pelo
acúmulo, e o `+0` dele na 6ª, quando ele para exatamente na casa 17).

**Única divergência:** o README dá `+1` de buff para a Penélope na 5ª rodada
(`14 → 18`), mas ali ela pararia exatamente na casa 17, que é justamente o caso
que a regra 1 exclui — e o Peter, na mesma situação na rodada seguinte, não
recebe o buff no próprio README. Ou seja, as duas linhas do teste de mesa se
contradizem. A implementação segue a regra escrita em prosa: a Penélope termina
a 5ª rodada em 17 em vez de 18. Na 6ª rodada ela volta a bater com o README
(21/30), porque aí ela sai de cima da casa 17 e recebe o acúmulo.

## Testes

`npm test` roda a suíte com o test runner nativo do Node 24. Além dos 14 testes
obrigatórios do `expected_tests.txt`, há testes para o teste de mesa completo,
limite de rodadas, validações e erros de HTTP. As chamadas HTTP são testadas com
um `fetch` falso, então a suíte não depende de rede.

`npm start` roda a corrida de verdade, lendo pista e personagens da pasta `dados/`.
