import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Алиас "@" → src, чтобы писать import ... from "@/components/..."
      '@': path.resolve(__dirname, './src'),
    },
  },
})
