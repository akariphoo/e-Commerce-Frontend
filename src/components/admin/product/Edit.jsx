import React, { useEffect, useState, useRef, useMemo } from 'react'
import Layout from '../../common/Layout'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import { useForm } from 'react-hook-form'
import { adminToken, apiUrl } from '../../common/http'
import { toast } from 'react-toastify'
import JoditEditor from 'jodit-react';

const Edit = ({ placeholder }) => {

  const editor = useRef(null);
  const [content, setContent] = useState('');
  const [disable, setDisable] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [sizesChecked, setSizesChecked] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();
  const param = useParams();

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
    reset,
    setError,
    formState: { errors }
  } = useForm();


  const updateProduct = async (data) => {
    const formData = { ...data, 'description': content }
    setDisable(true);
    const res = await fetch(`${apiUrl}/update-product/${param.id}`, {
      method: 'PUT',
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
    formData.append("product_id", param.id)
    setDisable(true)

    const res = await fetch(`${apiUrl}/store-product-image`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`,
      },
      body: formData
    }).then(res => res.json())
      .then(result => {
        // gallery.push(result.data.id)
        // setGallery(gallery)

        // galleryImages.push(result.data.image_url)
        // setGalleryImages(galleryImages)
        if (result.status == 200) {
          productImages.push(result.data)
          setProductImages(productImages)
        } else {
          toast.error(result.errors.image[0])
        }
        setDisable(false)
        e.target.value = ""
      })

  }

  const changeImage = async (image) => {
    const res = await fetch(`${apiUrl}/change-default-image?product_id=${param.id}&image=${image}`, {
      method: 'GET',
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`,
      },
    }).then(res => res.json())
      .then(result => {
        if (result.status == 200) {
          toast.success(result.message)
        } else {
          console.log("Something went wrong!");
        }
      })
  }


  const deleteImage = async (id) => {
    if (confirm("Are you sure you want to delete image")) {
      const res = await fetch(`${apiUrl}/delete-product-image/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${adminToken()}`,
        },
      }).then(res => res.json())
        .then(result => {
          if (result.status == 200) {
            const newProductImages = productImages.filter(productImage => productImage.id != id)
            setProductImages(newProductImages)
            toast.success(result.message)
          } else {
            toast.error(result.message)
          }
        })
    }
  }


  // Fetch product data separately
  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`${apiUrl}/show-product/${param.id}`, {
        method: 'GET',
        headers: {
          'Content-type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${adminToken()}`,
        },
      });
      const result = await res.json();

      if (result.status === 200) {
        setProductImages(result.product.product_images);
        setSizesChecked(result.productSizes)
        // setContent(result.product.description); // Set Jodit editor content

        reset({
          title: result.product.title,
          category_id: result.product.category_id, // Ensure string value
          brand_id: result.product.brand_id, // Ensure string value
          sku: result.product.sku,
          barcode: result.product.barcode,
          qty: result.product.qty,
          short_description: result.product.short_description,
          price: result.product.price,
          compare_price: result.product.compare_price,
          status: result.product.status, // Ensure string value
          is_featured: result.product.is_featured
        });
      } else {
        console.log("Something went wrong!");
      }
    };

    fetchProduct();
    fetchCategories();
    fetchBrands();
    fetchSizes();
  }, [param.id, reset]);

  return (
    <Layout>
      <div className='container'>
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className='h4 pb-0 mb-0'>Products / Edit</h4>
            <Link to="/admin/products" className='btn btn-sm btn-primary'>Back</Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <form action="" onSubmit={handleSubmit(updateProduct)}>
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
                          className={`form-control ${errors.price && 'is-invalid'}`}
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
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                    {
                      errors.is_featured && <p className='invalid-feedback'>{errors.is_featured.message}</p>
                    }
                  </div>

                  <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Sizes</label>
                    {
                      sizes && sizes.map(size => {
                        return (
                          <div className="form-check-inline ps-2" key={`psize-${size.id}`}>
                            <input
                              {
                              ...register("sizes")
                              }
                              checked={sizesChecked.includes(size.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSizesChecked([...sizesChecked, size.id])
                                } else {
                                  setSizesChecked(sizesChecked.filter(sid => sid != size.id))
                                }
                              }}
                              className="form-check-input" type="checkbox" value={size.id} id={`size-${size.id}`} />
                            <label className="form-check-label ps-2" htmlFor={`size-${size.id}`}>
                              {size.name}
                            </label>
                          </div>
                        )
                      })
                    }

                  </div>

                  <h3 className='py-3 border-bottom mb-3'>Gallery</h3>
                  <div className="mb-3">
                    <label htmlFor="" className='form-label'>Image</label>
                    <input type="file" onChange={handleFile} name="" placeholder='Choose Image' className='form-control' />
                  </div>
                  <div className="mb-3">
                    <div className="row">
                      {
                        productImages && productImages.map((productImage, index) => {
                          return (
                            <div className='col-md-3' key={`image-${index}`}>
                              <div className="card shadow">
                                <img src={productImage.image_url} alt="" className='w-100' />
                                <button type='button' className='btn btn-danger mt-1 w-100' onClick={() => deleteImage(productImage.id)} >Delete</button>
                                <button type='button' className='btn btn-secondary mt-1 w-100' onClick={() => changeImage(productImage.image)} >Set as Default</button>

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
                type='submit' className='btn btn-primary mt-3 mb-5'>Update</button>
            </form>

          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Edit