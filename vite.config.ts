import path from "path"
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  return {
    plugins: [react()],
    // Expose exactly one value to the browser: the Web3Forms key, which is public
    // by design (it only says which inbox receives the form).
    define: {
      "import.meta.env.WEB3FORMS_KEY": JSON.stringify(env.WEB3FORMS_KEY ?? ""),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  }
})
