import React, { useEffect, useState } from 'react';
import Layout from './common/Layout';
import { Link, useSearchParams } from 'react-router-dom';
import { apiUrl } from './common/http';

const Shop = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [catChecked, setCatChecked] = useState([]);
  const [brandChecked, setBrandChecked] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();

  // Fetch categories and brands
  const fetchCategories = async () => {
    const res = await fetch(apiUrl + '/get-categories');
    const result = await res.json();
    if (result.status === 200) setCategories(result.data);
  };
  const fetchBrands = async () => {
    const res = await fetch(apiUrl + '/get-brands');
    const result = await res.json();
    if (result.status === 200) setBrands(result.data);
  };

  // Fetch products based on filters
  const fetchProducts = async () => {
    setLoading(true);
    try {
      let queryParams = [];
      if (catChecked.length > 0) queryParams.push(`category=${catChecked.join(',')}`);
      if (brandChecked.length > 0) queryParams.push(`brand=${brandChecked.join(',')}`);
      const queryString = queryParams.join('&');
      window.history.replaceState(null, '', `?${queryString}`);

      const res = await fetch(`${apiUrl}/get-products?${queryString}`);
      const result = await res.json();
      if (result.status === 200) setProducts(result.data);
      else setError('Failed to load products');
    } catch (err) {
      setError('Something went wrong');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle filters
  const handleCategory = (e) => {
    const { checked, value } = e.target;
    setCatChecked(prev => checked ? [...prev, value] : prev.filter(id => id !== value));
  };
  const handleBrand = (e) => {
    const { checked, value } = e.target;
    setBrandChecked(prev => checked ? [...prev, value] : prev.filter(id => id !== value));
  };

  // Load filters from URL
  useEffect(() => {
    const catParam = searchParams.get('category');
    const brandParam = searchParams.get('brand');
    if (catParam) setCatChecked(catParam.split(','));
    if (brandParam) setBrandChecked(brandParam.split(','));
  }, []);

  // Fetch options on mount
  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  // Fetch products on filter change
  useEffect(() => {
    fetchProducts();
  }, [catChecked, brandChecked]);

  return (
    <Layout>
      <div className="container py-4">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Shop</li>
          </ol>
        </nav>

        <div className="row">
          {/* Sidebar Filters */}
          <div className="col-lg-3 mb-4">
            {/* Categories */}
            <div className="card shadow-sm mb-4 border-0">
              <div className="card-body">
                <h5 className="mb-3">Categories</h5>
                <ul className="list-unstyled">
                  {categories.map(cat => (
                    <li key={cat.id} className="mb-2">
                      <input
                        type="checkbox"
                        id={`cat-${cat.id}`}
                        value={cat.id}
                        checked={catChecked.includes(String(cat.id))}
                        onChange={handleCategory}
                      />
                      <label htmlFor={`cat-${cat.id}`} className="ps-2">{cat.name}</label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Brands */}
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="mb-3">Brands</h5>
                <ul className="list-unstyled">
                  {brands.map(brand => (
                    <li key={brand.id} className="mb-2">
                      <input
                        type="checkbox"
                        id={`brand-${brand.id}`}
                        value={brand.id}
                        checked={brandChecked.includes(String(brand.id))}
                        onChange={handleBrand}
                      />
                      <label htmlFor={`brand-${brand.id}`} className="ps-2">{brand.name}</label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="col-lg-9">
            {loading && <div className="text-center py-5">Loading...</div>}
            {error && <div className="text-center text-danger py-5">{error}</div>}
            {!loading && products.length === 0 && <div className="text-center py-5">No products found</div>}

            <div className="row g-4">
              {products.map(product => (
                <div key={product.id} className="col-lg-4 col-md-6">
                  <div className="card product-card border-0 shadow-sm overflow-hidden">
                    <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
                      <div className="position-relative">
                        <img
                          src={product.image_url}
                          alt={product.title}
                          className="w-100"
                          style={{ height: '250px', objectFit: 'cover' }}
                        />
                        <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
                          <button className="btn btn-primary">Quick View</button>
                        </div>
                      </div>
                      <div className="p-3 text-center">
                        <h6 className="product-title">{product.title}</h6>
                        <div className="product-price mt-2">
                          <span className="fw-bold">${product.price}</span>
                          {product.compare_price && (
                            <span className="text-muted text-decoration-line-through ms-2">${product.compare_price}</span>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inline CSS for hover effect */}
        <style jsx>{`
          .product-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.15);
          }
          .overlay {
            background: rgba(0,0,0,0.4);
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
            font-size: 1rem;
          }
          .product-price span {
            font-size: 0.95rem;
          }
        `}</style>
      </div>
    </Layout>
  );
};

export default Shop;
