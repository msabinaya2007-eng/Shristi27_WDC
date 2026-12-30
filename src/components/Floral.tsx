const url = (n: string) => `${import.meta.env.BASE_URL}floral/${n}.svg`

export default function Floral() {
  return (
    <div className="floral" aria-hidden="true">
      {['tl', 'tr', 'bl', 'br'].map(c => <img key={c} className={`vine ${c}`} src={url('vine')} alt="" />)}
      {[8, 22, 38, 61, 77, 91].map((x, i) => (
        <img key={x} className="petal" src={url('petal')} alt="" style={{ left: `${x}%`, animationDelay: `${i * 2.3}s` }} />
      ))}
    </div>
  )
}
