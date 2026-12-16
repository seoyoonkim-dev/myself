// Vite 설정: React 플러그인, src alias, 백엔드 프록시
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  // import "src/..." 형태로 쓰기 위한 alias
  resolve: {
    alias: { src: path.resolve(__dirname, './src') },
  },
  // 개발 서버에서 /api 요청을 로컬 백엔드로 전달
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
