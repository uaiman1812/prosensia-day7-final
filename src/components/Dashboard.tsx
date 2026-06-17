import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const { totalItems } = useCartStore();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🛡️ Dashboard</h1>
        <div className="dashboard-actions">
          <span>👋 Welcome, {user?.email}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Cart Items</h3>
          <p className="stat-number">{totalItems}</p>
        </div>
        <div className="stat-card">
          <h3>Status</h3>
          <p className="stat-number">✅ Authenticated</p>
        </div>
        <div className="stat-card">
          <h3>Protected Route</h3>
          <p className="stat-number">🔒 Secured</p>
        </div>
      </div>
      
      <div className="dashboard-nav">
        <Link to="/" className="nav-link">🏠 Home</Link>
      </div>
    </div>
  );
}