import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Students from './pages/Students'
import StudentDetail from './pages/StudentDetail'
import AddStudent from './components/AddStudent'

function Navbar() {
  const location = useLocation()

  const links = [
    { to: '/', label: 'Home' },
    { to: '/students', label: 'Students' },
    { to: '/add', label: '+ Add Student' },
  ]

  return (
    <nav style={{
      background: '#13161f',
      borderBottom: '1px solid #2e3248',
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      height: 60,
      gap: 8,
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{
        fontWeight: 700,
        fontSize: 18,
        color: '#6c63ff',
        marginRight: 32,
        letterSpacing: '-0.5px',
      }}>
        📚 StudentTrack
      </div>

      {links.map(link => {
        const isActive = location.pathname === link.to
        return (
          <Link
            key={link.to}
            to={link.to}
            style={{
              color: isActive ? '#6c63ff' : '#8b8fa8',
              textDecoration: 'none',
              padding: '6px 14px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              background: isActive ? 'rgba(108,99,255,0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(108,99,255,0.3)' : '1px solid transparent',
              transition: 'all 0.2s',
            }}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/add" element={<AddStudent />} />
      </Routes>
    </div>
  )
}