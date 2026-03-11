import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Orders from './pages/Orders';
import './App.css';

function Navbar({ cart, user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🛒 ShopMicro</Link>
        <span className="nav-subtitle">Microservices Platform</span>
      </div>
      <div className="nav-links">
        <Link to="/">Products</Link>
        {user && <Link to="/orders">My Orders</Link>}
        <Link to="/cart" className="cart-link">
          Cart {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
        </Link>
        {user ? (
          <div className="nav-user">
            <span>Hi, {user.name}</span>
            <button onClick={onLogout} className="btn-logout">Logout</button>
          </div>
        ) : (
          <Link to="/login" className="btn-login">Login</Link>
        )}
      </div>
    </nav>
  );
}

function App() {
  const [cart, setCart]   = useState([]);
  const [user, setUser]   = useState(null);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? {...i, qty: i.qty + 1} : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const clearCart      = ()   => setCart([]);
  const handleLogout   = ()   => { setUser(null); localStorage.removeItem('token'); };

  return (
    <BrowserRouter>
      <Navbar cart={cart} user={user} onLogout={handleLogout} />
      <main className="main">
        <Routes>
          <Route path="/"       element={<ProductList addToCart={addToCart} />} />
          <Route path="/cart"   element={<Cart cart={cart} user={user} removeFromCart={removeFromCart} clearCart={clearCart} />} />
          <Route path="/login"  element={<Login setUser={setUser} />} />
          <Route path="/orders" element={<Orders user={user} />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>Built by <strong>Haritha Vankayalapati</strong> · Java · Spring Boot · Kafka · React · Docker · AWS</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
