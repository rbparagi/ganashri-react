// TrustStrip.jsx — Scrolling marquee belt
import { trustItems } from '../data/content'

export default function TrustStrip() {
  // Duplicate items for seamless loop
  const items = [...trustItems, ...trustItems]

  return (
    <div style={s.strip}>
      <div style={s.track}>
        {items.map((item, i) => (
          <div key={i} style={s.item}>
            <div style={s.icon}>{item.icon}</div>
            {item.text}
          </div>
        ))}
      </div>
    </div>
  )
}

const s = {
  strip: { background:'var(--brown)', padding:'28px 0', overflow:'hidden' },
  track: { display:'flex', gap:60, animation:'marquee 20s linear infinite', whiteSpace:'nowrap' },
  item:  { display:'flex', alignItems:'center', gap:12, fontSize:'.82rem', fontWeight:600, color:'rgba(255,255,255,.8)', letterSpacing:1, textTransform:'uppercase', flexShrink:0 },
  icon:  { width:32, height:32, background:'rgba(200,150,12,.2)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15 },
}
