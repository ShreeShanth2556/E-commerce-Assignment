import React, { useEffect, useState } from 'react';
import API from '../api';

export default function CartPage({ token }) {
  const [cart, setCart] = useState([]);

  const load = async () => {
    if (!token) { setCart([]); return; }
    const c = await API.get('/api/cart', token);
    setCart(c);
  };

  useEffect(()=>{ load(); }, [token]);

  const remove = async (productId) => {
    await API.post('/api/cart/remove', { productId }, token);
    load();
  };

  const checkout = async () => {
    const res = await API.post('/api/orders/checkout', {}, token);
    if (res.msg) alert(res.msg);
    load();
  };

  const total = cart.reduce((s,c) => s + (c.product.price * c.qty), 0);

  if (!token) return <div className="card">Please login to view cart.</div>;

  return (
    <div>
      <h2>Your Cart</h2>
      <div style={{marginTop:10}}>
        {cart.length === 0 && <div className="card">Cart is empty</div>}
        {cart.map(c => (
          <div key={c.product._id} className="card" style={{display:'flex',gap:12,alignItems:'center', marginBottom:8}}>
            <img src={c.product.image || 'https://via.placeholder.com/80'} alt="" style={{width:80,height:60,objectFit:'cover',borderRadius:6}} />
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{c.product.name}</div>
              <div className="small">Qty: {c.qty} • ₹{(c.product.price * c.qty).toFixed(2)}</div>
            </div>
            <div>
              <button className="btn-ghost" onClick={()=>remove(c.product._id)}>Remove</button>
            </div>
          </div>
        ))}
        {cart.length > 0 && (
          <div className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div><strong>Total:</strong> ₹ {total.toFixed(2)}</div>
            <button className="button" onClick={checkout}>Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}
