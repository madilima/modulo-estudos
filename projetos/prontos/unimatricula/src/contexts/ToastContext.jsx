import { createContext, useCallback, useContext, useState } from 'react'

// Notificações rápidas (toasts do Bootstrap) disponíveis em qualquer tela:
//   const notificar = useToast()
//   notificar('Turma criada!')            -> verde
//   notificar('Algo deu errado', 'danger') -> vermelho
const ToastContext = createContext(() => {})

const ICONES = { success: 'check-circle-fill', danger: 'x-octagon-fill', warning: 'exclamation-triangle-fill', info: 'info-circle-fill' }
let contador = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const fechar = useCallback((id) => setToasts((atuais) => atuais.filter((t) => t.id !== id)), [])

  const notificar = useCallback(
    (mensagem, tipo = 'success') => {
      const id = ++contador
      setToasts((atuais) => [...atuais, { id, mensagem, tipo }])
      setTimeout(() => fechar(id), 5000)
    },
    [fechar],
  )

  return (
    <ToastContext value={notificar}>
      {children}
      <div className="toast-container position-fixed bottom-0 end-0 p-3 d-print-none">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast show align-items-center text-bg-${toast.tipo} border-0`} role="status" aria-live="polite">
            <div className="d-flex">
              <div className="toast-body d-flex gap-2">
                <i className={`bi bi-${ICONES[toast.tipo]}`} aria-hidden="true" />
                <span>{toast.mensagem}</span>
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" aria-label="Fechar" onClick={() => fechar(toast.id)} />
            </div>
          </div>
        ))}
      </div>
    </ToastContext>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
