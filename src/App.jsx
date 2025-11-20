import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/common/Home'
import Shop from './components/Shop'
import Product from './components/common/Product'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import Login from './components/admin/Login'
import { ToastContainer, toast } from 'react-toastify';
import Dashboard from './components/admin/Dashboard'
import { AdminRequireAuth } from './components/admin/AdminRequireAuth'
import { default as ShowCategories } from './components/admin/category/Show'
import { default as CreateCategories } from './components/admin/category/Create'
import { default as EditCategory } from './components/admin/category/Edit'
import { default as ShowBrands } from './components/admin/brand/Show'
import { default as CreateBrands } from './components/admin/brand/Create'
import { default as EditBrand } from './components/admin/brand/Edit'
import { default as ShowProducts } from './components/admin/product/Show'
import { default as CreateProducts } from './components/admin/product/Create'
import { default as EditProduct } from './components/admin/product/Edit'
import Register from './components/Register'
import { default as UserLogin } from './components/Login'
import Profile from './components/Profile'
import { UserRequireAuth } from './components/UserRequireAuth'
import Confirmation from './components/Confirmation'
import ShowOrders from './components/admin/orders/ShowOrder'
import OrderDetail from './components/admin/orders/OrderDetail'
import MyOrders from './components/front/MyOrders'
import MyOrderDetail from './components/front/MyOrderDetail'
import Shipping from './components/admin/shipping/Shipping'
import 'bootstrap-icons/font/bootstrap-icons.css';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/product' element={<Product />} />
          <Route path='/product/:id' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          {/* <Route path='/checkout' element={<Checkout />} /> */}
          <Route path='/account/register' element={<Register />} />
          <Route path='/account/login' element={<UserLogin />} />

          {/* User */}
          <Route path='/account' element={
            <UserRequireAuth>
              <Profile />
            </UserRequireAuth>
          } />

          <Route path='/account/orders' element={
            <UserRequireAuth>
              <MyOrders />
            </UserRequireAuth>
          } />

          <Route path='/account/orders/detail/:id' element={
            <UserRequireAuth>
              <MyOrderDetail />
            </UserRequireAuth>
          } />

          <Route path='/checkout' element={
            <UserRequireAuth>
              <Checkout />
            </UserRequireAuth>
          } />

          <Route path='/order/confirmation/:id' element={
            <UserRequireAuth>
              <Confirmation />
            </UserRequireAuth>
          } />

          {/* admin */}
          <Route path='/admin/login' element={<Login />} />
          <Route path='/admin/dashboard' element={
            <AdminRequireAuth>
              <Dashboard />
            </AdminRequireAuth>
          } />

          {/* categories */}
          <Route path='/admin/categories' element={
            <AdminRequireAuth>
              <ShowCategories />
            </AdminRequireAuth>
          } />
          <Route path='/admin/categories/create' element={
            <AdminRequireAuth>
              <CreateCategories />
            </AdminRequireAuth>
          } />
          <Route path='/admin/categories/edit/:id' element={
            <AdminRequireAuth>
              <EditCategory />
            </AdminRequireAuth>
          } />

          {/* brands */}
          <Route path='/admin/brands' element={
            <AdminRequireAuth>
              <ShowBrands />
            </AdminRequireAuth>
          } />
          <Route path='/admin/brands/create' element={
            <AdminRequireAuth>
              <CreateBrands />
            </AdminRequireAuth>
          } />
          <Route path='/admin/brands/edit/:id' element={
            <AdminRequireAuth>
              <EditBrand />
            </AdminRequireAuth>
          } />

          {/* products */}
          <Route path='/admin/products' element={
            <AdminRequireAuth>
              <ShowProducts />
            </AdminRequireAuth>
          } />
          <Route path='/admin/products/create' element={
            <AdminRequireAuth>
              <CreateProducts />
            </AdminRequireAuth>
          } />
          <Route path='/admin/products/edit/:id' element={
            <AdminRequireAuth>
              <EditProduct />
            </AdminRequireAuth>
          } />
          <Route path='/admin/orders' element={
            <AdminRequireAuth>
              <ShowOrders />
            </AdminRequireAuth>
          } />
          <Route path='/admin/orders/:id' element={
            <AdminRequireAuth>
              <OrderDetail />
            </AdminRequireAuth>
          } />
          <Route path='/admin/shipping' element={
            <AdminRequireAuth>
              <Shipping />
            </AdminRequireAuth>
          } />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App
