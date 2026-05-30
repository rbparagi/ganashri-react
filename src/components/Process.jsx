// Process.jsx — Chekku extraction process steps
import useScrollReveal from '../hooks/useScrollReveal'
import { processSteps } from '../data/content'

export default function Process() {
  const headerRef = useScrollReveal()
  const videoRef  = useScrollReveal()
  const stepsRef  = useScrollReveal()

  return (
    <section id="process" style={s.section}>
      <div className="container">

        <div ref={headerRef} className="reveal text-center">
          <div className="section-label">How We Make It</div>
          <h2 className="section-title">The Sacred <em>Chekku</em> Process</h2>
          <p className="section-desc">
            Our traditional wooden cold-press extracts oil the way nature intended — slowly, gently, purely.
          </p>
        </div>

        <div style={s.grid}>

          {/* Video */}
          <div ref={videoRef} className="reveal-left" style={s.videoWrap}>
            <video autoPlay muted loop playsInline style={s.video}>
              <source src="/images/video-process.mp4" type="video/mp4" />
              <source src="/images/video-hero.mp4"    type="video/mp4" />
            </video>
            <div style={s.videoOverlay}>
              <div>
                <strong style={s.videoTitle}>Live from our press</strong>
                <span style={s.videoSub}>Watch the ancient craft in action</span>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div ref={stepsRef} className="reveal-right" style={s.steps}>
            {processSteps.map((step, i) => (
              <div key={step.num}>
                <div style={s.step}>
                  <div style={s.num}>{step.num}</div>
                  <div>
                    <strong style={s.stepTitle}>{step.title}</strong>
                    <p style={s.stepDesc}>{step.desc}</p>
                  </div>
                </div>
                {i < processSteps.length - 1 && <div style={s.connector} />}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

const s = {
  section:      { padding:'120px 0', background:'var(--cream)' },
  grid:         { display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center', marginTop:60 },
  videoWrap:    { position:'relative', borderRadius:'var(--radius-lg)', overflow:'hidden', boxShadow:'var(--shadow-lg)', aspectRatio:'4/3' },
  video:        { width:'100%', height:'100%', objectFit:'cover' },
  videoOverlay: { position:'absolute', inset:0, background:'linear-gradient(to top,rgba(28,16,8,.7) 0%,transparent 60%)', display:'flex', alignItems:'flex-end', padding:32 },
  videoTitle:   { display:'block', fontFamily:"'Playfair Display',serif", fontSize:'1.5rem', fontWeight:700, color:'var(--gold-light)' },
  videoSub:     { fontSize:'.85rem', color:'rgba(255,255,255,.7)' },
  steps:        { display:'flex', flexDirection:'column', gap:32 },
  step:         { display:'flex', gap:24, alignItems:'flex-start' },
  num:          { width:52, height:52, borderRadius:'50%', background:'linear-gradient(135deg,var(--gold),var(--gold-light))', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:'1.1rem', color:'var(--brown)', flexShrink:0, boxShadow:'0 4px 16px var(--gold-glow)' },
  stepTitle:    { display:'block', fontSize:'1.05rem', fontWeight:700, color:'var(--brown)', marginBottom:8 },
  stepDesc:     { fontSize:'.88rem', color:'var(--brown-mid)', lineHeight:1.7 },
  connector:    { width:2, height:24, background:'linear-gradient(to bottom,var(--gold),transparent)', marginLeft:25, marginTop:-8, marginBottom:-8 },
}
