import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, ClipboardList, Package, Share2, Users, Bot, Zap
} from 'lucide-react'

const nav = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/enquiries', icon: ClipboardList, label: 'Enquiries' },
  { to: '/products', icon: Package, label: 'Products' },
  { to: '/social', icon: Share2, label: 'Social Media' },
  { to: '/clients', icon: Users, label: 'Clients' },
  { to: '/ai', icon: Bot, label: 'AI Assistant' },
]

export function Sidebar() {
  return (
    <aside className="w-60 min-h-screen bg-[#13151f] border-r border-[#2a2d3a] flex flex-col">
      <div className="px-5 py-6 border-b border-[#2a2d3a]">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-violet-600 rounded-lg">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Visual AI CRM</p>
            <p className="text-xs text-gray-500">Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                isActive
                  ? 'bg-violet-600/20 text-violet-400 border border-violet-600/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-[#2a2d3a]">
        <p className="text-xs text-gray-600">Laravel 13 + React + Claude AI</p>
      </div>
    </aside>
  )
}
