// Adiciona os "matchers" do DOM ao expect: toBeInTheDocument, toHaveValue...
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Desmonta os componentes renderizados depois de cada teste
afterEach(() => {
  cleanup()
  localStorage.clear()
})
