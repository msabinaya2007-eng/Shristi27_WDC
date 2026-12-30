import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Contacts from '../components/Contacts'
import { events, image, formatDate } from '../data'

export default function EventPage() {
  const e = events.find(x => x.slug === useParams().slug)
  const back = <Link className="back" to="/" state={{ to: 'events' }}><ArrowLeft size={18} /> Back to Events</Link>
  if (!e) return <main><section>{back}<h2>Event not found</h2></section></main>
  return (
    <main>
      <img className="banner" src={image(e.slug)} alt="" />
      <section className="narrow">
        {back}
        <h1>{e.name}</h1>
        {e.sharedWith && <p>This page is for <b>{e.name}</b>. The description, rules and registration form are shared with {e.sharedWith}.</p>}
        <p>{formatDate(e.date)}<br />Venue: {e.venue}</p>
        <p>{e.description || (e.rules.length ? '' : 'Event description to be added.')}</p>
        {e.registrationUrl
          ? <a className="button" href={e.registrationUrl} target="_blank" rel="noopener noreferrer">Register Now</a>
          : <><button className="button" disabled>Register Now</button><small>Registration link needs to be added.</small></>}
        <h2>Rules and Regulations</h2>
        {e.rules.length ? <ol>{e.rules.map(r => <li key={r}>{r}</li>)}</ol> : <p>Rules to be added.</p>}
        {e.judging.length > 0 && <><h2>Judging Criteria</h2><ul>{e.judging.map(j => <li key={j}>{j}</li>)}</ul></>}
        {e.tagline && <p className="sub">{e.tagline}</p>}
        <h2>For Queries, Contact the Event Coordinators</h2>
        <Contacts people={e.coordinators} />
      </section>
    </main>
  )
}
