import { Link } from 'react-router-dom'
import { Testata } from '../components/Layout'
import { Seo } from '../components/Blocchi'

export default function NonTrovata() {
  return (
    <>
      <Seo titolo="Pagina non trovata | Carlo Iezzi" descrizione="La pagina richiesta non esiste." />
      <Testata sfondo="bigImage" piccola>
        <h1>Pagina non trovata</h1>
        <p>L'indirizzo che hai aperto non esiste o è stato spostato.</p>
        <div className="heroButtons">
          <Link className="btnYellow solid" to="/">Torna alla home</Link>
          <Link className="btnYellow" to="/contatti">Contatti</Link>
        </div>
      </Testata>
      <div className="pageSection"></div>
    </>
  )
}
