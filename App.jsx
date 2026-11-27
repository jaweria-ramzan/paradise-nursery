import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import { useSelector } from 'react-redux';

function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const cartItems = useSelector(state => state.cart.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!showProducts) {
    return (
      <div className="landing-page">
        <div className="landing-content">
          <h1>Paradise Nursery</h1>
          <p>Your one-stop destination for beautiful, healthy houseplants.</p>
          <button className="get-started-btn" onClick={() => setShowProducts(true)}>
            Get Started
          </button>
          <br /><br />
          <button onClick={() => setShowAbout(!showAbout)} style={{background:'white', padding:'8px 15px', borderRadius:'5px', border:'none', cursor:'pointer'}}>
            About Us
          </button>
          {showAbout && <AboutUs />}
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <h2>🌿 Paradise Nursery</h2>
        <div>🛒 Cart ({totalCount})</div>
      </nav>
      <ProductList />
    </div>
  );
}
export default App;
