import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { useNavigate } from 'react-router-dom';

function CartItem() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.id));
    }
  };

  const handleCheckout = () => {
    alert('Coming Soon - Checkout functionality will be available soon!');
  };

  return (
    <div>
      {/* Navbar - Same as ProductList */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#2e7d32', color: 'white', alignItems: 'center' }}>
        <h2 style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>🌿 Paradise Nursery</h2>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/products')}>Plants</span>
          <span style={{ cursor: 'pointer', background: 'white', color: 'black', padding: '8px 15px', borderRadius: '20px' }} onClick={() => navigate('/cart')}>
            🛒 Cart ({totalItems})
          </span>
        </div>
      </nav>

      <div style={{ padding: '20px', maxWidth: '900px', margin: 'auto' }}>
        <h1>Shopping Cart</h1>
        <h3>Total Cart Amount: ${totalAmount}</h3>
        <p>Total Items: {totalItems}</p>

        {cartItems.length === 0 ? (
          <p>Your cart is empty. <button onClick={() => navigate('/products')}>Browse Plants</button></p>
        ) : (
          <>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '15px', alignItems: 'center', border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '10px' }}>
                <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                <div style={{ flex: 1 }}>
                  <h3>{item.name}</h3>
                  <p>Unit Price: ${item.price}</p>
                  <p><b>Total Cost: ${item.price * item.quantity}</b></p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button onClick={() => handleDecrement(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)}>+</button>
                </div>
                <button onClick={() => dispatch(removeItem(item.id))} style={{ background: '#e53935', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer' }}>
                  Delete
                </button>
              </div>
            ))}

            <div style={{ textAlign: 'right', marginTop: '20px' }}>
              <h2>Total Cart Amount: ${totalAmount}</h2>
              <button onClick={handleCheckout} style={{ background: '#2e7d32', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' }}>
                Checkout
              </button>
              <button onClick={() => navigate('/products')} style={{ background: '#555', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '5px', cursor: 'pointer' }}>
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;
