import { useLocation } from 'react-router-dom'
import { Bell } from 'lucide-react'

const titles: Record<string, string> = {
  '/': 'Dashboard Overview',
  '/enquiries': 'Sales Enquiries',
  '/products': 'Products & Launches',
  '/social': 'Social Media',
  '/clients': 'Clients',
  '/ai': 'AI Assistant',
}

export function Header() {
  const { pathname } = useLocation()
  const title = titles[pathname] ?? 'Dashboard'

  return (
    <header className="h-14 bg-[#13151f] border-b border-[#2a2d3a] flex items-center justify-between px-6">
      <h1 className="text-base font-semibold text-white">{title}</h1>
      <div className="flex items-center gap-3">
        <button className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors">
          <Bell size={17} />
        </button>
        <div className="w-8 h-8 bg-violet-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
          AD
        </div>
      </div>
    </header>
  )
}
