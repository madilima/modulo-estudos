// Pequenos componentes visuais reutilizados em várias telas.
import { useEffect } from 'react'
import { descreverHorario, descreverHorarioCurto } from '../../shared/regras.js'

export function CabecalhoPagina({ titulo, subtitulo, icone, children }) {
  return (
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
      <div>
        <h1 className="h3 mb-1">
          {icone && <i className={`bi bi-${icone} text-primary me-2`} aria-hidden="true" />}
          {titulo}
        </h1>
        {subtitulo && <p className="text-body-secondary mb-0">{subtitulo}</p>}
      </div>
      {children && <div className="d-flex flex-wrap gap-2 d-print-none">{children}</div>}
    </div>
  )
}

export function Carregando({ texto = 'Carregando dados...' }) {
  return (
    <div className="d-flex align-items-center justify-content-center gap-2 py-5 text-body-secondary" role="status">
      <div className="spinner-border spinner-border-sm" aria-hidden="true" />
      {texto}
    </div>
  )
}

export function MensagemErro({ mensagem, aoTentarNovamente }) {
  return (
    <div className="alert alert-danger d-flex flex-wrap align-items-center gap-3" role="alert">
      <i className="bi bi-wifi-off fs-4" aria-hidden="true" />
      <div className="flex-grow-1">{mensagem}</div>
      {aoTentarNovamente && (
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={aoTentarNovamente}>
          Tentar novamente
        </button>
      )}
    </div>
  )
}

export function ListaErros({ erros }) {
  if (erros.length === 0) return null
  return (
    <div className="alert alert-danger py-2" role="alert">
      <ul className="mb-0 ps-3">
        {erros.map((erro) => (
          <li key={erro}>{erro}</li>
        ))}
      </ul>
    </div>
  )
}

export function EstadoVazio({ icone = 'inbox', titulo, children }) {
  return (
    <div className="text-center text-body-secondary py-5">
      <i className={`bi bi-${icone} display-6`} aria-hidden="true" />
      <p className="fw-semibold mt-2 mb-1">{titulo}</p>
      {children}
    </div>
  )
}

export function CartaoResumo({ titulo, valor, icone, cor = 'primary', detalhe }) {
  return (
    <div className="card h-100">
      <div className="card-body d-flex align-items-center gap-3">
        <div className={`icone-resumo bg-${cor}-subtle text-${cor}-emphasis`}>
          <i className={`bi bi-${icone}`} aria-hidden="true" />
        </div>
        <div>
          <div className="small text-body-secondary">{titulo}</div>
          <div className="fs-4 fw-semibold lh-sm">{valor}</div>
          {detalhe && <div className="small text-body-secondary">{detalhe}</div>}
        </div>
      </div>
    </div>
  )
}

/** Barra de ocupação: verde até 70%, amarela até 99%, vermelha quando lota. */
export function BarraProgresso({ valor, maximo, rotulo }) {
  const percentual = maximo > 0 ? Math.min(100, Math.round((valor / maximo) * 100)) : 0
  const cor = percentual >= 100 ? 'danger' : percentual >= 70 ? 'warning' : 'success'
  return (
    <div>
      <div className="d-flex justify-content-between small mb-1">
        <span className="text-body-secondary">{rotulo}</span>
        <span className="fw-semibold">
          {valor}/{maximo}
        </span>
      </div>
      <div className="progress" role="progressbar" aria-label={rotulo} aria-valuenow={valor} aria-valuemin="0" aria-valuemax={maximo} style={{ height: 6 }}>
        <div className={`progress-bar bg-${cor}`} style={{ width: `${percentual}%` }} />
      </div>
    </div>
  )
}

export function BadgeHorario({ codigo }) {
  return (
    <span className="badge rounded-pill bg-body-secondary text-body border fw-normal" title={descreverHorario(codigo)}>
      <strong>{codigo}</strong> · {descreverHorarioCurto(codigo)}
    </span>
  )
}

const CORES_STATUS = { Aberta: 'primary', 'Em análise': 'warning', Deferida: 'success', Indeferida: 'danger' }

export function BadgeStatus({ status }) {
  return <span className={`badge text-bg-${CORES_STATUS[status] ?? 'secondary'}`}>{status}</span>
}

/**
 * Janela modal com as classes do Bootstrap, controlada pelo React
 * (aparece quando o componente é renderizado e some quando deixa de ser).
 */
export function Modal({ titulo, aoFechar, tamanho, children }) {
  // Ciclo de vida: ao abrir, trava a rolagem da página e escuta a tecla Esc; ao fechar, desfaz tudo.
  useEffect(() => {
    function aoPressionarTecla(evento) {
      if (evento.key === 'Escape') aoFechar()
    }
    document.addEventListener('keydown', aoPressionarTecla)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', aoPressionarTecla)
      document.body.classList.remove('modal-open')
    }
  }, [aoFechar])

  return (
    <>
      <div className="modal d-block" role="dialog" aria-modal="true" aria-labelledby="titulo-modal">
        <div className={`modal-dialog modal-dialog-centered modal-dialog-scrollable ${tamanho ? `modal-${tamanho}` : ''}`}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title fs-5" id="titulo-modal">
                {titulo}
              </h2>
              <button type="button" className="btn-close" aria-label="Fechar" onClick={aoFechar} />
            </div>
            {children}
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  )
}

export function ConfirmarModal({ titulo, children, textoConfirmar = 'Confirmar', variante = 'danger', processando, aoConfirmar, aoCancelar }) {
  return (
    <Modal titulo={titulo} aoFechar={aoCancelar}>
      <div className="modal-body">{children}</div>
      <div className="modal-footer">
        <button type="button" className="btn btn-outline-secondary" onClick={aoCancelar} disabled={processando}>
          Cancelar
        </button>
        <button type="button" className={`btn btn-${variante}`} onClick={aoConfirmar} disabled={processando}>
          {processando && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
          {textoConfirmar}
        </button>
      </div>
    </Modal>
  )
}

/** Botão de envio com indicador de "salvando...". */
export function BotaoSalvar({ enviando, desabilitado, children = 'Salvar' }) {
  return (
    <button type="submit" className="btn btn-primary" disabled={enviando || desabilitado}>
      {enviando ? <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" /> : <i className="bi bi-check-lg me-1" aria-hidden="true" />}
      {children}
    </button>
  )
}
