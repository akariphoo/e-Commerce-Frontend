import React, { useEffect, useState, useRef, useMemo } from 'react'
import Layout from '../../common/Layout'
import { Link, useNavigate } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import { useForm } from 'react-hook-form'
import { adminToken, apiUrl } from '../../common/http'
import { toast } from 'react-toastify'
import JoditEditor from 'jodit-react';

const Create = ({ placeholder }) => {

  const editor = useRef(null);
  const [content, setContent] = useState('');
  const [disable, setDisable] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [sizesChecked, setSizesChecked] = useState([]);

  const navigate = useNavigate();

  const config = useMemo(() => ({
    readonly: false, // all options from https://xdsoft.net/jodit/docs/,
    placeholder: placeholder || 'Start typings...'
  }),
    [placeholder]
  );

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors }
  } = useForm();

  const saveProduct = async (data) => {
    console.log(data);
    // return
    const formData = { ...data, 'description': content, 'gallery': gallery }
    setDisable(true);
    const res = await fetch(`${apiUrl}/store-product`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`,
      },
      body: JSON.stringify(formData)

    }).then(res => res.json())
      .then(result => {
        setDisable(false);

        if (result.status == 200) {
          toast.success(result.message);
          navigate('/admin/products')
        } else {
          if (result.errors) {
            Object.keys(result.errors).forEach((field) => {
              setError(field, { message: result.errors[field][0] });
            });
          }
        }
      })
  }

  const fetchCategories = async () => {
    const res = await fetch(`${apiUrl}/categories`, {
      method: 'GET',
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`,
      },
    }).then(res => res.json())
      .then(result => {
        setCategories(result.categories);
      })
  }

  const fetchBrands = async () => {
    const res = await fetch(`${apiUrl}/brands`, {
      method: 'GET',
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`,
      },
    }).then(res => res.json())
      .then(result => {
        setBrands(result.brands);
      })
  }

  const fetchSizes = async () => {
    const res = await fetch(`${apiUrl}/sizes`, {
      method: 'GET',
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`,
      },
    }).then(res => res.json())
      .then(result => {
        console.log("Size");
        setSizes(result.data);
      })
  }

  const handleFile = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("image", file);
    setDisable(true)

    const res = await fetch(`${apiUrl}/store-temp-image`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`,
      },
      body: formData
    }).then(res => res.json())
      .then(result => {
        gallery.push(result.data.id)
        setGallery(gallery)

        galleryImages.push(result.data.image_url)
        setGalleryImages(galleryImages)
        setDisable(false)
        e.target.value = ""
      })

  }

  const deleteImage = (image) => {
    const newGallery = galleryImages.filter(gallery => gallery != image)
    setGalleryImages(newGallery)
  }

  useEffect(() => {
    fetchCategories();
    fetchBrands();
    fetchSizes();
  }, [])

  return (
    <Layout>
      <div className='container'>
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className='h4 pb-0 mb-0'>Products / Create</h4>
            <Link to="/admin/products" className='btn btn-sm btn-primary'>Back</Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <form action="" onSubmit={handleSubmit(saveProduct)}>
              <div className="card shadow">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <label htmlFor="" className='form-label'>Name</label>
                    <input type="text"
                      {
                      ...register("title", {
                        required: "The title field is required."
                      })
                      }
                      className={`form-control ${errors.title && 'is-invalid'}`}
                      placeholder='Title' />
                    {
                      errors.title && <p className='invalid-feedback'>{errors.title.message}</p>
                    }
                  </div>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label htmlFor="" className='form-label'>Select a Category</label>
                      <select
                        {
                        ...register("category_id", {
                          required: "Please select a category."
                        })
                        }
                        className={`form-control ${errors.category_id && 'is-invalid'}`}>
                        <option value="">Select a Category</option>
                        {
                          categories && categories.map(category => {
                            return (
                              <option key={`category-${category.id}`} value={category.id}>{category.name}</option>
                            )
                          })
                        }
                      </select>
                      {
                        errors.category_id && <p className='invalid-feedback'>{errors.category_id.message}</p>
                      }
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="" className='form-label'>Select a Brand</label>
                      <select
                        {
                        ...register("brand_id", {
                          required: "Please select a Brand."
                        })
                        }
                        className={`form-control ${errors.brand_id && 'is-invalid'}`}>
                        <option value="">Select a Brand</option>
                        {
                          brands && brands.map(brand => {
                            return (
                              <option key={`brand-${brand.id}`} value={brand.id}>{brand.name}</option>
                            )
                          })
                        }
                      </select>
                      {
                        errors.brand_id && <p className='invalid-feedback'>{errors.brand_id.message}</p>
                      }
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className='form-label'>Short Description</label>
                    <textarea name=""
                      {
                      ...register("short_description", {
                        required: "The short_description field is required."
                      })
                      }
                      className={`form-control ${errors.short_description && 'is-invalid'}`}
                      placeholder='Short Description' rows={3}></textarea>
                    {
                      errors.short_description && <p className='invalid-feedback'>{errors.short_description.message}</p>
                    }
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className='for-label'>Description</label>
                    <JoditEditor
                      ref={editor}
                      value={content}
                      config={config}
                      tabIndex={1} // tabIndex of textarea
                      onBlur={newContent => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
                      onChange={newContent => { }}
                    />
                  </div>
                  <h3 className='py-3 border-bottom mb-3'>Pricing</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className='form-label'>Price</label>
                        <input type="text"
                          {
                          ...register("price", {
                            required: "The price field is required."
                          })
                          }
                          className={`form-control ${errors.title && 'is-invalid'}`}
                          placeholder='Price' />
                        {
                          errors.price && <p className='invalid-feedback'>{errors.price.message}</p>
                        }
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="" className='form-label'>Discounted Price</label>
                      <input type="text"
                        {
                        ...register("compare_price")
                        }
                        placeholder='Discounted Price' className='form-control' />                    </div>
                  </div>
                  <h3 className='py-3 border-bottom mb-3'>Inventory</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className='form-label'>Sku</label>
                        <input type="text"
                          {
                          ...register("sku", {
                            required: "The sku field is required."
                          })
                          }
                          className={`form-control ${errors.sku && 'is-invalid'}`}
                          placeholder='Sku' />
                        {
                          errors.sku && <p className='invalid-feedback'>{errors.sku.message}</p>
                        }
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="" className='form-label'>Barcode</label>
                      <input type="text"
                        {
                        ...register("barcode")
                        }
                        placeholder='Barcode' className='form-control' />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className='form-label'>Qty</label>
                        <input type="text"
                          {
                          ...register("qty")
                          }
                          placeholder='Qty' className='form-control' />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="" className='form-label'>Select a Status</label>
                      <select
                        {
                        ...register("status", {
                          required: "Please select a Status."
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

                  <div className="mb-3">
                    <label htmlFor="" className='form-label'>Featured</label>
                    <select
                      {
                      ...register("is_featured", {
                        required: "Please select a Featured."
                      })
                      }
                      className={`form-control ${errors.is_featured && 'is-invalid'}`}>
                      <option value="1">Yes</option>
                      <option value="0">No</option>
                    </select>
                    {
                      errors.is_featured && <p className='invalid-feedback'>{errors.is_featured.message}</p>
                    }
                  </div>

                  <h3 className="py-3 border-bottom mb-3">Sizes</h3>
                  <div className='mb-3'>
                    {
                      sizes && sizes.map(size => {
                        return (
                          <div className="form-check-inline ps-2" key={`psize-${size.id}`}>
                            <input
                              {...register("sizes")}
                              className="form-check-input"
                              type="checkbox"
                              value={size.id}
                              id={`size-${size.id}`} />
                            <label className="form-check-label ps-2" htmlFor={`size-${size.id}`}>
                              {size.name}
                            </label>
                          </div>
                        )
                      })
                    }
                  </div>


                  <div className="mb-3">
                    <label htmlFor="" className='form-label'>Image</label>
                    <input type="file" onChange={handleFile} name="" placeholder='Choose Image' className='form-control' />
                  </div>
                  <div className="mb-3">
                    <div className="row">
                      {
                        galleryImages && galleryImages.map((image, index) => {
                          return (
                            <div className='col-md-3' key={`image-${index}`}>
                              <div className="card shadow">
                                <img src={image} alt="" className='w-100' />
                                <button className='btn btn-danger' onClick={() => deleteImage(image)} >Delete</button>
                              </div>
                            </div>
                          )
                        })
                      }
                      <div className="col-md-3">

                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                disabled={disable}
                type='submit' className='btn btn-primary mt-3 mb-5'>Create</button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Create