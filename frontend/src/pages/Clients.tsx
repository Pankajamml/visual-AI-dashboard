import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchClients } from '../api/clients'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import { Search, Building2, Phone, Globe } from 'lucide-react'

const tiers = ['', 'standard', 'silver', 'gold', 'platinum']

export function Clients() {
  const [search, setSearch] = useState('')
  const [tier, setTier] = useState('')
  const [page, setPage] = useState(1)

  const params: Record<string, string> = { page: String(page) }
  if (search) params.search = search
  if (tier) params.tier = tier

  const { data, isLoading } = useQuery({
    queryKey: ['clients', params],
    queryFn: () => fetchClients(params),
  })

  const fmt = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n.toFixed(0)}`

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search clients..."
            className="pl-9 pr-4 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 w-64"
          />
        </div>
        <select
          value={tier}
          onChange={e => { setTier(e.target.value); setPage(1) }}
          className="px-3 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white focus:outline-none focus:border-violet-500"
        >
          {tiers.map(t => <option key={t} value={t}>{t || 'All Tiers'}</option>)}
        </select>
      </div>

      {/* Client Grid */}
      {isLoading ? <Spinner /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data?.data.map(client => (
            <Card key={client.id} className="hover:border-violet-500/40 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-violet-600/20 border border-violet-600/30 rounded-full flex items-center justify-center text-sm font-bold text-violet-400">
                  {client.name.charAt(0)}
                </div>
                <div className="flex items-center gap-2">
                  <Badge value={client.tier} />
                  <Badge value={client.status} />
                </div>
              </div>
              <h3 className="text-sm font-semibold text-white">{client.name}</h3>
              {client.company && (
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                  <Building2 size={11} /> {client.company}
                </p>
              )}
              <div className="mt-3 space-y-1">
                {client.phone && (
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Phone size={11} /> {client.phone}
                  </p>
                )}
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Globe size={11} /> {client.city ? `${client.city}, ` : ''}{client.country}
                </p>
              </div>
              <div className="mt-3 pt-3 border-t border-[#2a2d3a] grid grid-cols-2 gap-2 text-center">
                <div>
                  <p className="text-sm font-bold text-white">{fmt(client.total_value)}</p>
                  <p className="text-xs text-gray-500">Total Value</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{client.total_orders}</p>
                  <p className="text-xs text-gray-500">Orders</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {data && data.last_page > 1 && (
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>{data.total} clients</span>
          <div className="flex gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-3 py-1.5 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg disabled:opacity-40 hover:border-violet-500 transition-colors">Prev</button>
            <span className="px-3 py-1.5 text-white">{page} / {data.last_page}</span>
            <button onClick={() => setPage(p => Math.min(data.last_page, p + 1))} disabled={page === data.last_page}
              className="px-3 py-1.5 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg disabled:opacity-40 hover:border-violet-500 transition-colors">Next</button>
          </div>
        </div>
      )}
    </div>
  )
}
