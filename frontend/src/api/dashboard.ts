import api from './client'
import type { DashboardKPIs, DashboardCharts } from '../types'

export const fetchKPIs = () => api.get<DashboardKPIs>('/dashboard/kpis').then(r => r.data)
export const fetchCharts = () => api.get<DashboardCharts>('/dashboard/charts').then(r => r.data)
