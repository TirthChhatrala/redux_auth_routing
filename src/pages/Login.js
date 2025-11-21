import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../store/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/auth.css';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector((s) => s.auth);

  const [form, setForm] = useState({ email: "", password: "" });

  if (token) navigate("/dashboard");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="btn" disabled={loading}>Login</button>
      </form>

      {error && <p className="error">{error}</p>}

      <p className="muted">
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
