import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Esto permite el acceso desde otros dispositivos en la misma red
    proxy: {
      '/api': {
        target: 'http://localhost/api', // Ajusta esto a tu ruta en XAMPP (ej: http://localhost/polla/api)
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), 
      },
    },
  },
})
