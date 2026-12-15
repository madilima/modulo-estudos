import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O front-end chama sempre "/api/..." e o Vite repassa a requisição para a API Express.
const proxy = { '/api': 'http://localhost:3333' }

export default defineConfig({
  plugins: [react()],
  server: { port: 5180, proxy },
  preview: { port: 5181, proxy },
})
