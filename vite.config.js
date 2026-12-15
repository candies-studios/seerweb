import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' builds relative asset paths, so the site works from a sub-folder
// such as https://candies-studios.github.io/seerweb/ as well as from a domain root.
export default defineConfig({
  plugins: [react()],
  base: './',
})
