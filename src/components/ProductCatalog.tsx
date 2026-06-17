import { useProducts } from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function ProductCatalog() {
  const { data: products, isLoading, isError } = useProducts();
  const addToCart = useCartStore((state) => state.addToCart);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  if (isLoading) return <div className="loading">Loading products...</div>;
  if (isError) return <div className="error">Failed to load products</div>;

  return (
    <div className="app">
      <div className="header">
        <div>
          <h1>Our Product Catalog</h1>
          <p className="subtitle">{products?.length} products available</p>
        </div>
        <div className="header-actions">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <button onClick={logout} className="logout-btn-small">Logout</button>
            </>
          ) : (
            <Link to="/login" className="nav-link">Login</Link>
          )}
        </div>
      </div>

      <div className="products-grid">
        {products?.map((product: any) => (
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
        <p>© 2026 ProSensia Store</p>
        <p className="credit">⭐ Developed by Umme Aiman — Intern at ProSensia ⭐</p>
      </footer>
    </div>
  );
}