import { business } from '../data/content'

export default function TopBar() {
  return (
    <div style={s.bar}>
      <div className="topbar-wrap container" style={s.inner}>

        <div className="topbar-brand" style={s.brand}>
          <span>🌿</span>
          <span style={s.brandText}>
            {business.nameKannada} ·{' '}
            <strong style={{ color:'var(--gold-light)' }}>
              {business.name} {business.tagline}
            </strong>
            , Banhatti – 587311, Karnataka
          </span>
        </div>

        <div className="topbar-phones">
          <a href={`tel:${business.phone1Raw}`} style={s.phoneBtn}>
            <span style={s.phoneIcon}>📞</span>
            <div>
              <div style={s.phoneNum}>{business.phone1}</div>
              <div style={s.phoneLabel}>Call / WhatsApp</div>
            </div>
          </a>

          <a href={`tel:${business.phone2Raw}`} style={s.phoneBtn}>
            <span style={s.phoneIcon}>📞</span>
            <div>
              <div style={s.phoneNum}>{business.phone2}</div>
              <div style={s.phoneLabel}>Alternate</div>
            </div>
          </a>

          <a href={business.whatsapp} target="_blank" rel="noreferrer" style={s.waBtn}>
            💬 WhatsApp Us
          </a>
        </div>

      </div>
    </div>
  )
}

const s = {
  bar:       { background:'linear-gradient(90deg,#1C1008 0%,#2C1A0E 50%,#1C1008 100%)', borderBottom:'1px solid rgba(200,150,12,0.25)', position:'relative', zIndex:1001 },
  inner:     { padding:'10px 48px' },
  brand:     { fontFamily:"'Noto Sans Kannada','Inter',sans-serif", fontSize:'0.82rem', color:'rgba(255,255,255,0.55)' },
  brandText: { letterSpacing:'0.5px' },
  phoneBtn:  { display:'flex', alignItems:'center', gap:8, background:'rgba(200,150,12,0.12)', border:'1px solid rgba(200,150,12,0.3)', padding:'6px 18px', borderRadius:50, cursor:'pointer', textDecoration:'none', flexShrink:0 },
  phoneIcon: { fontSize:13, animation:'ringPhone 3s ease-in-out infinite' },
  phoneNum:  { fontSize:'0.9rem', fontWeight:700, color:'var(--gold-light)', letterSpacing:'0.5px', fontFamily:"'Inter',sans-serif", whiteSpace:'nowrap' },
  phoneLabel:{ fontSize:'0.68rem', color:'rgba(255,255,255,0.45)', textTransform:'uppercase', letterSpacing:1 },
  waBtn:     { display:'flex', alignItems:'center', gap:8, background:'rgba(37,211,102,0.12)', border:'1px solid rgba(37,211,102,0.3)', padding:'6px 18px', borderRadius:50, color:'#25D366', fontSize:'0.82rem', fontWeight:600, textDecoration:'none', whiteSpace:'nowrap' },
}
