import { PolicyOverview } from '../components/dashboard/PolicyOverview'
import { CategoryBarChart } from '../components/dashboard/CategoryBarChart'
import { BudgetVsActual } from '../components/dashboard/BudgetVsActual'
import { RecentTransactions } from '../components/dashboard/RecentTransactions'

export function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <PolicyOverview />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <CategoryBarChart />
        <BudgetVsActual />
      </div>
      <RecentTransactions />
    </div>
  )
}
