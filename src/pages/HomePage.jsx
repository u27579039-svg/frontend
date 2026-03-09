import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { productAPI } from '../services/api';
import heroImg from '../assets/images/img2.jpg';
import SafeImage from '../components/SafeImage';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useContext(CartContext);
  const [allProducts, setAllProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [usedProducts, setUsedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
<<<<<<< HEAD
=======
  const [stats, setStats] = useState({ products: 0, categories: 0, orders: 0, users: 0 });
>>>>>>> 85d64e80f098790f8df7f9cc6c5a4806382b5170
  const [activeTab, setActiveTab] = useState('featured');
  const [visibleCounts, setVisibleCounts] = useState({ featured: 4, new: 4, all: 4 });
  const [expandedTabs, setExpandedTabs] = useState({ featured: false, new: false, all: false });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        
        let allProducts = [];
        
        // Always try backend first to get latest products
        try {
          const response = await productAPI.getAll();
          if (response.products && response.products.length > 0) {
            allProducts = response.products;
            // Update localStorage with latest products from backend
            localStorage.setItem('products', JSON.stringify(allProducts));
          } else if (Array.isArray(response)) {
            allProducts = response;
            localStorage.setItem('products', JSON.stringify(allProducts));
          }
        } catch (error) {
          // Fallback to localStorage if backend is down
          const savedProducts = localStorage.getItem('products');
          if (savedProducts) {
            try {
              allProducts = JSON.parse(savedProducts);
            } catch (e) {
              // Continue without products if parsing fails
            }
          }
        }

        // Set all products
        setAllProducts(allProducts);

        // Filter products by type
        const featured = allProducts.filter(p => p.isFeatured === true);
        const newArrivals = allProducts.filter(p => p.isNewArrival === true);
        const used = allProducts.filter(p => p.isUsed === true);

        // store full lists; we'll control visible counts per-tab (default 4)
        setFeaturedProducts(featured);
        setNewProducts(newArrivals);
        setUsedProducts(used.slice(0, 4));
        
      } catch (error) {
        console.error('[HomePage] Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    // also fetch statistics once
    productAPI.getStats().then(resp => {
      if (resp && resp.success && resp.counts) {
        setStats(resp.counts);
      }
    }).catch(() => {});
    
    // Listen for localStorage changes from other tabs
    const handleStorageChange = (e) => {
      if (e.key === 'products') {
        fetchProducts();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1> GN SONS </h1>
          <p className="hero-subtitle">Luxury E-Commerce Platform</p>
          <p className="hero-description">Discover premium products curated just for you</p>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>
            Shop Now
          </button>
        </div>
      </section>

      

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3 className="text-gold">{stats.products}</h3>
              <p>Products</p>
            </div>
            <div className="stat-item">
              <h3 className="text-gold">{stats.categories}</h3>
              <p>Categories</p>
            </div>
            <div className="stat-item">
              <h3 className="text-gold">{stats.orders}</h3>
              <p>Orders</p>
            </div>
            <div className="stat-item">
              <h3 className="text-gold">{stats.users}</h3>
              <p>Users</p>
            </div>
          </div>
        </div>
      </section>

     

      {/* Tabbed Products: Featured / New Arrivals / All Products */}
      {!loading && (featuredProducts.length > 0 || newProducts.length > 0 || allProducts.length > 0) && (
        <section className="tabbed-products-section">
          <div className="container">
            {/* Tabs Navigation */}
            <div className="tabs-header">
              <button
                className={`tab-button ${activeTab === 'featured' ? 'active' : ''}`}
                onClick={() => setActiveTab('featured')}
                aria-label="Featured Products Tab"
              >
                ✨ Featured Products
              </button>
              <button
                className={`tab-button ${activeTab === 'new' ? 'active' : ''}`}
                onClick={() => setActiveTab('new')}
                aria-label="New Arrivals Tab"
              >
                🆕 New Arrivals
              </button>
              <button
                className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
                aria-label="All Products Tab"
              >
                🛍️ All Products
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {(() => {
                const tabs = {
                  featured: featuredProducts,
                  new: newProducts,
                  all: allProducts,
                };
                const currentList = tabs[activeTab] || [];
                const visible = visibleCounts[activeTab] || 4;
                const hasMore = currentList.length > visible;
                const isExpanded = expandedTabs[activeTab];

                // Render products
                const renderProducts = (products) => (
                  <>
                    {products.slice(0, visible).map(product => (
                      <div key={product.id} className="product-card card">
                        <div className="product-image-wrapper">
<<<<<<< HEAD
                          <img
                            src={product.images?.[0] || 'https://via.placeholder.com/250x250'}
                            alt={product.name}
                            className="product-image"
                          />
=======
                            <SafeImage
                              src={product.images?.[0]}
                              alt={product.name}
                              className="product-image"
                            />
>>>>>>> 85d64e80f098790f8df7f9cc6c5a4806382b5170
                          <div className="product-badges">
                            {product.isFeatured && <span className="badge featured">⭐ Featured</span>}
                            {product.isNewArrival && <span className="badge new">🆕 New</span>}
                            {product.isUsed && <span className="badge used">♻️ Used</span>}
                          </div>
                        </div>
                        <h4>{product.name}</h4>
                        <p className="text-light">{product.category}</p>
                        {product.shortDescription && (
                          <p className="product-description">{product.shortDescription}</p>
                        )}
                        <span className="price text-gold">Rs. {product.price.toFixed(2)}</span>
                        <div className="product-actions">
                          <Link to={`/product/${product.id}`} className="btn btn-secondary btn-small">
                            View
                          </Link>
                          <button
                            className="btn btn-primary btn-small"
                            onClick={() => {
                              addToCart(product, 1);
                              setIsCartOpen(true);
                              const notification = document.createElement('div');
                              notification.textContent = `✅ ${product.name} added to cart!`;
                              notification.style.cssText = `
                                position: fixed;
                                top: 20px;
                                right: 20px;
                                background: #d4af37;
                                color: #1a1a1a;
                                padding: 15px 20px;
                                border-radius: 6px;
                                font-weight: 500;
                                z-index: 999;
                                animation: slideInRight 0.3s ease-out;
                              `;
                              document.body.appendChild(notification);
                              setTimeout(() => notification.remove(), 2000);
                            }}
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    ))}

                    {/* Additional Products with Fade-In */}
                    {isExpanded && products.slice(visible).map(product => (
                      <div key={product.id} className="product-card card fade-in">
                        <div className="product-image-wrapper">
<<<<<<< HEAD
                          <img
                            src={product.images?.[0] || 'https://via.placeholder.com/250x250'}
=======
                          <SafeImage
                            src={product.images?.[0]}
>>>>>>> 85d64e80f098790f8df7f9cc6c5a4806382b5170
                            alt={product.name}
                            className="product-image"
                          />
                          <div className="product-badges">
                            {product.isFeatured && <span className="badge featured">⭐ Featured</span>}
                            {product.isNewArrival && <span className="badge new">🆕 New</span>}
                            {product.isUsed && <span className="badge used">♻️ Used</span>}
                          </div>
                        </div>
                        <h4>{product.name}</h4>
                        <p className="text-light">{product.category}</p>
                        {product.shortDescription && (
                          <p className="product-description">{product.shortDescription}</p>
                        )}
                        <span className="price text-gold">Rs. {product.price.toFixed(2)}</span>
                        <div className="product-actions">
                          <Link to={`/product/${product.id}`} className="btn btn-secondary btn-small">
                            View
                          </Link>
                          <button
                            className="btn btn-primary btn-small"
                            onClick={() => {
                              addToCart(product, 1);
                              setIsCartOpen(true);
                              const notification = document.createElement('div');
                              notification.textContent = `✅ ${product.name} added to cart!`;
                              notification.style.cssText = `
                                position: fixed;
                                top: 20px;
                                right: 20px;
                                background: #d4af37;
                                color: #1a1a1a;
                                padding: 15px 20px;
                                border-radius: 6px;
                                font-weight: 500;
                                z-index: 999;
                                animation: slideInRight 0.3s ease-out;
                              `;
                              document.body.appendChild(notification);
                              setTimeout(() => notification.remove(), 2000);
                            }}
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </>
                );

                return (
                  <>
                    <div className="products-grid">
                      {renderProducts(currentList)}
                    </div>

                    {/* View More Button */}
                    {hasMore && !isExpanded && (
                      <div className="view-more-container">
                        <button
                          className="view-more-btn"
                          onClick={() => {
                            setExpandedTabs(prev => ({ ...prev, [activeTab]: true }));
                            setVisibleCounts(prev => ({ ...prev, [activeTab]: currentList.length }));
                          }}
                          aria-label="Load more products"
                        >
                          View More
                        </button>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </section>
      )}

     
 {/* All Products */}
      {!loading && allProducts.length > 0 && (
        <section className="all-products-section">
          <div className="container">
            <h2>🛍️ All Products</h2>
            <div className="products-grid">
              {allProducts.map(product => (
                <div key={product.id} className="product-card card">
                  <div className="product-image-wrapper">
                    <img
                      src={product.images?.[0] || 'https://via.placeholder.com/250x250'}
                      alt={product.name}
                      className="product-image"
                    />
                    {/* Product Badges */}
                    <div className="product-badges">
                      {product.isFeatured && <span className="badge featured">⭐ Featured</span>}
                      {product.isNewArrival && <span className="badge new">🆕 New</span>}
                      {product.isUsed && <span className="badge used">♻️ Used</span>}
                    </div>
                  </div>
                  <h4>{product.name}</h4>
                  <p className="text-light">{product.category}</p>
                  {product.shortDescription && (
                    <p className="product-description">{product.shortDescription}</p>
                  )}
                  <span className="price text-gold">Rs. {product.price.toFixed(2)}</span>
                  <div className="product-actions">
                    <Link to={`/product/${product.id}`} className="btn btn-secondary btn-small">
                      View
                    </Link>
                    <button
                      className="btn btn-primary btn-small"
                      onClick={() => {
                        addToCart(product, 1);
                        setIsCartOpen(true);
                        const notification = document.createElement('div');
                        notification.textContent = `✅ ${product.name} added to cart!`;
                        notification.style.cssText = `
                          position: fixed;
                          top: 20px;
                          right: 20px;
                          background: #d4af37;
                          color: #1a1a1a;
                          padding: 15px 20px;
                          border-radius: 6px;
                          font-weight: 500;
                          z-index: 999;
                          animation: slideInRight 0.3s ease-out;
                        `;
                        document.body.appendChild(notification);
                        setTimeout(() => notification.remove(), 2000);
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

     

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <h3>🚚 Free Shipping</h3>
              <p>Nationwide delivery on all orders</p>
            </div>
            <div className="feature-item">
              <h3>💯 Authentic</h3>
              <p>100% genuine luxury products</p>
            </div>
            <div className="feature-item">
              <h3>🔒 Secure</h3>
              <p>Safe payments and data protection</p>
            </div>
        
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;