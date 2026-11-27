import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { AZIENDA, img } from '../config'

/* Trasforma **testo** in grassetto */
export function Testo({ children }) {
  const parti = String(children).split(/\*\*(.+?)\*\*/g)
  return parti.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>))
}

/* Titolo e descrizione della pagina (React 19 li sposta nel <head>) */
export function Seo({ titolo, descrizione }) {
  return (
    <>
      <title>{titolo}</title>
      <meta name="description" content={descrizione} />
    </>
  )
}

/* Fascia blu con i contatti */
export function Fascia({ sfondo = '' }) {
  return (
    <section className={`blueStripe${sfondo ? ` ${sfondo}` : ''}`}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2>Elettricista esperto in provincia di Imperia</h2>
            <h5>Chiamami al: <b><a href={AZIENDA.telefonoLink}>{AZIENDA.telefono}</a></b> dal lunedì al venerdì</h5>
            <h5>contattami via e-mail: <a href={`mailto:${AZIENDA.email}`} style={{ textTransform: 'none' }}>{AZIENDA.email}</a></h5>
            <Link className="btnYellow mt-2" to="/contatti">Richiedi un preventivo</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Mappa Google */
export function Mappa() {
  return (
    <section className="map">
      <iframe title="Mappa: Via del Lavoro 6, Bordighera" src={AZIENDA.mappa} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
    </section>
  )
}

/* Sezione con titolo e card con icona */
export function SezioneCard({ titolo, sottotitolo, card, colonne = 3, grigia = true, className = '' }) {
  const col = colonne === 4 ? 'col-12 col-md-6 col-lg-3 mb-4' : 'col-12 col-md-6 col-lg-4 mb-4'
  return (
    <section className={`pageSection${grigia ? ' grey' : ''} ${className}`}>
      <div className="container">
        <h2 className="sectionTitle">{titolo}</h2>
        <hr className="yellowLine center" />
        <p className="sectionSub">{sottotitolo}</p>
        <div className="row">
          {card.map((c) => (
            <div className={col} key={c.titolo}>
              <div className="serviceCard">
                <span className={`lnr lnr-${c.icona}`}></span>
                <h3>{c.titolo}</h3>
                <p>{c.testo}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Foto principale, con eventuale seconda foto piccola sovrapposta */
export function FotoLaterale({ foto, inset }) {
  if (!inset) return <img className="sideImage" src={img(foto.src)} alt={foto.alt} />
  return (
    <div className="sideWrap">
      <img className="sideImage" src={img(foto.src)} alt={foto.alt} />
      <img className="sideInset" src={img(inset.src)} alt={inset.alt} />
    </div>
  )
}
