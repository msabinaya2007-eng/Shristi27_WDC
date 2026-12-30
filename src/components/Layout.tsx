import { Link } from 'react-router-dom'
import { Flower2 } from 'lucide-react'
import Logos from './Logos'

export const Nav = () => (
  <header className="nav">
    <div className="identity">
      <Logos />
      <span className="college"><b>KONGU ENGINEERING COLLEGE</b>WOMEN DEVELOPMENT CELL</span>
      <Link to="/" className="brand"><Flower2 size={22} /> SHRISTI’27</Link>
    </div>
    <nav>
      {['about', 'events', 'contact'].map(id => (
        <Link key={id} to="/" state={{ to: id }}>{id[0].toUpperCase() + id.slice(1)}</Link>
      ))}
    </nav>
  </header>
)
export const Footer = () => (
  <footer>
    <Logos />
    <p className="brand">SHRISTI’27</p>
    <p>KONGU ENGINEERING COLLEGE<br />WOMEN DEVELOPMENT CELL</p>
  </footer>
)
