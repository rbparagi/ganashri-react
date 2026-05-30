import { useEffect, useRef } from 'react'
import { hero, business } from '../data/content'

export default function Hero() {
  const contentRef  = useRef(null)
  const particleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (contentRef.current && window.scrollY < window.innerHeight) {
        contentRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const container = particleRef.current
    if (!container) return
    const create = () => {
      const p = document.createElement('div')
      const size = Math.random() * 4 + 2
      p.style.cssText = `position:absolute;border-radius:50%;background:var(--gold-light);opacity:0;width:${size}px;height:${size}px;left:${Math.random()*100}%;animation:floatParticle ${Math.random()*10+8}s linear forwards;animation-delay:${Math.random()*2}s;`
      container.appendChild(p)
      setTimeout(() => p.remove(), 18000)
    }
    for (let i = 0; i < 12; i++) setTimeout(create, i * 400)
    const interval = setInterval(create, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" style={s.hero}>

      <div style={s.videoWrap}>
        <video autoPlay muted loop playsInline poster="/images/oil-bottle.jpeg" style={s.video}>
          <source src="/images/video-hero.mp4"    type="video/mp4" />
          <source src="/images/video-process.mp4" type="video/mp4" />
        </video>
      </div>

      <div style={s.overlay} />
      <div ref={particleRef} style={s.particles} />

      {/* ── Main content uses CSS class for responsive padding ── */}
      <div ref={contentRef} className="hero-content-pad container" style={s.content}>

        <div style={s.badge}>
          <span style={s.dot} />
          {hero.badge}
        </div>

        <h1 style={s.title}>
          <span style={s.titleKan}>{business.nameKannada} {business.taglineKannada}</span>
          {hero.titleLine1}<br />
          <em style={s.titleEm}>{hero.titleLine2}</em>
        </h1>

        <p style={s.desc}>{hero.description}</p>

        {/* ── CSS class makes buttons stack on mobile ── */}
        <div className="hero-actions-wrap">
          <a href="#products" className="btn-primary"
             onClick={e=>{e.preventDefault();document.querySelector('#products')?.scrollIntoView({behavior:'smooth'})}}>
            {hero.cta1}
          </a>
          <a href="#process" className="btn-secondary"
             onClick={e=>{e.preventDefault();document.querySelector('#process')?.scrollIntoView({behavior:'smooth'})}}>
            {hero.cta2}
          </a>
        </div>

      </div>

      {/* ── CSS class hides stats on mobile ── */}
      <div className="hero-stats-wrap">
        {hero.stats.map((st) => (
          <div key={st.label} style={s.stat}>
            <div style={s.statNum}>{st.num}</div>
            <div style={s.statLabel}>{st.label}</div>
          </div>
        ))}
      </div>

      <div style={s.scroll}>
        <div style={s.scrollLine} />
        Scroll
      </div>

    </section>
  )
}

const s = {
  hero:      { position:'relative', minHeight:'100vh', display:'flex', alignItems:'center', overflow:'hidden' },
  videoWrap: { position:'absolute', inset:0, zIndex:0 },
  video:     { width:'100%', height:'100%', objectFit:'cover', transform:'scale(1.05)', animation:'heroZoom 20s ease-in-out infinite alternate' },
  overlay:   { position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(28,16,8,.88) 0%,rgba(28,16,8,.65) 50%,rgba(28,77,15,.5) 100%)', zIndex:1 },
  particles: { position:'absolute', inset:0, zIndex:2, pointerEvents:'none' },
  content:   { position:'relative', zIndex:3, width:'100%' },
  badge:     { display:'inline-flex', alignItems:'center', gap:8, background:'rgba(200,150,12,.2)', border:'1px solid rgba(200,150,12,.4)', color:'var(--gold-light)', padding:'8px 20px', borderRadius:50, fontSize:'.8rem', fontWeight:600, letterSpacing:2, textTransform:'uppercase', marginBottom:28, animation:'fadeUp .8s .3s both' },
  dot:       { width:8, height:8, background:'var(--gold-light)', borderRadius:'50%', animation:'pulse 2s infinite' },
  title:     { fontFamily:"'Playfair Display',serif", fontSize:'clamp(2.2rem,7vw,6rem)', fontWeight:900, lineHeight:1.05, color:'var(--white)', marginBottom:24, animation:'fadeUp .8s .5s both' },
  titleKan:  { fontFamily:"'Noto Sans Kannada','Playfair Display',serif", fontSize:'clamp(1rem,3vw,2.2rem)', fontWeight:600, color:'rgba(255,255,255,.7)', display:'block', marginBottom:12, letterSpacing:1 },
  titleEm:   { fontStyle:'italic', color:'var(--gold-light)' },
  desc:      { fontSize:'clamp(.9rem,2vw,1.15rem)', color:'rgba(255,255,255,.78)', maxWidth:580, marginBottom:44, lineHeight:1.8, animation:'fadeUp .8s .7s both' },
  stat:      { textAlign:'center' },
  statNum:   { fontFamily:"'Playfair Display',serif", fontSize:'2.2rem', fontWeight:900, color:'var(--gold-light)', lineHeight:1 },
  statLabel: { fontSize:'.72rem', color:'rgba(255,255,255,.6)', textTransform:'uppercase', letterSpacing:1.5, marginTop:4 },
  scroll:    { position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', zIndex:3, display:'flex', flexDirection:'column', alignItems:'center', gap:8, color:'rgba(255,255,255,.5)', fontSize:'.7rem', letterSpacing:2, textTransform:'uppercase', animation:'fadeIn 1s 1.5s both' },
  scrollLine:{ width:1, height:40, background:'linear-gradient(to bottom,transparent,rgba(255,255,255,.5))', animation:'scrollLine 2s ease-in-out infinite' },
}
