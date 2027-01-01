// The React plugin adds JSX support and React fast-refresh behavior.
import react from '@vitejs/plugin-react'
// defineConfig provides Vite configuration types and validation.
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // apply: "serve" enables devtools only during the development server.
    // Remove this apply property to enable devtools for build as well.
    apply: 'serve',
  },
  // plugins is a list of Vite extensions; react() enables React support.
  plugins: [react()],
})
