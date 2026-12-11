import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : le site fonctionne depuis n'importe quel sous-dossier (GitHub Pages, Netlify, etc.)
export default defineConfig({ base: './', plugins: [react()] })
