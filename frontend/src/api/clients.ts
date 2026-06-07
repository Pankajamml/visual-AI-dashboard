import api from './client'
import type { Client, Paginated } from '../types'

export const fetchClients = (params?: Record<string, string>) =>
  api.get<Paginated<Client>>('/clients', { params }).then(r => r.data)
