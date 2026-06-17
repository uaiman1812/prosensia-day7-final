import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    console.log('Attempting login with:', email, password);
    
    const success = await login(email, password);
    console.log('Login success:', success);
    
    if (success) {
      navigate('/');
    } else {
      setError('Invalid email or password. Try: user@example.com / password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🔐 Login</h1>
        <p className="login-subtitle">Enter your credentials to continue</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              required
            />
          </div>
          
          {error && <p className="error-message">{error}</p>}
          
          <button type="submit">Login</button>
        </form>
        
        <p className="login-hint">
          Demo: user@example.com / password
        </p>
      </div>
    </div>
  );
}