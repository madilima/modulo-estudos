import { useState } from 'react'

/**
 * Estado e comportamento comuns a todos os formulários controlados do sistema.
 *
 * - alterar(evento): serve para qualquer <input>/<textarea> com o atributo "name"
 * - definir(campo, valor): para selects numéricos, checkboxes e valores calculados
 * - alternarNaLista(campo, item): marca/desmarca um item numa lista (ex.: pré-requisitos)
 * - enviar(problemas, salvar): mostra os problemas ou chama salvar() e trata o erro da API
 */
export function useFormulario(valoresIniciais) {
  const [iniciais] = useState(valoresIniciais)
  const [valores, setValores] = useState(valoresIniciais)
  const [erros, setErros] = useState([])
  const [enviando, setEnviando] = useState(false)

  function alterar(evento) {
    const { name, value, type } = evento.target
    const valor = type === 'number' && value !== '' ? Number(value) : value
    setValores((atuais) => ({ ...atuais, [name]: valor }))
  }

  function definir(campo, valor) {
    setValores((atuais) => ({ ...atuais, [campo]: valor }))
  }

  function alternarNaLista(campo, item) {
    setValores((atuais) => {
      const lista = atuais[campo]
      return { ...atuais, [campo]: lista.includes(item) ? lista.filter((x) => x !== item) : [...lista, item] }
    })
  }

  function redefinir(novosValores = iniciais) {
    setValores(novosValores)
    setErros([])
  }

  async function enviar(problemas, salvar) {
    setErros(problemas)
    if (problemas.length) return
    setEnviando(true)
    try {
      await salvar()
    } catch (erro) {
      setErros(erro.detalhes?.length ? erro.detalhes : [erro.message])
    } finally {
      setEnviando(false)
    }
  }

  return { valores, alterar, definir, alternarNaLista, redefinir, erros, enviando, enviar }
}
