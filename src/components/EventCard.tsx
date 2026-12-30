import { Link } from 'react-router-dom'
import { image, type Event } from '../data'

export default function EventCard({ e }: { e: Event }) {
  return (
    <Link className="card" to={`/events/${e.slug}`}>
      <img src={image(e.slug)} alt="" loading="lazy" />
      <h3>{e.name}</h3>
      <p>{e.description || e.tagline.replace(/[✨🌸]/g, '') || 'Details to be added.'}</p>
      <span className="button ghost">View Details</span>
    </Link>
  )
}
