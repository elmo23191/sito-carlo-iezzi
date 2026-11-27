// Dopo "vite build": crea una copia di index.html per ogni pagina del sito
// (es. dist/azienda/index.html), così GitHub Pages risponde con 200 invece di 404
// e Google indicizza correttamente le pagine interne.
// Crea anche 404.html per gli indirizzi che non esistono.
import { copyFileSync, mkdirSync } from 'node:fs'
import { SERVIZI } from '../src/data/servizi.js'

const pagine = ['azienda', 'contatti', ...SERVIZI.map((s) => s.slug)]

for (const p of pagine) {
  mkdirSync(`dist/${p}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${p}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')

console.log(`Pagine statiche create: ${pagine.join(', ')} + 404.html`)
