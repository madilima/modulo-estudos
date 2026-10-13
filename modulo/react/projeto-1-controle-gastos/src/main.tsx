import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { TransacoesProvider } from './estado/TransacoesProvider.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TransacoesProvider>
      <App />
    </TransacoesProvider>
  </StrictMode>,
)
