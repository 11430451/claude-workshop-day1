import { PolicyOverview } from '../components/dashboard/PolicyOverview'
import { CategoryBarChart } from '../components/dashboard/CategoryBarChart'
import { BudgetVsActual } from '../components/dashboard/BudgetVsActual'
import { RecentTransactions } from '../components/dashboard/RecentTransactions'
import { ErrorBoundary } from '../components/ui/ErrorBoundary'

export function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <ErrorBoundary label="Policy Overview">
        <PolicyOverview />
      </ErrorBoundary>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ErrorBoundary label="Category Chart">
          <CategoryBarChart />
        </ErrorBoundary>
        <ErrorBoundary label="Budget vs Actual">
          <BudgetVsActual />
        </ErrorBoundary>
      </div>
      <ErrorBoundary label="Transactions">
        <RecentTransactions />
      </ErrorBoundary>
    </div>
  )
}
