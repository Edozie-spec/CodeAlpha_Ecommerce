import React, {useContext, useState} from "react";
import { useNavigate } from "react-router-dom";
import { Store } from "../context/Store";
import axios from "axios";

export default function CheckoutScreen() {
     const {state, dispatch} = useContext(Store);
     const {userInfo, cart}= state;
     const [loading ,setLoading]= useState(false);
     const navigate =useNavigate();

     const placeOrderHandler=async () => {
        setLoading(true);
        try{
            const config={
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            const orderItems= cart.cartItems.map((item)=> ({
                name: item.name,
                qty: item.qty,
                image: item.image,
                price: item.price,
                product: item._id,
            }));

            const totalPrice = cart.cartItems.reduce((acc, item)=> acc+item.qty*item.price, 0);

            await axios.post(
                'http://127.0.0.1:5001/api/orders',
                {orderItems, totalPrice},
                config
            );

            dispatch({type: 'CART_CLEAR'});
            alert('Order placed successfully!');
            navigate('/');
        } catch (error) {
            alert('Order failed. Please try again.');
        } finally {
            setLoading(false);
        }
     };

     return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>
            <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                {cart.cartItems.map((item)=>(
                    <div key={item._id} className="flex justify-between py-2 border-b">
                        <span>{item.name} x {item.qty}</span>
                        <span>${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                ))}
                <div className="flex justify-between font-bold text-lg mt-4">
                    <span>Total:</span>
                    <span>${cart.cartItems.reduce((a,c)=> a+c.price*c.qty,0).toFixed(2)}</span>
                </div>
                <button
                onClick={placeOrderHandler}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition mt-6 disabled:opacity-50">
                    {loading ? 'Processing...' : 'Place Order'}
                </button>
            </div>
        </div>
     );
}