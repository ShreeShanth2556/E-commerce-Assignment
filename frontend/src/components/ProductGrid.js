import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, token }) {
  return (
    <div>
      <div className="header">
        <h2>Products</h2>
        <p className="small">Browse products — minimalist store</p>
      </div>
      <div className="grid">
        {products.map(p => <ProductCard key={p._id} product={p} token={token} />)}
      </div>
    </div>
  );
}
