// Quality.jsx — Nutrition stats + checklist
import useScrollReveal from '../hooks/useScrollReveal'
import { quality } from '../data/content'

export default function Quality() {
  const headerRef = useScrollReveal()
  const imgRef    = useScrollReveal()
  const statsRef  = useScrollReveal()

  return (
    <section id="quality" style={s.section}>
      <div className="container">

        <div ref={headerRef} className="reveal text-center">
          <div className="section-label">Nutrition &amp; Quality</div>
          <h2 className="section-title" style={{ color:'var(--white)' }}>
            What's Inside <em>Every Drop</em>
          </h2>
          <p className="section-desc">
            Our oils carry the full nutritional profile nature intended — because we never strip it away.
          </p>
        </div>

        <div style={s.grid}>

          {/* Nutrition label image */}
          <div ref={imgRef} className="reveal-left" style={s.card}>
            <img src="/images/nutrition-label.jpeg" alt="Nutrition Label" style={s.img} />
          </div>

          {/* Stats + checklist */}
          <div ref={statsRef} className="reveal-right">
            <div style={s.statsGrid}>
              {quality.stats.map((st) => (
                <div key={st.label} style={s.stat}>
                  <div style={s.statNum}>{st.num}</div>
                  <div style={s.statLabel}>{st.label}</div>
                </div>
              ))}
            </div>

            <ul style={s.list}>
              {quality.checklist.map((item) => (
                <li key={item} style={s.listItem}>
                  <span style={s.check}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

const s = {
  section:   { padding:'120px 0', background:'linear-gradient(135deg,var(--brown) 0%,#3a1f08 100%)', overflow:'hidden', position:'relative' },
  grid:      { display:'grid', gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'center', marginTop:60 },
  card:      { background:'var(--white)', borderRadius:'var(--radius-lg)', overflow:'hidden', boxShadow:'var(--shadow-lg)' },
  img:       { width:'100%', height:420, objectFit:'cover' },
  statsGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 },
  stat:      { background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.1)', borderRadius:'var(--radius)', padding:'28px 24px', transition:'all .3s ease', cursor:'default' },
  statNum:   { fontFamily:"'Playfair Display',serif", fontSize:'2.4rem', fontWeight:900, color:'var(--gold-light)', lineHeight:1, marginBottom:6 },
  statLabel: { fontSize:'.82rem', color:'rgba(255,255,255,.6)', textTransform:'uppercase', letterSpacing:1 },
  list:      { listStyle:'none', marginTop:28, display:'flex', flexDirection:'column', gap:14 },
  listItem:  { display:'flex', alignItems:'center', gap:12, fontSize:'.9rem', color:'rgba(255,255,255,.75)' },
  check:     { width:24, height:24, background:'rgba(200,150,12,.2)', color:'var(--gold-light)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.75rem', fontWeight:700, flexShrink:0 },
}
