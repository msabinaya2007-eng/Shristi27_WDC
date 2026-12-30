import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import Contacts from '../components/Contacts'
import Floral from '../components/Floral'
import { events } from '../data'
import { faculty, secretary } from '../data/contacts'

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Floral />
        <h1>SHRISTI’27</h1>
        <p className="sub">Kongu Engineering College<br />Women Development Cell</p>
        <p>A celebration where ideas take colour, voices rise and every talent finds its stage.</p>
        <Link className="button" to="/" state={{ to: 'events' }}>Explore Events</Link>
      </section>
      <section id="about" className="narrow">
        <h2>About Shristi’27</h2>
        <p>Shristi’27 celebrates creativity, talent, empowerment and self-expression. From dance and music to craft, colour and cooking, it invites participants to create, perform and share what makes them unique.</p>
      </section>
      <section id="events">
        <h2>Events</h2>
        <div className="grid">{events.map(e => <EventCard key={e.slug} e={e} />)}</div>
      </section>
      <section id="contact">
        <h2>Contact Us</h2>
        <h3 className="group">Faculty Coordinators</h3>
        <div className="people"><Contacts people={faculty} /></div>
        <h3 className="group">STUDENT SECRETARY</h3>
        <div className="people one"><Contacts people={secretary} /></div>
        <h3 className="group">Event Coordinators</h3>
        <div className="grid">
          {events.map(e => (
            <div key={e.slug}><h3>{e.name}</h3><Contacts people={e.coordinators} /></div>
          ))}
        </div>
      </section>
    </main>
  )
}
