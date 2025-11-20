import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';
import { adminToken, apiUrl, userToken } from '../common/http';
import UserSidebar from '../common/UserSidebar';
import Loader from '../common/Loader';
import Layout from '../common/Layout';

const MyOrderDetail = () => {
  const [order, setOrder] = useState(null);
    const [items, setItems] = useState([]);
    const [loader, setLoader] = useState(false);
    const params = useParams();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm();

    const fetchOrderDetails = async () => {
        setLoader(true);
        try {
            const res = await fetch(`${apiUrl}/get-order-details/${params.id}`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${userToken()}`
                }
            });

            const result = await res.json();
            if (result.status === 200) {
                setOrder(result.data)
                setItems(result.data.items)
            } else {
                console.log("Something went wrong!");
            }
        } catch (err) {
            console.error("Fetch failed:", err);
        } finally {
            setLoader(false);
        }
    };

    useEffect(() => {
        fetchOrderDetails();
    }, []);
    console.log(order)
    return (
        <Layout>
            <div className="container">
                <div className="row">
                    <div className="d-flex justify-content-between mt-5 pb-3">
                        <h4 className='h4 pb-0 mb-0'>Orders</h4>
                        <Link to="/orders" className="btn btn-primary">Back</Link>
                    </div>
                    <div className="col-md-3">
                        <UserSidebar />
                    </div>
                    <div className="col-md-6">
                        <div className="card shadow">
                            <div className="card-body p-4">
                                {loader ? <Loader />
                                    : order ? (
                                        <>
                                            <div className="row mb-4">
                                                <div className="col-md-4">
                                                    <h4>Order ID: #{order.id}</h4>
                                                    {order.status === 'pending' && <span className='badge bg-warning'>Pending</span>}
                                                    {order.status === 'shipped' && <span className='badge bg-primary'>Shipped</span>}
                                                    {order.status === 'delivered' && <span className='badge bg-success'>Delivered</span>}
                                                    {order.status === 'cancelled' && <span className='badge bg-danger'>Cancelled</span>}
                                                </div>
                                                <div className="col-md-4">
                                                    <div className="text-secondary">Date</div>
                                                    <h4 className='pt-2'>{order.created_at}</h4>
                                                </div>
                                                <div className="col-md-4">
                                                    <div className="text-secondary">Payment Status</div>
                                                    {order.payment_status === "paid"
                                                        ? <span className='badge text-bg-success'>Paid</span>
                                                        : <span className='badge text-bg-danger'>Not Paid</span>}
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-md-4">
                                                    <div className='py-5'>
                                                        <strong>{order.name}</strong>
                                                        <div>{order.email}</div>
                                                        <div>{order.mobile}</div>
                                                        <div>{order.address}, {order.city}, {order.state}</div>
                                                    </div>
                                                </div>
                                                <div className="col-md-4">
                                                    <div className="text-secondary py-5">Payment Method</div>
                                                    <p>{order.payment_method || 'COD'}</p>
                                                </div>
                                            </div>

                                            <div className="row pt-5">
                                                <h3 className="pb-2"><strong>Items</strong></h3>
                                                <div className="row justify-content-end">
                                                    <div className="col-lg-12">
                                                        {items && items.length > 0 ? (
                                                            items.map((item, index) => (
                                                                <div key={index} className="d-flex justify-content-between border-bottom pb-2 mb-2">
                                                                    <div className="d-flex">
                                                                        {
                                                                            item.product.image &&
                                                                            <img
                                                                                width="70"
                                                                                className="me-3"
                                                                                src={`${item.product.image_url}`}
                                                                                alt={item.name}
                                                                            />
                                                                        }

                                                                        <div className="d-flex flex-column">
                                                                            <div className="mb-2">
                                                                                <span>{item.name}</span>
                                                                            </div>
                                                                            <div>
                                                                                <button className="btn btn-size">{item.size}</button>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="d-flex">
                                                                        <div>X {item.qty}</div>
                                                                        <div className="ps-3">${item.price}</div>
                                                                    </div>
                                                                </div>
                                                            ))
                                                        ) : (
                                                            <p>No items found.</p>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="row justify-content-end">
                                                    <div className="col-lg-12">
                                                        <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
                                                            <div>Subtotal</div>
                                                            <div>${order.sub_total}</div>
                                                        </div>
                                                        <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
                                                            <div>Shipping</div>
                                                            <div>${order.shipping}</div>
                                                        </div>
                                                        <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
                                                            <div><strong>Grand Total</strong></div>
                                                            <div>${order.grand_total}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <p>No order data found.</p>
                                    )}
                            </div>
                        </div>

                    </div>
                    <div className="col-md-3">
                        <div className="card shadow">
                            <div className="card-body p-4">
                                <form>
                                    <div className="mb-3">
                                        <label htmlFor="status">Status</label>
                                        <select
                                            {
                                            ...register('status', { required: true })
                                            }
                                            id="status" name='status' className='form-select'>
                                            <option value="pending">Pending</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="payment_status">Payment Status</label>
                                        <select
                                            {
                                            ...register('payment_status', { required: true })
                                            }
                                            id="payment_status" name='payment_status' className='form-select'>
                                            <option value="paid">Paid</option>
                                            <option value="not paid">Not Paid</option>
                                        </select>
                                    </div>
                                    <button type='submit' className='btn btn-primary'>Update</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default MyOrderDetail