import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, useLocation } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.registered) {
      toast.success('You can now log in with your new account');
    }
  }, [location.state]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:5001/api/auth/login',
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.data.success) {
        toast.success('Login successful');
        navigate('/dashboard', { state: { user: response.data.user } });
      } else {
        toast.error(response.data.message || 'Login failed');
      }
    } catch (error) {
      const msg = error.response?.data?.error || 'Login failed';
      toast.error(msg);
      console.error('Login error:', error);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '20px', color: '#007bff' }}>🔐 Login</h3>
        <form onSubmit={handleLogin}>
          <input
            className="form-control"
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{ marginBottom: '15px', padding: '10px' }}
            required
          />
          <input
            className="form-control"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ marginBottom: '15px', padding: '10px' }}
            required
          />
          <button type="submit" className="btn btn-primary w-100" style={{ padding: '10px', fontWeight: 'bold' }}>
            Login
          </button>
        </form>
        <p style={{ marginTop: '20px', textAlign: 'center' }}>
          Don't have an account?{' '}
          <a href="/register" style={{ color: '#007bff', textDecoration: 'none' }}>Register here</a>
        </p>
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </div>
    </div>
  );
}

export default Login;
