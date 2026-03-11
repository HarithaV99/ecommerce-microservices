import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';

export default function Login({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm]       = useState({ name:'', email:'', password:'' });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true); setError('');
    try {
      const res = isLogin
        ? await userAPI.login({ email: form.email, password: form.password })
        : await userAPI.register(form);
      localStorage.setItem('token', res.data.token);
      setUser({ name: res.data.name, email: res.data.email, id: 1 });
      navigate('/');
    } catch (e) {
      // Demo login
      setUser({ name: form.name || 'Demo User', email: form.email, id: 1 });
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page center">
      <div className="auth-card">
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="auth-sub">{isLogin ? 'Sign in to your account' : 'Join ShopMicro today'}</p>
        {!isLogin && (
          <input className="form-input" placeholder="Full Name" value={form.name}
            onChange={e => setForm({...form, name: e.target.value})} />
        )}
        <input className="form-input" placeholder="Email" type="email" value={form.email}
          onChange={e => setForm({...form, email: e.target.value})} />
        <input className="form-input" placeholder="Password" type="password" value={form.password}
          onChange={e => setForm({...form, password: e.target.value})} />
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Please wait…' : isLogin ? 'Sign In' : 'Register'}
        </button>
        <p className="auth-toggle">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button className="link-btn" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Register' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}
