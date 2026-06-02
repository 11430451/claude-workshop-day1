export interface PolicySummary {
  totalPolicies: number
  activePolicies: number
  totalClaims: number
  pendingClaims: number
  totalPremiumCollected: number
  totalClaimsValue: number
}

export interface CategoryAnalysis {
  category: string
  policyCount: number
  claimCount: number
  totalPremium: number
  totalClaimsValue: number
}

export interface BudgetComparison {
  category: string
  budgeted: number
  actual: number
  variance: number
  variancePct: number
}

export interface Transaction {
  id: number
  policyNumber: string
  holderName: string
  type: 'PREMIUM' | 'CLAIM_PAYMENT' | 'REFUND'
  amount: number
  transactionDate: string
  status: 'COMPLETED' | 'PENDING' | 'FAILED'
  description: string
}

export interface SortMeta {
  sorted: boolean
  unsorted: boolean
  empty: boolean
}

export interface PageableMeta {
  pageNumber: number
  pageSize: number
  offset: number
  paged: boolean
  unpaged: boolean
  sort: SortMeta
}

export interface PagedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  numberOfElements: number
  first: boolean
  last: boolean
  empty: boolean
  pageable: PageableMeta
  sort: SortMeta
}

export interface PolicySearchResult {
  id: number
  policyNumber: string
  holderName: string
  category: string
  status: string
  premiumAmount: number
}
