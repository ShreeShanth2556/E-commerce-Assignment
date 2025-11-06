import React, { useState } from 'react';
import API from '../api';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email:'', password:'' });

  const submit = async (e) => {
    e.preventDefault();
    const res = await API.post('/api/auth/login', form);
    if (res.token) onLogin(res.token, res.user);
    else alert(res.msg || 'Login failed');
  };

  return (
    <div className="card" style={{maxWidth:480}}>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div className="form-row">
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        </div>
        <div className="form-row">
          <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        </div>
        <button className="button">Login</button>
      </form>
    </div>
  );
}
