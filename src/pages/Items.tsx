import { useEffect, useState, type FormEvent } from 'react'
import { api } from '../lib/api'

interface Item {
  id: string
  title: string
  category: string
  description: string
  createdAt: string
}

const empty = { title: '', category: 'general', description: '' }

export default function Items() {
  const [items, setItems] = useState<Item[]>([])
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    api<{ items: Item[] }>('/items')
      .then((d) => setItems(d.items))
      .catch((e) => setError(e.message))
  }, [])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const { item } = await api<{ item: Item }>('/items', { method: 'POST', body: JSON.stringify(form) })
      setItems((prev) => [...prev, item])
      setForm(empty)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id: string) => {
    await api(`/items/${id}`, { method: 'DELETE' })
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <>
      <h1>Items</h1>
      <form className="card form" onSubmit={onSubmit}>
        {error && <div className="alert">{error}</div>}
        <div className="row">
          <label>
            Title
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </label>
          <label>
            Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="general">General</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
            </select>
          </label>
        </div>
        <label>
          Description
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        <button className="btn" disabled={busy}>
          {busy ? 'Saving...' : 'Add item'}
        </button>
      </form>

      <div className="card">
        {items.length === 0 ? (
          <p className="muted">No items yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Description</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id}>
                  <td>{i.title}</td>
                  <td>{i.category}</td>
                  <td>{i.description}</td>
                  <td>
                    <button className="btn btn-danger" onClick={() => remove(i.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
