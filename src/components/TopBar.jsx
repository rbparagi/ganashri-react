// TopBar.jsx — Persistent top phone bar
// ← Edit numbers in src/data/content.js → business.phone1 / phone2
import { business } from '../data/content'

export default function TopBar() {
  return (
    <div style={styles.bar}>
      <div style={styles.brand}>
        <span>🌿</span>
        <span>
          {business.nameKannada} · <strong style={{ color: 'var(--gold-light)' }}>{business.name} {business.tagline}</strong>, Banhatti – 587311, Karnataka
        </span>
      </div>

      <div style={styles.phones}>
        <a href={`tel:${business.phone1Raw}`} style={styles.phoneBtn}>
          <span style={styles.phoneIcon}>📞</span>
          <div>
            <div style={styles.phoneNum}>{business.phone1}</div>
            <div style={styles.phoneLabel}>Call / WhatsApp</div>
          </div>
        </a>

        <a href={`tel:${business.phone2Raw}`} style={styles.phoneBtn}>
          <span style={styles.phoneIcon}>📞</span>
          <div>
            <div style={styles.phoneNum}>{business.phone2}</div>
            <div style={styles.phoneLabel}>Alternate</div>
          </div>
        </a>

        <a href={business.whatsapp} target="_blank" rel="noreferrer" style={styles.waBtn}>
          💬 WhatsApp Us
        </a>
      </div>
    </div>
  )
}

const styles = {
  bar: {
    background: 'linear-gradient(90deg,#1C1008 0%,#2C1A0E 50%,#1C1008 100%)',
    borderBottom: '1px solid rgba(200,150,12,0.25)',
    padding: '10px 48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
    position: 'relative',
    zIndex: 1001,
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontFamily: "'Noto Sans Kannada','Inter',sans-serif",
    fontSize: '0.82rem',
    color: 'rgba(255,255,255,0.55)',
  },
  phones: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  phoneBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(200,150,12,0.12)',
    border: '1px solid rgba(200,150,12,0.3)',
    padding: '6px 18px',
    borderRadius: 50,
    transition: 'all .25s ease',
    cursor: 'pointer',
  },
  phoneIcon: {
    fontSize: 13,
    animation: 'ringPhone 3s ease-in-out infinite',
  },
  phoneNum: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: 'var(--gold-light)',
    letterSpacing: '0.5px',
    fontFamily: "'Inter',sans-serif",
  },
  phoneLabel: {
    fontSize: '0.68rem',
    color: 'rgba(255,255,255,0.45)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  waBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(37,211,102,0.12)',
    border: '1px solid rgba(37,211,102,0.3)',
    padding: '6px 18px',
    borderRadius: 50,
    color: '#25D366',
    fontSize: '0.82rem',
    fontWeight: 600,
    transition: 'all .25s ease',
  },
}
