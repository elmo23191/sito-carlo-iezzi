import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Fluttuanti, Footer } from './components/Layout'
import { SERVIZI } from './data/servizi'
import Home from './pages/Home'
import Azienda from './pages/Azienda'
import Servizio from './pages/Servizio'
import Contatti from './pages/Contatti'
import NonTrovata from './pages/NonTrovata'

const PAGINE = ['azienda', 'contatti', ...SERVIZI.map((s) => s.slug)]

/* Elementi che compaiono con una dissolvenza mentre si scorre */
const ANIMATI =
  '.cubes, .descArticle, .imageRight, .textAdj, .sideImage, .sectionTitle, .sectionSub, ' +
  '.serviceCard, .step, .contactBox, .blueStripe .container'

function useEffettiPagina() {
  const { pathname } = useLocation()

  useEffect(() => {
    // a ogni cambio pagina si riparte dall'alto
    window.scrollTo({ top: 0, behavior: 'instant' })

    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const osservatore = new IntersectionObserver(
      (voci) => voci.forEach((v) => {
        if (v.isIntersecting) {
          v.target.classList.add('visible')
          osservatore.unobserve(v.target)
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    const elementi = document.querySelectorAll(ANIMATI)
    const pulizie = []
    elementi.forEach((el) => {
      const fratelli = el.parentElement?.parentElement?.children ?? []
      const indice = Array.prototype.indexOf.call(fratelli, el.parentElement)
      if (indice > 0 && indice < 6) el.style.transitionDelay = `${indice * 0.08}s`
      el.classList.add('reveal')
      osservatore.observe(el)
      // finita la comparsa tolgo le classi, così tornano gli effetti al passaggio del mouse
      const fine = (e) => {
        if (e.target !== el || !el.classList.contains('visible')) return
        el.classList.remove('reveal', 'visible')
        el.style.transitionDelay = ''
        el.removeEventListener('transitionend', fine)
      }
      el.addEventListener('transitionend', fine)
      pulizie.push(() => el.removeEventListener('transitionend', fine))
    })

    return () => {
      osservatore.disconnect()
      pulizie.forEach((f) => f())
    }
  }, [pathname])
}

export default function App() {
  useEffettiPagina()

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/azienda" element={<Azienda />} />
        <Route path="/contatti" element={<Contatti />} />
        {SERVIZI.map((s) => (
          <Route key={s.slug} path={`/${s.slug}`} element={<Servizio servizio={s} />} />
        ))}

        {/* vecchi indirizzi del sito (.php e .html) */}
        {['index.php', 'index.html'].map((v) => <Route key={v} path={`/${v}`} element={<Navigate to="/" replace />} />)}
        {PAGINE.flatMap((p) => ['php', 'html'].map((ext) => (
          <Route key={`${p}.${ext}`} path={`/${p}.${ext}`} element={<Navigate to={`/${p}`} replace />} />
        )))}

        <Route path="*" element={<NonTrovata />} />
      </Routes>
      <Footer />
      <Fluttuanti />
    </>
  )
}
