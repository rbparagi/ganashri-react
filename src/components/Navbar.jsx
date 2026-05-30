import { useState, useEffect } from 'react'

const links = [
  { label:'Our Story', href:'#about'    },
  { label:'Products',  href:'#products' },
  { label:'Process',   href:'#process'  },
  { label:'Quality',   href:'#quality'  },
  { label:'Gallery',   href:'#gallery'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const handleLink = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior:'smooth' })
  }

  return (
    <>
      <nav style={{ ...s.nav, ...(scrolled ? s.scrolled : {}) }}>

        {/* Logo */}
        <a href="#hero" onClick={(e) => handleLink(e,'#hero')} style={s.logo}>
          <div style={s.logoIcon}>🌿</div>
          <div>
            <span style={s.logoMain}>Ganashri</span>
            <span style={s.logoSub}>Oil Merchant</span>
          </div>
        </a>

        {/* Desktop links — hidden on mobile via CSS class */}
        <ul className="nav-desktop-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} style={s.link} onClick={(e) => handleLink(e, l.href)}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" style={s.cta} onClick={(e) => handleLink(e,'#contact')}>
              Order Now
            </a>
          </li>
        </ul>

        {/* Hamburger — shown on mobile via CSS class */}
        <button className="nav-hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <span style={s.bar} /><span style={s.bar} /><span style={s.bar} />
        </button>

      </nav>

      {/* Mobile fullscreen menu */}
      <div style={{ ...s.mobileMenu, ...(menuOpen ? s.mobileOpen : {}) }}>
        <button style={s.mobileClose} onClick={() => setMenuOpen(false)}>✕</button>
        {[...links, { label:'Order Now', href:'#contact' }].map((l) => (
          <a key={l.href} href={l.href} style={s.mobileLink}
             onClick={(e) => handleLink(e, l.href)}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  )
}

const s = {
  nav:        { position:'fixed', top:53, left:0, right:0, zIndex:1000, padding:'20px 48px', display:'flex', alignItems:'center', justifyContent:'space-between', transition:'all .4s ease' },
  scrolled:   { background:'rgba(28,16,8,0.96)', backdropFilter:'blur(20px)', padding:'14px 48px', top:0, boxShadow:'0 4px 40px rgba(0,0,0,0.3)' },
  logo:       { display:'flex', alignItems:'center', gap:14 },
  logoIcon:   { width:48, height:48, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, boxShadow:'0 0 20px var(--gold-glow)', flexShrink:0 },
  logoMain:   { fontFamily:"'Playfair Display',serif", fontSize:'1.3rem', fontWeight:700, color:'var(--gold-light)', display:'block', lineHeight:1.1 },
  logoSub:    { fontSize:'0.65rem', color:'rgba(255,255,255,0.6)', letterSpacing:2, textTransform:'uppercase', display:'block' },
  link:       { fontSize:'0.85rem', fontWeight:500, color:'rgba(255,255,255,0.85)', letterSpacing:'0.5px' },
  cta:        { background:'linear-gradient(135deg,var(--gold),var(--gold-light))', color:'var(--brown)', padding:'10px 24px', borderRadius:50, fontWeight:600, fontSize:'0.85rem' },
  bar:        { display:'block', width:28, height:2, background:'var(--gold-light)', borderRadius:2 },
  mobileMenu: { position:'fixed', inset:0, background:'rgba(28,16,8,0.98)', backdropFilter:'blur(20px)', zIndex:998, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:40, transform:'translateX(100%)', transition:'transform .4s ease' },
  mobileOpen: { transform:'translateX(0)' },
  mobileClose:{ position:'absolute', top:28, right:32, background:'none', border:'none', color:'var(--white)', fontSize:'2rem', cursor:'pointer' },
  mobileLink: { fontFamily:"'Playfair Display',serif", fontSize:'2rem', fontWeight:700, color:'var(--white)' },
}
