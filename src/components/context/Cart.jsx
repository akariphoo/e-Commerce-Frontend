import { createContext, useEffect, useState } from "react";
import { get } from "react-hook-form";
import { apiUrl, userToken } from "../common/http";

export const CartContext = createContext();
export const CartProvider = ({ children }) => {
    const [cartData, setCartData] = useState(JSON.parse(localStorage.getItem('cart')) || [])
    const [shippingCost, setShippingCost] = useState(0);

    const addToCart = (product, size = null) => {
        let updateCart = [...cartData];

        if (cartData.length == 0) {
            updateCart.push({
                id: `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                product_id: product.id,
                size: size,
                title: product.title,
                price: product.price,
                qty: 1,
                image_url: product.image_url
            })
        } else {
            if (size != null) {
                const isProductExist = updateCart.find(item =>
                    item.product_id == product.id && item.size == size
                )

                // if product and size combination exist then increase qty
                if (isProductExist) {
                    updateCart = updateCart.map(item =>
                        (item.product_id == product.id && item.size == size)
                            ? { ...item, qty: item.qty + 1 }
                            : item)
                } else {
                    // if product and size combination not exist then new item
                    updateCart.push({
                        id: `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                        product_id: product.id,
                        size: size,
                        title: product.title,
                        price: product.price,
                        qty: 1,
                        image_url: product.image_url
                    })
                }
            } else {
                // when size is null
                const isProductExist = updateCart.find(item =>
                    item.product_id == product.id
                )

                if (isProductExist) {
                    // when product found in cart then increase qty
                    updateCart = updateCart.map(item =>
                        (item.product_id == product.id)
                            ? { ...item, qty: item.qty + 1 }
                            : item)
                } else {
                    // if product  not exist then new item
                    updateCart.push({
                        id: `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                        product_id: product.id,
                        size: size,
                        title: product.title,
                        price: product.price,
                        qty: 1,
                        image_url: product.image_url
                    })
                }
            }
        }

        setCartData(updateCart)
        localStorage.setItem('cart', JSON.stringify(updateCart))
    }

    const shipping = () => {
        let shippingAmount = 0;
        cartData.map(item => {
            shippingAmount += item.qty * shippingCost;
        })

        return shippingAmount;
    }

    const subTotal = () => {
        let subTotal = 0;
        cartData.map(item => {
            subTotal += item.qty * item.price;
        })

        return subTotal;
    }

    const grandTotal = () => {
        return subTotal() + shipping();
    }

    const updateCartItem = (itemId, newQty) => {
        const updatedCart = cartData.map(item =>
            item.id === itemId ? { ...item, qty: parseInt(newQty) } : item
        );
        setCartData(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const deleteCartItem = (itemId) => {
        const newCartData = cartData.filter(item => item.id != itemId)
        setCartData(newCartData)
        localStorage.setItem('cart', JSON.stringify(newCartData))
    }

    const getQty = () => {
        let qty = 0;
        cartData.map(item => {
            qty += parseInt(item.qty)
        })

        return qty;
    }

    useEffect(() => {
        fetch(`${apiUrl}/get-shipping-front`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${userToken()}`,
            },
        }).then(res => res.json())
            .then(result => {
                if (result.status == 200) {
                    setShippingCost(result.data.shipping_charge);
                } else {
                    setShippingCost(0);
                    console.log("Something went wrong!");
                }
            })
    })

    return (
        <CartContext.Provider value={{ addToCart, cartData, grandTotal, shipping, subTotal, updateCartItem, deleteCartItem, getQty }}>
            {children}
        </CartContext.Provider>
    )
}