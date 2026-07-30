import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { lobbyChatApi } from './server/chatApiPlugin.ts'

export default defineConfig({
  plugins: [react(), lobbyChatApi()],
})
