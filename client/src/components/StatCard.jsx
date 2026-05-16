import React from 'react'

const StatCard = ({ title, value, icon, color, bgColor, borderColor }) => (
  <div className={`bg-white p-6 rounded-3xl shadow-sm border ${borderColor} hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group overflow-hidden relative`}>
    <div className={`absolute -right-4 -bottom-4 ${bgColor} opacity-5 group-hover:scale-110 transition-transform duration-500`}>
      {React.cloneElement(icon, { size: 120 })}
    </div>

    <div className="flex items-center gap-6 relative z-10">
      <div className={`${bgColor} ${color} p-4 rounded-2xl shadow-lg shadow-${color.split('-')[1]}-500/10 transition-transform group-hover:rotate-6`}>
        {React.cloneElement(icon, { size: 28 })}
      </div>
      <div>
        <h3 className="text-slate-500 text-sm font-semibold tracking-wide uppercase mb-1">{title}</h3>
        <p className="text-3xl font-bold text-slate-800 tracking-tight">{value}</p>
      </div>
    </div>
  </div>
)

export default StatCard
