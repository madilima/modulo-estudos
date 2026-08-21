/**
 * O fundo animado: três manchas de luz que se movem devagar sobre uma grade
 * fina. É só CSS (veja `index.css`) — nenhum canvas, nenhum listener, e
 * parado para quem pediu menos movimento no sistema.
 */
export function Fundo() {
  return (
    <div className="fundo" aria-hidden="true">
      <div className="fundo__mancha fundo__mancha--um" />
      <div className="fundo__mancha fundo__mancha--dois" />
      <div className="fundo__mancha fundo__mancha--tres" />
      <div className="fundo__grade" />
      <div className="fundo__veu" />
    </div>
  )
}
