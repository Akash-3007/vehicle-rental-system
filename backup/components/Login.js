import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login({ setAuth }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://ngrok.com/pricing', { username, password });
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setAuth(true);
      navigate('/');
    } catch (err) { alert("Invalid login."); }
  };

  return (
    <div className="auth-card">
      <h2>Welcome Back</h2>
      <p>Enter your credentials to enter the system.</p>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>USERNAME</label>
          <input type="text" placeholder="username" onChange={(e)=>setUsername(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>PASSWORD</label>
          <input type="password" placeholder="••••••••" onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn-primary">Sign In</button>
      </form>
      <p className="switch-text">
        New here? <span className="switch-link" onClick={() => navigate('/signup')}>Create account</span>
      </p>
    </div>
  );
}

export default Login;