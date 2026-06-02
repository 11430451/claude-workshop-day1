import { useQuery } from '@tanstack/react-query'
import { fetchPolicies } from '../api/client'

export function usePoliciesSearch(term: string) {
  return useQuery({
    queryKey: ['policies-search', term],
    queryFn: () => fetchPolicies(term),
    enabled: term.trim().length >= 2,
    staleTime: 10_000,
  })
}
