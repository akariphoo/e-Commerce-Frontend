import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from './common/Layout'
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { apiUrl } from './common/http';

const Register = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm();

    let navigate = useNavigate();

    const onSubmit = async (data) => {
        const res = await fetch(`${apiUrl}/register`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(data)
        }).then(res => res.json())
            .then(result => {
                if (result.status == 200) {
                    toast.success(result.message)
                    navigate('/account/login');
                } else {
                    Object.keys(result.errors).forEach((field) => {
                        setError(field, { message: result.errors[field][0] });
                    });
                }
            })
    }


    return (
        <Layout>
            <div className="container d-flex justify-content-center py-5">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="card shadow border-0 login">
                        <div className="card-body p-4">
                            <h3 className='pb-3'>Register</h3>
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Name</label>
                                <input
                                    {
                                    ...register('name', {
                                        required: "The name field is required",
                                    })
                                    }
                                    type="text"
                                    className={`form-control ${errors.name && 'is-invalid'}`}
                                    placeholder='Name' />
                                {
                                    errors.name && <p className='invalid-feedback'>{errors.name.message}</p>
                                }
                            </div>
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Email</label>
                                <input
                                    {
                                    ...register('email', {
                                        required: "The email field is required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address"
                                        }
                                    })
                                    }
                                    type="text"
                                    className={`form-control ${errors.email && 'is-invalid'}`}
                                    placeholder='Email' />
                                {
                                    errors.email && <p className='invalid-feedback'>{errors.email.message}</p>
                                }
                            </div>
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Password</label>
                                <input type="password"
                                    {
                                    ...register("password", {
                                        required: "The password field is required."
                                    })
                                    }
                                    className={`form-control ${errors.password && 'is-invalid'}`}
                                    placeholder='Password' />
                                {
                                    errors.password && <p className='invalid-feedback'>{errors.password.message}</p>
                                }
                            </div>

                            <button className='btn btn-secondary w-100'>Register</button>
                            <div className='d-flex justify-content-center pt-4 pb-2'>
                                Already have an account? &nbsp; <Link to={`/account/login`}>Login</Link>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </Layout>
    )
}

export default Register