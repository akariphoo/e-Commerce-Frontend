import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import Layout from '../../common/Layout'
import { useForm } from 'react-hook-form'
import { adminToken, apiUrl } from '../../common/http'
import { toast } from 'react-toastify'

const Edit = () => {
    const [disable, setDisable] = useState(false);
    const [category, setCategory] = useState(false);
    const navigate = useNavigate();
    const params = useParams();

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: async () => {
            setDisable(true);
            const res = fetch(`${apiUrl}/show-category/${params.id}`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${adminToken()}`,
                },
                body: JSON.stringify()

            }).then(res => res.json())
                .then(result => {
                    if (result.status == 200) {
                        setCategory(result.data)
                        reset({
                            name: result.data.name,
                            status: result.data.status
                        })
                    } else {
                        console.log("Something went wrong!");
                    }
                })
        }
    });

    const saveCategory = async (data) => {
        // setDisable(true);
        const res = fetch(`${apiUrl}/update-category/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${adminToken()}`,
            },
            body: JSON.stringify(data)

        }).then(res => res.json(data))
            .then(result => {
                setDisable(false);

                if (result.status == 200) {
                    toast.success(result.message);
                    navigate('/admin/categories')
                } else {
                    console.log("Something went wrong!");
                }
            })
    }
    return (
        <Layout>
            <div className='container'>
                <div className="row">
                    <div className="d-flex justify-content-between mt-5 pb-3">
                        <h4 className='h4 pb-0 mb-0'>Categories / Edit</h4>
                        <Link to="/admin/categories" className='btn btn-sm btn-primary'>Back</Link>
                    </div>
                    <div className="col-md-3">
                        <Sidebar />
                    </div>
                    <div className="col-md-9">
                        <form onSubmit={handleSubmit(saveCategory)}>
                            <div className="card shadow">
                                <div className="card-body p-4">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Name</label>
                                        <input type="text"
                                            {
                                            ...register("name", {
                                                required: "The name field is required."
                                            })
                                            }
                                            className={`form-control ${errors.name && 'is-invalid'}`}
                                            placeholder='Name' />
                                        {
                                            errors.name && <p className='invalid-feedback'>{errors.name.message}</p>
                                        }
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Status</label>
                                        <select
                                            {
                                            ...register("status", {
                                                required: "Please select a status."
                                            })
                                            }
                                            className={`form-control ${errors.status && 'is-invalid'}`}>
                                            <option value="">Select a Status</option>
                                            <option value="1">Active</option>
                                            <option value="0">Block</option>
                                        </select>
                                        {
                                            errors.status && <p className='invalid-feedback'>{errors.status.message}</p>
                                        }
                                    </div>
                                </div>
                            </div>
                            <button 
                                type='submit' className='btn btn-sm btn-primary mt-3'>Update</button>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default Edit