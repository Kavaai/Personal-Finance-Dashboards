import { useTransactions } from '../context/TransactionContext'

const money = (value) => `Rs ${Number(value || 0).toFixed(2)}`

export default function SpendingChart() {
  const { summary } = useTransactions()
  const chartData = Object.entries(summary.expensesByCategory).sort((a, b) => b[1] - a[1])
  const maxValue = chartData.length ? Math.max(...chartData.map(([, value]) => value)) : 0

  return (
    <section className="panel">
      <h2>Spending by category</h2>
      <p>Bar width shows how much you spent in each category.</p>

      {chartData.length === 0 ? (
        <div className="empty-state">No expenses yet. Add an expense to see the chart.</div>
      ) : (
        <div className="chart-stack">
          {chartData.map(([category, value]) => {
            const width = maxValue ? (value / maxValue) * 100 : 0

            return (
              <div className="chart-row" key={category}>
                <div className="chart-label-row">
                  <span>{category}</span>
                  <span>{money(value)}</span>
                </div>
                <div className="chart-track">
                  <div className="chart-fill" style={{ width: `${width}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
