import api from './client'
import type { Product, Paginated } from '../types'

export const fetchProducts = (params?: Record<string, string>) =>
  api.get<Paginated<Product>>('/products', { params }).then(r => r.data)

export const fetchNewLaunches = () =>
  api.get<Product[]>('/products/new-launches').then(r => r.data)

export const fetchCategories = () =>
  api.get<{ category: string; count: number }[]>('/products/categories').then(r => r.data)
