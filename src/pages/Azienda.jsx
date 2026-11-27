import { Briciole, Testata } from '../components/Layout'
import { Fascia, FotoLaterale, SezioneCard, Seo } from '../components/Blocchi'
import { PUNTI_DI_FORZA } from '../data/servizi'

const PASSAGGI = [
  { titolo: 'Sopralluogo', testo: 'Ascolto le tue esigenze e verifico lo stato dei luoghi e degli impianti esistenti.' },
  { titolo: 'Preventivo', testo: 'Ricevi un preventivo dettagliato e trasparente, senza costi nascosti.' },
  { titolo: 'Realizzazione', testo: 'Eseguo i lavori nei tempi concordati, con la massima cura e pulizia.' },
  { titolo: 'Collaudo e assistenza', testo: "Collaudo l'impianto, rilascio la certificazione e resto a disposizione per ogni necessità." },
]

export default function Azienda() {
  return (
    <>
      <Seo
        titolo="Azienda | Carlo Iezzi elettricista a Bordighera"
        descrizione="Carlo Iezzi, elettricista con sede a Bordighera: esperienza, qualità e convenienza per impianti elettrici, domotica, sicurezza e fotovoltaico in provincia di Imperia."
      />

      <Testata sfondo="aziendaImage" piccola>
        <Briciole voci={['Azienda']} />
        <h1>L'azienda</h1>
        <p>Professionalità, competenza e cura del dettaglio al servizio di privati e aziende</p>
      </Testata>

      <section className="pageSection">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-6 textAdj">
              <h1>Chi sono</h1>
              <hr className="yellowLine" />
              <h2>Il tuo elettricista di fiducia a Bordighera</h2>
              <p className="justyP">Sono <strong>Carlo Iezzi</strong>, elettricista con sede a <strong>Bordighera</strong>, in Via del Lavoro 6. Opero in tutta la <strong>provincia di Imperia</strong>, da <strong>Ventimiglia</strong> a <strong>Sanremo</strong>, in una zona a due passi da <strong>Montecarlo</strong> e <strong>Nizza</strong>.</p>
              <p className="justyP">Mi occupo di <strong>impianti elettrici civili e industriali</strong>, <strong>domotica</strong>, <strong>automazioni</strong>, <strong>sistemi di sicurezza e videosorveglianza</strong> e <strong>impianti fotovoltaici</strong>: dalla progettazione all'installazione, fino all'assistenza e alla manutenzione nel tempo.</p>
              <p className="justyP">Ogni lavoro viene eseguito a regola d'arte, nel rispetto delle normative vigenti, con materiali di qualità e con un'attenzione costante alla convenienza per il cliente.</p>
            </div>
            <div className="col-12 col-lg-6">
              <FotoLaterale foto={{ src: 'azienda-strumenti.jpg', alt: 'pinza amperometrica e strumenti di misura' }} />
            </div>
          </div>
        </div>
      </section>

      <SezioneCard
        titolo="Perché scegliermi"
        sottotitolo="Un unico referente per tutti gli impianti della tua casa o della tua attività"
        card={PUNTI_DI_FORZA}
        colonne={4}
      />

      <section className="pageSection">
        <div className="container">
          <h2 className="sectionTitle">Come lavoro</h2>
          <hr className="yellowLine center" />
          <p className="sectionSub">Dal primo contatto alla consegna dell'impianto</p>
          <div className="row">
            {PASSAGGI.map((p, i) => (
              <div className="col-12 col-md-6 col-lg-3" key={p.titolo}>
                <div className="step">
                  <div className="num">{i + 1}</div>
                  <h3>{p.titolo}</h3>
                  <p>{p.testo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Fascia sfondo="bg-lampadina" />
    </>
  )
}
