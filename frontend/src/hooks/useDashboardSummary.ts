import { useQuery } from '@tanstack/react-query'
import { fetchSummary } from '../api/client'

export function useDashboardSummary() {
  return useQuery({ queryKey: ['summary'], queryFn: fetchSummary, staleTime: 30_000 })
}
