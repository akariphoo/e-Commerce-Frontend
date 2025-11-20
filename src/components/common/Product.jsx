import React, { useContext, useEffect, useState } from 'react';
import Layout from './Layout';
import { Link, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { Rating } from 'react-simple-star-rating';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { apiUrl } from './http';
import { CartContext } from '../context/Cart';
import { toast } from 'react-toastify';

const Product = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [product, setProduct] = useState({});
  const [images, setImages] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [sizeSelected, setSizeSelected] = useState(null);
  const params = useParams();
  const { addToCart } = useContext(CartContext);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`${apiUrl}/get-product/${params.id}`);
      const result = await res.json();
      if (result.status === 200) {
        setProduct(result.data);
        setImages(result.data.product_images || []);
        setSizes(result.data.product_sizes || []);
      } else {
        toast.error("Failed to load product");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  const handleAddToCart = () => {
    if (sizes.length > 0 && !sizeSelected) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product, sizeSelected);
    toast.success("Product added to cart");
  };

  useEffect(() => { fetchProduct(); }, []);

  return (
    <Layout>
      <div className="container py-5">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/shop">Shop</Link></li>
            <li className="breadcrumb-item active">{product.title}</li>
          </ol>
        </nav>

        <div className="row g-5">
          {/* Left Column: Images */}
          <div className="col-lg-6 d-flex">
            <div className="me-3">
              {/* Thumbnails */}
              {/* <Swiper
                direction="vertical"
                spaceBetween={10}
                slidesPerView={5}
                onSwiper={setThumbsSwiper}
                className="thumb-swiper"
                style={{ width: '80px' }}
              >
                {images.map(img => (
                  <SwiperSlide key={img.id}>
                    <img src={img.image_url} alt="" className="img-fluid rounded cursor-pointer" />
                  </SwiperSlide>
                ))}
              </Swiper> */}
            </div>
            <div className="flex-fill">
              {/* Main Image */}
              <Swiper
                thumbs={{ swiper: thumbsSwiper }}
                navigation
                modules={[Thumbs, Navigation]}
                className="main-swiper"
              >
                {images.map(img => (
                  <SwiperSlide key={`main-${img.id}`}>
                    <img src={img.image_url} alt="" className="img-fluid rounded w-100" style={{ maxHeight: '500px', objectFit: 'cover' }} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Right Column: Info */}
          <div className="col-lg-6">
            <h1 className="fw-bold">{product.title}</h1>
            <div className="d-flex align-items-center mb-3">
              <Rating size={20} readonly initialValue={4.3} />
              <span className="ms-2 text-muted">(10 Reviews)</span>
            </div>
            <div className="mb-3">
              <span className="h4 fw-bold">${product.price}</span>
              {product.compare_price && <span className="ms-2 text-decoration-line-through text-muted">${product.compare_price}</span>}
            </div>
            <p>{product.short_description}</p>

            {sizes.length > 0 && (
              <div className="mb-3">
                <strong>Select Size:</strong>
                <div className="d-flex flex-wrap gap-2 mt-2">
                  {sizes.map(size => (
                    <button
                      key={size.id}
                      onClick={() => setSizeSelected(size.size.name)}
                      className={`btn btn-sm ${sizeSelected === size.size.name ? 'btn-primary' : 'btn-outline-secondary'}`}
                    >
                      {size.size.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button onClick={handleAddToCart} className="btn btn-primary text-uppercase mt-3 mb-3">Add to Cart</button>
            <div><strong>SKU:</strong> {product.sku}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="row mt-5">
          <div className="col-12">
            <Tabs defaultActiveKey="description" className="mb-3">
              <Tab eventKey="description" title="Description">
                <div dangerouslySetInnerHTML={{ __html: product.description }}></div>
              </Tab>
              <Tab eventKey="reviews" title="Reviews">
                <div className="p-3 border rounded">Reviews section (custom component here)</div>
              </Tab>
              <Tab eventKey="additional" title="Additional Info">
                <div className="p-3 border rounded">Additional product info here</div>
              </Tab>
            </Tabs>
          </div>
        </div>

        <style jsx>{`
          .thumb-swiper img { border: 1px solid #ddd; border-radius: 5px; }
          .main-swiper img { border-radius: 10px; }
          .cursor-pointer { cursor: pointer; }
          .btn-outline-secondary:hover { border-color: #0d6efd; color: #0d6efd; }
        `}</style>
      </div>
    </Layout>
  );
};

export default Product;
