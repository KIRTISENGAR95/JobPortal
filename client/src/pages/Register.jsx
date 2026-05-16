import axios from 'axios'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { setError, setLoading, setUser } from '../redux/features/authSlice'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      dispatch(setLoading(true))
      const { data } = await axios.post('/api/v1/auth/register', { name, email, password })
      dispatch(setLoading(false))
      if (data.success) {
        dispatch(setUser({ user: data.user, token: data.token }))
        navigate('/dashboard')
      }
    } catch (err) {
      dispatch(setLoading(false))
      dispatch(setError(err.response?.data?.message || 'Something went wrong'))
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0f172a', position: 'relative', overflow: 'hidden' }}>
      {/* Background Orbs */}
      <div style={{
        position: 'absolute', width: '500px', height: '500px',
        borderRadius: '50%', top: '-150px', left: '-100px',
        background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: '600px', height: '600px',
        borderRadius: '50%', bottom: '-200px', right: '-100px',
        background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '2rem'
      }}>
        <div className="animate-fade-up glass-card" style={{
          width: '100%', maxWidth: '440px', padding: '2.5rem'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem'
            }}>💼</div>
            <span style={{ fontWeight: '700', fontSize: '1.2rem' }}>JobPortal</span>
          </div>

          <h2 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '6px' }}>Create Account 🚀</h2>
          <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '0.9rem' }}>
            Join JobPortal and take control of your job search
          </p>

          {error && (
            <div style={{
              padding: '12px 16px', borderRadius: '10px', marginBottom: '1.5rem',
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
              color: '#f87171', fontSize: '0.875rem'
            }}>⚠️ {error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.2rem' }}>
              <label className="form-label">Full Name</label>
              <input
                id="reg-name"
                type="text"
                className="input-dark"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.2rem' }}>
              <label className="form-label">Email Address</label>
              <input
                id="reg-email"
                type="email"
                className="input-dark"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="reg-password"
                  type={showPass ? 'text' : 'password'}
                  className="input-dark"
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  style={{ paddingRight: '44px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#475569', fontSize: '1rem', lineHeight: 1
                  }}
                >{showPass ? '🙈' : '👁️'}</button>
              </div>
            </div>

            {/* Password strength indicator */}
            {password.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} style={{
                      flex: 1, height: '3px', borderRadius: '10px',
                      background: password.length >= i * 2 ?
                        (password.length >= 8 ? '#10b981' : password.length >= 5 ? '#f59e0b' : '#ef4444')
                        : 'rgba(255,255,255,0.1)',
                      transition: 'background 0.3s'
                    }} />
                  ))}
                </div>
                <span style={{ fontSize: '0.75rem', color: password.length >= 8 ? '#10b981' : password.length >= 5 ? '#f59e0b' : '#ef4444' }}>
                  {password.length >= 8 ? '✓ Strong password' : password.length >= 5 ? '⚠ Medium strength' : '✗ Too short'}
                </span>
              </div>
            )}

            <button
              id="register-btn"
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: '100%', justifyContent: 'center', marginBottom: '1.5rem' }}
            >
              {loading ? (
                <>
                  <span style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', display: 'inline-block' }} className="animate-spin-slow" />
                  Creating account...
                </>
              ) : 'Create Account →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#818cf8', fontWeight: '600', textDecoration: 'none' }}>
              Sign in →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
