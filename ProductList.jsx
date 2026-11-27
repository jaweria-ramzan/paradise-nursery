import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const plants = [
  // Category 1: Air Purifying
  { id: 1, name: 'Snake Plant', price: 15, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400' },
  { id: 2, name: 'Peace Lily', price: 18, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=400' },
  { id: 3, name: 'Spider Plant', price: 12, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1572688484439-39d7a5f8a6b0?w=400' },
  { id: 4, name: 'Aloe Vera', price: 10, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
  { id: 5, name: 'Golden Pothos', price: 11, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400' },
  { id: 6, name: 'Areca Palm', price: 22, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1614594895304-fe7116ac3b58?w=400' },
  // Category 2: Low Maintenance
  { id: 7, name: 'ZZ Plant', price: 20, category: 'Low Maintenance', image: 'https://images.unsplash.com/photo-1605493725784-2b2e0a2e0a0a?w=400' },
  { id: 8, name: 'Cactus', price: 8, category: 'Low Maintenance', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400' },
  { id: 9, name: 'Jade Plant', price: 14, category: 'Low Maintenance', image: 'https://images.unsplash.com/photo-1508022713622-df2d8fb7b4cd?w=400' },
  { id: 10, name: 'Rubber Plant', price: 19, category: 'Low Maintenance', image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400' },
  { id: 11, name: 'Money Plant', price: 12, category: 'Low Maintenance', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400' },
  { id: 12, name: 'Cast Iron Plant', price: 16, category: 'Low Maintenance', image: 'https://images.unsplash.com/photo-1605493725784-2b2e0a2e0a0a?w=400' },
  // Category 3: Flowering
  { id: 13, name: 'African Violet', price: 13, category: 'Flowering', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400' },
  { id: 14, name: 'Orchid', price: 28, category: 'Flowering', image: 'https://images.unsplash.com/photo-1566907225845-...?w=400' },
  { id: 15, name: 'Anthurium', price: 24, category: 'Flowering', image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=400' },
  { id: 16, name: 'Jasmine', price: 17, category: 'Flowering', image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=400' },
  { id: 17, name: 'Kalanchoe', price: 9, category: 'Flowering', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
  { id: 18, name: 'Begonia', price: 15, category: 'Flowering', image: 'https://images.unsplash.com/photo-1614594895304-fe7116ac3b58?w=400' },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div>
      {categories.map(cat => (
        <div key={cat}>
          <h2 style={{ padding: '20px 20px 0' }}>{cat} Plants</h2>
          <div className="product-grid">
            {plants.filter(p => p.category === cat).map(plant => {
              const isAdded = cartItems.some(item => item.id === plant.id);
              return (
                <div key={plant.id} className="card">
                  <img src={plant.image} alt={plant.name} />
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>
                  <button disabled={isAdded} onClick={() => dispatch(addItem(plant))}>
                    {isAdded ? 'Added to Cart ✓' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
export default ProductList;
