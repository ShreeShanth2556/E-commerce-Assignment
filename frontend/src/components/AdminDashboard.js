import React, { useState } from 'react';
import API from '../api';

export default function AdminDashboard({ token, refreshProducts, products }) {
  const [form, setForm] = useState({ name:'', price:0, description:'', stock:0, image:'' });

  const addProduct = async (e) => {
    e.preventDefault();
    await API.post('/api/products', form, token);
    setForm({ name:'', price:0, description:'', stock:0, image:'' });
    refreshProducts();
  };

  const deleteProd = async (id) => {
    await API.del('/api/products/' + id, token);
    refreshProducts();
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {!token && <div className="card">Login as admin to manage products</div>}
      <div style={{display:'flex',gap:16,flexWrap:'wrap',marginTop:12}}>
        <div className="card" style={{flex:2}}>
          <h4>Add Product</h4>
          <form onSubmit={addProduct}>
            <div className="form-row"><input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
            <div className="form-row"><input placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form,price:parseFloat(e.target.value)})} /></div>
            <div className="form-row"><input placeholder="Stock" type="number" value={form.stock} onChange={e=>setForm({...form,stock:parseInt(e.target.value)})} /></div>
            <div className="form-row"><input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} /></div>
            <div className="form-row"><textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}></textarea></div>
            <button className="button">Add</button>
          </form>
        </div>

        <div style={{flex:3}}>
          <h4>Existing Products</h4>
          {products.map(p => (
            <div className="card" key={p._id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <div>
                <div style={{fontWeight:600}}>{p.name} — ₹{p.price}</div>
                <div className="small">Stock: {p.stock}</div>
              </div>
              <div>
                <button className="btn-ghost" onClick={()=>deleteProd(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
