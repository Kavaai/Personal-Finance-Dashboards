import { useTransactions } from '../context/TransactionContext'

const money = (value) => `Rs ${Number(value || 0).toFixed(2)}`

export default function SummaryBar() {
  const { summary } = useTransactions()

  return (
    <section className="summary-grid">
      <div className="summary-card income">
        <p>Total Income</p>
        <h3>{money(summary.totalIncome)}</h3>
      </div>
      <div className="summary-card expense">
        <p>Total Expenses</p>
        <h3>{money(summary.totalExpenses)}</h3>
      </div>
      <div className="summary-card balance">
        <p>Remaining Balance</p>
        <h3>{money(summary.balance)}</h3>
      </div>
    </section>
  )
}
