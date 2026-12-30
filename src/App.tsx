import { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Nav, Footer } from './components/Layout'
import Home from './pages/Home'
import EventPage from './pages/EventPage'

function Reveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target) }
    }))
    document.querySelectorAll('main h2, main .card, main .contact, main .narrow').forEach(el => {
      el.classList.add('reveal'); io.observe(el)
    })
    return () => io.disconnect()
  }, [pathname])
  return null
}
function Pages() {
  const { pathname } = useLocation()
  return (
    <div className="page" key={pathname}>
      <Routes>
        <Route path="/events/:slug" element={<EventPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  )
}
function Scroll() {
  const { pathname, state, key } = useLocation()
  useEffect(() => {
    const id = (state as { to?: string } | null)?.to
    const el = id ? document.getElementById(id) : null
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, state, key])
  return null
}
export default function App() {
  return (
    <HashRouter>
      <Scroll />
      <Nav />
      <Pages />
      <Reveal />
      <Footer />
    </HashRouter>
  )
}
