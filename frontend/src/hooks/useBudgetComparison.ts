import { useQuery } from '@tanstack/react-query'
import { fetchBudgetComparison } from '../api/client'

export function useBudgetComparison() {
  return useQuery({ queryKey: ['budget'], queryFn: fetchBudgetComparison, staleTime: 30_000 })
}
