import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchSocialPosts, fetchSocialStats, generateCaption } from '../api/socialPosts'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Heart, MessageCircle, Share2, Eye, Sparkles } from 'lucide-react'

const platforms = ['', 'facebook', 'instagram', 'linkedin', 'twitter']
const platformColors: Record<string, string> = {
  facebook: 'text-blue-400',
  instagram: 'text-pink-400',
  linkedin: 'text-cyan-400',
  twitter: 'text-sky-400',
}

export function SocialMedia() {
  const [platform, setPlatform] = useState('')
  const [page, setPage] = useState(1)
  const [aiProduct, setAiProduct] = useState('')
  const [aiPlatform, setAiPlatform] = useState('instagram')
  const [caption, setCaption] = useState('')
  const [aiLoading, setAiLoading] = useState(false)

  const params: Record<string, string> = { page: String(page) }
  if (platform) params.platform = platform

  const { data, isLoading } = useQuery({
    queryKey: ['social-posts', params],
    queryFn: () => fetchSocialPosts(params),
  })

  const { data: stats } = useQuery({
    queryKey: ['social-stats'],
    queryFn: fetchSocialStats,
  })

  const handleGenerate = async () => {
    if (!aiProduct.trim()) return
    setAiLoading(true)
    try {
      const result = await generateCaption(aiProduct, aiPlatform)
      setCaption(result.caption)
    } catch {
      setCaption('AI service not available. Add your ANTHROPIC_API_KEY to backend .env')
    }
    setAiLoading(false)
  }

  return (
    <div className="space-y-5">
      {/* Stats chart */}
      {stats && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Engagement by Platform</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={stats}>
              <XAxis dataKey="platform" tick={{ fill: '#6b7280', fontSize: 11 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1d27', border: '1px solid #2a2d3a', borderRadius: 8, color: '#e2e8f0' }} />
              <Bar dataKey="total_likes" name="Likes" fill="#ec4899" radius={[3, 3, 0, 0]} />
              <Bar dataKey="total_comments" name="Comments" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
              <Bar dataKey="total_shares" name="Shares" fill="#06b6d4" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* AI Caption Generator */}
      <Card className="border-violet-500/30 bg-violet-500/5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-violet-400" />
          <h3 className="text-sm font-semibold text-violet-400">AI Caption Generator</h3>
        </div>
        <div className="flex flex-wrap gap-3 mb-3">
          <input
            value={aiProduct}
            onChange={e => setAiProduct(e.target.value)}
            placeholder="Product name..."
            className="flex-1 min-w-48 px-3 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
          />
          <select
            value={aiPlatform}
            onChange={e => setAiPlatform(e.target.value)}
            className="px-3 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white focus:outline-none focus:border-violet-500"
          >
            {['facebook', 'instagram', 'linkedin', 'twitter'].map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <button
            onClick={handleGenerate}
            disabled={aiLoading}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-sm rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            {aiLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Sparkles size={14} />}
            Generate
          </button>
        </div>
        {caption && (
          <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-lg p-3 text-sm text-gray-300 whitespace-pre-wrap">
            {caption}
          </div>
        )}
      </Card>

      {/* Filter */}
      <select
        value={platform}
        onChange={e => { setPlatform(e.target.value); setPage(1) }}
        className="px-3 py-2 bg-[#1a1d27] border border-[#2a2d3a] rounded-lg text-sm text-white focus:outline-none focus:border-violet-500"
      >
        {platforms.map(p => <option key={p} value={p}>{p || 'All Platforms'}</option>)}
      </select>

      {/* Posts grid */}
      {isLoading ? <Spinner /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data?.data.map(post => (
            <Card key={post.id} className="hover:border-violet-500/40 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-semibold capitalize ${platformColors[post.platform] ?? 'text-gray-400'}`}>
                  {post.platform}
                </span>
                <div className="flex items-center gap-2">
                  {post.ai_generated && (
                    <span className="px-1.5 py-0.5 bg-violet-500/20 text-violet-400 border border-violet-500/30 rounded text-xs">AI</span>
                  )}
                  <Badge value={post.status} />
                </div>
              </div>
              <h4 className="text-sm font-medium text-white mb-1 line-clamp-1">{post.title}</h4>
              <p className="text-xs text-gray-400 line-clamp-2 mb-3">{post.content}</p>
              {post.status === 'published' && (
                <div className="grid grid-cols-4 gap-1 text-center text-xs">
                  <div className="bg-[#0f1117] rounded p-1.5">
                    <Heart size={10} className="text-pink-400 mx-auto mb-0.5" />
                    <p className="text-white font-medium">{post.likes.toLocaleString()}</p>
                  </div>
                  <div className="bg-[#0f1117] rounded p-1.5">
                    <MessageCircle size={10} className="text-violet-400 mx-auto mb-0.5" />
                    <p className="text-white font-medium">{post.comments.toLocaleString()}</p>
                  </div>
                  <div className="bg-[#0f1117] rounded p-1.5">
                    <Share2 size={10} className="text-cyan-400 mx-auto mb-0.5" />
                    <p className="text-white font-medium">{post.shares.toLocaleString()}</p>
                  </div>
                  <div className="bg-[#0f1117] rounded p-1.5">
                    <Eye size={10} className="text-green-400 mx-auto mb-0.5" />
                    <p className="text-white font-medium">{(post.reach / 1000).toFixed(1)}K</p>
                  </div>
                </div>
              )}
              {post.scheduled_at && (
                <p className="text-xs text-blue-400 mt-2">Scheduled: {new Date(post.scheduled_at).toLocaleDateString()}</p>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {data && data.last_page > 1 && (
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>{data.total} posts</span>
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
