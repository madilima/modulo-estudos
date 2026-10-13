import indiceBruto from "../dados/indice.json"
import type { DetalheTopico, Indice, Material, Projeto, Texto, Topico } from "../tipos"

export const indice = indiceBruto as unknown as Indice
export const { perfil, topicos, publicados, repositorios } = indice

export function acharTopico(id: string): Topico | undefined {
  return topicos.find((topico) => topico.id === id)
}

/** Todos os textos do repositório, cada um sabendo de que tópico veio. */
export const materiais: (Material & { topico: Topico })[] = topicos.flatMap((topico) =>
  topico.materiais.map((material) => ({ ...material, topico }))
)

export const totais = {
  textos: materiais.length,
  topicos: topicos.length,
  trechos: topicos.reduce((soma, topico) => soma + topico.qtdeTrechos, 0),
  projetos: topicos.reduce((soma, topico) => soma + topico.projetos.length, 0) + publicados.length,
  minutos: materiais.reduce((soma, material) => soma + material.minutos, 0),
  palavras: materiais.reduce((soma, material) => soma + material.palavras, 0),
}

/**
 * O texto inteiro só é buscado quando alguém abre a leitura — são 233
 * arquivos, e baixar todos de uma vez seria vários MB à toa.
 */
const cache = new Map<string, Promise<Texto>>()
const cacheTopicos = new Map<string, Promise<DetalheTopico>>()

export function carregarTexto(apelido: string): Promise<Texto> {
  const guardado = cache.get(apelido)
  if (guardado) return guardado

  const pedido = fetch(`${import.meta.env.BASE_URL}textos/${apelido}.json`).then((resposta) => {
    if (!resposta.ok) throw new Error("Texto não encontrado: " + apelido)
    return resposta.json() as Promise<Texto>
  })

  cache.set(apelido, pedido)
  return pedido
}

/** Os trechos de código de um tópico, buscados só quando a página dele abre. */
export function carregarTrechos(id: string): Promise<DetalheTopico> {
  const guardado = cacheTopicos.get(id)
  if (guardado) return guardado

  const pedido = fetch(`${import.meta.env.BASE_URL}topicos/${id}.json`).then((resposta) => {
    if (!resposta.ok) throw new Error("Tópico não encontrado: " + id)
    return resposta.json() as Promise<DetalheTopico>
  })

  cacheTopicos.set(id, pedido)
  return pedido
}

// ---------------------------------------------------------------------------
// Feed
// ---------------------------------------------------------------------------

export type ItemFeed =
  | { tipo: "resumo"; data: string; material: Material; topico: Topico }
  | { tipo: "exemplo"; data: string; projeto: Projeto; topico: Topico }

/**
 * A linha do tempo da página inicial: cada resumo escrito e cada exemplo de
 * código, do mais recente para o mais antigo. A data vem do último commit que
 * mexeu no arquivo — o feed conta a história real do repositório.
 *
 * Projetos publicados ficam de fora daqui de propósito: eles moram em outros
 * repositórios e não têm data local. Aparecem fixados no meio do feed, como
 * um bloco à parte.
 */
export function montarFeed(): ItemFeed[] {
  const resumos: ItemFeed[] = materiais.map((material) => ({
    tipo: "resumo",
    data: material.atualizadoEm,
    material,
    topico: material.topico,
  }))

  const exemplos: ItemFeed[] = topicos.flatMap((topico) =>
    topico.projetos.map((projeto) => ({
      tipo: "exemplo" as const,
      data: indice.datas?.[projeto.caminho] ?? "",
      projeto,
      topico,
    }))
  )

  return [...exemplos, ...resumos].sort((a, b) => b.data.localeCompare(a.data))
}
