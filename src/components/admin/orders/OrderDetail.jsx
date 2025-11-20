import React, { useEffect, useState } from 'react';
import Layout from '../../common/Layout';
import Sidebar from '../../common/Sidebar';
import { Link, useParams } from 'react-router-dom';
import { adminToken, apiUrl } from '../../common/http';
import Loader from '../../common/Loader';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const OrderDetail = () => {
    const [order, setOrder] = useState(null);
    const [items, setItems] = useState([]);
    const [loader, setLoader] = useState(false);
    const params = useParams();

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const fetchOrderDetails = async () => {
        setLoader(true);
        try {
            const res = await fetch(`${apiUrl}/detail-order/${params.id}`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${adminToken()}`
                }
            });

            const result = await res.json();
            if (result.status === 200) {
                setOrder(result.data);
                setItems(result.data.items);
                reset({
                    status: result.data.status,
                    payment_status: result.data.payment_status,
                });
            }
        } finally {
            setLoader(false);
        }
    };

    const updateOrder = async (data) => {
        setLoader(true);
        try {
            const res = await fetch(`${apiUrl}/update-order/${params.id}`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${adminToken()}`
                },
                body: JSON.stringify(data)
            });

            const result = await res.json();
            if (result.status === 200) {
                setOrder(result.data);
                reset({
                    status: result.data.status,
                    payment_status: result.data.payment_status,
                });
                toast.success(result.message);
            }
        } finally {
            setLoader(false);
        }
    };

    useEffect(() => {
        fetchOrderDetails();
    }, []);

    const statusBadge = {
        pending: "bg-warning",
        shipped: "bg-primary",
        delivered: "bg-success",
        cancelled: "bg-danger"
    };

    return (
        <Layout>
            <div className="container py-4">

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="mb-0">Order Detail</h4>
                    <Link to="/orders" className="btn btn-secondary">Back to Orders</Link>
                </div>

                <div className="row gy-4">

                    {/* Sidebar */}
                    <div className="col-md-3">
                        <Sidebar />
                    </div>

                    {/* Order Detail Card */}
                    <div className="col-md-6">
                        <div className="card shadow-sm">
                            <div className="card-body p-4">
                                {loader ? <Loader /> : order ? (
                                    <>
                                        {/* Order Summary */}
                                        <div className="d-flex justify-content-between border-bottom pb-3 mb-3">
                                            <div>
                                                <h5 className="mb-1">Order #{order.id}</h5>
                                                <span className={`badge ${statusBadge[order.status]}`}>
                                                    {order.status.toUpperCase()}
                                                </span>
                                            </div>
                                            <div className="text-end">
                                                <small className="text-secondary">Order Date</small>
                                                <h6 className="mb-0">{order.created_at}</h6>
                                            </div>
                                        </div>

                                        {/* Customer + Payment */}
                                        <div className="row mb-4">
                                            <div className="col-md-6">
                                                <h6>Customer</h6>
                                                <div className="small">
                                                    <strong>{order.name}</strong>
                                                    <div>{order.email}</div>
                                                    <div>{order.mobile}</div>
                                                    <div>{order.address}, {order.city}, {order.state}</div>
                                                </div>
                                            </div>

                                            <div className="col-md-6">
                                                <h6>Payment Status</h6>
                                                <span className={`badge ${order.payment_status === "paid" ? "bg-success" : "bg-danger"}`}>
                                                    {order.payment_status.toUpperCase()}
                                                </span>

                                                <div className="mt-3">
                                                    <h6>Payment Method</h6>
                                                    <p className="mb-0">{order.payment_method || "COD"}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Items */}
                                        <h5 className="border-bottom pb-2 mb-3">Items</h5>

                                        {items.length > 0 ? items.map((item, i) => (
                                            <div key={i} className="d-flex justify-content-between border-bottom pb-3 mb-3">
                                                <div className="d-flex">
                                                    <img src={item.product.image_url}
                                                        width="70"
                                                        className="rounded me-3"
                                                        alt={item.name} />

                                                    <div>
                                                        <div className="fw-semibold">{item.name}</div>
                                                        {item.size && <button className="btn btn-sm btn-outline-dark mt-2">{item.size}</button>}
                                                    </div>
                                                </div>

                                                <div className="text-end">
                                                    <div>Qty: {item.qty}</div>
                                                    <div className="fw-semibold">${item.price}</div>
                                                </div>
                                            </div>
                                        )) : <p>No items found.</p>}

                                        {/* Totals */}
                                        <div className="border-top pt-3 mt-3">
                                            <div className="d-flex justify-content-between mb-2">
                                                <div>Subtotal</div><strong>${order.sub_total}</strong>
                                            </div>
                                            <div className="d-flex justify-content-between mb-2">
                                                <div>Shipping</div><strong>${order.shipping}</strong>
                                            </div>
                                            <div className="d-flex justify-content-between border-top pt-2 mt-2">
                                                <h5 className="mb-0">Grand Total</h5>
                                                <h5 className="mb-0">${order.grand_total}</h5>
                                            </div>
                                        </div>
                                    </>
                                ) : <p>No order data found.</p>}
                            </div>
                        </div>
                    </div>

                    {/* Update Panel */}
                    <div className="col-md-3">
                        <div className="card shadow-sm">
                            <div className="card-body p-4">
                                <h5 className="mb-3">Update Order</h5>

                                <form onSubmit={handleSubmit(updateOrder)}>

                                    <label>Status</label>
                                    <select {...register('status', { required: true })} className="form-select mb-3">
                                        <option value="pending">Pending</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>

                                    <label>Payment Status</label>
                                    <select {...register('payment_status', { required: true })} className="form-select mb-4">
                                        <option value="paid">Paid</option>
                                        <option value="not paid">Not Paid</option>
                                    </select>

                                    <button type="submit" className="btn btn-primary w-100">Update Order</button>
                                </form>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
};

export default OrderDetail;
