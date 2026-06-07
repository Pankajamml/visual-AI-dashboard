import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchEnquiries, fetchEnquiryStats, updateEnquiry } from '../api/enquiries'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import { Search, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react'

const statuses = ['', 'new', 'in_progress', 'quoted', 'won', 'lost']

export function Enquiries() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const qc = useQueryClient()

  const params: Record<string, string> = { page: String(page) }
  if (search) params.search = search
  if (status) params.status = status

  const { data, isLoading } = useQuery({
    queryKey: ['enquiries', params],
    queryFn: () => fetchEnquiries(params),
  })

  const { data: stats } = useQuery({
    queryKey: ['enquiry-stats'],
    queryFn: fetchEnquiryStats,
  })

  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => updateEnquiry(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['enquiries'] }),
  })

  const fmt = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n}`

  return (
    <div className="space-y-5">
      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="text-center">
            <Clock size={18} className="text-blue-400 mx-auto mb-1" />
            <p className="text-2xl font-bold text-white">{stats.new}</p>
            <p className="text-xs text-gray-400">New</p>
          </Card>
          <Card className="text-center">
            <TrendingUp size={18} className="text-yellow-400 mx-auto mb-1" />
            <p className="text-2xl font-bold text-white">{stats.in_progress}</p>
            <p className="text-xs text-gray-400">In Progress</p>
          </Card>
          <Card className="text-center">
            <CheckCircle size={18} className="text-green-400 mx-auto mb-1" />
            <p className="text-2xl font-bold text-white">{stats.won}</p>
            <p className="text-xs text-gray-400">Won</p>
          </Card>
          <Card className="text-center">
            <XCircle size={18} className="text-red-400 mx-auto mb-1" />
            <p className="text-2xl font-bold text-white">{fmt(stats.total_value)}</p>
            <p className="text-xs text-gray-400">Revenue Won</p>
          </Card>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search enquiries..."
            className="pl-9 pr-4 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 w-64"
          />
        </div>
        <select
          value={status}
          onChange={e => { setStatus(e.target.value); setPage(1) }}
          className="px-3 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white focus:outline-none focus:border-violet-500"
        >
          {statuses.map(s => (
            <option key={s} value={s}>{s || 'All Statuses'}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <Card className="p-0 overflow-hidden">
        {isLoading ? <Spinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#2a2d3a] text-xs text-gray-500 uppercase">
                  <th className="px-4 py-3 text-left">Reference</th>
                  <th className="px-4 py-3 text-left">Client</th>
                  <th className="px-4 py-3 text-left">Product</th>
                  <th className="px-4 py-3 text-left">Value</th>
                  <th className="px-4 py-3 text-left">Priority</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Source</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {data?.data.map(enq => (
                  <tr key={enq.id} className="border-b border-[#2a2d3a] hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-violet-400">{enq.reference}</td>
                    <td className="px-4 py-3">
                      <p className="text-white font-medium">{enq.client_name}</p>
                      <p className="text-xs text-gray-500">{enq.email}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-300">{enq.product_interest}</td>
                    <td className="px-4 py-3 text-white">{enq.estimated_value ? fmt(enq.estimated_value) : '—'}</td>
                    <td className="px-4 py-3"><Badge value={enq.priority} /></td>
                    <td className="px-4 py-3"><Badge value={enq.status} /></td>
                    <td className="px-4 py-3 text-gray-400 capitalize">{enq.source}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(enq.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <select
                        value={enq.status}
                        onChange={e => mutation.mutate({ id: enq.id, data: { status: e.target.value } })}
                        className="px-2 py-1 bg-[#0f1117] border border-[#2a2d3a] rounded text-xs text-white focus:outline-none focus:border-violet-500"
                      >
                        {['new', 'in_progress', 'quoted', 'won', 'lost'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Pagination */}
      {data && data.last_page > 1 && (
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>Showing {data.data.length} of {data.total}</span>
          <div className="flex gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-3 py-1.5 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg disabled:opacity-40 hover:border-violet-500 transition-colors">
              Prev
            </button>
            <span className="px-3 py-1.5 text-white">{page} / {data.last_page}</span>
            <button onClick={() => setPage(p => Math.min(data.last_page, p + 1))} disabled={page === data.last_page}
              className="px-3 py-1.5 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg disabled:opacity-40 hover:border-violet-500 transition-colors">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
