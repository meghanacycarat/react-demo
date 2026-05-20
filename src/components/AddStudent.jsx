import { useForm } from 'react-hook-form'

export default function AddStudent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm()

  const onSubmit = (data) => {
    console.log('New student:', data)
    alert(`Cannot add student: ${data.name}`)
    reset()
  }

  // Common shared styles for focus states and base inputs
  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    background: '#111322',
    border: '1px solid #2e3248',
    borderRadius: '10px',
    color: '#e8eaf6',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    marginTop: '6px',
    transition: 'all 0.2s',
  }

  const labelStyle = {
    fontSize: '11px',
    color: '#8b8fa8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }

  const errorStyle = {
    color: '#ff6b6b',
    fontSize: '12px',
    margin: '6px 0 0 0',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  }

  return (
    <div style={{ padding: '32px', minHeight: '100vh', background: '#0f111a', color: '#e8eaf6', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Form Container */}
      <div style={{ background: '#181b2a', border: '1px solid #2e3248', borderRadius: '20px', padding: '32px', maxWidth: '440px', margin: '0 auto', boxShadow: '0 12px 40px rgba(0,0,0,0.2)' }}>
        
        <h2 style={{ margin: '0 0 6px 0', fontSize: '22px', fontWeight: '700', color: '#ffffff' }}>Add New Student</h2>
        <p style={{ margin: '0 0 24px 0', fontSize: '13px', color: '#8b8fa8' }}>Enter student credentials to create a new database profile.</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>

          {/* Name Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Full Name</label>
            <input 
              placeholder="e.g. John Doe"
              style={inputStyle} 
              {...register('name', { required: 'Name is required' })} 
              onFocus={e => {
                e.target.style.borderColor = '#6c63ff'
                e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)'
              }}
              onBlur={e => {
                e.target.style.borderColor = '#2e3248'
                e.target.style.boxShadow = 'none'
              }}
            />
            {errors.name && <p style={errorStyle}>⚠️ {errors.name.message}</p>}
          </div>

          {/* Email Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Email Address</label>
            <input 
              type="email"
              placeholder="name@example.com"
              style={inputStyle} 
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+$/, message: 'Invalid email format' }
              })} 
              onFocus={e => {
                e.target.style.borderColor = '#6c63ff'
                e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)'
              }}
              onBlur={e => {
                e.target.style.borderColor = '#2e3248'
                e.target.style.boxShadow = 'none'
              }}
            />
            {errors.email && <p style={errorStyle}>⚠️ {errors.email.message}</p>}
          </div>

          {/* Roll Number Input */}
          <div style={{ marginBottom: '28px' }}>
            <label style={labelStyle}>Roll Number</label>
            <input 
              type="number" 
              placeholder="e.g. 1042"
              style={inputStyle} 
              {...register('roll', { required: 'Roll number is required' })} 
              onFocus={e => {
                e.target.style.borderColor = '#6c63ff'
                e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)'
              }}
              onBlur={e => {
                e.target.style.borderColor = '#2e3248'
                e.target.style.boxShadow = 'none'
              }}
            />
            {errors.roll && <p style={errorStyle}>⚠️ {errors.roll.message}</p>}
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            style={{ 
              width: '100%',
              background: '#6c63ff',
              color: '#ffffff',
              border: 'none',
              padding: '14px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(108,99,255,0.2)'
            }}
            onMouseEnter={e => {
              e.target.style.background = '#5b52e0'
              e.target.style.transform = 'translateY(-1px)'
              e.target.style.boxShadow = '0 6px 20px rgba(108,99,255,0.3)'
            }}
            onMouseLeave={e => {
              e.target.style.background = '#6c63ff'
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 4px 12px rgba(108,99,255,0.2)'
            }}
          >
            Add Student Profile
          </button>
        </form>
      </div>
    </div>
  )
}