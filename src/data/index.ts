import data from './events.json'
export type Coordinator = { name: string; phone: string; role?: string; department?: string }
export type Event = (typeof data)[number]
export const events: Event[] = data
export const image = (slug: string) => `${import.meta.env.BASE_URL}images/${slug}.png`
export const formatDate = (d: string) =>
  new Date(d.split('-').reverse().join('-')).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
