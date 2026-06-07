import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchProducts, fetchNewLaunches } from '../api/products'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import { Search, Rocket, Package } from 'lucide-react'

export function Products() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const params: Record<string, string> = { page: String(page) }
  if (search) params.search = search

  const { data, isLoading } = useQuery({
    queryKey: ['products', params],
    queryFn: () => fetchProducts(params),
  })

  const { data: launches } = useQuery({
    queryKey: ['new-launches'],
    queryFn: fetchNewLaunches,
  })

  const fmtPrice = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

  return (
    <div className="space-y-5">
      {/* New Launches banner */}
      {launches && launches.length > 0 && (
        <Card className="border-orange-500/30 bg-orange-500/5">
          <div className="flex items-center gap-2 mb-3">
            <Rocket size={16} className="text-orange-400" />
            <h3 className="text-sm font-semibold text-orange-400">New Launches</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {launches.map(p => (
              <div key={p.id} className="bg-[#1a1d27] border border-orange-500/20 rounded-lg px-3 py-2">
                <p className="text-xs font-medium text-white">{p.name}</p>
                <p className="text-xs text-orange-400">{fmtPrice(p.price)} · {p.category}</p>
                {p.launch_date && (
                  <p className="text-xs text-gray-500 mt-0.5">
                    Launched {new Date(p.launch_date).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Search */}
      <div className="relative w-64">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="Search products..."
          className="pl-9 pr-4 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 w-full"
        />
      </div>

      {/* Product Grid */}
      {isLoading ? <Spinner /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data?.data.map(p => (
            <Card key={p.id} className="hover:border-violet-500/40 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-[#0f1117] rounded-lg">
                  <Package size={18} className="text-violet-400" />
                </div>
                <div className="flex items-center gap-2">
                  {p.is_new_launch && (
                    <span className="px-2 py-0.5 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded text-xs font-medium">NEW</span>
                  )}
                  <Badge value={p.status} />
                </div>
              </div>
              <h3 className="text-sm font-semibold text-white mb-0.5">{p.name}</h3>
              <p className="text-xs text-gray-500 mb-3 font-mono">{p.sku}</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-[#0f1117] rounded p-2">
                  <p className="text-sm font-bold text-white">{fmtPrice(p.price)}</p>
                  <p className="text-xs text-gray-500">Price</p>
                </div>
                <div className="bg-[#0f1117] rounded p-2">
                  <p className="text-sm font-bold text-white">{p.stock}</p>
                  <p className="text-xs text-gray-500">Stock</p>
                </div>
                <div className="bg-[#0f1117] rounded p-2">
                  <p className="text-sm font-bold text-violet-400">{p.enquiry_count}</p>
                  <p className="text-xs text-gray-500">Enquiries</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#2a2d3a]">
                <span className="text-xs px-2 py-1 bg-[#0f1117] text-gray-400 rounded">{p.category}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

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
