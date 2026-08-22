import {LocalStorage} from "node-localstorage"
import {fileURLToPath} from "node:url"

// A pasta db fica sempre dentro do projeto, assim o save é o mesmo
const PASTA_PADRAO = fileURLToPath(new URL('../../db', import.meta.url))

export const useLocalStorage = (pasta = PASTA_PADRAO) => {
    const localStorage = new LocalStorage(pasta)

    const setString = (key, value) =>{
        localStorage.setItem(key, value)
    }
    const setObject = (key, obj) =>{
        const objString = JSON.stringify(obj)

        localStorage.setItem(key, objString)
    }
    const getString = (key) =>{
        return localStorage.getItem(key)
    }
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
    } // Retorna um objeto contendo as funções de set e get para strings e objetos, permitindo que o usuário interaja com o armazenamento local de forma simples
}
