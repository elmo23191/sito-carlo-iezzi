import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Indirizzo base del sito.
// Su GitHub Pages il sito sta in https://<utente>.github.io/sito-carlo-iezzi/
// Se in futuro si collega il dominio ci-impianti-elettrici.it, cambiare in '/'.
export default defineConfig({
  base: '/sito-carlo-iezzi/',
  plugins: [react()],
})
