import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AZIENDA, img } from '../config'
import { SERVIZI } from '../data/servizi'

/* Barra blu in alto con telefono, email e orari (nascosta su smartphone) */
function BarraInfo() {
  return (
    <section className="headBar">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-4">
            <p><span className="lnr lnr-phone-handset"></span><a href={AZIENDA.telefonoLink}>{AZIENDA.telefono}</a></p>
          </div>
          <div className="col-lg-4 col-md-4">
            <p><span className="lnr lnr-envelope"></span><a href={`mailto:${AZIENDA.email}`} style={{ textTransform: 'none' }}>{AZIENDA.email}</a></p>
          </div>
          <div className="col-lg-4 col-md-4">
            <p><span className="lnr lnr-history"></span>{AZIENDA.orari}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Menu: versione desktop con tendina "Servizi" e versione mobile a schermo intero */
function Menu() {
  const [aperto, setAperto] = useState(false)
  const [tendina, setTendina] = useState(false)
  const { pathname } = useLocation()
  const menuRef = useRef(null)
  const bottoneRef = useRef(null)
  const servizioAttivo = SERVIZI.some((s) => pathname === `/${s.slug}`)

  // chiude tutto quando si cambia pagina
  useEffect(() => {
    setAperto(false)
    setTendina(false)
  }, [pathname])

  // chiude con Esc, cliccando fuori o allargando lo schermo
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && (setAperto(false), setTendina(false))
    const fuori = (e) => {
      if (menuRef.current?.contains(e.target) || bottoneRef.current?.contains(e.target)) return
      setAperto(false)
      if (!e.target.closest?.('.dropDiv')) setTendina(false)
    }
    const largo = () => window.innerWidth >= 768 && setAperto(false)
    document.addEventListener('keydown', esc)
    document.addEventListener('click', fuori)
    window.addEventListener('resize', largo)
    return () => {
      document.removeEventListener('keydown', esc)
      document.removeEventListener('click', fuori)
      window.removeEventListener('resize', largo)
    }
  }, [])

  const classe = ({ isActive }) => (isActive ? 'active' : undefined)

  return (
    <nav className="menuBar">
      <div className="container">
        <div className="row">
          <div className="col-8 col-md-4 d-flex align-items-center">
            <Link to="/"><img className="logo" src={img('logo.png')} alt="Carlo Iezzi - elettricista professionista a Bordighera" /></Link>
          </div>
          <div className="col-4 col-md-8 d-flex align-items-center justify-content-end">
            <button
              ref={bottoneRef}
              type="button"
              className={`divButton d-md-none${aperto ? ' open' : ''}`}
              aria-label={aperto ? 'Chiudi il menu' : 'Apri il menu'}
              aria-expanded={aperto}
              onClick={() => setAperto(!aperto)}
            >
              <span className={`lnr ${aperto ? 'lnr-cross' : 'lnr-menu'}`}></span>
            </button>

            {/* Menu mobile */}
            <div ref={menuRef} className={`mobileDrop${aperto ? ' open' : ''}`}>
              <ul>
                <li><NavLink end className={classe} to="/">home</NavLink></li>
                <li><NavLink className={classe} to="/azienda">azienda</NavLink></li>
                {SERVIZI.map((s) => (
                  <li key={s.slug}><NavLink className={classe} to={`/${s.slug}`}>{(s.menuBreve || s.menu).toLowerCase()}</NavLink></li>
                ))}
                <li><NavLink className={classe} to="/contatti">contatti</NavLink></li>
              </ul>
              <div className="mobileDropFoot">
                <a className="btnCall" href={AZIENDA.telefonoLink}><span className="lnr lnr-phone-handset"></span> {AZIENDA.telefono}</a>
                <p>{AZIENDA.orari}</p>
              </div>
            </div>

            {/* Menu desktop */}
            <ul className="menuList d-none d-md-block w-100">
              <li><NavLink end className={classe} to="/">home</NavLink></li>
              <li><NavLink className={classe} to="/azienda">azienda</NavLink></li>
              <li>
                <div className="dropdown dropDiv">
                  <button
                    className={`btn dropdown-toggle${servizioAttivo ? ' active' : ''}`}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={tendina}
                    onClick={() => setTendina(!tendina)}
                  >
                    Servizi
                  </button>
                  <div className={`dropdown-menu${tendina ? ' show' : ''}`}>
                    {SERVIZI.map((s) => (
                      <NavLink key={s.slug} className={({ isActive }) => `dropdown-item${isActive ? ' active' : ''}`} to={`/${s.slug}`}>{s.menu}</NavLink>
                    ))}
                  </div>
                </div>
              </li>
              <li><NavLink className={classe} to="/contatti">contatti</NavLink></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

/* Testata con immagine di sfondo: contiene il menu e i testi della pagina */
export function Testata({ sfondo, piccola = false, children }) {
  return (
    <>
      <BarraInfo />
      <section className={`overture ${sfondo}${piccola ? ' small' : ''}`}>
        <Menu />
        <div className="container introDisplay">
          <div className="row">
            <div className="col-12">
              <div className="seoPhrases">{children}</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* Briciole di pane: Home / Servizi / ... */
export function Briciole({ voci }) {
  return (
    <p className="breadcrumbs">
      <Link to="/">Home</Link>
      {voci.map((v) => ` / ${v}`)}
    </p>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-5 mb-4 mb-md-0">
            <img className="footerLogo" src={img('logo.png')} alt="Carlo Iezzi" />
            <p className="greyFoot"><span className="lnr lnr-map-marker"></span>{AZIENDA.indirizzo}</p>
            <p className="greyFoot"><span className="lnr lnr-phone-handset"></span><a href={AZIENDA.telefonoLink}>{AZIENDA.telefono}</a></p>
            <p className="greyFoot"><span className="lnr lnr-envelope"></span><a href={`mailto:${AZIENDA.email}`}>{AZIENDA.email}</a></p>
            <p className="greyFoot"><span className="lnr lnr-history"></span>Lun - ven 8:00/12:00 - 14:00/18:00</p>
          </div>
          <div className="col-6 col-md-4">
            <h4>Servizi</h4>
            <ul className="footerNav">
              {SERVIZI.map((s) => (
                <li key={s.slug}><Link to={`/${s.slug}`}>{s.menu}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-6 col-md-3">
            <h4>Informazioni</h4>
            <ul className="footerNav">
              <li><Link to="/azienda">Azienda</Link></li>
              <li><Link to="/contatti">Contatti</Link></li>
              <li><a href={AZIENDA.privacy} target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
              <li><a href={AZIENDA.cookie} target="_blank" rel="noopener noreferrer">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="row footerBottom">
          <div className="col-12 col-md-6 text-center text-md-left">
            <p className="greyFoot">&copy; Carlo Iezzi &middot; C.F./P.IVA {AZIENDA.piva}</p>
          </div>
          <div className="col-12 col-md-6 text-center text-md-right">
            <a className="footerCredit" href="https://www.9cwebdesign.com/" target="_blank" rel="noopener noreferrer">Sito realizzato da Federico Salvatorelli</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* Pulsante "torna su" (computer) e barra azioni rapide (smartphone) */
export function Fluttuanti() {
  const [visibile, setVisibile] = useState(false)

  useEffect(() => {
    const aggiorna = () => {
      document.body.classList.toggle('scrolled', window.pageYOffset > 160)
      setVisibile(window.pageYOffset > 600)
    }
    window.addEventListener('scroll', aggiorna, { passive: true })
    aggiorna()
    return () => window.removeEventListener('scroll', aggiorna)
  }, [])

  return (
    <>
      <button
        type="button"
        className={`toTop d-none d-md-block${visibile ? ' visible' : ''}`}
        aria-label="Torna su"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span className="lnr lnr-chevron-up"></span>
      </button>

      <div className="mobileActions d-md-none">
        <a href={AZIENDA.telefonoLink}><span className="lnr lnr-phone-handset"></span>Chiama</a>
        <a href={`mailto:${AZIENDA.email}`}><span className="lnr lnr-envelope"></span>E-mail</a>
        <Link className="main" to="/contatti"><span className="lnr lnr-pencil"></span>Preventivo</Link>
      </div>
    </>
  )
}
