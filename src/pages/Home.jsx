import { Link } from 'react-router-dom'
import { Testata } from '../components/Layout'
import { Fascia, Mappa, SezioneCard, Seo } from '../components/Blocchi'
import { AZIENDA, img } from '../config'
import { PUNTI_DI_FORZA } from '../data/servizi'

const RIQUADRI = [
  { to: '/impianti-elettrici', icona: 'cam.png', alt: 'impianti elettrici', testo: ['impianti', 'elettrici'] },
  { to: '/domotica', icona: 'dom.png', alt: 'domotica', testo: ['domotica'] },
  { to: '/sorveglianza', icona: 'vid.png', alt: 'videosorveglianza e sicurezza', testo: ['videosorveglianza', 'sicurezza'] },
  { to: '/automazioni', icona: 'aut.png', alt: 'automazioni', testo: ['automazioni'] },
  { to: '/fotovoltaico', icona: 'sun.png', alt: 'impianti fotovoltaici', testo: ['impianti', 'fotovoltaici'], largo: true },
]

export default function Home() {
  return (
    <>
      <Seo
        titolo="Carlo Iezzi elettricista a Bordighera | Impianti elettrici, domotica, fotovoltaico"
        descrizione="Carlo Iezzi, elettricista a Bordighera (IM): impianti elettrici civili e industriali, domotica, automazioni, videosorveglianza e fotovoltaico. Preventivi gratuiti."
      />

      <Testata sfondo="bigImage">
        <h1>Carlo Iezzi</h1>
        <h2>Impianti elettrici, Sistemi di automazione, Sicurezza antifurto, Soluzioni domotiche e Impianti fotovoltaici</h2>
        <div className="heroButtons">
          <Link className="btnYellow solid" to="/contatti">Preventivo gratuito</Link>
          <a className="btnYellow" href={AZIENDA.telefonoLink}><span className="lnr lnr-phone-handset"></span> Chiama</a>
        </div>
      </Testata>

      {/* Riquadri con i servizi */}
      <section>
        <div className="container">
          <div className="row no-gutters whiteBorder">
            {RIQUADRI.map((r) => (
              <div key={r.to} className={r.largo ? 'col-12 col-md cubeWide' : 'col-6 col-md'}>
                <div className="square cubes mobileMargin">
                  <div className="content">
                    <Link to={r.to}>
                      <div>
                        <img src={img(r.icona)} alt={r.alt} />
                        <p>{r.testo.map((t, i) => (<span key={t}>{i > 0 && <br />}{t}</span>))}</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Presentazione */}
      <section className="container-fluid description">
        <div className="row">
          <div className="col-12 col-lg-6 descArticle order-lg-0 order-1 align-self-center">
            <h1>Carlo Iezzi</h1>
            <h2>Elettricista esperto e affidabile</h2>
            <p className="justyP">
              La mia azienda ha sede a <strong>Bordighera</strong>, in <strong>provincia di Imperia</strong>, in una posizione che la colloca vicino alle principali città come <strong>Sanremo, Ventimiglia, Montecarlo e Nizza</strong>.<br />
              <strong>Carlo Iezzi</strong> mette a disposizione del cliente una solida esperienza nell'<strong>impiantistica elettrica</strong> civile e industriale, nelle <strong>automazioni</strong>, nella <strong>sorveglianza</strong> ma anche nei campi della <strong>domotica</strong> e del <strong>fotovoltaico</strong>.<br />
              Dedico la massima cura alla qualità e alle esigenze dei clienti, senza trascurare la convenienza economica.<br />
              Non esitate a contattarmi per maggiori informazioni o per un preventivo senza impegno: sono a vostra completa disposizione.<br />
              <strong>Carlo Iezzi: professionalità e affidabilità per ogni esigenza elettrica!</strong>
            </p>
            <Link className="btnYellow mt-2 mb-4" to="/azienda">Scopri di più</Link>
          </div>
          <div className="col-12 col-lg-6 imageRight order-lg-1 order-0 align-self-center">
            <img src={img('home-quadro.jpg')} alt="quadro elettrico con interruttori automatici" />
          </div>
        </div>
      </section>

      <SezioneCard
        className="mt-5"
        titolo="Perché scegliermi"
        sottotitolo="Un unico referente per tutti gli impianti della tua casa o della tua attività"
        card={PUNTI_DI_FORZA}
        colonne={4}
      />

      <Fascia />
      <Mappa />
    </>
  )
}
