# Sito Carlo Iezzi – elettricista a Bordighera

Sito in React (Vite) pubblicato su GitHub Pages.

## Comandi

```
npm install      # la prima volta
npm run dev      # anteprima in locale con aggiornamento automatico
npm run build    # crea la versione finale nella cartella dist/
```

## Dove modificare cosa

| Cosa | File |
|---|---|
| Telefono, email, indirizzo, P.IVA, orari | `src/config.js` |
| Testi e foto delle pagine dei servizi | `src/data/servizi.js` |
| Home, Azienda, Contatti | `src/pages/` |
| Menu, footer, testata | `src/components/Layout.jsx` |
| Grafica (colori, spazi, versione mobile) | `public/css/style.css` |
| Foto | `public/img/` |

## Pubblicazione

A ogni `git push` sul ramo `main` GitHub ricompila e pubblica il sito da solo
(vedi `.github/workflows/deploy.yml`): dopo 1-2 minuti è online.

## Dominio personalizzato

Per usare ci-impianti-elettrici.it al posto di `<utente>.github.io/sito-carlo-iezzi`:
1. in `vite.config.js` cambiare `base` in `'/'`;
2. aggiungere il file `public/CNAME` con dentro `www.ci-impianti-elettrici.it`;
3. impostare i DNS del dominio come indicato da GitHub (Settings → Pages).

## Foto

Le foto vengono da Unsplash (licenza Unsplash: uso anche commerciale, senza obbligo di citazione).
