import react from "@vitejs/plugin-react";
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/', 
  plugins: [react()],

  esbuild:{
    loader: "jsx",
  },

  resolve:{
    alias: {
      "./runtimeConfig": "./runtimeConfig.browser",
    }
  },

  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": ".jsx"
      }
    }
  }
})
