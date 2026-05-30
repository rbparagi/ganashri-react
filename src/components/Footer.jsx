// Footer.jsx
import { business, products } from '../data/content'

const quickLinks = [
  { label: 'Our Story',     href: '#about'    },
  { label: 'Our Process',   href: '#process'  },
  { label: 'Nutrition Info',href: '#quality'  },
  { label: 'Gallery',       href: '#gallery'  },
  { label: 'Contact Us',    href: '#contact'  },
  { label: 'Call Us Now',   href: `tel:${business.phone1Raw}` },
]

const scroll = (e, href) => {
  if (href.startsWith('#')) {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }
}

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div className="container">

        <div style={s.grid}>

          {/* Brand */}
          <div>
            <h2 style={s.brandName}>{business.name}</h2>
            <p style={s.brandKan}>{business.nameKannada} {business.taglineKannada}</p>
            <p style={s.brandDesc}>
              Preserving Karnataka's heritage of pure, traditional cold-pressed oils.
              From our press to your kitchen — nothing but nature's best.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 style={s.colHead}>Our Oils</h4>
            <ul style={s.list}>
              {products.map((p) => (
                <li key={p.name}>
                  <a href="#products" style={s.listLink} onClick={(e) => scroll(e, '#products')}>{p.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={s.colHead}>Quick Links</h4>
            <ul style={s.list}>
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} style={s.listLink} onClick={(e) => scroll(e, l.href)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={s.bottom}>
          <p style={s.copy}>
            © {business.copyright} <span style={s.gold}>{business.name} {business.tagline}</span>, Banhatti, Karnataka. All rights reserved.
          </p>
          <p style={s.copy}>
            Manufactured &amp; Marketed by <span style={s.gold}>{business.owner}</span> · Customer Care: <span style={s.gold}>{business.phone1}</span>
          </p>
        </div>

      </div>
    </footer>
  )
}

const s = {
  footer:    { background:'#0e0804', padding:'60px 0 32px' },
  grid:      { display:'grid', gridTemplateColumns:'1.5fr 1fr 1fr', gap:60, paddingBottom:48, borderBottom:'1px solid rgba(255,255,255,.06)' },
  brandName: { fontFamily:"'Playfair Display',serif", fontSize:'1.8rem', fontWeight:900, color:'var(--gold-light)', marginBottom:4 },
  brandKan:  { fontFamily:"'Noto Sans Kannada',sans-serif", fontSize:'1rem', color:'rgba(255,255,255,.5)', marginBottom:20 },
  brandDesc: { fontSize:'.85rem', color:'rgba(255,255,255,.45)', lineHeight:1.8, maxWidth:280 },
  colHead:   { fontSize:'.75rem', fontWeight:700, textTransform:'uppercase', letterSpacing:2, color:'var(--gold-light)', marginBottom:20 },
  list:      { listStyle:'none', display:'flex', flexDirection:'column', gap:10 },
  listLink:  { fontSize:'.85rem', color:'rgba(255,255,255,.45)', transition:'color .3s' },
  bottom:    { display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:32, flexWrap:'wrap', gap:16 },
  copy:      { fontSize:'.8rem', color:'rgba(255,255,255,.3)' },
  gold:      { color:'var(--gold-light)' },
}
