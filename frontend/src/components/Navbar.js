import React from 'react';

export default function Navbar({ onNavigate, view, logout, user }) {
  return (
    <header className="navbar container">
      <div className="nav-left">
        <div className="brand" style={{cursor:'pointer'}} onClick={()=>onNavigate('home')}>SimpleShop</div>
        <div className="links">
          <button onClick={()=>onNavigate('home')}>Home</button>
          <button onClick={()=>onNavigate('cart')}>Cart</button>
          <button onClick={()=>onNavigate('admin')}>Admin</button>
        </div>
      </div>
      <div>
        {user ? (
          <>
            <span style={{marginRight:10}}>Hi, {user.name}</span>
            <button className="btn-ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={()=>onNavigate('login')}>Login</button>
            <button onClick={()=>onNavigate('signup')}>Signup</button>
          </>
        )}
      </div>
    </header>
  );
}
