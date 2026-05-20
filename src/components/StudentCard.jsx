const AVATAR_COLORS = [
  { bg: 'rgba(108,99,255,0.15)', border: 'rgba(108,99,255,0.35)', text: '#6c63ff' },
  { bg: 'rgba(0,212,170,0.15)',  border: 'rgba(0,212,170,0.35)',  text: '#00d4aa' },
  { bg: 'rgba(255,107,107,0.15)',border: 'rgba(255,107,107,0.35)',text: '#ff6b6b' },
  { bg: 'rgba(247,183,49,0.15)', border: 'rgba(247,183,49,0.35)', text: '#f7b731' },
  { bg: 'rgba(69,170,242,0.15)', border: 'rgba(69,170,242,0.35)', text: '#45aaf2' },
]

// Props: name, email, city, phone, onClick, index
export default function StudentCard({ name, email, city, phone, onClick, index = 0 }) {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length]

  return (
    <div
      onClick={onClick}
      style={{
        background: '#181b2a',
        border: '1px solid #2e3248',
        borderRadius: 16,
        padding: '20px',
        width: 220,
        cursor: 'pointer',
        transition: 'all 0.2s',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.border = '1px solid #6c63ff'
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(108,99,255,0.15)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.border = '1px solid #2e3248'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Avatar */}
      <div style={{
        width: 48, height: 48,
        borderRadius: 14,
        background: color.bg,
        border: `1px solid ${color.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 20, fontWeight: 700, color: color.text,
        marginBottom: 14,
      }}>
        {name.charAt(0)}
      </div>

      {/* Name */}
      <div style={{ fontWeight: 600, fontSize: 15, color: '#e8eaf6', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {name}
      </div>

      {/* Email */}
      <div style={{ fontSize: 12, color: '#8b8fa8', marginBottom: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {email}
      </div>

      <div style={{ borderTop: '1px solid #2e3248', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#5c6078' }}>
          <span>📍</span> {city}
        </div>
        {phone && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#5c6078' }}>
            <span>📞</span> {phone.split(' ')[0]}
          </div>
        )}
      </div>

      {/* View arrow */}
      <div style={{
        position: 'absolute', top: 20, right: 16,
        color: '#5c6078', fontSize: 16,
      }}>→</div>
    </div>
  )
}