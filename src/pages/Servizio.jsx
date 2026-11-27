import { Briciole, Testata } from '../components/Layout'
import { Fascia, FotoLaterale, SezioneCard, Seo, Testo } from '../components/Blocchi'

/* Pagina di un servizio, costruita dai dati in src/data/servizi.js */
export default function Servizio({ servizio: s }) {
  return (
    <>
      <Seo titolo={s.titoloPagina} descrizione={s.descrizione} />

      <Testata sfondo={s.hero} piccola>
        <Briciole voci={['Servizi', s.briciola || s.titolo]} />
        <h1>{s.titolo}</h1>
        <p>{s.sottotitolo}</p>
      </Testata>

      <section className="pageSection">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-6 textAdj">
              <h1>{s.intro.h1}</h1>
              <hr className="yellowLine" />
              <h2>{s.intro.h2}</h2>
              {s.intro.paragrafi.map((p) => (
                <p className="justyP" key={p.slice(0, 30)}><Testo>{p}</Testo></p>
              ))}
              <ul className="checkList">
                {s.intro.lista.map((v) => <li key={v}>{v}</li>)}
              </ul>
            </div>
            <div className="col-12 col-lg-6">
              <FotoLaterale foto={s.intro.foto} inset={s.intro.inset} />
            </div>
          </div>
        </div>
      </section>

      <SezioneCard {...s.sezione} />

      <Fascia sfondo={s.fascia} />
    </>
  )
}
