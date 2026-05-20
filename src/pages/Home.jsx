import { useState, useRef } from 'react'

const COLORS = ['#6c63ff', '#00d4aa', '#ff6b6b', '#f7b731', '#45aaf2', '#fd9644']

export default function Home() {
  const [subjects, setSubjects] = useState(['Mathematics', 'Computer Science', 'Physics'])
  const [highlight, setHighlight] = useState(null)
  const inputRef = useRef(null)

  const addSubject = () => {
    const value = inputRef.current.value.trim()
    if (!value) {
      inputRef.current.focus()
      return
    }
    setSubjects([...subjects, value])
    inputRef.current.value = ''
    inputRef.current.focus()
  }

  const removeSubject = (index) => {
    setSubjects(subjects.filter((_, i) => i !== index))
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') addSubject()
  }

  return (
    <div style={{ padding: '40px 32px', maxWidth: 800, margin: '0 auto' }}>

      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(108,99,255,0.12)',
          color: '#6c63ff',
          fontSize: 12,
          fontWeight: 600,
          padding: '4px 12px',
          borderRadius: 20,
          border: '1px solid rgba(108,99,255,0.25)',
          marginBottom: 12,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          useState · useRef · Arrays
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#e8eaf6', letterSpacing: '-0.5px' }}>
          Subject Manager
        </h1>
        <p style={{ color: '#8b8fa8', marginTop: 8, fontSize: 15 }}>
          Add and manage your subjects. Uses <code style={{ color: '#6c63ff', background: 'rgba(108,99,255,0.1)', padding: '1px 6px', borderRadius: 4 }}>useState</code> for the list and <code style={{ color: '#00d4aa', background: 'rgba(0,212,170,0.1)', padding: '1px 6px', borderRadius: 4 }}>useRef</code> to read the input.
        </p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Total Subjects', value: subjects.length, color: '#6c63ff' },
        //   { label: 'Added Today', value: 1, color: '#00d4aa' },
          { label: 'Max Allowed', value: 10, color: '#f7b731' },
        ].map(stat => (
          <div key={stat.label} style={{
            background: '#1a1d27',
            border: '1px solid #2e3248',
            borderRadius: 14,
            padding: '20px 24px',
          }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: 13, color: '#8b8fa8', marginTop: 4 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Input area */}
      <div style={{
        background: '#1a1d27',
        border: '1px solid #2e3248',
        borderRadius: 14,
        padding: 24,
        marginBottom: 24,
      }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: '#8b8fa8', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 10 }}>
          Add New Subject
        </label>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            ref={inputRef}
            onKeyDown={handleKey}
            placeholder="e.g. Chemistry, History..."
            style={{
              flex: 1,
              background: '#0f1117',
              border: '1px solid #2e3248',
              borderRadius: 10,
              padding: '12px 16px',
              color: '#e8eaf6',
              fontSize: 15,
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = '#6c63ff'}
            onBlur={e => e.target.style.borderColor = '#2e3248'}
          />
          <button
            onClick={addSubject}
            style={{
              background: '#6c63ff',
              color: 'white',
              border: 'none',
              borderRadius: 10,
              padding: '12px 24px',
              fontSize: 15,
              fontWeight: 600,
              transition: 'opacity 0.2s, transform 0.1s',
            }}
            onMouseEnter={e => e.target.style.opacity = '0.85'}
            onMouseLeave={e => e.target.style.opacity = '1'}
            onMouseDown={e => e.target.style.transform = 'scale(0.97)'}
            onMouseUp={e => e.target.style.transform = 'scale(1)'}
          >
            Add →
          </button>
        </div>
        <p style={{ fontSize: 12, color: '#5c6078', marginTop: 8 }}>Press Enter or click Add</p>
      </div>

      {/* Subject list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {subjects.length === 0 && (
          <div style={{ textAlign: 'center', padding: 48, color: '#5c6078', border: '1px dashed #2e3248', borderRadius: 14 }}>
            No subjects yet. Add one above!
          </div>
        )}
        {subjects.map((subject, index) => {
          const color = COLORS[index % COLORS.length]
          return (
            <div
              key={index}
              onMouseEnter={() => setHighlight(index)}
              onMouseLeave={() => setHighlight(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: highlight === index ? '#1e2235' : '#181b2a',
                border: `1px solid ${highlight === index ? '#2e3248' : '#22263a'}`,
                borderRadius: 12,
                padding: '14px 20px',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 36, height: 36,
                  borderRadius: 10,
                  background: `${color}18`,
                  border: `1px solid ${color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, fontWeight: 700, color,
                }}>
                  {subject.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: '#e8eaf6' }}>{subject}</div>
                  <div style={{ fontSize: 12, color: '#5c6078', fontFamily: 'JetBrains Mono, monospace' }}>index: {index}</div>
                </div>
              </div>
              <button
                onClick={() => removeSubject(index)}
                style={{
                  background: 'rgba(255,107,107,0.1)',
                  color: '#ff6b6b',
                  border: '1px solid rgba(255,107,107,0.25)',
                  borderRadius: 8,
                  padding: '6px 14px',
                  fontSize: 13,
                  fontWeight: 500,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.background = 'rgba(255,107,107,0.2)' }}
                onMouseLeave={e => { e.target.style.background = 'rgba(255,107,107,0.1)' }}
              >
                Remove
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}