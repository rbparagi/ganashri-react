// WhyUs.jsx — 6 reason cards
import useScrollReveal from '../hooks/useScrollReveal'
import { whyCards } from '../data/content'

function WhyCard({ card }) {
  const ref = useScrollReveal()
  return (
    <div ref={ref} className="reveal" style={s.card}>
      <div style={s.icon}>{card.icon}</div>
      <h3 style={s.title}>{card.title}</h3>
      <p style={s.desc}>{card.desc}</p>
    </div>
  )
}

export default function WhyUs() {
  const headerRef = useScrollReveal()
  return (
    <section id="why" style={s.section}>
      <div className="container">
        <div ref={headerRef} className="reveal text-center">
          <div className="section-label">Why Ganashri</div>
          <h2 className="section-title">Every Reason to <em>Choose Pure</em></h2>
        </div>
        <div style={s.grid}>
          {whyCards.map((c) => <WhyCard key={c.title} card={c} />)}
        </div>
      </div>
    </section>
  )
}

const s = {
  section: { padding:'100px 0', background:'var(--cream-dark)' },
  grid:    { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:32, marginTop:60 },
  card:    { background:'var(--white)', borderRadius:'var(--radius-lg)', padding:'44px 36px', borderBottom:'4px solid transparent', transition:'all .4s ease', boxShadow:'0 4px 24px rgba(44,26,14,.06)', cursor:'default' },
  icon:    { width:64, height:64, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, marginBottom:24, boxShadow:'0 8px 24px var(--gold-glow)', transition:'transform .3s ease' },
  title:   { fontFamily:"'Playfair Display',serif", fontSize:'1.3rem', fontWeight:700, color:'var(--brown)', marginBottom:12 },
  desc:    { fontSize:'.88rem', color:'var(--brown-mid)', lineHeight:1.75 },
}
