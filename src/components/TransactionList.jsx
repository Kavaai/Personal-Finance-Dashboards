import { useTransactions } from '../context/TransactionContext'

const money = (value) => `Rs ${Number(value || 0).toFixed(2)}`

export default function TransactionList() {
  const { transactions } = useTransactions()

  return (
    <section className="panel">
      <h2>Transactions</h2>
      <p>Latest entries appear first.</p>

      {transactions.length === 0 ? (
        <div className="empty-state">No transactions added yet.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.date}</td>
                  <td>{transaction.category}</td>
                  <td>
                    <span className={`type-badge ${transaction.type}`}>{transaction.type}</span>
                  </td>
                  <td>{money(transaction.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
