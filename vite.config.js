
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/GrandStay-Hotel-Management/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
