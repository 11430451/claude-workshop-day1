import axios from 'axios'
import type { PolicySummary, CategoryAnalysis, BudgetComparison, Transaction, PagedResponse, PolicySearchResult } from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
})

export const fetchSummary = (): Promise<PolicySummary> =>
  api.get<PolicySummary>('/api/dashboard/summary').then(r => r.data)

export const fetchCategories = (): Promise<CategoryAnalysis[]> =>
  api.get<CategoryAnalysis[]>('/api/dashboard/categories').then(r => r.data)

export const fetchBudgetComparison = (): Promise<BudgetComparison[]> =>
  api.get<BudgetComparison[]>('/api/dashboard/budget-comparison').then(r => r.data)

export const fetchPolicies = (search: string): Promise<PolicySearchResult[]> =>
  api.get<PolicySearchResult[]>('/api/dashboard/policies', { params: { search } }).then(r => r.data)

export const fetchTransactions = (
  page: number,
  size = 10,
  startDate?: string,
  endDate?: string,
  search?: string,
): Promise<PagedResponse<Transaction>> =>
  api.get<PagedResponse<Transaction>>('/api/dashboard/transactions', {
    params: {
      page, size,
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
      ...(search && { search }),
    },
  }).then(r => r.data)
