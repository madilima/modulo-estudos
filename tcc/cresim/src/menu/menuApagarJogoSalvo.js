import { perguntar } from './perguntar.js';
import { cresims, apagarCresims } from '../stores/cresims.js';

// Apaga o save, pedindo confirmação antes.
async function menuApagarJogoSalvo(){

    if (cresims.length === 0){
        console.log('\n🚫 Não existe jogo salvo para apagar.');
        return;
    }

    console.log(`\n⚠️  Isso vai apagar ${cresims.length} Cresim(s) para sempre.`);

    const RESPOSTA = await perguntar('❓ Tem certeza? (s/n)');

    // Qualquer resposta diferente de "s" cancela a operação.
    if (RESPOSTA.trim().toLowerCase() !== 's'){
        console.log('\n❌ Nada foi apagado.');
        return;
    }

    apagarCresims();

    console.log('\n✔️  Jogo salvo apagado.');
}

export { menuApagarJogoSalvo };

