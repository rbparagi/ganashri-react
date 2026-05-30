// Products.jsx — Oil product grid
// ← Add/edit products in src/data/content.js → products array
import useScrollReveal from '../hooks/useScrollReveal'
import { products } from '../data/content'

function ProductCard({ product }) {
  const ref = useScrollReveal()

  if (product.featured) {
    return (
      <div ref={ref} className="reveal" style={{ ...s.card, ...s.featured }}>
        <span style={{ ...s.emoji, fontSize:'5rem' }}>{product.emoji}</span>
        <div>
          <div style={s.name}>{product.name}</div>
          <div style={s.nameKan}>{product.nameKan}</div>
          <p style={{ ...s.desc, fontSize:'.9rem' }}>{product.desc}</p>
          <div style={s.price}>{product.price} <span style={s.unit}>{product.unit}</span></div>
          <span style={s.tag}>{product.tag}</span>
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className="reveal" style={s.card}>
      <span style={s.emoji}>{product.emoji}</span>
      <div style={s.name}>{product.name}</div>
      <div style={s.nameKan}>{product.nameKan}</div>
      <p style={s.desc}>{product.desc}</p>
      <span style={s.tag}>{product.tag}</span>
    </div>
  )
}

export default function Products() {
  const headerRef = useScrollReveal()

  return (
    <section id="products" style={s.section}>
      <div className="container">

        <div ref={headerRef} className="reveal text-center">
          <div className="section-label">Our Range</div>
          <h2 className="section-title" style={{ color:'var(--white)' }}>
            Nature's Finest <em>Oils</em>
          </h2>
          <p className="section-desc">
            Seven varieties of cold-pressed oils — each extracted with care, each bottled with integrity.
          </p>
        </div>

        <div style={s.grid}>
          {products.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>

      </div>
    </section>
  )
}

const s = {
  section:  { padding:'120px 0', background:'var(--brown)', overflow:'hidden', position:'relative' },
  grid:     { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24, marginTop:60 },
  card:     { background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:'var(--radius-lg)', padding:'36px 24px 28px', textAlign:'center', transition:'all .4s ease', cursor:'pointer', position:'relative', overflow:'hidden' },
  featured: { gridColumn:'span 2', background:'linear-gradient(135deg,rgba(200,150,12,.15),rgba(200,150,12,.05))', borderColor:'rgba(200,150,12,.3)', padding:'40px 48px', display:'flex', alignItems:'center', gap:40, textAlign:'left' },
  emoji:    { fontSize:'3rem', marginBottom:20, display:'block', transition:'transform .4s ease' },
  name:     { fontFamily:"'Playfair Display',serif", fontSize:'1.2rem', fontWeight:700, color:'var(--white)', marginBottom:8 },
  nameKan:  { fontFamily:"'Noto Sans Kannada',sans-serif", fontSize:'.85rem', color:'var(--gold-light)', marginBottom:14 },
  desc:     { fontSize:'.8rem', color:'rgba(255,255,255,.5)', lineHeight:1.6, marginBottom:20 },
  tag:      { display:'inline-block', background:'rgba(200,150,12,.15)', border:'1px solid rgba(200,150,12,.3)', color:'var(--gold-light)', padding:'5px 14px', borderRadius:50, fontSize:'.72rem', fontWeight:600, letterSpacing:.5 },
  price:    { fontFamily:"'Playfair Display',serif", fontSize:'1.6rem', fontWeight:900, color:'var(--gold-light)', margin:'12px 0' },
  unit:     { fontSize:'.85rem', fontWeight:400, color:'rgba(255,255,255,.5)' },
}
