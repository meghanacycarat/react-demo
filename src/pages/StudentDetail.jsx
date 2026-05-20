import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setStudent(data))
  }, [id])

  if (!student) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', color: '#8b8fa8', fontSize: 16 }}>
        Loading student profile...
      </div>
    )
  }

  // Generate a steady color index based on the ID for the profile avatar
  const avatarLetter = student.name ? student.name.charAt(0) : 'S'

  return (
    <div style={{ padding: '32px', minHeight: '100vh', background: '#0f111a', color: '#e8eaf6', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        style={{
          background: '#181b2a',
          color: '#8b8fa8',
          border: '1px solid #2e3248',
          padding: '10px 18px',
          borderRadius: 10,
          fontSize: 14,
          fontWeight: 500,
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 28,
          transition: 'all 0.2s'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = '#6c63ff'
          e.currentTarget.style.color = '#ffffff'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = '#2e3248'
          e.currentTarget.style.color = '#8b8fa8'
        }}
      >
        ← Back to List
      </button>

      {/* Profile Card Container */}
      <div style={{ background: '#181b2a', border: '1px solid #2e3248', borderRadius: 20, padding: '32px', maxWidth: 640, margin: '0 auto', boxShadow: '0 12px 40px rgba(0,0,0,0.2)' }}>
        
        {/* Profile Header Block */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, borderBottom: '1px solid #2e3248', paddingBottom: 24, marginBottom: 24 }}>
          {/* Main Large Avatar */}
          <div style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: 'rgba(108,99,255,0.15)',
            border: '1px solid rgba(108,99,255,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            fontWeight: 700,
            color: '#6c63ff'
          }}>
            {avatarLetter}
          </div>
          
          <div>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: '#ffffff' }}>{student.name}</h2>
            <p style={{ margin: '4px 0 0 0', fontSize: 14, color: '#8b8fa8' }}>Student Profile ID: #{id}</p>
          </div>
        </div>

        {/* Info Grid Block */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          
          {/* Email Item */}
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px 18px', borderRadius: 12, border: '1px solid rgba(46,50,72,0.5)' }}>
            <div style={{ fontSize: 11, color: '#5c6078', fontWeight: 600, textTransform: 'uppercase', trackingLetter: '0.05em', marginBottom: 4 }}>Email Address</div>
            <div style={{ fontSize: 14, color: '#e8eaf6', wordBreak: 'break-all' }}>✉️ {student.email}</div>
          </div>

          {/* Phone Item */}
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px 18px', borderRadius: 12, border: '1px solid rgba(46,50,72,0.5)' }}>
            <div style={{ fontSize: 11, color: '#5c6078', fontWeight: 600, textTransform: 'uppercase', trackingLetter: '0.05em', marginBottom: 4 }}>Phone Number</div>
            <div style={{ fontSize: 14, color: '#e8eaf6' }}>📞 {student.phone}</div>
          </div>

          {/* Location Item */}
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px 18px', borderRadius: 12, border: '1px solid rgba(46,50,72,0.5)' }}>
            <div style={{ fontSize: 11, color: '#5c6078', fontWeight: 600, textTransform: 'uppercase', trackingLetter: '0.05em', marginBottom: 4 }}>Current City</div>
            <div style={{ fontSize: 14, color: '#e8eaf6' }}>📍 {student.address?.city}</div>
          </div>

          {/* Company Item */}
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px 18px', borderRadius: 12, border: '1px solid rgba(46,50,72,0.5)' }}>
            <div style={{ fontSize: 11, color: '#5c6078', fontWeight: 600, textTransform: 'uppercase', trackingLetter: '0.05em', marginBottom: 4 }}>Company / Organization</div>
            <div style={{ fontSize: 14, color: '#e8eaf6' }}>🏢 {student.company?.name}</div>
          </div>

        </div>

      </div>
    </div>
  )
}