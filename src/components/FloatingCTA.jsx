// FloatingCTA.jsx — Fixed bottom-right call + order buttons
import { business } from '../data/content'

export default function FloatingCTA() {
  const scrollToContact = (e) => {
    e.preventDefault()
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div style={s.wrap}>
      <a href={`tel:${business.phone1Raw}`} style={s.call}>
        📞 Call Now
      </a>
      <a href="#contact" style={s.order} onClick={scrollToContact}>
        🛒 Order Now
      </a>
    </div>
  )
}

const s = {
  wrap:  { position:'fixed', bottom:32, right:32, zIndex:999, display:'flex', flexDirection:'column', gap:12, alignItems:'flex-end' },
  call:  { display:'flex', alignItems:'center', gap:10, padding:'14px 22px', borderRadius:50, fontWeight:600, fontSize:'.85rem', background:'#25D366', color:'white', boxShadow:'0 8px 32px rgba(0,0,0,.3)', transition:'all .3s ease', textDecoration:'none' },
  order: { display:'flex', alignItems:'center', gap:10, padding:'14px 22px', borderRadius:50, fontWeight:600, fontSize:'.85rem', background:'linear-gradient(135deg,var(--gold),var(--gold-light))', color:'var(--brown)', boxShadow:'0 8px 32px rgba(0,0,0,.3)', transition:'all .3s ease', textDecoration:'none' },
}
