import React, { useEffect, useState } from 'react';
import { productAPI } from '../services/api';

export default function ProductList({ addToCart }) {
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [added, setAdded]         = useState({});

  useEffect(() => {
    productAPI.getAll()
      .then(res => setProducts(res.data))
      .catch(() => {
        // Demo data when API is not running
        setProducts([
          { id:1, name:'MacBook Pro 14"',    price:1999.99, category:'Electronics', description:'Apple M3, 16GB RAM', stock:50 },
          { id:2, name:'iPhone 15 Pro',      price:1199.99, category:'Electronics', description:'A17 Pro, 256GB',     stock:100 },
          { id:3, name:'Sony WH-1000XM5',   price:349.99,  category:'Audio',       description:'Noise Cancellation', stock:75 },
          { id:4, name:'Samsung 4K Monitor', price:599.99,  category:'Electronics', description:'27" UHD IPS',        stock:30 },
          { id:5, name:'Mechanical Keyboard',price:129.99,  category:'Accessories', description:'Logitech MX Keys',   stock:60 },
          { id:6, name:'Dell XPS 15',        price:1799.99, category:'Electronics', description:'i9, 32GB, 1TB SSD',  stock:25 },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (product) => {
    addToCart(product);
    setAdded(a => ({ ...a, [product.id]: true }));
    setTimeout(() => setAdded(a => ({ ...a, [product.id]: false })), 1500);
  };

  if (loading) return <div className="loading"><div className="spinner"></div><p>Loading products…</p></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>All Products</h1>
        <input
          className="search-input"
          placeholder="🔍 Search products…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="products-grid">
        {filtered.map(product => (
          <div className="product-card" key={product.id}>
            <div className="product-img">
              <span className="product-emoji">
                {product.category === 'Audio' ? '🎧' : product.category === 'Accessories' ? '⌨️' : '💻'}
              </span>
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3>{product.name}</h3>
              <p className="product-desc">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">${product.price?.toFixed(2)}</span>
                <span className="product-stock">Stock: {product.stock}</span>
              </div>
              <button
                className={`btn-add ${added[product.id] ? 'added' : ''}`}
                onClick={() => handleAdd(product)}
              >
                {added[product.id] ? '✓ Added!' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
