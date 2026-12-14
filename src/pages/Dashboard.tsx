import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <>
      <h1>Dashboard</h1>
      <div className="card">
        <p>
          Welcome back, <strong>{user?.name}</strong>!
        </p>
        <p className="muted">
          This is your boilerplate home page. Try the <Link to="/items">Items form</Link>.
        </p>
      </div>
    </>
  )
}
