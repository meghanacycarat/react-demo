import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentCard from '../components/StudentCard'

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('table')   // 'table' or 'cards'
  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setStudents(data)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', color: '#8b8fa8', fontSize: 16 }}>
        Loading students...
      </div>
    )
  }

  return (
    <div style={{ padding: '32px', minHeight: '100vh', background: '#0f111a', color: '#e8eaf6', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Header Container with Title and Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: '#ffffff' }}>All Students</h2>
          <p style={{ margin: '4px 0 0 0', fontSize: 13, color: '#8b8fa8' }}>Managing {students.length} total enrolled students</p>
        </div>

        {/* Styled View Switcher Segmented Control */}
        <div style={{ display: 'flex', background: '#181b2a', padding: 4, borderRadius: 10, border: '1px solid #2e3248' }}>
          <button 
            onClick={() => setView('table')}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              background: view === 'table' ? '#6c63ff' : 'transparent',
              color: view === 'table' ? '#ffffff' : '#8b8fa8',
              transition: 'all 0.2s'
            }}
          >
            📊 Table View
          </button>
          <button 
            onClick={() => setView('cards')}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              background: view === 'cards' ? '#6c63ff' : 'transparent',
              color: view === 'cards' ? '#ffffff' : '#8b8fa8',
              transition: 'all 0.2s'
            }}
          >
            📇 Card View
          </button>
        </div>
      </div>

      {/* 1. MODERN TABLE VIEW */}
      {view === 'table' && (
        <div style={{ background: '#181b2a', borderRadius: 16, border: '1px solid #2e3248', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #2e3248', background: 'rgba(24, 27, 42, 0.6)' }}>
                <th style={{ padding: '16px', color: '#5c6078', fontWeight: 600, width: 50 }}>#</th>
                <th style={{ padding: '16px', color: '#5c6078', fontWeight: 600 }}>Name</th>
                <th style={{ padding: '16px', color: '#5c6078', fontWeight: 600 }}>Email</th>
                <th style={{ padding: '16px', color: '#5c6078', fontWeight: 600 }}>City</th>
                <th style={{ padding: '16px', color: '#5c6078', fontWeight: 600, textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, i) => (
                <tr 
                  key={student.id} 
                  style={{ borderBottom: i === students.length - 1 ? 'none' : '1px solid #2e3248', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#1e2238'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '16px', color: '#8b8fa8', fontWeight: 500 }}>{student.id}</td>
                  <td style={{ padding: '16px', color: '#e8eaf6', fontWeight: 600 }}>{student.name}</td>
                  <td style={{ padding: '16px', color: '#8b8fa8' }}>{student.email}</td>
                  <td style={{ padding: '16px', color: '#8b8fa8' }}>📍 {student.address.city}</td>
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button 
                      onClick={() => navigate(`/students/${student.id}`)}
                      style={{
                        background: 'rgba(108, 99, 255, 0.1)',
                        color: '#6c63ff',
                        border: '1px solid rgba(108, 99, 255, 0.3)',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = '#6c63ff'
                        e.currentTarget.style.color = '#ffffff'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'rgba(108, 99, 255, 0.1)'
                        e.currentTarget.style.color = '#6c63ff'
                      }}
                    >
                      View Details →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 2. MODERN CARDS VIEW */}
      {view === 'cards' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {students.map((student, index) => (
            <StudentCard            /*props passing */
              key={student.id}
              index={index} /* Crucial: Passed index here to cycle through AVATAR_COLORS */
              name={student.name}
              email={student.email}
              city={student.address.city}
              phone={student.phone}
              onClick={() => navigate(`/students/${student.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}