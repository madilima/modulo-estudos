/**
 * PERSISTÊNCIA - ACESSO AO DISCO
 *
 * O navegador tem `localStorage`, o Node não. A biblioteca `node-localstorage`
 * imita essa mesma API gravando arquivos em uma pasta: cada chave salva vira
 * um arquivo dentro de `db/` (ex.: `db/cresims`).
 *
 * Este arquivo não sabe nada sobre Cresims — só guarda e devolve dados. Quem
 * entende de Cresim é o stores/cresims.js, que fica uma camada acima.
 */
import {LocalStorage} from "node-localstorage"
import {fileURLToPath} from "url"

// A pasta db fica sempre dentro do projeto, assim o save é o mesmo
// independente de qual diretório o jogador usou para rodar `npm start`.
// (`import.meta.url` é o caminho DESTE arquivo, então subimos dois níveis.)
const PASTA_PADRAO = fileURLToPath(new URL('../../db', import.meta.url))

/**
 * Devolve um mini banco de dados apontando para uma pasta.
 *
 * O parâmetro `pasta` existe para os testes: eles passam uma pasta temporária
 * criada com `mkdtempSync` e assim não gravam por cima do save real do jogo.
 *
 * @param {string} [pasta] - onde os arquivos serão gravados.
 */
export const useLocalStorage = (pasta = PASTA_PADRAO) => {
    const localStorage = new LocalStorage(pasta)

    // --- Texto puro ---
    const setString = (key, value) =>{
        localStorage.setItem(key, value)
    }
    // --- Objetos/arrays: precisam virar texto (JSON) antes de gravar ---
    const setObject = (key, obj) =>{
        const objString = JSON.stringify(obj)

        localStorage.setItem(key, objString)
    }
    const getString = (key) =>{
        return localStorage.getItem(key)
    }
    /** Lê o texto salvo e converte de volta para objeto. Devolve null se não existir. */
    const getObject = (key) =>{
        const json = localStorage.getItem(key)
        if(json){
            return JSON.parse(json)
        }
        return null
    }
    return{
        setString,
        setObject,
        getObject,
        getString
    }
}
