// oneko.js: https://github.com/adryd325/oneko.js
// Trazido do meu outro portfólio: github.com/madilima/vscode-portfolio
//
// O gato persegue o cursor, cansa, senta, dorme e arranha a parede quando
// chega na borda da tela. Quem pediu menos movimento ao sistema não o vê.

const SPRITES: Record<string, [number, number][]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  scratchWallN: [
    [0, 0],
    [0, -1],
  ],
  scratchWallS: [
    [-7, -1],
    [-6, -2],
  ],
  scratchWallE: [
    [-2, -2],
    [-2, -3],
  ],
  scratchWallW: [
    [-4, 0],
    [-4, -1],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
}

const VELOCIDADE = 10

/** Solta o gato na página. Devolve a função que o recolhe. */
export function soltarOneko(): () => void {
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (semMovimento) return () => {}

  const gato = document.createElement("div")

  let gatoX = 32
  let gatoY = 32
  let mouseX = window.innerWidth / 2
  let mouseY = window.innerHeight / 2

  let quadros = 0
  let ocioso = 0
  let animacaoOciosa: string | null = null
  let quadroOcioso = 0
  let ultimoQuadro: number | undefined

  gato.id = "oneko"
  gato.ariaHidden = "true"
  gato.style.width = "32px"
  gato.style.height = "32px"
  gato.style.position = "fixed"
  gato.style.pointerEvents = "none"
  gato.style.imageRendering = "pixelated"
  gato.style.left = `${gatoX - 16}px`
  gato.style.top = `${gatoY - 16}px`
  gato.style.zIndex = "60"
  gato.style.backgroundImage = `url(${import.meta.env.BASE_URL}oneko-classic.gif)`

  document.body.appendChild(gato)

  function aoMover(evento: MouseEvent) {
    mouseX = evento.clientX
    mouseY = evento.clientY
  }

  document.addEventListener("mousemove", aoMover)

  function desenhar(nome: string, quadro: number) {
    const conjunto = SPRITES[nome] ?? SPRITES.idle
    const sprite = conjunto[quadro % conjunto.length]
    gato.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`
  }

  function zerarOcio() {
    animacaoOciosa = null
    quadroOcioso = 0
  }

  function descansar() {
    ocioso += 1

    // De vez em quando (~20s parado) o gato inventa alguma coisa para fazer.
    if (ocioso > 10 && Math.floor(Math.random() * 200) === 0 && animacaoOciosa == null) {
      const opcoes = ["sleeping", "scratchSelf"]

      if (gatoX < 32) opcoes.push("scratchWallW")
      if (gatoY < 32) opcoes.push("scratchWallN")
      if (gatoX > window.innerWidth - 32) opcoes.push("scratchWallE")
      if (gatoY > window.innerHeight - 32) opcoes.push("scratchWallS")

      animacaoOciosa = opcoes[Math.floor(Math.random() * opcoes.length)]
    }

    switch (animacaoOciosa) {
      case "sleeping":
        if (quadroOcioso < 8) {
          desenhar("tired", 0)
          break
        }
        desenhar("sleeping", Math.floor(quadroOcioso / 4))
        if (quadroOcioso > 192) zerarOcio()
        break

      case "scratchWallN":
      case "scratchWallS":
      case "scratchWallE":
      case "scratchWallW":
      case "scratchSelf":
        desenhar(animacaoOciosa, quadroOcioso)
        if (quadroOcioso > 9) zerarOcio()
        break

      default:
        desenhar("idle", 0)
        return
    }

    quadroOcioso += 1
  }

  function passo() {
    quadros += 1

    const difX = gatoX - mouseX
    const difY = gatoY - mouseY
    const distancia = Math.sqrt(difX ** 2 + difY ** 2)

    if (distancia < VELOCIDADE || distancia < 48) {
      descansar()
      return
    }

    animacaoOciosa = null
    quadroOcioso = 0

    // Susto antes de sair correndo atrás do cursor.
    if (ocioso > 1) {
      desenhar("alert", 0)
      ocioso = Math.min(ocioso, 7) - 1
      return
    }

    let direcao = ""
    direcao += difY / distancia > 0.5 ? "N" : ""
    direcao += difY / distancia < -0.5 ? "S" : ""
    direcao += difX / distancia > 0.5 ? "W" : ""
    direcao += difX / distancia < -0.5 ? "E" : ""
    desenhar(direcao, quadros)

    gatoX -= (difX / distancia) * VELOCIDADE
    gatoY -= (difY / distancia) * VELOCIDADE

    gatoX = Math.min(Math.max(16, gatoX), window.innerWidth - 16)
    gatoY = Math.min(Math.max(16, gatoY), window.innerHeight - 16)

    gato.style.left = `${gatoX - 16}px`
    gato.style.top = `${gatoY - 16}px`
  }

  let pedido = 0

  function aoQuadro(instante: number) {
    if (!gato.isConnected) return

    if (!ultimoQuadro) ultimoQuadro = instante
    if (instante - ultimoQuadro > 100) {
      ultimoQuadro = instante
      passo()
    }

    pedido = window.requestAnimationFrame(aoQuadro)
  }

  pedido = window.requestAnimationFrame(aoQuadro)

  return () => {
    window.cancelAnimationFrame(pedido)
    document.removeEventListener("mousemove", aoMover)
    gato.remove()
  }
}
