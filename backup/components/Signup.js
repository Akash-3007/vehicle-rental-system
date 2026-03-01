import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', mobile: '', username: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.mobile.length !== 10) return alert("Mobile must be 10 digits");
    
    try {
      await axios.post('https://lazy-women-cross.loca.lt/api/signup', form);
      alert("Account created successfully");
      navigate('/login');
    } catch (err) {
      alert("Error: Registration failed");
    }
  };

  return (
    <div className="auth-card">
      <h2>Create Account</h2>
      <p>Please fill in your details to register.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>FULL NAME</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input type="text" placeholder="First" onChange={e => setForm({...form, firstName: e.target.value})} required />
            <input type="text" placeholder="Last" onChange={e => setForm({...form, lastName: e.target.value})} required />
          </div>
        </div>
        <div className="form-group">
          <label>EMAIL</label>
          <input type="email" placeholder="email@domain.com" onChange={e => setForm({...form, email: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>MOBILE</label>
          <input type="text" placeholder="10-digit number" onChange={e => setForm({...form, mobile: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>USERNAME</label>
          <input type="text" placeholder="alphanumeric" onChange={e => setForm({...form, username: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>PASSWORD</label>
          <input type="password" placeholder="••••••••" onChange={e => setForm({...form, password: e.target.value})} required />
        </div>
        <button type="submit" className="btn-primary">Register</button>
      </form>
      <p className="switch-text">
        Already have an account? <span className="switch-link" onClick={() => navigate('/login')}>Login</span>
      </p>
    </div>
  );
}

export default Signup;