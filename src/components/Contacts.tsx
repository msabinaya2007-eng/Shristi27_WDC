import { Phone } from 'lucide-react'
import type { Coordinator } from '../data'

export default function Contacts({ people }: { people: Coordinator[] }) {
  return (
    <div className="contacts">
      {people.map(p => (
        <div className="contact" key={p.name}>
          <strong>{p.name}</strong>
          {p.role && <span>{p.role}</span>}
          {p.department && <span>Department: {p.department}</span>}
          {p.phone ? <a href={`tel:+91${p.phone}`}><Phone size={16} /> +91 {p.phone.slice(0, 5)} {p.phone.slice(5)}</a> : <span>Phone number to be added</span>}
        </div>
      ))}
    </div>
  )
}
