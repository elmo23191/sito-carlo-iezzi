import { useState } from 'react'
import { Briciole, Testata } from '../components/Layout'
import { Mappa, Seo } from '../components/Blocchi'
import { AZIENDA } from '../config'
import { SERVIZI } from '../data/servizi'

/*
 * Il modulo non invia dati a nessun server: prepara una e-mail già compilata
 * e la apre nell'app di posta del visitatore, che poi la invia a Carlo.
 */
export default function Contatti() {
  const [dati, setDati] = useState({ nome: '', telefono: '', email: '', servizio: '', messaggio: '' })
  const [inviato, setInviato] = useState(false)

  const cambia = (e) => setDati({ ...dati, [e.target.name]: e.target.value })

  const invia = (e) => {
    e.preventDefault()
    const oggetto = `Richiesta dal sito: ${dati.servizio || 'informazioni'}`
    const corpo = [
      dati.messaggio,
      '',
      '---',
      `Nome: ${dati.nome}`,
      dati.telefono && `Telefono: ${dati.telefono}`,
      dati.email && `E-mail: ${dati.email}`,
    ].filter((r) => r !== '' && r !== undefined && r !== false).join('\n')
    window.location.href = `mailto:${AZIENDA.email}?subject=${encodeURIComponent(oggetto)}&body=${encodeURIComponent(corpo)}`
    setInviato(true)
  }

  return (
    <>
      <Seo
        titolo="Contatti e preventivi | Carlo Iezzi elettricista a Bordighera"
        descrizione="Contatta Carlo Iezzi, elettricista a Bordighera: telefono 377 460 7450, e-mail e modulo per richiedere un preventivo gratuito."
      />

      <Testata sfondo="contattiImage" piccola>
        <Briciole voci={['Contatti']} />
        <h1>Contatti</h1>
        <p>Richiedi informazioni o un preventivo gratuito e senza impegno</p>
      </Testata>

      <section className="pageSection">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-5 mb-4">
              <div className="contactBox">
                <h3>Carlo Iezzi</h3>
                <p><span className="lnr lnr-map-marker"></span>Via del Lavoro 6<br /><span className="d-inline-block" style={{ paddingLeft: '2rem' }}>18012 Bordighera (IM)</span></p>
                <p><span className="lnr lnr-phone-handset"></span><a href={AZIENDA.telefonoLink}>{AZIENDA.telefono}</a></p>
                <p><span className="lnr lnr-envelope"></span><a href={`mailto:${AZIENDA.email}`}>{AZIENDA.email}</a></p>
                <p><span className="lnr lnr-history"></span>Lunedì - venerdì<br /><span className="d-inline-block" style={{ paddingLeft: '2rem' }}>8:00 - 12:00 / 14:00 - 18:00</span></p>
                <p className="mb-0"><span className="lnr lnr-briefcase"></span>P.IVA {AZIENDA.piva}</p>
              </div>
            </div>
            <div className="col-12 col-lg-7 textAdj">
              <h1>Scrivimi</h1>
              <hr className="yellowLine" />
              <p>Compila il modulo: si aprirà la tua app di posta con il messaggio già pronto da inviare.</p>

              {inviato && (
                <div className="formAlert ok" role="status">
                  Si è aperta la tua app di posta: controlla il messaggio e premi <strong>Invia</strong>.
                  Se non si è aperta, scrivi a <a href={`mailto:${AZIENDA.email}`}>{AZIENDA.email}</a> o chiama il {AZIENDA.telefono}.
                </div>
              )}

              <form onSubmit={invia}>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label className="sr-only" htmlFor="nome">Nome e cognome</label>
                    <input type="text" className="form-control stileInput" id="nome" name="nome" placeholder="Nome e cognome *" required maxLength={100} value={dati.nome} onChange={cambia} />
                  </div>
                  <div className="form-group col-md-6">
                    <label className="sr-only" htmlFor="telefono">Telefono</label>
                    <input type="tel" className="form-control stileInput" id="telefono" name="telefono" placeholder="Telefono" maxLength={30} value={dati.telefono} onChange={cambia} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label className="sr-only" htmlFor="email">E-mail</label>
                    <input type="email" className="form-control stileInput" id="email" name="email" placeholder="E-mail" maxLength={150} value={dati.email} onChange={cambia} />
                  </div>
                  <div className="form-group col-md-6">
                    <label className="sr-only" htmlFor="servizio">Servizio</label>
                    <select className="form-control stileInput" id="servizio" name="servizio" value={dati.servizio} onChange={cambia}>
                      <option value="">Di cosa hai bisogno?</option>
                      {SERVIZI.map((s) => <option key={s.slug}>{s.menu}</option>)}
                      <option>Altro</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="sr-only" htmlFor="messaggio">Messaggio</label>
                  <textarea className="form-control stileInput" id="messaggio" name="messaggio" rows={6} placeholder="Descrivi brevemente la tua richiesta *" required maxLength={3000} value={dati.messaggio} onChange={cambia}></textarea>
                </div>
                <p className="privacyCheck">
                  Il modulo non salva i tuoi dati: il messaggio parte dalla tua casella di posta. Informativa: <a href={AZIENDA.privacy} target="_blank" rel="noopener noreferrer">privacy policy</a>.
                </p>
                <button type="submit" className="stileButton">Prepara la mail</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Mappa />
    </>
  )
}
