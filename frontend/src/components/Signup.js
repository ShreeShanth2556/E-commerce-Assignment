import React, { useState } from 'react';
import API from '../api';

export default function Signup({ onLogin }) {
  const [form, setForm] = useState({ name:'', email:'', password:'' });

  const submit = async (e) => {
    e.preventDefault();
    const res = await API.post('/api/auth/signup', form);
    if (res.token) onLogin(res.token, res.user);
    else alert(res.msg || 'Signup failed');
  };

  return (
    <div className="card" style={{maxWidth:480}}>
      <h3>Signup</h3>
      <form onSubmit={submit}>
        <div className="form-row">
          <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        </div>
        <div className="form-row">
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        </div>
        <div className="form-row">
          <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        </div>
        <button className="button">Create Account</button>
      </form>
    </div>
  );
}
