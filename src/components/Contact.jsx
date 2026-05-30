// Contact.jsx — Contact info + enquiry form
// ← Edit phone/address in src/data/content.js → business object
// ← Edit oil options in src/data/content.js → oilOptions array
import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { business, oilOptions } from '../data/content'

export default function Contact() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  const [form, setForm]       = useState({ name:'', phone:'', oil:'', qty:'', message:'' })
  const [submitted, setSubmit] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmit(true)
    setTimeout(() => setSubmit(false), 3500)
    // ── TO CONNECT A REAL FORM HANDLER ──────────────────────────
    // 1. Formspree (free): replace action with your endpoint
    // 2. EmailJS:  emailjs.send(serviceId, templateId, form)
    // 3. WhatsApp: window.open(`https://wa.me/${business.phone1Raw}?text=...`)
    // ────────────────────────────────────────────────────────────
  }

  return (
    <section id="contact" style={s.section}>
      <div className="container">
        <div style={s.grid}>

          {/* ── Left: contact info ── */}
          <div ref={leftRef} className="reveal">
            <div className="section-label">Get in Touch</div>
            <h2 className="section-title" style={{ color:'var(--white)' }}>
              Order Fresh <em>Today</em>
            </h2>
            <p className="section-desc">
              Ready to taste the difference? Reach us by phone, WhatsApp, or visit our store in Banhatti.
            </p>

            <div style={s.infoList}>

              <div style={s.infoItem}>
                <div style={s.infoIcon}>📞</div>
                <div>
                  <strong style={s.infoLabel}>Phone &amp; WhatsApp</strong>
                  <p style={s.bigPhone}>
                    <a href={`tel:${business.phone1Raw}`} style={s.bigPhone}>{business.phone1}</a>
                  </p>
                  <p style={s.phone2}>
                    <a href={`tel:${business.phone2Raw}`} style={s.phone2}>{business.phone2}</a>
                  </p>
                  <p style={s.infoHint}>Tap to call · Mon–Sat 8am–7pm</p>
                </div>
              </div>

              <div style={s.infoItem}>
                <div style={s.infoIcon}>📍</div>
                <div>
                  <strong style={s.infoLabel}>Our Store</strong>
                  <p style={s.infoText}>
                    {business.address.line1}<br />
                    {business.address.line2}<br />
                    {business.address.line3}
                  </p>
                </div>
              </div>

              <div style={s.infoItem}>
                <div style={s.infoIcon}>🕐</div>
                <div>
                  <strong style={s.infoLabel}>Store Hours</strong>
                  <p style={s.infoText}>
                    {business.hours.weekdays}<br />
                    {business.hours.sunday}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* ── Right: form ── */}
          <div ref={rightRef} className="reveal-right" style={s.formBox}>
            <h3 style={s.formTitle}>Place an Enquiry</h3>

            <form onSubmit={handleSubmit}>
              <div style={s.row}>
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
                <label style={s.label}>Message / Special Request</label>
                <textarea name="message" style={{ ...s.input, minHeight:120, resize:'vertical' }}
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
  section:   { padding:'120px 0', background:'var(--brown)', overflow:'hidden', position:'relative' },
  grid:      { display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:80, alignItems:'start' },
  infoList:  { marginTop:40, display:'flex', flexDirection:'column', gap:24 },
  infoItem:  { display:'flex', alignItems:'flex-start', gap:16, padding:'20px 24px', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:'var(--radius)', transition:'all .3s ease' },
  infoIcon:  { width:44, height:44, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 },
  infoLabel: { display:'block', fontSize:'.8rem', textTransform:'uppercase', letterSpacing:1.5, color:'var(--gold-light)', fontWeight:600, marginBottom:4 },
  infoText:  { fontSize:'.95rem', color:'rgba(255,255,255,.8)', lineHeight:1.5 },
  bigPhone:  { fontSize:'1.35rem', fontWeight:800, color:'#F5C842', letterSpacing:1, marginBottom:4, textDecoration:'none' },
  phone2:    { fontSize:'1.2rem', fontWeight:700, color:'rgba(245,200,66,.8)', letterSpacing:1, textDecoration:'none' },
  infoHint:  { marginTop:8, fontSize:'.78rem', color:'rgba(255,255,255,.45)' },
  formBox:   { background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:'var(--radius-lg)', padding:48 },
  formTitle: { fontFamily:"'Playfair Display',serif", fontSize:'1.6rem', fontWeight:700, color:'var(--white)', marginBottom:32 },
  row:       { display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 },
  group:     { marginBottom:20 },
  label:     { display:'block', fontSize:'.8rem', fontWeight:600, textTransform:'uppercase', letterSpacing:1, color:'rgba(255,255,255,.6)', marginBottom:8 },
  input:     { width:'100%', padding:'14px 18px', background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.12)', borderRadius:10, color:'var(--white)', fontFamily:"'Inter',sans-serif", fontSize:'.9rem', outline:'none', WebkitAppearance:'none' },
  submit:    { width:'100%', padding:16, background:'linear-gradient(135deg,var(--gold),var(--gold-light))', color:'var(--brown)', border:'none', borderRadius:10, fontFamily:"'Inter',sans-serif", fontSize:'.95rem', fontWeight:700, cursor:'pointer', letterSpacing:.5, marginTop:8, transition:'all .3s ease' },
  submitDone:{ width:'100%', padding:16, background:'linear-gradient(135deg,#2D7A18,#4A9A28)', color:'white', border:'none', borderRadius:10, fontFamily:"'Inter',sans-serif", fontSize:'.95rem', fontWeight:700, cursor:'default', letterSpacing:.5, marginTop:8 },
}
