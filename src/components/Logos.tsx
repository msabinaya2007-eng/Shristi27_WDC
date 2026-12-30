const base = import.meta.env.BASE_URL

export default function Logos() {
  return (
    <span className="logos">
      <img className="kec" src={`${base}logos/kec.png`} alt="Kongu Engineering College logo" />
      <img src={`${base}logos/wdc.png`} alt="Women Development Cell logo" />
    </span>
  )
}
