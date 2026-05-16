import axios from 'axios'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const StatCard = ({ label, value, icon, gradient, loading }) => (
  <div
    className="animate-fade-up"
    style={{
      background: 'rgba(30,41,59,0.8)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '20px',
      padding: '1.5rem',
      backdropFilter: 'blur(16px)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'default',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
  >
    {/* Background glow */}
    <div style={{
      position: 'absolute', top: '-30px', right: '-30px',
      width: '120px', height: '120px', borderRadius: '50%',
      background: gradient, opacity: 0.12,
    }} />

    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
      <div style={{
        width: '48px', height: '48px', borderRadius: '14px',
        background: gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.3rem', boxShadow: `0 4px 15px rgba(0,0,0,0.3)`
      }}>{icon}</div>
      <span style={{ fontSize: '0.7rem', fontWeight: '600', color: '#334155', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Live</span>
    </div>

    {loading ? (
      <div className="skeleton" style={{ height: '36px', width: '60px', marginBottom: '6px' }} />
    ) : (
      <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#f1f5f9', lineHeight: 1, marginBottom: '4px' }}>
        {value}
      </h3>
    )}
    <p style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '500' }}>{label}</p>
  </div>
)

const getBadgeClass = (status) => {
  const map = { pending: 'badge-pending', interview: 'badge-interview', reject: 'badge-reject' }
  return `badge ${map[status] || ''}`
}

const Dashboard = () => {
  const { user, token } = useSelector((state) => state.auth)
  const [stats, setStats] = useState({ pending: 0, interview: 0, reject: 0 })
  const [recentJobs, setRecentJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [statsRes, jobsRes] = await Promise.all([
          axios.get('/api/v1/job/stats', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('/api/v1/job/get-job?sort=latest', { headers: { Authorization: `Bearer ${token}` } }),
        ])
        if (statsRes.data.success) setStats(statsRes.data.defaultStats)
        if (jobsRes.data.success) setRecentJobs(jobsRes.data.jobs.slice(0, 5))
      } catch (err) {
        console.error('Dashboard error:', err)
      } finally {
        setLoading(false)
      }
    }
    if (token) fetchData()
  }, [token])

  const total = stats.pending + stats.interview + stats.reject
  const interviewRate = total > 0 ? Math.round((stats.interview / total) * 100) : 0

  const statCards = [
    { label: 'Total Applied', value: total, icon: '📋', gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
    { label: 'Pending', value: stats.pending, icon: '⏳', gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
    { label: 'Interview', value: stats.interview, icon: '🎯', gradient: 'linear-gradient(135deg, #10b981, #059669)' },
    { label: 'Rejected', value: stats.reject, icon: '❌', gradient: 'linear-gradient(135deg, #ef4444, #dc2626)' },
  ]

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <Layout>
      {/* Welcome Banner */}
      <div
        className="animate-fade-up"
        style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e3a5f 100%)',
          borderRadius: '24px',
          padding: '2.5rem',
          marginBottom: '2rem',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(99,102,241,0.2)',
          boxShadow: '0 20px 60px rgba(99,102,241,0.15)',
        }}
      >
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'absolute', bottom: '-60px', right: '100px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(6,182,212,0.08)' }} />
        <div style={{ position: 'absolute', top: '20px', right: '200px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99,102,241,0.1)' }} />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <p style={{ color: '#a5b4fc', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              👋 Welcome back
            </p>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#f1f5f9', marginBottom: '8px' }}>
              {user?.name || 'User'}!
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', maxWidth: '400px' }}>
              You have <strong style={{ color: '#c7d2fe' }}>{total} applications</strong> tracked.
              {interviewRate > 0 && ` Interview rate: ${interviewRate}% 🚀`}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              to="/jobs"
              id="dash-add-job"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '12px 24px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                color: 'white', fontWeight: '700', fontSize: '0.9rem',
                textDecoration: 'none', boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
                transition: 'all 0.2s',
              }}
            >
              ➕ Add Job
            </Link>
            <Link
              to="/jobs"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '12px 20px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                color: '#e2e8f0', fontWeight: '600', fontSize: '0.9rem',
                textDecoration: 'none', transition: 'all 0.2s',
              }}
            >
              View All →
            </Link>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div style={{
          background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '16px', padding: '1.25rem 1.5rem', marginBottom: '2rem',
          backdropFilter: 'blur(16px)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#94a3b8' }}>Application Progress</span>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{total} total</span>
          </div>
          <div style={{ display: 'flex', gap: '3px', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
            {stats.pending > 0 && <div style={{ flex: stats.pending, background: 'linear-gradient(90deg, #f59e0b, #fbbf24)', transition: 'flex 0.5s' }} />}
            {stats.interview > 0 && <div style={{ flex: stats.interview, background: 'linear-gradient(90deg, #10b981, #34d399)', transition: 'flex 0.5s' }} />}
            {stats.reject > 0 && <div style={{ flex: stats.reject, background: 'linear-gradient(90deg, #ef4444, #f87171)', transition: 'flex 0.5s' }} />}
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '8px' }}>
            {[
              { label: 'Pending', color: '#fbbf24', count: stats.pending },
              { label: 'Interview', color: '#34d399', count: stats.interview },
              { label: 'Rejected', color: '#f87171', count: stats.reject },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.label} ({item.count})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {statCards.map((card, i) => (
          <StatCard key={i} {...card} loading={loading} />
        ))}
      </div>

      {/* Recent Jobs */}
      <div style={{
        background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '20px', overflow: 'hidden', backdropFilter: 'blur(16px)'
      }}>
        <div style={{
          padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f1f5f9' }}>Recent Applications</h2>
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>Your latest job applications</p>
          </div>
          <Link to="/jobs" style={{
            fontSize: '0.85rem', fontWeight: '600', color: '#818cf8',
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px',
            transition: 'gap 0.2s',
          }}>
            View All →
          </Link>
        </div>

        {loading ? (
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="skeleton" style={{ width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton" style={{ height: '14px', width: '60%', marginBottom: '6px' }} />
                  <div className="skeleton" style={{ height: '12px', width: '40%' }} />
                </div>
                <div className="skeleton" style={{ height: '24px', width: '80px', borderRadius: '100px' }} />
              </div>
            ))}
          </div>
        ) : recentJobs.length === 0 ? (
          <div style={{ padding: '4rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            <p style={{ color: '#64748b', fontWeight: '500', marginBottom: '4px' }}>No applications yet</p>
            <p style={{ color: '#334155', fontSize: '0.875rem', marginBottom: '1.5rem' }}>Start tracking your job search journey</p>
            <Link to="/jobs" id="dash-start-btn" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '10px 20px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
              color: 'white', fontWeight: '600', fontSize: '0.875rem',
              textDecoration: 'none', boxShadow: '0 4px 15px rgba(99,102,241,0.3)'
            }}>
              ➕ Add First Job
            </Link>
          </div>
        ) : (
          <div>
            {recentJobs.map((job, i) => (
              <div
                key={job._id}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '1rem 1.5rem',
                  borderBottom: i < recentJobs.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  transition: 'background 0.2s',
                  gap: '12px',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                  <div style={{
                    width: '40px', height: '40px', flexShrink: 0,
                    borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: '700', fontSize: '0.95rem', color: 'white'
                  }}>
                    {job.company?.charAt(0)?.toUpperCase()}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h4 style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {job.title}
                    </h4>
                    <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {job.company} · {job.location}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                  <span className={getBadgeClass(job.status)}>{job.status}</span>
                  <span style={{ color: '#334155', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>{formatDate(job.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Dashboard
