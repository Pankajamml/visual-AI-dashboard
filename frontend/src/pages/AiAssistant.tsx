import { useState, useRef, useEffect } from 'react'
import { sendChat } from '../api/ai'
import { Bot, Send, User } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const suggestions = [
  'How many new enquiries do we have?',
  'Which products are new launches?',
  'What is our total revenue from won deals?',
  'How many active clients do we have?',
]

export function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm your CRM AI assistant. Ask me anything about your sales enquiries, products, clients, or social media performance." }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async (msg?: string) => {
    const text = msg || input.trim()
    if (!text || loading) return

    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: text }])
    setLoading(true)

    try {
      const res = await sendChat(text)
      setMessages(prev => [...prev, { role: 'assistant', content: res.reply }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'AI service unavailable. Please add your ANTHROPIC_API_KEY to the backend .env file.'
      }])
    }
    setLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-4 mb-4 flex items-center gap-3">
        <div className="p-2 bg-violet-600/20 border border-violet-600/30 rounded-lg">
          <Bot size={18} className="text-violet-400" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">CRM AI Assistant</h3>
          <p className="text-xs text-gray-400">Powered by Claude Haiku · Knows your live dashboard data</p>
        </div>
        <span className="ml-auto px-2 py-0.5 bg-green-500/20 text-green-400 border border-green-500/30 rounded text-xs">Online</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center ${
              msg.role === 'assistant' ? 'bg-violet-600/20 border border-violet-600/30' : 'bg-cyan-600/20 border border-cyan-600/30'
            }`}>
              {msg.role === 'assistant' ? <Bot size={13} className="text-violet-400" /> : <User size={13} className="text-cyan-400" />}
            </div>
            <div className={`max-w-[80%] px-4 py-3 rounded-xl text-sm leading-relaxed ${
              msg.role === 'assistant'
                ? 'bg-[#1a1d27] border border-[#2a2d3a] text-gray-200'
                : 'bg-violet-600 text-white'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-full bg-violet-600/20 border border-violet-600/30 flex items-center justify-center">
              <Bot size={13} className="text-violet-400" />
            </div>
            <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-xl px-4 py-3">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {suggestions.map(s => (
            <button key={s} onClick={() => send(s)}
              className="px-3 py-1.5 bg-[#1a1d27] border border-[#2a2d3a] hover:border-violet-500 rounded-lg text-xs text-gray-400 hover:text-white transition-colors">
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-3">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
          placeholder="Ask about your CRM data..."
          className="flex-1 px-4 py-3 bg-[#1a1d27] border border-[#2a2d3a] rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="px-4 py-3 bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white rounded-xl transition-colors"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}
