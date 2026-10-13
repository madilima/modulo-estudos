// Velocidade alterada para o jogador

// Multiplicadores de velocidade aceitos pelo jogo.
const VELOCIDADES = [1, 2, 4];

// Estado global da velocidade atual (começa em 1x).
let velocidade = 1;

// Lê a velocidade atual.
export function obterVelocidade(){
    return velocidade;
}

// Troca a velocidade, aceitando só os valores da lista.
export function definirVelocidade(nova){

    if (!VELOCIDADES.includes(nova)){
        throw new Error(`Velocidade inválida. Escolha entre: ${VELOCIDADES.join(', ')}.`);
    }

    velocidade = nova;
}

export { VELOCIDADES };
