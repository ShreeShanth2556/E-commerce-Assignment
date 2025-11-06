import React, { useState } from 'react';
import API from '../api';

export default function ProductCard({ product, token }) {
  const [loading, setLoading] = useState(false);

  const addToCart = async () => {
    if (!token) return alert('Please login first');
    setLoading(true);
    await API.post('/api/cart/add', { productId: product._id, qty:1 }, token);
    setLoading(false);
    alert('Added to cart');
  };

  return (
    <div className="card">
      <div className="product-image">
        <img src={product.image || 'https://via.placeholder.com/300x200?text=Product'} alt={product.name} />
      </div>
      <div className="product-title">{product.name}</div>
      <div className="small">{product.description?.slice(0,80)}</div>
      <div className="price">₹ {product.price.toFixed(2)}</div>
      <div style={{marginTop:8,display:'flex',gap:8}}>
        <button className="button" onClick={addToCart} disabled={loading}>{loading ? 'Adding...' : 'Add to Cart'}</button>
      </div>
    </div>
  );
}
