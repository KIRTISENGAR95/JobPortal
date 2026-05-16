import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../redux/features/authSlice'
import { MdLogout, MdPerson, MdNotifications, MdSearch } from 'react-icons/md'

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200/60 sticky top-0 z-10 px-8 flex items-center justify-between transition-all duration-300">
      <div className="flex items-center gap-8 flex-1">
        <div className="relative max-w-md w-full hidden lg:block">
          <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search jobs, analytics..." 
            className="w-full bg-slate-50 border border-slate-200/60 rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all relative">
          <MdNotifications size={24} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
        </button>

        <div className="flex items-center gap-4 pl-6 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <h2 className="text-sm font-bold text-slate-800 leading-none">Welcome, {user?.name}</h2>
            <p className="text-xs text-slate-500 mt-1">{user?.email}</p>
          </div>
          <div className="w-11 h-11 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-200/50">
            <MdPerson size={24} />
          </div>
          <button
            onClick={handleLogout}
            className="p-2.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition-all duration-200 group flex items-center gap-2"
            title="Logout"
          >
            <MdLogout size={22} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-sm font-bold hidden xl:block">Logout</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
