export interface Enquiry {
  id: number
  reference: string
  client_name: string
  email: string
  phone?: string
  product_interest: string
  message?: string
  status: 'new' | 'in_progress' | 'quoted' | 'won' | 'lost'
  priority: 'low' | 'medium' | 'high'
  estimated_value?: number
  source: string
  followed_up_at?: string
  created_at: string
}

export interface Product {
  id: number
  name: string
  sku: string
  category: string
  description?: string
  price: number
  stock: number
  is_new_launch: boolean
  launch_date?: string
  status: 'active' | 'inactive' | 'coming_soon'
  enquiry_count: number
  created_at: string
}

export interface SocialPost {
  id: number
  title: string
  content: string
  platform: 'facebook' | 'instagram' | 'linkedin' | 'twitter'
  status: 'draft' | 'scheduled' | 'published' | 'failed'
  scheduled_at?: string
  published_at?: string
  likes: number
  comments: number
  shares: number
  reach: number
  ai_generated: boolean
  created_at: string
}

export interface Client {
  id: number
  name: string
  company?: string
  email: string
  phone?: string
  country: string
  city?: string
  status: 'active' | 'inactive' | 'prospect'
  tier: 'standard' | 'silver' | 'gold' | 'platinum'
  total_value: number
  total_orders: number
  last_contact_at?: string
  notes?: string
}

export interface DashboardKPIs {
  total_enquiries: number
  new_enquiries: number
  won_enquiries: number
  total_revenue: number
  active_clients: number
  total_clients: number
  new_launches: number
  total_products: number
  published_posts: number
  total_reach: number
}

export interface DashboardCharts {
  enquiriesByMonth: { month: string; count: number; value: number }[]
  enquiriesByStatus: { status: string; count: number }[]
  topProducts: { name: string; enquiry_count: number; category: string }[]
  clientsByCountry: { country: string; count: number }[]
  socialEngagement: { platform: string; likes: number; comments: number; shares: number }[]
}

export interface Paginated<T> {
  data: T[]
  current_page: number
  last_page: number
  total: number
  per_page: number
}
