import AddTransactionForm from './components/AddTransactionForm'
import SpendingChart from './components/SpendingChart'
import SummaryBar from './components/SummaryBar'
import TransactionList from './components/TransactionList'

export default function App() {
  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">React Personal Finance Dashboard</p>
          <h1>Track income and expenses in one place</h1>
          <p className="hero-copy">
            Add transactions, review totals, and see where your money is going.
          </p>
        </div>
      </header>

      <SummaryBar />

      <main className="layout-grid">
        <AddTransactionForm />
        <SpendingChart />
      </main>

      <TransactionList />
    </div>
  )
}
