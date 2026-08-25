import { energiaMaxima } from '../cresim/energia.js';
import { MAXIMO_HIGIENE } from '../cresim/higiene.js';
import { calcularNivelRelacionamento } from '../cresim/relacionamentos.js';
import { ASPIRACOES_VALIDAS } from '../cresim/criacao.js';

// Ficha completa do Cresim: barras, habilidades, inventário e relacionamentos.
function mostrarInformacoes(cresim){

    // Cada barra tem 15 blocos preenchidos proporcionalmente ao valor atual.
    const barraEnergia = "█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));
    const barraHigiene = "█".repeat(Math.floor(cresim.pontosDeHigiene / 28 * 15)) + "░".repeat(15 - Math.floor(cresim.pontosDeHigiene / 28 * 15));
    const barraVida = "█".repeat(Math.floor(cresim.vida / 3600000 * 15)) + "░".repeat(15 - Math.floor(cresim.vida / 3600000 * 15));
    const status = cresim.ocupado === true ? `${cresim.nome} está ocupado` : `${cresim.nome} está disponível`


    console.log(`
╔═══════════════════════════════════╗
         👤 ${cresim.nome}          
╚═══════════════════════════════════╝
  💰 ${cresim.cresceleons} | 🗓️  ${cresim.dia} | ${cresim.aspiracao}  
                          
 ❤️  Vida     ${barraVida}  ${cresim.vida}ms             
 ⚡ Energia  ${barraEnergia}  ${cresim.energia}/${energiaMaxima}
 🚿 Higiene  ${barraHigiene}  ${cresim.pontosDeHigiene}/${MAXIMO_HIGIENE}

 🛠️  ${mostrarHabilidades(cresim)}

 🎒  ${mostrarInventario(cresim)}

 🫂  ${mostrarRelacionamentos(cresim)}

 💼 status: ${status}
`);
}

// Monta o texto com pontos e senioridade de cada aspiração.
function mostrarHabilidades(cresim){

    // O Cresim começa JUNIOR com 0 pontos em todas, entao mostramos as 5 sempre.
    let texto = 'Habilidades:';

    for (const habilidade of ASPIRACOES_VALIDAS){
        const PONTOS = cresim.pontuacoesAspiracoes[habilidade] || 0;
        const NIVEL = cresim.senioridadeAspiracoes[habilidade] || 'JUNIOR';
        const MARCA = habilidade === cresim.aspiracao ? ' <- aspiração' : '';
        texto +=`\n   ${habilidade}: ${PONTOS} pontos (${NIVEL})${MARCA}\n`;
    }

    return texto;
}

// Lista os itens comprados (ou avisa que está vazio).
function mostrarInventario(cresim){

    if (cresim.inventario.length === 0){
        return 'Inventário: vazio';
    }

    let texto = 'Inventário:';

    for (const item of cresim.inventario){
        texto += `  ${item.nome} (${item.pontos} pontos)\n`;
    }

    return texto; 
}

// Lista cada Cresim conhecido com os pontos e o nível do relacionamento.
function mostrarRelacionamentos(cresim){

    const NOMES = Object.keys(cresim.relacionamentos);

    if (NOMES.length === 0){
        return 'Relacionamentos: nenhum ainda\n'
    }

    let texto = 'Relacionamentos:';

    console.log('Relacionamentos:');

    for (const nome of NOMES){
        const PONTOS = cresim.relacionamentos[nome];
        texto += `  ${nome}: ${PONTOS} pontos (${calcularNivelRelacionamento(PONTOS)})\n`;
    }

    return texto;
}

export { mostrarInformacoes };
