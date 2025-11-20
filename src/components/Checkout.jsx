import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from './context/Cart';
import { useForm } from 'react-hook-form';
import { apiUrl, userToken } from './common/http';
import { toast } from 'react-toastify';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const { cartData, grandTotal, subTotal, shipping } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePaymentMethod = (e) => {
    setPaymentMethod(e.target.value);
  };

  const { register, handleSubmit, formState: { errors } } = useForm();

  const processOrder = (data) => {
    if (paymentMethod === 'cod') {
      saveOrder(data, 'not paid');
    } else {
      toast.info('Stripe payment not implemented yet.');
    }
  };

  const saveOrder = (formData, paymentStatus) => {
    const newFormData = {
      ...formData,
      grand_total: grandTotal(),
      sub_total: subTotal(),
      shipping: shipping(),
      discount: 0,
      payment_status: paymentStatus,
      status: 'pending',
      cart: cartData
    };

    fetch(`${apiUrl}/save-order`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${userToken()}`,
      },
      body: JSON.stringify(newFormData)
    })
      .then(res => res.json())
      .then(result => {
        if (result.status === 200) {
          localStorage.removeItem('cart');
          navigate(`/order/confirmation/${result.id}`);
        } else {
          toast.error(result.message);
        }
      });
  };

  return (
    <div className="container py-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/cart">Cart</Link></li>
          <li className="breadcrumb-item active" aria-current="page">Checkout</li>
        </ol>
      </nav>

      <form onSubmit={handleSubmit(processOrder)}>
        <div className="row">
          {/* Billing Details */}
          <div className="col-lg-7 mb-4">
            <h4 className="border-bottom pb-3 mb-4">Billing Details</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="Name"
                  className={`form-control ${errors.name && 'is-invalid'}`}
                  {...register('name', { required: "Name is required" })}
                />
                {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  placeholder="Email"
                  className={`form-control ${errors.email && 'is-invalid'}`}
                  {...register('email', { required: "Email is required" })}
                />
                {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
              </div>
              <div className="col-12">
                <textarea
                  placeholder="Address"
                  rows={3}
                  className={`form-control ${errors.address && 'is-invalid'}`}
                  {...register('address', { required: "Address is required" })}
                />
                {errors.address && <div className="invalid-feedback">{errors.address.message}</div>}
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="City"
                  className={`form-control ${errors.city && 'is-invalid'}`}
                  {...register('city', { required: "City is required" })}
                />
                {errors.city && <div className="invalid-feedback">{errors.city.message}</div>}
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="State"
                  className={`form-control ${errors.state && 'is-invalid'}`}
                  {...register('state', { required: "State is required" })}
                />
                {errors.state && <div className="invalid-feedback">{errors.state.message}</div>}
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="Zip"
                  className={`form-control ${errors.zip && 'is-invalid'}`}
                  {...register('zip', { required: "Zip is required" })}
                />
                {errors.zip && <div className="invalid-feedback">{errors.zip.message}</div>}
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="Mobile"
                  className={`form-control ${errors.mobile && 'is-invalid'}`}
                  {...register('mobile', { required: "Mobile is required" })}
                />
                {errors.mobile && <div className="invalid-feedback">{errors.mobile.message}</div>}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-5">
            <h4 className="border-bottom pb-3 mb-4">Order Summary</h4>
            <div className="mb-4">
              <table className="table">
                <tbody>
                  {cartData.map(item => (
                    <tr key={item.id}>
                      <td width={80}>
                        <img src={item.image_url} className="img-fluid" alt={item.title} />
                      </td>
                      <td>
                        {item.title}
                        {item.size && <span className="badge bg-secondary ms-2">{item.size}</span>}
                        <div className="text-muted">Qty: {item.qty}</div>
                      </td>
                      <td className="text-end">${item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="border-top pt-3">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>${subTotal()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span>${shipping()}</span>
                </div>
                <div className="d-flex justify-content-between fw-bold mb-3">
                  <span>Grand Total</span>
                  <span>${grandTotal()}</span>
                </div>
              </div>

              <h5 className="mb-3">Payment Method</h5>
              <div className="d-flex mb-3">
                <div className="form-check me-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    id="cod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={handlePaymentMethod}
                  />
                  <label className="form-check-label" htmlFor="cod">Cash on Delivery</label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    id="stripe"
                    value="stripe"
                    checked={paymentMethod === 'stripe'}
                    onChange={handlePaymentMethod}
                  />
                  <label className="form-check-label" htmlFor="stripe">Stripe</label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100">Place Order</button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
