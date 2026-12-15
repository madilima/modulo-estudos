import {LocalStorage} from "node-localstorage"
import {fileURLToPath} from "node:url"

// A pasta db fica sempre dentro do projeto, assim o save é o mesmo
const PASTA_PADRAO = fileURLToPath(new URL('../../db', import.meta.url))

// Cria um localStorage em arquivo e expõe helpers de leitura/escrita.
export const useLocalStorage = (pasta = PASTA_PADRAO) => {
    const localStorage = new LocalStorage(pasta)

    // Grava um texto simples.
    const setString = (key, value) =>{
        localStorage.setItem(key, value)
    }
    // Grava um objeto serializado em JSON.
    const setObject = (key, obj) =>{
        const objString = JSON.stringify(obj)

        localStorage.setItem(key, objString)
    }
    // Lê um texto simples.
    const getString = (key) =>{
        return localStorage.getItem(key)
    }
    // Lê e desserializa um objeto (null se a chave não existir).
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
