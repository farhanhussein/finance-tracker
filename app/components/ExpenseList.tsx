'use client'
import { Trash2, Plus } from 'lucide-react'
import { Expense, SHORT_MONTHS, fmtRp } from '../types'

interface Props {
  expenses: Expense[]
  onChange: (expenses: Expense[]) => void
}

function todayLabel() {
  const d = new Date()
  return `${d.getDate()}-${SHORT_MONTHS[d.getMonth()]}`
}

export default function ExpenseList({ expenses, onChange }: Props) {
  const total = expenses.reduce((s, e) => s + e.amount, 0)

  function add() {
    onChange([...expenses, { id: crypto.randomUUID(), date: todayLabel(), desc: '', amount: 0 }])
  }
  function update(id: string, field: keyof Expense, value: string | number) {
    onChange(expenses.map(e => e.id === id ? { ...e, [field]: value } : e))
  }
  function remove(id: string) {
    onChange(expenses.filter(e => e.id !== id))
  }

  return (
    <div className="card">
      <div className="expense-header">
        <div className="card-title" style={{marginBottom:0}}>Detail pengeluaran</div>
        <button className="btn-add" onClick={add}>
          <Plus size={16} /> Tambah
        </button>
      </div>

      {expenses.length === 0 && (
        <div className="expense-empty">
          <p>Belum ada pengeluaran</p>
          <span>Ketuk tombol tambah untuk mulai mencatat</span>
        </div>
      )}

      {expenses.map(e => (
        <div key={e.id} className="expense-row fade-in">
          <input
            value={e.date}
            onChange={ev => update(e.id, 'date', ev.target.value)}
            placeholder="Tgl"
            className="expense-input input-date"
          />
          <input
            value={e.desc}
            onChange={ev => update(e.id, 'desc', ev.target.value)}
            placeholder="Keterangan"
            className="expense-input input-desc"
          />
          <input
            type="number"
            value={e.amount || ''}
            onChange={ev => update(e.id, 'amount', Number(ev.target.value) || 0)}
            placeholder="Nominal"
            className="expense-input input-nominal"
          />
          <button className="btn-del" onClick={() => remove(e.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      {expenses.length > 0 && (
        <div className="expense-total">
          <span className="expense-total-label">Total pengeluaran</span>
          <span className="expense-total-amount">{fmtRp(total)}</span>
        </div>
      )}
    </div>
  )
}
