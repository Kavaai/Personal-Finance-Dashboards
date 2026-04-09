import { useState } from 'react'
import { useTransactions } from '../context/TransactionContext'

const initialForm = {
  amount: '',
  type: 'expense',
  category: '',
  date: ''
}

export default function AddTransactionForm() {
  const { addTransaction, clearTransactions } = useTransactions()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.amount || Number(form.amount) <= 0) {
      setError('Enter an amount greater than 0.')
      return
    }

    if (!form.category.trim()) {
      setError('Enter a category.')
      return
    }

    if (!form.date) {
      setError('Select a date.')
      return
    }

    addTransaction({
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: form.date
    })

    setError('')
    setForm(initialForm)
  }

  return (
    <section className="panel">
      <div className="panel-header-row">
        <div>
          <h2>Add transaction</h2>
          <p>Record new income or expense.</p>
        </div>
        <button type="button" className="ghost-button" onClick={clearTransactions}>
          Clear all
        </button>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Amount
          <input
            name="amount"
            type="number"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="Enter amount"
          />
        </label>

        <label>
          Type
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label>
          Category
          <input
            name="category"
            type="text"
            value={form.category}
            onChange={handleChange}
            placeholder="Food, Salary, Bills"
          />
        </label>

        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <button type="submit" className="primary-button">
          Add transaction
        </button>
      </form>
    </section>
  )
}
