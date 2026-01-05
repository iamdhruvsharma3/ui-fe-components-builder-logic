import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Shared Vite configuration for all component apps
export const createViteConfig = (options = {}) => {
  return defineConfig({
    plugins: [react()],
    ...options,
  })
}

export default createViteConfig()

