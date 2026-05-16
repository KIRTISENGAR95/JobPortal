import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../redux/features/authSlice'

const Sidebar = () => {
  const location = useLocation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const menuItems = [
    {
      title: 'Dashboard',
      path: '/dashboard',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
        </svg>
      )
    },
    {
      title: 'My Jobs',
      path: '/jobs',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 6h-2.18c.07-.44.18-.88.18-1.38C18 2.06 15.94 0 13.38 0c-1.3 0-2.48.56-3.38 1.44C9.1.56 7.92 0 6.62 0 4.06 0 2 2.06 2 4.62c0 .5.1.94.18 1.38H0v14c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7.62-4c1.24 0 2.25 1.01 2.25 2.25S13.62 6.5 12.38 6.5H11V6.45c0-1.24 1.01-2.45 1.38-4.45zm-5.76 0C7.86 2 8.88 3.01 8.88 4.25c0 .14-.02.27-.04.37L9 4.5v2H6.62C5.38 6.5 4.38 5.49 4.38 4.25S5.38 2 6.62 2zM22 20H2V8h20v12z"/>
        </svg>
      )
    },
  ]

  return (
    <aside style={{
      width: '260px',
      background: 'linear-gradient(180deg, #0f172a 0%, #1a0533 100%)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0, top: 0,
      height: '100vh',
      zIndex: 20,
    }} className="hidden md:flex">

      {/* Logo */}
      <div style={{ padding: '1.75rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.3rem', boxShadow: '0 4px 15px rgba(99,102,241,0.4)'
          }}>💼</div>
          <div>
            <h1 style={{ fontWeight: '800', fontSize: '1.1rem', color: '#f1f5f9' }}>JobPortal</h1>
            <p style={{ fontSize: '0.7rem', color: '#475569', fontWeight: '500' }}>Career Tracker</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <p style={{ fontSize: '0.65rem', fontWeight: '600', color: '#334155', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 12px', marginBottom: '8px' }}>
          Main Menu
        </p>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                borderRadius: '12px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.9rem',
                transition: 'all 0.2s',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(6,182,212,0.15))'
                  : 'transparent',
                color: isActive ? '#a5b4fc' : '#475569',
                border: isActive ? '1px solid rgba(99,102,241,0.25)' : '1px solid transparent',
                boxShadow: isActive ? '0 4px 15px rgba(99,102,241,0.15)' : 'none',
              }}
            >
              <span style={{
                display: 'flex', alignItems: 'center',
                color: isActive ? '#818cf8' : '#334155',
                transition: 'color 0.2s'
              }}>
                {item.icon}
              </span>
              {item.title}
              {isActive && (
                <div style={{
                  marginLeft: 'auto', width: '6px', height: '6px',
                  borderRadius: '50%', background: '#6366f1'
                }} />
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Profile & Logout */}
      <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '12px', borderRadius: '12px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.06)',
          marginBottom: '8px'
        }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', flexShrink: 0
          }}>
            {user?.name?.charAt(0)?.toUpperCase() || '👤'}
          </div>
          <div style={{ overflow: 'hidden', flex: 1 }}>
            <p style={{ fontWeight: '600', fontSize: '0.85rem', color: '#e2e8f0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.name}
            </p>
            <p style={{ fontSize: '0.72rem', color: '#475569', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.email}
            </p>
          </div>
        </div>
        <button
          id="sidebar-logout"
          onClick={handleLogout}
          style={{
            width: '100%', padding: '10px', borderRadius: '10px',
            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)',
            color: '#f87171', fontWeight: '600', fontSize: '0.85rem',
            cursor: 'pointer', transition: 'all 0.2s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.15)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
          </svg>
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
