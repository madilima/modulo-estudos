// Hook personalizado: busca um CEP na API pública ViaCEP
import { useEffect, useState } from 'react'

export type Endereco = {
  cep: string
  logradouro: string
  bairro: string
  localidade: string
  uf: string
}

type Resultado =
  | { status: 'sucesso'; endereco: Endereco }
  | { status: 'erro'; mensagem: string }

export type EstadoCep = { status: 'ocioso' } | { status: 'carregando' } | Resultado

export function useBuscaCep(cep: string): EstadoCep {
  // Guardamos a resposta JUNTO com o CEP a que ela pertence
  const [resposta, setResposta] = useState<{ cep: string; resultado: Resultado } | null>(null)
  const digitos = cep.replace(/\D/g, '')

  useEffect(() => {
    if (digitos.length !== 8) return

    // AbortController cancela a requisição se o CEP mudar antes da resposta
    // chegar (evita mostrar o endereço de um CEP antigo: "race condition")
    const controle = new AbortController()

    fetch(`https://viacep.com.br/ws/${digitos}/json/`, { signal: controle.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Erro HTTP ${r.status}`)
        return r.json()
      })
      .then((dados: Endereco & { erro?: boolean | string }) => {
        setResposta({
          cep: digitos,
          resultado: dados.erro
            ? { status: 'erro', mensagem: 'CEP não encontrado' }
            : { status: 'sucesso', endereco: dados },
        })
      })
      .catch((erro: unknown) => {
        if (erro instanceof DOMException && erro.name === 'AbortError') return
        setResposta({
          cep: digitos,
          resultado: { status: 'erro', mensagem: 'Falha na conexão com o ViaCEP' },
        })
      })

    // Função de LIMPEZA: roda antes do próximo efeito e ao desmontar
    return () => controle.abort()
  }, [digitos])

  // "ocioso" e "carregando" são DERIVADOS durante a renderização,
  // em vez de chamar setState dentro do efeito
  if (digitos.length !== 8) return { status: 'ocioso' }
  if (resposta?.cep !== digitos) return { status: 'carregando' }
  return resposta.resultado
}
