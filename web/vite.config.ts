import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [
    vue(), 
    ui({
      ui : {
        colors : {
          primary : 'teal',
          neutral: 'zinc'
        }
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})