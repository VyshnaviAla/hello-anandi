import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Here is where you can change your local development port in the future!
    port: 3000,
    // Set to true if you want it to fail if port 3000 is already in use
    strictPort: false,
    // This tells Vite to automatically open the browser when it's done loading!
    open: true,
  }
})
