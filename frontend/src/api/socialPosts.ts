import api from './client'
import type { SocialPost, Paginated } from '../types'

export const fetchSocialPosts = (params?: Record<string, string>) =>
  api.get<Paginated<SocialPost>>('/social-posts', { params }).then(r => r.data)

export const fetchSocialStats = () =>
  api.get('/social-posts/stats').then(r => r.data)

export const generateCaption = (productName: string, platform: string) =>
  api.post('/ai/generate-caption', { product_name: productName, platform }).then(r => r.data)
