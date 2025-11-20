import React, { useContext, useState } from 'react';
import Layout from './common/Layout';
import { Link } from 'react-router-dom';
import { CartContext } from './context/Cart';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cartData, grandTotal, shipping, subTotal, updateCartItem, deleteCartItem } = useContext(CartContext);
  const [qty, setQty] = useState({});

  const handleQty = (e, itemId) => {
    const newQty = parseInt(e.target.value) || 1;
    setQty(prev => ({ ...prev, [itemId]: newQty }));
    updateCartItem(itemId, newQty);
  };

  const handleDelete = (itemId) => {
    deleteCartItem(itemId);
    toast.success('Item removed from cart');
  };

  return (
    <Layout>
      <div className="container py-5">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item active">Cart</li>
          </ol>
        </nav>

        {cartData.length === 0 ? (
          <div className="text-center py-5">
            <h4>Your Cart is Empty!</h4>
            <Link to="/shop" className="btn btn-primary mt-3">Continue Shopping</Link>
          </div>
        ) : (
          <div className="row">
            {/* Cart Items */}
            <div className="col-lg-8">
              {cartData.map(item => (
                <div key={item.id} className="card mb-3 shadow-sm">
                  <div className="row g-0 align-items-center">
                    <div className="col-4 col-md-3">
                      <img src={item.image_url} className="img-fluid rounded-start" alt={item.title} />
                    </div>
                    <div className="col-8 col-md-6">
                      <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>
                        {item.size && <span className="badge bg-secondary me-2">{item.size}</span>}
                        <p className="mt-2 mb-0 fw-bold">${item.price}</p>
                        <div className="mt-2">
                          <input
                            type="number"
                            min="1"
                            max="99"
                            value={qty[item.id] || item.qty}
                            onChange={(e) => handleQty(e, item.id)}
                            className="form-control w-50"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-3 text-end px-3">
                      <button className="btn btn-outline-danger mt-2" onClick={() => handleDelete(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="col-lg-4">
              <div className="card shadow-sm p-3">
                <h5 className="mb-3">Cart Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>${subTotal()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span>${shipping()}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold mb-3">
                  <span>Grand Total</span>
                  <span>${grandTotal()}</span>
                </div>
                <Link to="/checkout" className="btn btn-primary w-100">Proceed To Checkout</Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .card input { height: 38px; }
        @media(max-width: 768px){
          .col-lg-8, .col-lg-4 { flex: 0 0 100%; max-width: 100%; margin-bottom: 20px; }
        }
      `}</style>
    </Layout>
  );
};

export default Cart;
