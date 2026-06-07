import { useQuery } from '@tanstack/react-query'
import { fetchKPIs, fetchCharts } from '../api/dashboard'
import { KpiCard } from '../components/ui/KpiCard'
import { Card } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import {
  ClipboardList, TrendingUp, Users, Package, Share2
} from 'lucide-react'

const COLORS = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899']

const fmt = (n: number) =>
  n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n.toFixed(0)}`

export function Dashboard() {
  const { data: kpis, isLoading: kLoading } = useQuery({ queryKey: ['kpis'], queryFn: fetchKPIs })
  const { data: charts, isLoading: cLoading } = useQuery({ queryKey: ['charts'], queryFn: fetchCharts })

  if (kLoading || cLoading) return <Spinner />

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        <KpiCard label="Total Enquiries" value={kpis!.total_enquiries} icon={ClipboardList} color="bg-violet-500/20 text-violet-400" sub={`${kpis!.new_enquiries} new`} />
        <KpiCard label="Won Deals" value={kpis!.won_enquiries} icon={TrendingUp} color="bg-green-500/20 text-green-400" sub={fmt(kpis!.total_revenue)} />
        <KpiCard label="Active Clients" value={kpis!.active_clients} icon={Users} color="bg-cyan-500/20 text-cyan-400" sub={`${kpis!.total_clients} total`} />
        <KpiCard label="New Launches" value={kpis!.new_launches} icon={Package} color="bg-orange-500/20 text-orange-400" sub={`${kpis!.total_products} active`} />
        <KpiCard label="Total Reach" value={(kpis!.total_reach / 1000).toFixed(0) + 'K'} icon={Share2} color="bg-pink-500/20 text-pink-400" sub={`${kpis!.published_posts} posts`} />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Enquiries Over Last 6 Months</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={charts?.enquiriesByMonth}>
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1d27', border: '1px solid #2a2d3a', borderRadius: 8, color: '#e2e8f0' }} />
              <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Enquiries by Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={charts?.enquiriesByStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={85} label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                {charts?.enquiriesByStatus.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a1d27', border: '1px solid #2a2d3a', borderRadius: 8, color: '#e2e8f0' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Social Engagement by Platform</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={charts?.socialEngagement}>
              <XAxis dataKey="platform" tick={{ fill: '#6b7280', fontSize: 11 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1d27', border: '1px solid #2a2d3a', borderRadius: 8, color: '#e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#9ca3af' }} />
              <Bar dataKey="likes" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
              <Bar dataKey="comments" fill="#06b6d4" radius={[3, 3, 0, 0]} />
              <Bar dataKey="shares" fill="#10b981" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Top Products by Enquiries</h3>
          <div className="space-y-3">
            {charts?.topProducts.map((p, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white truncate">{p.name}</p>
                  <div className="mt-1 h-1.5 bg-[#2a2d3a] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-500 rounded-full"
                      style={{ width: `${(p.enquiry_count / (charts.topProducts[0]?.enquiry_count || 1)) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-violet-400">{p.enquiry_count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Clients by Country */}
      <Card>
        <h3 className="text-sm font-semibold text-gray-300 mb-4">Clients by Country</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {charts?.clientsByCountry.map((c, i) => (
            <div key={i} className="bg-[#0f1117] rounded-lg p-3 text-center">
              <p className="text-xl font-bold text-white">{c.count}</p>
              <p className="text-xs text-gray-400 mt-0.5">{c.country}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
