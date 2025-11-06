import React, { useEffect, useState } from 'react';
import API from './api';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import CartPage from './components/CartPage';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [view, setView] = useState('home'); // home, cart, login, signup, admin
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const load = async () => {
    const p = await API.get('/api/products');
    setProducts(p);
  };

  useEffect(() => { load(); }, []);

  const logout = () => {
    setToken(null); setUser(null);
    localStorage.removeItem('token'); localStorage.removeItem('user');
    setView('home');
  };

  const onLogin = (token, user) => {
    setToken(token); setUser(user);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setView('home');
  };

  return (
    <div className="app">
      <Navbar onNavigate={setView} view={view} logout={logout} user={user} />
      <main className="container">
        {view === 'home' && <ProductGrid products={products} setProducts={setProducts} token={token} onShowCart={() => setView('cart')} />}
        {view === 'cart' && <CartPage token={token} />}
        {view === 'login' && <Login onLogin={onLogin} />}
        {view === 'signup' && <Signup onLogin={onLogin} />}
        {view === 'admin' && <AdminDashboard token={token} refreshProducts={load} products={products} />}
      </main>
    </div>
  );
}

export default App;
