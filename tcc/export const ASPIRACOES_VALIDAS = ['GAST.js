export const ASPIRACOES_VALIDAS = ['GASTRONOMIA', 'PINTURA', 'JOGOS', 'JARDINAGEM', 'MUSICA']


// Aspiração precisa estar entre as permitidas (comparação sem diferenciar maiúsculas).
    if (!ASPIRACOES_VALIDAS.includes(aspiracao.toUpperCase())){
        throw new Error('Aspiração passada é inválida, verifique se não existe inconsistências');
    }

    //mesma coisa que:


    if (
        aspiracao.toUpperCase() !== 'GASTRONOMIA' &&
        aspiracao.toUpperCase() !== 'PINTURA' &&
        aspiracao.toUpperCase() !== 'JOGOS' &&
        aspiracao.toUpperCase() !== 'JARDINAGEM' &&
        aspiracao.toUpperCase() !== 'MUSICA'
    ){
        throw new Error('Aspiração passada é inválida, verifique se não existe inconsistências');
    }