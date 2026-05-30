import useScrollReveal from '../hooks/useScrollReveal'
import { galleryItems } from '../data/content'

function GalleryItem({ item }) {
  const ref = useScrollReveal()
  return (
    <div ref={ref} className="reveal" style={{ ...s.item, aspectRatio:item.ratio }}>
      <img src={item.src} alt={item.alt} style={s.img} />
      <div style={s.overlay}>
        <span style={s.caption}>{item.caption}</span>
      </div>
    </div>
  )
}

export default function Gallery() {
  const headerRef = useScrollReveal()
  return (
    <section id="gallery" style={s.section}>
      <div className="container">
        <div ref={headerRef} className="reveal text-center">
          <div className="section-label">Gallery</div>
          <h2 className="section-title">From <em>Press to Plate</em></h2>
          <p className="section-desc">A glimpse into our craft, our oils, and the tradition we proudly carry forward.</p>
        </div>
        {/* CSS class handles 3-col → 2-col → 1-col */}
        <div className="gallery-grid">
          {galleryItems.map((item) => <GalleryItem key={item.src} item={item} />)}
        </div>
      </div>
    </section>
  )
}

const s = {
  section: { padding:'80px 0', background:'var(--cream)' },
  item:    { borderRadius:'var(--radius)', overflow:'hidden', position:'relative', cursor:'pointer', boxShadow:'var(--shadow)' },
  img:     { width:'100%', height:'100%', objectFit:'cover', transition:'transform .6s ease', display:'block' },
  overlay: { position:'absolute', inset:0, background:'linear-gradient(to top,rgba(28,16,8,.8) 0%,transparent 50%)', opacity:0, transition:'opacity .4s', display:'flex', alignItems:'flex-end', padding:24 },
  caption: { color:'var(--white)', fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', fontWeight:600 },
}
