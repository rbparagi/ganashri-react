// About.jsx — Company story with stacked images
import useScrollReveal from '../hooks/useScrollReveal'
import { about } from '../data/content'

export default function About() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  return (
    <section id="about" style={s.section}>
      <div className="container">
        <div style={s.grid}>

          {/* ── Left: stacked images ── */}
          <div ref={leftRef} className="reveal-left" style={s.media}>
            <div style={s.imgMain}>
              <img src="/images/oil-press-machine.jpeg" alt="Traditional Oil Press" style={s.imgMainImg} />
            </div>
            <div style={s.imgAccent}>
              <img src="/images/oil-bottle.jpeg" alt="Pure Groundnut Oil" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            </div>
            <div style={s.badge}>
              <strong style={s.badgeNum}>{about.badge.stat}</strong>
              <span style={s.badgeText}>Pure<br />Tradition</span>
            </div>
          </div>

          {/* ── Right: text ── */}
          <div ref={rightRef} className="reveal-right">
            <div className="section-label">{about.label}</div>
            <h2 className="section-title">
              {about.title}<br /><em>{about.titleEm}</em>
            </h2>
            <p className="section-desc">{about.para1}</p>
            <p className="section-desc" style={{ marginTop:16 }}>{about.para2}</p>

            <div style={s.features}>
              {about.features.map((f) => (
                <div key={f.title} style={s.feat}>
                  <div style={s.featIcon}>{f.icon}</div>
                  <div>
                    <strong style={s.featTitle}>{f.title}</strong>
                    <span style={s.featDesc}>{f.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

const s = {
  section:    { padding:'120px 0', background:'var(--cream)' },
  grid:       { display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' },
  media:      { position:'relative' },
  imgMain:    { borderRadius:'var(--radius-lg)', overflow:'hidden', boxShadow:'var(--shadow-lg)', aspectRatio:'4/5' },
  imgMainImg: { width:'100%', height:'100%', objectFit:'cover', transition:'transform .6s ease' },
  imgAccent:  { position:'absolute', bottom:-40, right:-40, width:220, borderRadius:'var(--radius)', overflow:'hidden', border:'5px solid var(--cream)', boxShadow:'var(--shadow)', aspectRatio:'1' },
  badge:      { position:'absolute', top:32, right:-20, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', color:'var(--brown)', padding:'20px 24px', borderRadius:'var(--radius)', textAlign:'center', boxShadow:'var(--shadow)' },
  badgeNum:   { display:'block', fontFamily:"'Playfair Display',serif", fontSize:'2.5rem', fontWeight:900, lineHeight:1 },
  badgeText:  { fontSize:'.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:1, opacity:.8 },
  features:   { display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginTop:40 },
  feat:       { display:'flex', alignItems:'flex-start', gap:14, padding:20, background:'var(--cream-dark)', borderRadius:'var(--radius)', border:'1px solid rgba(200,150,12,.15)', transition:'all .3s ease', cursor:'default' },
  featIcon:   { width:44, height:44, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 },
  featTitle:  { display:'block', fontSize:'.9rem', fontWeight:700, color:'var(--brown)', marginBottom:4 },
  featDesc:   { fontSize:'.8rem', color:'var(--brown-mid)', lineHeight:1.5 },
}
