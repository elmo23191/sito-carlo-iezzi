// Dati dell'azienda usati in tutto il sito: modificare qui per aggiornarli ovunque.
export const AZIENDA = {
  nome: 'Carlo Iezzi',
  telefono: '377 460 7450',
  telefonoLink: 'tel:+393774607450',
  email: 'carlo_iezzi@libero.it',
  indirizzo: 'Via del Lavoro 6, 18012 Bordighera (IM)',
  piva: '01712340080',
  orari: 'lun - ven 8:00/12:00 - 14:00/18:00',
  privacy: 'https://www.iubenda.com/privacy-policy/10125542',
  cookie: 'https://www.iubenda.com/privacy-policy/10125542/cookie-policy',
  mappa:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3446.4792077249786!2d7.6557011765603935!3d43.78963824359528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cdf3b24d49dd93%3A0xe7e9a39cc22a0015!2sVia%20del%20Lavoro%2C%206%2C%2018012%20Bordighera%20IM!5e1!3m2!1sit!2sit!4v1743242514710!5m2!1sit!2sit',
}

// Percorso di un'immagine nella cartella public/img
export const img = (nome) => `${import.meta.env.BASE_URL}img/${nome}`
