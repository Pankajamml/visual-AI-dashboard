import api from './client'
import type { Enquiry, Paginated } from '../types'

export const fetchEnquiries = (params?: Record<string, string>) =>
  api.get<Paginated<Enquiry>>('/enquiries', { params }).then(r => r.data)

export const fetchEnquiryStats = () =>
  api.get('/enquiries/stats').then(r => r.data)

export const updateEnquiry = (id: number, data: Partial<Enquiry>) =>
  api.patch<Enquiry>(`/enquiries/${id}`, data).then(r => r.data)

export const createEnquiry = (data: Partial<Enquiry>) =>
  api.post<Enquiry>('/enquiries', data).then(r => r.data)
