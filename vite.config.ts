import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // WEB3FORMS_ is allowed through too: the Web3Forms key is public by design
  // (it only says which inbox receives the form), so it's safe in the browser.
  envPrefix: ["VITE_", "WEB3FORMS_"],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
