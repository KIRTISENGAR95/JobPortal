import axios from 'axios'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Layout from '../components/Layout'
import { setError, setJobs, setLoading } from '../redux/features/jobSlice'

const EMPTY_FORM = { company: '', title: '', location: '', salary: '', status: 'pending' }

const getBadgeClass = (status) => {
  const map = { pending: 'badge-pending', interview: 'badge-interview', reject: 'badge-reject' }
  return `badge ${map[status] || ''}`
}

const StatusDot = ({ status }) => {
  const colors = { pending: '#f59e0b', interview: '#10b981', reject: '#ef4444' }
  return <span style={{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', background: colors[status] || '#64748b', marginRight: '5px' }} />
}

const Jobs = () => {
  const [showModal, setShowModal] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sort, setSort] = useState('latest')
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [saving, setSaving] = useState(false)

  const { jobs, loading } = useSelector((state) => state.jobs)
  const { token } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  const fetchJobs = async () => {
    try {
      dispatch(setLoading(true))
      const { data } = await axios.get(
        `/api/v1/job/get-job?search=${search}&status=${statusFilter}&sort=${sort}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      dispatch(setLoading(false))
      if (data.success) dispatch(setJobs(data.jobs))
    } catch (err) {
      dispatch(setLoading(false))
      dispatch(setError(err.response?.data?.message || 'Error fetching jobs'))
    }
  }

  useEffect(() => { fetchJobs() }, [search, statusFilter, sort])

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingJob) {
        await axios.patch(`/api/v1/job/update-job/${editingJob._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } else {
        await axios.post('/api/v1/job/create-job', formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      setShowModal(false)
      setEditingJob(null)
      setFormData(EMPTY_FORM)
      fetchJobs()
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving job')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/v1/job/delete-job/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      setDeleteConfirm(null)
      fetchJobs()
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting job')
    }
  }

  const openEditModal = (job) => {
    setEditingJob(job)
    setFormData({ company: job.company, title: job.title, location: job.location, salary: job.salary, status: job.status })
    setShowModal(true)
  }

  const openAddModal = () => {
    setEditingJob(null)
    setFormData(EMPTY_FORM)
    setShowModal(true)
  }

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <Layout>
      {/* Header */}
      <div className="animate-fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#f1f5f9' }}>My Applications</h1>
          <p style={{ color: '#64748b', fontSize: '0.875rem', marginTop: '4px' }}>
            {jobs.length} job{jobs.length !== 1 ? 's' : ''} tracked
          </p>
        </div>
        <button
          id="open-add-job"
          onClick={openAddModal}
          className="btn-primary"
        >
          ➕ Add Job
        </button>
      </div>

      {/* Filters */}
      <div
        className="animate-fade-up"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
          marginBottom: '1.75rem',
          background: 'rgba(30,41,59,0.8)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '18px',
          padding: '1.25rem',
          backdropFilter: 'blur(16px)',
        }}
      >
        {/* Search */}
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#475569', fontSize: '1rem', pointerEvents: 'none' }}>🔍</span>
          <input
            id="job-search"
            type="text"
            placeholder="Search by job title..."
            className="input-dark"
            style={{ paddingLeft: '40px' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Status filter */}
        <select
          id="status-filter"
          className="select-dark"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="interview">Interview</option>
          <option value="reject">Rejected</option>
        </select>

        {/* Sort */}
        <select
          id="sort-select"
          className="select-dark"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
          <option value="a-z">A → Z</option>
          <option value="z-a">Z → A</option>
        </select>
      </div>

      {/* Jobs Grid */}
      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '18px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div className="skeleton" style={{ height: '20px', width: '60%', borderRadius: '6px' }} />
                <div className="skeleton" style={{ height: '22px', width: '80px', borderRadius: '100px' }} />
              </div>
              <div className="skeleton" style={{ height: '14px', width: '45%', borderRadius: '6px', marginBottom: '1.5rem' }} />
              <div className="skeleton" style={{ height: '12px', width: '70%', borderRadius: '6px', marginBottom: '8px' }} />
              <div className="skeleton" style={{ height: '12px', width: '55%', borderRadius: '6px' }} />
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }} className="animate-float">💼</div>
          <h3 style={{ color: '#f1f5f9', fontWeight: '700', fontSize: '1.2rem', marginBottom: '8px' }}>No jobs found</h3>
          <p style={{ color: '#64748b', marginBottom: '2rem' }}>
            {search || statusFilter !== 'all' ? 'Try different filters' : 'Start by adding your first job application'}
          </p>
          {!search && statusFilter === 'all' && (
            <button onClick={openAddModal} className="btn-primary" id="empty-add-btn">
              ➕ Add Your First Job
            </button>
          )}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {jobs.map((job, i) => (
            <div
              key={job._id}
              className="animate-fade-up"
              style={{
                background: 'rgba(30,41,59,0.85)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '18px',
                padding: '1.5rem',
                backdropFilter: 'blur(16px)',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
                animationDelay: `${i * 0.05}s`,
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              {/* Top colored line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                background: job.status === 'interview'
                  ? 'linear-gradient(90deg, #10b981, #34d399)'
                  : job.status === 'reject'
                    ? 'linear-gradient(90deg, #ef4444, #f87171)'
                    : 'linear-gradient(90deg, #f59e0b, #fbbf24)',
                borderRadius: '18px 18px 0 0'
              }} />

              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{
                    fontWeight: '700', fontSize: '1rem', color: '#f1f5f9',
                    marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                  }}>
                    {job.title}
                  </h3>
                  <p style={{ color: '#818cf8', fontWeight: '600', fontSize: '0.85rem' }}>{job.company}</p>
                </div>
                <span className={getBadgeClass(job.status)} style={{ marginLeft: '8px', flexShrink: 0 }}>
                  <StatusDot status={job.status} />
                  {job.status}
                </span>
              </div>

              {/* Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.82rem' }}>
                  <span>📍</span>
                  <span>{job.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.82rem' }}>
                  <span>💰</span>
                  <span style={{ color: '#34d399', fontWeight: '600' }}>₹{Number(job.salary).toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.82rem' }}>
                  <span>📅</span>
                  <span>{formatDate(job.createdAt)}</span>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
                <button
                  id={`edit-job-${job._id}`}
                  onClick={() => openEditModal(job)}
                  style={{
                    flex: 1, padding: '8px', borderRadius: '10px',
                    background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                    color: '#818cf8', fontWeight: '600', fontSize: '0.82rem',
                    cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,102,241,0.1)'}
                >
                  ✏️ Edit
                </button>
                <button
                  id={`delete-job-${job._id}`}
                  onClick={() => setDeleteConfirm(job._id)}
                  style={{
                    flex: 1, padding: '8px', borderRadius: '10px',
                    background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)',
                    color: '#f87171', fontWeight: '600', fontSize: '0.82rem',
                    cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div
            className="glass-card animate-fade-up"
            style={{ width: '100%', maxWidth: '480px', padding: '2rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', color: '#f1f5f9' }}>
                  {editingJob ? '✏️ Edit Application' : '➕ Add New Application'}
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '3px' }}>
                  {editingJob ? 'Update your job details' : 'Track a new job application'}
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', width: '36px', height: '36px', cursor: 'pointer', color: '#64748b', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label className="form-label">Company Name *</label>
                  <input id="form-company" type="text" name="company" className="input-dark" placeholder="e.g. Google" value={formData.company} onChange={handleInputChange} required />
                </div>
                <div>
                  <label className="form-label">Job Title *</label>
                  <input id="form-title" type="text" name="title" className="input-dark" placeholder="e.g. Frontend Dev" value={formData.title} onChange={handleInputChange} required />
                </div>
                <div>
                  <label className="form-label">Location *</label>
                  <input id="form-location" type="text" name="location" className="input-dark" placeholder="e.g. Bangalore" value={formData.location} onChange={handleInputChange} required />
                </div>
                <div>
                  <label className="form-label">Salary (₹) *</label>
                  <input id="form-salary" type="number" name="salary" className="input-dark" placeholder="e.g. 800000" value={formData.salary} onChange={handleInputChange} required min="0" />
                </div>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Application Status</label>
                <select id="form-status" name="status" className="select-dark" value={formData.status} onChange={handleInputChange}>
                  <option value="pending">⏳ Pending</option>
                  <option value="interview">🎯 Interview</option>
                  <option value="reject">❌ Rejected</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn-ghost" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button id="form-submit" type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center' }} disabled={saving}>
                  {saving ? (
                    <>
                      <span style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', display: 'inline-block' }} className="animate-spin-slow" />
                      Saving...
                    </>
                  ) : editingJob ? '✓ Update Job' : '➕ Add Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setDeleteConfirm(null)}>
          <div className="glass-card animate-fade-up" style={{ width: '100%', maxWidth: '380px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗑️</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#f1f5f9', marginBottom: '8px' }}>Delete Application?</h3>
            <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1.75rem' }}>
              This action cannot be undone. The job application will be permanently deleted.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setDeleteConfirm(null)} className="btn-ghost" style={{ flex: 1 }}>Cancel</button>
              <button
                id="confirm-delete"
                onClick={() => handleDelete(deleteConfirm)}
                style={{
                  flex: 1, padding: '11px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                  color: 'white', fontWeight: '700', cursor: 'pointer', border: 'none',
                  boxShadow: '0 4px 15px rgba(239,68,68,0.3)', fontSize: '0.9rem'
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default Jobs
