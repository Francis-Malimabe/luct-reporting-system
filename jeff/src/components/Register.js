import React, { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!username || !email || !password || !role) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const registerResponse = await axios.post(
        'http://localhost:5001/api/auth/register',
        { username, email, password, role },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (registerResponse.data.success) {
        toast.success('Registration successful');
        navigate('/login', { state: { registered: true } });
      } else {
        toast.error(registerResponse.data.message || 'Registration failed');
      }
    } catch (error) {
      const msg = error.response?.data?.error || 'Registration failed';
      toast.error(msg);
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '20px', color: '#28a745' }}>📝 Register</h3>
        <form onSubmit={handleRegister}>
          <input
            className="form-control"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ marginBottom: '15px', padding: '10px' }}
            required
          />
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
          <select
            className="form-control"
            value={role}
            onChange={e => setRole(e.target.value)}
            style={{ marginBottom: '15px', padding: '10px' }}
            required
          >
            <option value="">Select role</option>
            <option value="lecturer">Lecturer</option>
            <option value="STD">Student</option>
            <option value="pl">Principal Lecturer</option>
          </select>
          <button
            type="submit"
            className="btn btn-success w-100"
            style={{ padding: '10px', fontWeight: 'bold' }}
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p style={{ marginTop: '20px', textAlign: 'center' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#28a745', textDecoration: 'none' }}>Login here</Link>
        </p>
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </div>
    </div>
  );
}

export default Register;
