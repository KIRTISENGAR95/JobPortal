import React from 'react'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0f172a' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <main style={{
          flex: 1,
          padding: '2rem 2.5rem',
          maxWidth: '1400px',
          width: '100%',
        }}>
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
