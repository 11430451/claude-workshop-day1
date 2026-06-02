import { useQuery } from '@tanstack/react-query'
import { fetchCategories } from '../api/client'

export function useCategoryAnalysis() {
  return useQuery({ queryKey: ['categories'], queryFn: fetchCategories, staleTime: 30_000 })
}
