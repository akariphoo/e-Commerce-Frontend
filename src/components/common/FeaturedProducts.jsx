import React, { useEffect, useState } from 'react';
import { apiUrl } from '../common/http';
import { Link } from 'react-router-dom';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const featuredProducts = async () => {
    try {
      const res = await fetch(apiUrl + '/get-featured-products');
      const result = await res.json();
      if (result.status === 200) {
        setProducts(result.data);
      } else {
        setError('Failed to load featured products');
      }
    } catch (err) {
      setError('Something went wrong');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    featuredProducts();
  }, []);

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (error) return <div className="text-center py-5 text-danger">{error}</div>;
  if (!products.length) return <div className="text-center py-5">No featured products</div>;

  return (
    <section className="section-3 py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5">Featured Products</h2>
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={`product-${product.id}`}>
              <div className="product-card position-relative overflow-hidden border rounded shadow-sm bg-white">
                <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
                  <div className="product-img-wrapper position-relative">
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className="w-100 product-img"
                      style={{ height: '300px', objectFit: 'cover' }}
                    />
                    <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
                      <button className="btn btn-primary">Quick View</button>
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <h5 className="product-title mb-2">{product.title}</h5>
                    <div className="product-price">
                      <span className="fw-bold">${product.price}</span>
                      {product.compare_price && (
                        <span className="text-muted text-decoration-line-through ms-2">
                          ${product.compare_price}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        .product-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }
        .product-img-wrapper {
          position: relative;
        }
        .overlay {
          background: rgba(0, 0, 0, 0.4);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .product-card:hover .overlay {
          opacity: 1;
        }
        .overlay button {
          padding: 8px 16px;
        }
        .product-title {
          font-size: 1.1rem;
        }
        .product-price span {
          font-size: 1rem;
        }
      `}</style>
    </section>
  );
};

export default FeaturedProducts;
