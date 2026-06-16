import { useState, useEffect } from 'react';
import { useCartStore } from './store/cartStore';
import { useProductStore } from './store/productStore';
import AddProductForm from './components/AddProductForm';
import CartIcon from './components/CartIcon';
import './App.css';

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const addToCart = useCartStore((state) => state.addToCart);
  const addedProducts = useProductStore((state) => state.products);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading products...</h2>
      </div>
    );
  }

  // Combine API products + user added products
  const allProducts = [...addedProducts, ...products];

  return (
    <div className="app">
      <div className="header">
        <div>
          <h1>Our Product Catalog <span className="rq-badge">⚡ Zustand + RHF</span></h1>
          <p className="subtitle">Here's what we have in stock ({allProducts.length} products)</p>
        </div>
        <CartIcon />
      </div>

      {/* Add Product Form - React Hook Form + Zod */}
      <AddProductForm />

      <div className="products-grid">
        {allProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <div className="product-info">
              <h3>{product.title}</h3>
              <div className="price">${product.price}</div>
              <div className="category">{product.category}</div>
              <button onClick={() => addToCart(product)} className="add-to-cart">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>© 2026 ProSensia Store | Powered by FakeStore API</p>
        <p className="credit">⭐ Developed by Umme Aiman — Intern at ProSensia ⭐</p>
      </footer>
    </div>
  );
}

export default App;