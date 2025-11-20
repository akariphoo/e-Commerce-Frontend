import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import { Link } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import { adminToken, apiUrl } from '../../common/http'
import Loader from '../../common/Loader'
import Nostate from '../../common/Nostate'
import { toast } from 'react-toastify'

const ShowOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loader, setLoader] = useState(false);

    const fetchOrders = async () => {
        setLoader(true);
        const res = fetch(`${apiUrl}/orders`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${adminToken()}`
            }
        }).then(res => res.json())
            .then(result => {
                setLoader(false)

                if (result.status == 200) {
                    setOrders(result.data);
                } else {
                    console.log("Something went wrong!");
                }
            })
    }

    useEffect(() => {
        fetchOrders();
    }, [])

    const deleteCategory = async (id) => {
        if (confirm("Are you sure you want to delete!")) {
            const res = fetch(`${apiUrl}/delete-category/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${adminToken()}`
                }
            }).then(res => res.json())
                .then(result => {
                    if (result.status == 200) {
                        const newCategories = categories.filter(category => category.id != id);
                        setCatgories(newCategories);
                        toast.success(result.message);
                    } else {
                        console.log("Something went wrong!");
                    }
                })
        }
    }

    return (
        <Layout>
            <div className='container'>
                <div className="row">
                    <div className="d-flex justify-content-between mt-5 pb-3">
                        <h4 className='h4 pb-0 mb-0'>Orders</h4>
                    </div>
                    <div className="col-md-3">
                        <Sidebar />
                    </div>
                    <div className="col-md-9">
                        <div className="card shadow">
                            <div className="card-body p-4">
                                {
                                    loader == true && <Loader />
                                }
                                {
                                    loader == false && orders.length === 0 && <Nostate text='Orders Not Found!' />
                                }
                                {
                                    orders &&
                                    <table className='table table-hover'>
                                        <thead>
                                            <tr>
                                                <th width="50">ID</th>
                                                <th>Customer</th>
                                                <th>Email</th>
                                                <th>Amount</th>
                                                <th>Date</th>
                                                <th>Payment</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                orders && orders.map((order, index) => {
                                                    return (
                                                        <tr key={order.id}>
                                                            <td><Link to={`/admin/orders/${order.id}`}>{index+1}</Link></td>
                                                            <td>{order.name}</td>
                                                            <td>{order.email}</td>
                                                            <td>{order.grand_total}</td>
                                                            <td>{order.created_at}</td>
                                                            <td>
                                                                {
                                                                    order.payment_status == "paid" ?
                                                                        <span className='badge text-bg-success'>Paid</span> :
                                                                        <span className='badge text-bg-danger'>Not Paid</span>
                                                                }

                                                            </td>
                                                            <td>
                                                                {
                                                                    order.status == 'pending' && <span className='badge bg-warning'>Pending</span>
                                                                }
                                                                {
                                                                    order.status == 'shipped' && <span className='badge bg-warning'>Shipped</span>
                                                                }
                                                                {
                                                                    order.status == 'delivered' && <span className='badge bg-success'>Delivered</span>
                                                                }
                                                                {
                                                                    order.status == 'cancelled' && <span className='badge bg-danger'>Cancelled</span>
                                                                }
                                                            </td>
                                                        </tr>
                                                    )
                                                })
                                            }

                                        </tbody>
                                    </table>
                                }

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default ShowOrders