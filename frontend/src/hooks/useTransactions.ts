import { useQuery } from '@tanstack/react-query'
import { fetchTransactions } from '../api/client'

export function useTransactions(page: number, size = 10, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ['transactions', page, size, startDate, endDate],
    queryFn: () => fetchTransactions(page, size, startDate, endDate),
    staleTime: 30_000,
    placeholderData: prev => prev,
  })
}
