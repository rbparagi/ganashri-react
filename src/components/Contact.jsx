import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { business, oilOptions } from '../data/content'

export default function Contact() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()
  const [form, setForm]     = useState({ name:'', phone:'', oil:'', qty:'', message:'' })
  const [submitted, setSub] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]:e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSub(true)
    setTimeout(() => setSub(false), 3500)
  }

  return (
    <section id="contact" style={s.section}>
      <div className="container">
        {/* CSS class handles 2-col → 1-col */}
        <div className="contact-grid">

          {/* ── Left info ── */}
          <div ref={leftRef} className="reveal">
            <div className="section-label">Get in Touch</div>
            <h2 className="section-title" style={{ color:'var(--white)' }}>Order Fresh <em>Today</em></h2>
            <p className="section-desc">Ready to taste the difference? Reach us by phone, WhatsApp, or visit our store in Banhatti.</p>

            <div style={s.infoList}>
              <div style={s.infoItem}>
                <div style={s.infoIcon}>📞</div>
                <div>
                  <strong style={s.infoLabel}>Phone &amp; WhatsApp</strong>
                  <p><a href={`tel:${business.phone1Raw}`} style={s.bigPhone}>{business.phone1}</a></p>
                  <p><a href={`tel:${business.phone2Raw}`} style={s.phone2}>{business.phone2}</a></p>
                  <p style={s.hint}>Tap to call · Mon–Sat 8am–7pm</p>
                </div>
              </div>
              <div style={s.infoItem}>
                <div style={s.infoIcon}>📍</div>
                <div>
                  <strong style={s.infoLabel}>Our Store</strong>
                  <p style={s.infoText}>{business.address.line1}<br />{business.address.line2}<br />{business.address.line3}</p>
                </div>
              </div>
              <div style={s.infoItem}>
                <div style={s.infoIcon}>🕐</div>
                <div>
                  <strong style={s.infoLabel}>Store Hours</strong>
                  <p style={s.infoText}>{business.hours.weekdays}<br />{business.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right form ── */}
          <div ref={rightRef} className="reveal-right" style={s.formBox}>
            <h3 style={s.formTitle}>Place an Enquiry</h3>
            <form onSubmit={handleSubmit}>
              {/* CSS class handles 2-col → 1-col */}
              <div className="form-row-grid">
                <div style={s.group}>
                  <label style={s.label}>Your Name</label>
                  <input name="name" style={s.input} placeholder="Enter your name" value={form.name} onChange={handleChange} />
                </div>
                <div style={s.group}>
                  <label style={s.label}>Phone Number</label>
                  <input name="phone" style={s.input} placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
                </div>
              </div>
              <div style={s.group}>
                <label style={s.label}>Oil Type</label>
                <select name="oil" style={s.input} value={form.oil} onChange={handleChange}>
                  <option value="">Select an oil…</option>
                  {oilOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Quantity (litres)</label>
                <input name="qty" style={s.input} type="number" min="1" placeholder="e.g. 2" value={form.qty} onChange={handleChange} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Message</label>
                <textarea name="message" style={{ ...s.input, minHeight:110, resize:'vertical' }}
                  placeholder="Delivery preferences, bulk orders…" value={form.message} onChange={handleChange} />
              </div>
              <button type="submit" style={submitted ? s.submitDone : s.submit}>
                {submitted ? '✅ Enquiry Sent!' : '🌿 Send My Enquiry'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

const s = {
  section:   { padding:'80px 0', background:'var(--brown)', overflow:'hidden', position:'relative' },
  infoList:  { marginTop:32, display:'flex', flexDirection:'column', gap:20 },
  infoItem:  { display:'flex', alignItems:'flex-start', gap:16, padding:'18px 20px', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:'var(--radius)' },
  infoIcon:  { width:44, height:44, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 },
  infoLabel: { display:'block', fontSize:'.8rem', textTransform:'uppercase', letterSpacing:1.5, color:'var(--gold-light)', fontWeight:600, marginBottom:4 },
  infoText:  { fontSize:'.95rem', color:'rgba(255,255,255,.8)', lineHeight:1.5 },
  bigPhone:  { fontSize:'1.3rem', fontWeight:800, color:'#F5C842', letterSpacing:1, marginBottom:4, textDecoration:'none', display:'block' },
  phone2:    { fontSize:'1.1rem', fontWeight:700, color:'rgba(245,200,66,.8)', letterSpacing:1, textDecoration:'none', display:'block' },
  hint:      { marginTop:8, fontSize:'.78rem', color:'rgba(255,255,255,.45)' },
  formBox:   { background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:'var(--radius-lg)', padding:'40px 36px' },
  formTitle: { fontFamily:"'Playfair Display',serif", fontSize:'1.5rem', fontWeight:700, color:'var(--white)', marginBottom:28 },
  group:     { marginBottom:18 },
  label:     { display:'block', fontSize:'.8rem', fontWeight:600, textTransform:'uppercase', letterSpacing:1, color:'rgba(255,255,255,.6)', marginBottom:8 },
  input:     { width:'100%', padding:'13px 16px', background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.12)', borderRadius:10, color:'var(--white)', fontFamily:"'Inter',sans-serif", fontSize:'.9rem', outline:'none', WebkitAppearance:'none' },
  submit:    { width:'100%', padding:15, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', color:'var(--brown)', border:'none', borderRadius:10, fontFamily:"'Inter',sans-serif", fontSize:'.95rem', fontWeight:700, cursor:'pointer', marginTop:8 },
  submitDone:{ width:'100%', padding:15, background:'linear-gradient(135deg,#2D7A18,#4A9A28)', color:'white', border:'none', borderRadius:10, fontFamily:"'Inter',sans-serif", fontSize:'.95rem', fontWeight:700, cursor:'default', marginTop:8 },
}
